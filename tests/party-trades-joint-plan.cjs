const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(`${__dirname}/../EgelTools.user.js`, 'utf8');
const start = source.indexOf('  function getResourceTownDistance(');
const end = source.indexOf('  function makeResourceTownLink(', start);
const context = vm.createContext({
  partyFarmTradesPending: new Set(),
  RESOURCE_CHECKER: {
    resources: ['wood', 'stone', 'iron'], minimumTradeAmount: 500,
    minimumDonorTradeCapacity: 2500, donorPlanCandidateAttempts: 5,
  },
  resourceTradesInFlight: new Set(),
  getIncomingTradeResourcesByTown: () => ({ incomingByTown: new Map(), pendingOutgoingTownIds: new Set() }),
  reconcileTownTradeLocks: () => ({}),
  getTownStorageCapacity: () => 30000,
  getModelAttributes: (model) => model,
  window: { gpAjax: { ajaxPost() {} } },
  // Speed-1 merchant times: 112.5 s setup plus 50/60 s per field.
  calculateTownTradeDuration: (distance, sameIsland, speed = null) => (
    Number.isFinite(distance) && speed ? Math.floor((112.5 + distance * 50 / 60) / speed) : null
  ),
  isCaptainActive: () => false,
});
vm.runInContext(source.slice(start, end), context);

const minimums = { wood: 1000, stone: 1000, iron: 1000 };
// A town at x on one line; wood above the 1,000 floor is spare.
const town = (id, x, wood, extra = {}) => ({
  id, name: id, position: x === null ? null : { x, y: 0 },
  resources: { wood, stone: 1000, iron: 1000 },
  model: { available_trade_capacity: 10000 }, ...extra,
});
const party = (id, x, wood, extra = {}) => town(id, x, 1000, { deficits: { wood }, ...extra });
const plan = (targets, towns, reservations = new Map()) => (
  context.buildPartyTradePlans(targets, towns, minimums, reservations)
);
const shipments = (plans, id) => Array.from(plans.get(id).donors, (donor) => [donor.id, donor.contributions.wood]);

// Global min-max: Alpha is planned first, and its nearest source A is the
// only one that reaches Beta quickly. Sequential nearest-first would send
// A to Alpha and leave Beta with the far source B (7 fields). Planned
// together, both towns are served within 3 fields.
{
  const alpha = party('Alpha', 4, 2000);
  const beta = party('Beta', 0, 2000);
  const towns = [alpha, beta, town('A', 3, 3000), town('B', 7, 3000)];
  const plans = plan([alpha, beta], towns);
  assert.deepEqual(shipments(plans, 'Alpha'), [['B', 2000]]);
  assert.deepEqual(shipments(plans, 'Beta'), [['A', 2000]]);
}

// A party ending in an hour is on time with any source here, so the idle
// town gets the near source, whatever order the towns arrive in.
{
  const active = party('Active', 1, 2000, { partyForecast: { active: true, secondsRemaining: 3600 } });
  const idle = party('Idle', 0, 2000);
  const towns = [active, idle, town('Near', 0.5, 3000), town('Far', 100, 3000)];
  const plans = plan([active, idle], towns);
  assert.deepEqual(shipments(plans, 'Idle'), [['Near', 2000]]);
  assert.deepEqual(shipments(plans, 'Active'), [['Far', 2000]]);
}

// Each town gets its own fastest mix: A (1 field) + C (2 fields) beats a
// single complete shipment from B (3 fields).
{
  const target = party('Target', 0, 3000);
  const plans = plan([target], [target, town('A', 1, 3000), town('C', 2, 2000), town('B', 3, 4000)]);
  assert.deepEqual(shipments(plans, 'Target'), [['A', 2000], ['C', 1000]]);
  assert.ok(plans.get('Target').donors.every((donor) => Number.isFinite(donor.travelSeconds)));
  assert.equal(Object.keys(plans.get('Target').remaining).length, 0);
}

