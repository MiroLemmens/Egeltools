const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(`${__dirname}/../EgelTools.user.js`, 'utf8');
let capacity = 2000, enabled = 'on', reserveNow = { wood: 15000 };
let farms, relations;
const setFarms = (entries) => {
  farms = new Map(entries.map(([id, give, receive]) => [id, { island_x: 1, island_y: 2, resource_demand: give, resource_offer: receive }]));
  relations = new Map(entries.map(([id, , , ratio]) => [id, { id: Number(id) * 10, relation_status: 1, trade_ratio: ratio }]));
};
const context = vm.createContext({
 localStorage: { getItem: () => enabled }, isCaptainActive: () => true,
 getIslandUtilityModelContext: () => ({ farmTownById: farms, relationByFarmTownId: relations }),
 resourceTradesInFlight: new Set(), RESOURCE_CHECKER: { resources: ['wood','stone','iron'], minimumFarmTradeRatio: 0.8 },
 ISLAND_UTILITIES: { minimumTradeAmount: 100, maximumTradeAmount: 3000 },
 getTownAvailableTradeCapacity: () => capacity, getTownStorageCapacity: () => 30000,
 getFirstMethodValue: (model, methods, attrs) => model[attrs[0]],
 combineCelebrationForecasts: () => ({ reserveNow }),
});
vm.runInContext(source.slice(source.indexOf('  const partyFarmTradesPending'), source.indexOf('  function makePartyFarmTradeList')), context);
// Values built inside the vm context carry its prototypes.
const plain = (value) => JSON.parse(JSON.stringify(value));
const town = { id: 1, islandX: 1, islandY: 2, resources: { wood: 18000, stone: 10000, iron: 15000 }, deficits: { stone: 5000 } };
setFarms([['5', 'wood', 'stone', 1.25]]);
assert.equal(context.buildPartyFarmTrades(town, {})[0].amount, 2000);
capacity = 6000;
assert.equal(context.buildPartyFarmTrades(town, {})[0].amount, 3000);
assert.equal(context.buildPartyFarmTrades(town, {})[0].received, 3750);
// Ratios above 0.8 are used, also when the village returns less than it
// takes; the town only gives stock above its reserve.
for (const ratio of [0.8, 0.5]) {
  relations.get('5').trade_ratio = ratio;
  assert.equal(context.buildPartyFarmTrades(town, {}).length, 0, `ratio ${ratio} is too poor`);
}
for (const [ratio, received] of [[0.81, 2430], [1, 3000]]) {
  relations.get('5').trade_ratio = ratio;
  const [trade] = context.buildPartyFarmTrades(town, {});
  assert.equal(trade.amount, 3000, `ratio ${ratio} trades the spare 3,000 wood`);
  assert.equal(trade.received, received);
}
relations.get('5').trade_ratio = 1.25;
town.resources.wood = 15099;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0);
town.resources.wood = 18000; capacity = 99;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0);
capacity = 2000; farms.get('5').island_x = 3;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0);
farms.get('5').island_x = 1; enabled = 'off';
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0, 'Off in Settings disables village trades');
enabled = null;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 1, 'Village trades are on by default');
enabled = 'on';

// The villages belong to the player: two party towns on one island never
// plan the same village in one snapshot.
const usedFarmIds = new Set();
assert.equal(context.buildPartyFarmTrades(town, {}, new Map(), usedFarmIds).length, 1);
assert.equal(context.buildPartyFarmTrades({ ...town, id: 2 }, {}, new Map(), usedFarmIds).length, 0);
assert.deepEqual(plain(context.getPartyFarmTradeNetReceived(context.buildPartyFarmTrades(town, {}))),
  { wood: 0, stone: 2500, iron: 0 }, 'Received stone needs warehouse room; given wood frees none');

// The best farm village for an exchange goes first; a second one only tops up
// the remainder after a full 3,000 trade.
setFarms([['5', 'wood', 'stone', 1.25], ['6', 'wood', 'stone', 1.5]]);
capacity = 10000; town.resources.wood = 30000;
let trades = context.buildPartyFarmTrades(town, {});
assert.deepEqual(plain(trades.map((trade) => [trade.farmId, trade.amount, trade.received])), [['6', 3000, 4500], ['5', 400, 500]]);
town.deficits = { stone: 3000 };
trades = context.buildPartyFarmTrades(town, {});
assert.deepEqual(plain(trades.map((trade) => [trade.farmId, trade.amount, trade.received])), [['6', 2000, 3000]]);

// A protected resource cannot be traded directly, so two positive exchanges
// are chained: wood -> stone -> iron for exactly the missing iron.
setFarms([['7', 'wood', 'stone', 1.25], ['8', 'stone', 'iron', 1.25]]);
reserveNow = { wood: 15000, stone: 10000, iron: 15000 };
town.deficits = { iron: 2000 };
trades = context.buildPartyFarmTrades(town, {});
assert.equal(trades.length, 1);
assert.deepEqual(plain(trades[0].steps.map((step) => [step.farmId, step.give, step.amount, step.receive, step.received])), [
  ['7', 'wood', 1280, 'stone', 1600],
  ['8', 'stone', 1600, 'iron', 2000],
]);
assert.equal(trades[0].receive, 'iron');
assert.equal(trades[0].received, 2000);
// The second step spends current stock, so it never sends more than the town holds.
town.resources.stone = 500;
assert.equal(context.buildPartyFarmTrades(town, {})[0].steps[1].amount, 500);
town.resources.stone = 0;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0);
town.resources.stone = 10000;
// A chain needs merchants for both steps.
capacity = 199;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0);
capacity = 10000;
// A step above 0.8 may join a chain while the combined ratio stays above 0.8.
relations.get('7').trade_ratio = 0.9;
trades = context.buildPartyFarmTrades(town, {});
assert.deepEqual(plain(trades[0].steps.map((step) => [step.amount, step.received])), [[1778, 1600], [1600, 2000]]);
relations.get('7').trade_ratio = 0.75;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0, 'A step at or below 0.8 never joins a chain');
relations.get('7').trade_ratio = 0.85; relations.get('8').trade_ratio = 0.9;
assert.equal(context.buildPartyFarmTrades(town, {}).length, 0, '0.85 x 0.9 = 0.765 is too poor as a chain');
relations.get('7').trade_ratio = 1.25; relations.get('8').trade_ratio = 1.25;
assert.deepEqual(plain(context.getPartyFarmTradeNetReceived(context.buildPartyFarmTrades(town, {}))),
  { wood: 0, stone: 0, iron: 2000 }, 'A chain hands its middle resource straight on');

const planned = context.buildPartyFarmTrades(town, {})[0];
assert.equal(context.isSamePartyFarmTrade(planned, context.buildPartyFarmTrades(town, {})[0]), true);
town.deficits = { iron: 1000 };
assert.equal(context.isSamePartyFarmTrade(planned, context.buildPartyFarmTrades(town, {})[0]), false, 'smaller chains need a refresh');
console.log('Farm village ratio, top-up, chain, reserve, capacity, island, shared village and toggle checks passed');
