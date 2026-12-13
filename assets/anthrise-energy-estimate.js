/*
 * ANTHRISE residential energy planning estimator (offline, no telemetry).
 * This is an average AC energy worksheet, not an electrical or engineering design.
 * PV treatment follows the separation of PV-side losses and inverter conversion
 * used by https://pvwatts.nrel.gov/ (not an implementation of PVWatts).
 */
(function (host) {
  'use strict';

  const DEFAULTS = Object.freeze({
    autonomyDays: 1,
    systemYield: 0.80,
    inverterEfficiency: 0.92,
    usableBatteryFraction: 0.85,
    reserveFraction: 0.10
  });
  const PACKS = [
    { model: 'AE-HARBOR-05100-W', nameplateKWh: 5.12 },
    { model: 'AE-HARBOR-16314-F', nameplateKWh: 16.0768 }
  ];

  function estimate(input) {
    const errors = [];
    function error(field, code, min, max) {
      errors.push(min === undefined ? { field, code } : { field, code, min, max });
    }
    function number(value, field, min, max, integer = false) {
      if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
        error(field, integer ? 'integer_range' : 'number_range', min, max);
        return 0;
      }
      return value;
    }
    const provided = (x) => x !== undefined;
    const pick = (value, fallback) => provided(value) ? value : fallback;
    const invalid = () => ({ ok: false, errors });
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      error('input', 'object');
      return invalid();
    }
    if (!Array.isArray(input.loads) || !input.loads.length || input.loads.length > 100) {
      error('loads', 'array_length', 1, 100);
      return invalid();
    }
    let dailyWh = 0;
    let selectedWatts = 0;
    let minimumRunningWatts = 0;
    let aggregateRunningWatts = 0;
    for (let i = 0; i < input.loads.length; i++) {
      const row = input.loads[i];
      const field = 'loads[' + i + ']';
      if (!row || typeof row !== 'object' || Array.isArray(row)) {
        error(field, 'object');
        continue;
      }
      const watts = number(row.watts, field + '.watts', 0, 100000);
      const hours = number(row.hours, field + '.hours', 0, 24);
      const qty = number(pick(row.qty, 1), field + '.qty', 1, 1000, true);
      if (provided(row.simultaneous) && typeof row.simultaneous !== 'boolean') {
        error(field + '.simultaneous', 'boolean');
      }
      dailyWh += watts * hours * qty;
      if (hours > 0 && watts > 0) {
        minimumRunningWatts = Math.max(minimumRunningWatts, watts);
        aggregateRunningWatts += watts * qty;
        if (row.simultaneous !== false) selectedWatts += watts * qty;
      }
    }
    if (!errors.length && dailyWh === 0) error('loads', 'no_energy');
    if (provided(input.autonomyHours) && provided(input.autonomyDays)) {
      error('autonomyDays', 'days_and_hours_conflict');
    }
    const autonomyDays = provided(input.autonomyHours) ?
      number(input.autonomyHours, 'autonomyHours', 0.24, 168) / 24 :
      number(pick(input.autonomyDays, DEFAULTS.autonomyDays), 'autonomyDays', 0.01, 7);
    // Zero is a valid no-sun scenario; omit/null denotes not entered.
    const peakSunHours = input.peakSunHours == null ? null :
      number(input.peakSunHours, 'peakSunHours', 0, 24);
    const systemYield = number(pick(input.systemYield, DEFAULTS.systemYield), 'systemYield', 0.01, 1);
    const inverterEfficiency = number(pick(input.inverterEfficiency, DEFAULTS.inverterEfficiency), 'inverterEfficiency', 0.01, 1);
    const usableBatteryFraction = number(pick(input.usableBatteryFraction, DEFAULTS.usableBatteryFraction), 'usableBatteryFraction', 0.01, 1);
    const reserveFraction = number(pick(input.reserveFraction, DEFAULTS.reserveFraction), 'reserveFraction', 0, 0.95);
    const peakOverride = input.peakLoadWatts == null ? null :
      number(input.peakLoadWatts, 'peakLoadWatts', 0.01, 100000);
    if (errors.length) return invalid();

    const averageWatts = dailyWh / 24;
    const minimumPeakWatts = Math.max(minimumRunningWatts, averageWatts);
    if (peakOverride !== null && peakOverride + 1e-6 < minimumPeakWatts) {
      error('peakLoadWatts', 'below_minimum_load', minimumPeakWatts, 100000);
      return invalid();
    }
    const dailyKWh = dailyWh / 1000;
    const backupAcKWh = dailyKWh * autonomyDays;
    const batteryAcFraction = usableBatteryFraction * (1 - reserveFraction) * inverterEfficiency;
    return {
      ok: true,
      assumptions: { autonomyDays, peakSunHours, systemYield, inverterEfficiency, usableBatteryFraction, reserveFraction },
      dailyKWh,
      backupAcKWh,
      peakRunningWatts: peakOverride ?? Math.max(minimumPeakWatts, selectedWatts),
      allListedLoadsRunningWatts: aggregateRunningWatts,
      peakBasis: peakOverride !== null ? 'user_override' :
        selectedWatts >= minimumPeakWatts ? 'sum_marked_concurrent' : 'minimum_running_bound',
      nominalBatteryKWh: backupAcKWh / batteryAcFraction,
      estimatedPvKWdc: peakSunHours > 0 ? dailyKWh / (peakSunHours * systemYield * inverterEfficiency) : null,
      pvStatus: peakSunHours === null ? 'local_solar_input_needed' :
        peakSunHours === 0 ? 'no_solar_resource' : 'average_daily_balance_only',
      references: PACKS.map(({ model, nameplateKWh }) => {
        const assumedUsableAcKWh = nameplateKWh * batteryAcFraction;
        return {
          model, nameplateKWh, assumedUsableAcKWh,
          estimatedHoursAtAverageLoad: 24 * assumedUsableAcKWh / dailyKWh,
          meetsEnergyOnly: assumedUsableAcKWh + 1e-12 >= backupAcKWh
        };
      })
    };
  }

  Object.defineProperty(estimate, 'defaults', { value: DEFAULTS, enumerable: true });
  if (typeof module !== 'undefined' && module.exports) module.exports = estimate;
  if (host) host.ANTHRISE_ESTIMATE = estimate;
})(typeof window === 'undefined' ? null : window);