// Within the same longest trip, the fewest trades win: B alone instead of
// A + B, because A alone cannot cover the need.
{
  const target = party('Target', 0, 3000);
  const plans = plan([target], [target, town('A', 1, 3000), town('B', 2, 4000)]);
  assert.deepEqual(shipments(plans, 'Target'), [['B', 3000]]);
}

// Not enough stock anywhere: every source helps and the rest stays visible.
{
  const target = party('Target', 0, 5000);
  const plans = plan([target], [target, town('A', 1, 2500), town('B', 2, 2500)]);
  assert.deepEqual(shipments(plans, 'Target'), [['A', 1500], ['B', 1500]]);
  assert.equal(plans.get('Target').remaining.wood, 2000);
}

// A source without a known position is only used when nothing else covers.
{
  const target = party('Target', 0, 1000);
  const towns = [target, town('Unknown', null, 6000), town('Known', 1, 2000)];
  assert.deepEqual(shipments(plan([target], towns), 'Target'), [['Known', 1000]]);
  const larger = party('Target', 0, 1500);
  const plans = plan([larger], [larger, town('Unknown', null, 6000), town('Known', 1, 2000)]);
  assert.ok(shipments(plans, 'Target').some(([id]) => id === 'Unknown'));
  assert.equal(Object.keys(plans.get('Target').remaining).length, 0);
}

// One source's merchants are shared by every party town of the snapshot.
{
  const first = party('First', 0, 2000);
  const second = party('Second', 0, 2000);
  const donor = town('Donor', 1, 9000, { model: { available_trade_capacity: 2500 } });
  const reservations = new Map();
  const plans = plan([first, second], [first, second, donor], reservations);
  const shipped = [...plans.values()].flatMap((entry) => entry.donors).reduce((sum, entry) => sum + entry.total, 0);
  assert.equal(shipped, 2500);
  assert.equal(reservations.get('Donor').total, 2500);
  assert.equal(plans.get('Second').remaining.wood, 1500);
}

// A party town that ships to another never ships to itself, and only its
// spare resources leave: Short needs wood but can send its spare stone.
{
  const target = party('Target', 0, 0, { deficits: { stone: 1500 } });
  const short = town('Short', 1, 1000, {
    deficits: { wood: 2000 },
    resources: { wood: 1000, stone: 4000, iron: 1000 },
  });
  const plans = plan([target, short], [target, short, town('Wood', 2, 4000)]);
  assert.deepEqual(Array.from(plans.get('Target').donors, (d) => [d.id, { ...d.contributions }]), [['Short', { stone: 1500 }]]);
  assert.deepEqual(shipments(plans, 'Short'), [['Wood', 2000]]);
}

// Max-flow: merchants, spare stock, warehouse room and the route limit.
{
  const network = {
    donors: [{ capacity: 1000, spare: { wood: 800, stone: 800, iron: 0 } }],
    targets: [{ remaining: { wood: 600, stone: 600 }, space: { wood: 10000, stone: 10000, iron: 0 } }],
    routes: [{ targetIndex: 0, donorIndex: 0, readySeconds: 10 }],
  };
  let result = context.solvePartyTradeMaxFlow(network, [10]);
  assert.equal(result.value, 1000, 'Merchant capacity caps the flow');
  assert.equal(result.flows[0].wood + result.flows[0].stone, 1000);
  assert.equal(context.solvePartyTradeMaxFlow(network, [9]).value, 0, 'A slower route stays closed');
  network.targets[0].space.wood = 100;
  assert.equal(context.solvePartyTradeMaxFlow(network, [10]).value, 700, 'Warehouse room caps a resource');
  network.targets[0].space.wood = 10000;
  network.donors[0].spare.stone = 499;
  assert.equal(context.solvePartyTradeMaxFlow(network, [10]).value, 600, 'Stock below 500 can never be shipped');
  network.donors[0].capacity = 499;
  assert.equal(context.solvePartyTradeMaxFlow(network, [10]).value, 0, 'Neither can fewer than 500 free merchants');
}
console.log('Party trades joint plan checks passed');
