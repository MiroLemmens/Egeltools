const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/../EgelTools.user.js`, 'utf8');
const between = (start, end) => {
  const from = source.indexOf(start);
  assert.notEqual(from, -1, `missing ${start}`);
  return source.slice(from, source.indexOf(end, from));
};
const plain = (value) => JSON.parse(JSON.stringify(value));

let speed = 2;
let models = {};
const context = vm.createContext({
  console,
  window: { MM: { getModels: () => models, getCollections: () => ({}) } },
  getTradeWorldSpeed: () => speed,
});
vm.runInContext(between('  const RESOURCE_CHECKER = Object.freeze({', '  const BD_LEVEL_CHECK'), context);
vm.runInContext(between('  const CELEBRATION_COSTS = Object.freeze({', '  const CELEBRATION_LABELS'), context);
vm.runInContext(between('  function getModelAttributes(', '  function getTownValue('), context);
vm.runInContext(between('  function getModelArray(', '  function getFirstMethodValue('), context);
vm.runInContext(between('  function getFirstMethodValue(', '\n  }\n') + '\n  }\n', context);
vm.runInContext(between('  function getPartyTradesSpeed(', '  function getResourceTownDistance('), context);
vm.runInContext('this.RESOURCE_CHECKER = RESOURCE_CHECKER; this.CELEBRATION_COSTS = CELEBRATION_COSTS;', context);

const zero = { wood: 0, stone: 0, iron: 0 };
const NOW = 100000;
const town = (id, overrides = {}) => ({
  id: String(id),
  name: `Town ${id}`,
  stock: { ...zero },
  storage: 25000,
  capacity: 100000,
  production: { ...zero },
  incoming: { ...zero },
  farmClaim: 0,
  partyCapable: true,
  partyRunning: false,
  partyEndAt: null,
  theaterCapable: false,
  theaterRunning: false,
  theaterEndAt: null,
  locked: false,
  busy: false,
  islandX: 1,
  islandY: 1,
  ...overrides,
});
const full = { wood: 15000, stone: 18000, iron: 15000 };
// Travel seconds come from a table so each case controls the distances.
const travel = (table) => (donor, receiver) => table[`${donor.id}>${receiver.id}`] ?? table[donor.id] ?? 3600;
const plan = (towns, table = {}) => context.buildPartyTradePlan({ now: NOW, speed, towns }, travel(table));
const tradesOf = (result, id) => plain(result.receivers.find((entry) => entry.town.id === String(id))?.trades
  .map((trade) => ({ donor: trade.donor.id, ...trade.amounts })));

// A party lasts 24 hours divided by the world speed, and running parties are
// planned in the last third of it.
assert.equal(context.getPartyDurationSeconds(1), 86400);
assert.equal(context.getPartyPlanningHorizonSeconds(1), 28800);
assert.equal(context.getPartyDurationSeconds(2), 43200);
assert.equal(context.getPartyPlanningHorizonSeconds(2), 14400);
assert.equal(context.getPartyPlanningHorizonSeconds(4), 7200);
speed = null;
assert.equal(context.getPartyTradesSpeed(), 1, 'An unknown world speed is planned as speed 1');
speed = 2;

// Theater plays last five days on speed 1 and are planned in their last third too.
assert.equal(context.getPartyDurationSeconds(1, 'theater'), 432000);
assert.equal(context.getPartyPlanningHorizonSeconds(1, 'theater'), 144000);
assert.equal(context.getPartyPlanningHorizonSeconds(2, 'theater'), 72000);
assert.deepEqual(plain(context.getPartyCelebrationPlan(2).theater), {
  cost: { wood: 10000, stone: 12000, iron: 10000 }, durationSeconds: 216000, horizonSeconds: 72000,
});

const describe = (entry) => plain(context.describePartyTown(entry, {
  now: NOW, celebrations: context.getPartyCelebrationPlan(2),
}));

// Idle towns need the cost now; production is not counted for them.
let entry = describe(town(1, {
  stock: { wood: 20000, stone: 10000, iron: 15000 },
  incoming: { wood: 0, stone: 3000, iron: 0 },
  production: { wood: 900, stone: 900, iron: 900 },
  farmClaim: 100,
}));
assert.equal(entry.role, 'idle');
assert.deepEqual(entry.need, { wood: 0, stone: 5000, iron: 0 }, 'Idle towns ignore production and farm villages');
assert.deepEqual(entry.spare, { wood: 5000, stone: 0, iron: 0 }, 'Idle towns keep the party cost minus what is on its way');

// A running party in its last third counts production and a claim every 13 minutes.
entry = describe(town(2, {
  partyRunning: true,
  partyEndAt: NOW + 7800, // 2h10m: 10 claims of 13 minutes
  stock: { wood: 10000, stone: 18000, iron: 2000 },
  production: { wood: 1000, stone: 1000, iron: 1000 },
  farmClaim: 50,
}));
assert.equal(entry.role, 'ending');
assert.deepEqual(entry.income, { wood: 2666, stone: 2666, iron: 2666 });
assert.deepEqual(entry.need, { wood: 2334, stone: 0, iron: 10334 });
assert.deepEqual(entry.spare, { wood: 0, stone: 2666, iron: 0 },
  'A running party keeps back only what production and farm villages will not bring in');

// A shortfall below 100 is left to production.
entry = describe(town(7, { stock: { wood: 14901, stone: 17950, iron: 15000 } }));
assert.deepEqual(entry.need, { wood: 0, stone: 0, iron: 0 });
assert.equal(plan([town(7, { stock: { wood: 14901, stone: 17950, iron: 15000 } })]).receivers.length, 0);
entry = describe(town(8, { stock: { wood: 14900, stone: 18000, iron: 15000 } }));
assert.deepEqual(entry.need, { wood: 100, stone: 0, iron: 0 });

// Later parties and towns that cannot celebrate keep nothing back; unknown
// end times keep everything.
entry = describe(town(3, { partyRunning: true, partyEndAt: NOW + 14401, stock: { ...full } }));
assert.equal(entry.role, 'early');
assert.deepEqual(entry.need, zero);
assert.deepEqual(entry.spare, full, 'A party ending after the horizon does not block its stock');
assert.equal(describe(town(4, { partyRunning: true, partyEndAt: NOW + 14400 })).role, 'ending');
entry = describe(town(5, { partyCapable: false, stock: { ...full } }));
assert.equal(entry.role, 'none');
assert.deepEqual(entry.spare, full);
entry = describe(town(6, { partyRunning: true, partyEndAt: null, stock: { ...full } }));
assert.equal(entry.role, 'unknown');
assert.deepEqual(entry.spare, zero);

// The flow allocation finds the split a greedy one misses: A's merchants go to
// stone because only A has stone.
const allocation = context.allocatePartyTradeAmounts({ wood: 1000, stone: 1000, iron: 0 }, [
  { spare: { wood: 1000, stone: 1000, iron: 0 }, capacity: 1000 },
  { spare: { wood: 1000, stone: 0, iron: 0 }, capacity: 1000 },
]);
assert.equal(allocation.total, 2000);
assert.deepEqual(plain(allocation.amounts), [{ stone: 1000 }, { wood: 1000 }]);

// One nearby town that covers everything beats several closer partial ones
// when it arrives within the slack, and loses when it is far slower.
const idle = town(10, { stock: { wood: 14000, stone: 17000, iron: 14000 } });
const small = (id) => town(id, { partyCapable: false, stock: { wood: 400, stone: 400, iron: 400 } });
const big = town(13, { partyCapable: false, stock: { wood: 5000, stone: 5000, iron: 5000 } });
let result = plan([idle, small(11), small(12), big], { 11: 600, 12: 650, 13: 900 });
assert.deepEqual(tradesOf(result, 10), [{ donor: '13', wood: 1000, stone: 1000, iron: 1000 }],
  'A single source arriving within the slack replaces several trades');
result = plan([idle, small(11), small(12), small(14), big], { 11: 600, 12: 650, 14: 700, 13: 9000 });
assert.deepEqual(tradesOf(result, 10).map((trade) => trade.donor), ['11', '12', '14'],
  'The last shipment arrives as early as possible');
assert.equal(result.receivers[0].status, 'covered');
assert.equal(result.tradeCount, 3);

// Locked and busy towns, and towns without merchants, are never sources.
result = plan([
  idle,
  town(20, { partyCapable: false, locked: true, stock: { ...full } }),
  town(21, { partyCapable: false, busy: true, stock: { ...full } }),
  town(22, { partyCapable: false, capacity: 0, stock: { ...full } }),
  town(23, { partyCapable: false, capacity: null, stock: { ...full } }),
  town(24, { partyCapable: false, stock: { ...full } }),
]);
assert.deepEqual(tradesOf(result, 10).map((trade) => trade.donor), ['24']);

// Merchant capacity caps each source.
result = plan([
  town(30, { stock: { wood: 10000, stone: 18000, iron: 15000 } }),
  town(31, { partyCapable: false, capacity: 3000, stock: { ...full } }),
  town(32, { partyCapable: false, capacity: 3000, stock: { ...full } }),
], { 31: 100, 32: 200 });
assert.deepEqual(tradesOf(result, 30), [{ donor: '31', wood: 3000 }, { donor: '32', wood: 2000 }]);

// Idle towns go first and the cheapest one is completed first; an ending
// party waits behind them, and a running party in its first two thirds gives.
result = plan([
  town(40, { stock: { wood: 10000, stone: 18000, iron: 15000 } }),
  town(41, { stock: { wood: 14000, stone: 18000, iron: 15000 } }),
  town(42, { partyRunning: true, partyEndAt: NOW + 600, stock: { wood: 14500, stone: 18000, iron: 15000 } }),
  town(43, { partyRunning: true, partyEndAt: NOW + 20000, stock: { wood: 1500, stone: 0, iron: 0 } }),
]);
assert.deepEqual(plain(result.receivers.map((receiver) => receiver.town.id)), ['41', '40', '42']);
assert.deepEqual(tradesOf(result, 41), [{ donor: '43', wood: 1000 }]);
assert.deepEqual(tradesOf(result, 42), [{ donor: '43', wood: 500 }]);
assert.equal(result.receivers.find((receiver) => receiver.town.id === '40').status, 'blocked');
assert.deepEqual(plain(result.waiting.map((waiting) => waiting.town.id)), ['43']);

// A town the stock cannot complete gets at most three shipments of 1,000 or more.
result = plan([
  town(50, { stock: { ...zero } }),
  ...[51, 52, 53, 54].map((id) => town(id, { partyCapable: false, stock: { wood: 2000, stone: 2000, iron: 2000 } })),
  town(55, { partyCapable: false, stock: { wood: 300, stone: 300, iron: 300 } }),
], { 51: 100, 52: 200, 53: 300, 54: 400, 55: 50 });
let receiver = result.receivers[0];
assert.equal(receiver.status, 'partial');
assert.equal(receiver.trades.length, 3);
assert.ok(receiver.trades.every((trade) => trade.total >= 1000 && trade.kind === 'partial'));
assert.deepEqual(plain(receiver.missing), { wood: 9000, stone: 12000, iron: 9000 });

// Shipments that cannot arrive before a running party ends are marked late.
result = plan([
  town(60, { partyRunning: true, partyEndAt: NOW + 1000, stock: { wood: 14000, stone: 18000, iron: 15000 } }),
  town(61, { partyCapable: false, stock: { ...full } }),
], { 61: 5000 });
assert.equal(result.receivers[0].trades[0].late, true);
result = plan([
  town(60, { partyRunning: true, partyEndAt: NOW + 1000, stock: { wood: 14000, stone: 18000, iron: 15000 } }),
  town(61, { partyCapable: false, stock: { ...full } }),
], { 61: 900 });
assert.equal(result.receivers[0].trades[0].late, false);

// A theater town with no play running needs the play's cost now.
entry = describe(town(100, {
  partyCapable: false, theaterCapable: true, storage: 15000, stock: { wood: 4000, stone: 4000, iron: 4000 },
}));
assert.equal(entry.role, 'idle');
assert.deepEqual(entry.due.map((celebration) => celebration.type), ['theater']);
assert.deepEqual(entry.need, { wood: 6000, stone: 8000, iron: 6000 });
assert.deepEqual(entry.spare, zero);

// With a party and a theater both idle, the party takes the town's own stock
// first and the theater needs what is left.
entry = describe(town(101, { theaterCapable: true, storage: 40000, stock: { wood: 20000, stone: 20000, iron: 20000 } }));
assert.deepEqual(entry.due.map((celebration) => celebration.type), ['party', 'theater']);
assert.deepEqual(entry.due[0].need, zero, 'The party is covered by the town itself');
assert.deepEqual(entry.due[1].need, { wood: 5000, stone: 10000, iron: 5000 });
assert.deepEqual(entry.need, { wood: 5000, stone: 10000, iron: 5000 });
assert.deepEqual(entry.spare, zero, 'A town keeps back both celebrations');
assert.equal(entry.storageLimited, false);

// Shipments must fit the warehouse now.
entry = describe(town(102, { theaterCapable: true, storage: 22000, stock: { wood: 20000, stone: 20000, iron: 20000 } }));
assert.deepEqual(entry.need, { wood: 2000, stone: 2000, iron: 2000 });
assert.deepEqual(entry.due[1].need, { wood: 2000, stone: 2000, iron: 2000 });
assert.equal(entry.storageLimited, true);

// Running celebrations are funded in the order they end.
entry = describe(town(103, {
  theaterCapable: true,
  storage: 40000,
  partyRunning: true,
  partyEndAt: NOW + 10800,
  theaterRunning: true,
  theaterEndAt: NOW + 3600,
  stock: { wood: 12000, stone: 14000, iron: 12000 },
}));
assert.deepEqual(entry.due.map((celebration) => celebration.type), ['theater', 'party']);
assert.equal(entry.role, 'ending');
assert.equal(entry.secondsLeft, 3600);
assert.deepEqual(entry.due[0].need, zero);
assert.deepEqual(entry.due[1].need, { wood: 13000, stone: 16000, iron: 13000 });

// An ending theater counts production until it ends; an idle party before it
// gets the stock first.
entry = describe(town(104, {
  theaterCapable: true,
  storage: 40000,
  theaterRunning: true,
  theaterEndAt: NOW + 7200,
  production: { wood: 1000, stone: 1000, iron: 1000 },
  stock: { wood: 15000, stone: 18000, iron: 15000 },
}));
assert.deepEqual(entry.due.map((celebration) => celebration.type), ['party', 'theater']);
assert.deepEqual(entry.due[0].income, zero);
assert.deepEqual(entry.due[1].income, { wood: 2000, stone: 2000, iron: 2000 });
assert.deepEqual(entry.need, { wood: 8000, stone: 10000, iron: 8000 });
assert.deepEqual(entry.spare, zero);

// A theater ending after its horizon waits and keeps nothing back.
entry = describe(town(105, {
  partyCapable: false, theaterCapable: true, theaterRunning: true, theaterEndAt: NOW + 72001, stock: { ...full },
}));
assert.equal(entry.role, 'early');
assert.deepEqual(entry.need, zero);
assert.deepEqual(entry.spare, full);
result = plan([
  town(106, { theaterCapable: true, theaterRunning: true, theaterEndAt: NOW + 80000, stock: { ...full } }),
  town(107, { partyRunning: true, partyEndAt: NOW + 15000, stock: { ...full } }),
]);
assert.deepEqual(plain(result.waiting.map((waiting) => [waiting.town.id, waiting.type])), [['107', 'party'], ['106', 'theater']],
  'Waiting celebrations are listed by when they will be planned');

// One source serves both celebrations of a town in a single trade.
result = plan([
  town(110, { theaterCapable: true, storage: 40000 }),
  town(111, { partyCapable: false, stock: { wood: 30000, stone: 30000, iron: 30000 } }),
]);
assert.deepEqual(tradesOf(result, 110), [{ donor: '111', wood: 25000, stone: 30000, iron: 25000 }]);
assert.equal(result.receivers[0].status, 'covered');
assert.equal(result.tradeCount, 1);

// A town's theater waits while its party cannot be completed.
result = plan([
  town(112, { theaterCapable: true, storage: 40000 }),
  town(113, { partyCapable: false, stock: { wood: 10000, stone: 10000, iron: 10000 } }),
]);
receiver = result.receivers[0];
assert.equal(receiver.status, 'partial');
assert.deepEqual(tradesOf(result, 112), [{ donor: '113', wood: 10000, stone: 10000, iron: 10000 }]);
assert.ok(!receiver.demands.find((demand) => demand.type === 'theater').trades?.length);
assert.deepEqual(plain(receiver.missing), { wood: 15000, stone: 20000, iron: 15000 });

// Every town's next celebration comes before any town's second one, even a
// cheaper one.
result = plan([
  town(120, { theaterCapable: true, storage: 40000, stock: { wood: 20000, stone: 20000, iron: 20000 } }),
  town(121, { stock: { wood: 5000, stone: 5000, iron: 5000 } }),
  town(122, { partyCapable: false, stock: { wood: 12000, stone: 14000, iron: 12000 } }),
]);
assert.deepEqual(plain(result.receivers.map((entry) => entry.town.id)), ['121', '120']);
assert.deepEqual(tradesOf(result, 121), [{ donor: '122', wood: 10000, stone: 13000, iron: 10000 }]);
assert.equal(result.receivers[1].status, 'partial');
assert.deepEqual(tradesOf(result, 120), [{ donor: '122', wood: 2000, stone: 1000, iron: 2000 }]);

// A shipment that lands after a running theater ends is marked for it.
result = plan([
  town(130, {
    partyCapable: false, theaterCapable: true, theaterRunning: true, theaterEndAt: NOW + 1000,
    stock: { wood: 5000, stone: 12000, iron: 10000 },
  }),
  town(131, { partyCapable: false, stock: { ...full } }),
], { 131: 5000 });
assert.equal(result.receivers[0].trades[0].late, true);
assert.deepEqual(plain(result.receivers[0].trades[0].lateFor), ['theater']);

// Farm villages feed the towns on their island; locked villages bring nothing.
models = {
  FarmTown: {
    1: { attributes: { id: 1, island_x: 1, island_y: 1 } },
    2: { attributes: { id: 2, island_x: 1, island_y: 1 } },
    3: { attributes: { id: 3, island_x: 2, island_y: 2 } },
    4: { attributes: { id: 4, island_x: 1, island_y: 1 } },
  },
  FarmTownPlayerRelation: {
    1: { attributes: { farm_town_id: 1, relation_status: 1, expansion_stage: 6 } },
    2: { attributes: { farm_town_id: 2, relation_status: 1, expansion_stage: 1 } },
    3: { attributes: { farm_town_id: 3, relation_status: 1, expansion_stage: 6 } },
    4: { attributes: { farm_town_id: 4, relation_status: 0, expansion_stage: 1 } },
  },
};
const claims = context.getPartyFarmClaimByTown([
  town(70), town(71), town(72, { islandX: 2, islandY: 2 }), town(73, { islandX: null, islandY: null }),
], 2);
assert.deepEqual(Object.fromEntries(claims), { 70: 85, 71: 85, 72: 114, 73: 0 });

console.log('Party trades plan checks passed');
