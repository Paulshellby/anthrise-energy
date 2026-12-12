const test = require('node:test');
const assert = require('node:assert/strict');
const estimate = require('../assets/anthrise-energy-estimate.js');
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) <= 1e-10, `${actual} != ${expected}`);

test('AC energy, nameplate battery, PV and reference arithmetic', () => {
  const r = estimate({
    loads: [{ watts: 500, hours: 4, qty: 2 }, { watts: 1000, hours: 1, simultaneous: false }],
    autonomyDays: 1.5, peakSunHours: 3.5, systemYield: 0.8, inverterEfficiency: 0.92,
    usableBatteryFraction: 0.85, reserveFraction: 0.1
  });
  assert.ok(r.ok); near(r.dailyKWh, 5); near(r.backupAcKWh, 7.5);
  near(r.peakRunningWatts, 1000); near(r.allListedLoadsRunningWatts, 2000);
  near(r.nominalBatteryKWh, 7.5 / (0.85 * 0.9 * 0.92));
  near(r.estimatedPvKWdc, 5 / (3.5 * 0.8 * 0.92));
  near(r.references[0].assumedUsableAcKWh, 5.12 * 0.85 * 0.9 * 0.92);
  near(r.references[0].estimatedHoursAtAverageLoad, 24 * 5.12 * 0.85 * 0.9 * 0.92 / 5);
  assert.deepEqual(r.references.map(x => x.meetsEnergyOnly), [false, true]);
});
test('no resource emits null; conservative peak and fractional autonomy', () => {
  const loads = [{ watts: 1500, hours: 1 }, { watts: 25, hours: 24, qty: 3 }];
  const a = estimate({ loads, autonomyHours: 6 });
  near(a.backupAcKWh, 0.825); near(a.peakRunningWatts, 1575);
  assert.equal(a.pvStatus, 'local_solar_input_needed'); assert.equal(a.estimatedPvKWdc, null);
  const b = estimate({ loads, peakSunHours: 0, peakLoadWatts: 1525 });
  assert.equal(b.pvStatus, 'no_solar_resource'); assert.equal(b.estimatedPvKWdc, null);
  near(b.peakRunningWatts, 1525); assert.equal(b.peakBasis, 'user_override');
});
test('nonconcurrent peak never below max active appliance or 24h average', () => {
  const loads = [{ watts: 1000, hours: 24, qty: 2, simultaneous: false }];
  assert.equal(estimate({ loads }).peakRunningWatts, 2000);
  assert.equal(estimate({ loads, peakLoadWatts: 1000 }).errors[0].code, 'below_minimum_load');
});
test('invalid values fail cleanly', () => {
  const loads = [{ watts: 100, hours: 3 }];
  for (const x of [null, {}, { loads: [] }, { loads: [{ watts: '100', hours: 3 }] },
    { loads: [{ watts: 100, hours: 25 }] }, { loads: [{ watts: 0, hours: 3 }] },
    { loads: [{ watts: 100, hours: 3, qty: 1.5 }] }, { loads, autonomyHours: 24, autonomyDays: 1 },
    { loads, systemYield: 0 }, { loads, peakSunHours: Infinity }, { loads, reserveFraction: 100 },
    { loads: [{ watts: 100, hours: 3, simultaneous: 1 }] }]) {
    const r = estimate(x);
    assert.ok(!r.ok && r.errors.length);
  }
});
