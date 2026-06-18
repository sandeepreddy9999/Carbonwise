/**
 * Calculates the total CO2 emissions from an array of log entries.
 * @param {Array} logs - Array of log objects with a 'co2' property.
 * @returns {number} The total CO2 emissions.
 */
function calculateTotalEmissions(logs) {
    if (!logs || !Array.isArray(logs)) return 0;
    return logs.reduce((sum, log) => sum + (log.co2 || 0), 0);
}

/**
 * Updates the weekly history array with the current day's total.
 * @param {Array} history - Array of 7 numbers representing the week's history.
 * @param {number} currentTotal - Today's total emissions.
 * @returns {Array} The updated weekly data array.
 */
function calculateWeeklyData(history, currentTotal) {
    if (!history || !Array.isArray(history)) return [];
    const data = [...history];
    data[6] = currentTotal;
    return data;
}

/**
 * Calculates the impact score (0-100) based on emissions vs a maximum threshold.
 * @param {number} totalEmissions - The total emissions.
 * @param {number} maxEmissions - The maximum expected emissions (default 27).
 * @returns {number} The calculated score.
 */
function calculateImpactScore(totalEmissions, maxEmissions = 27) {
    return Math.round(Math.max(0, Math.min(100, 100 - ((totalEmissions / maxEmissions) * 100))));
}

// Export for Jest testing environment, without breaking browser environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateTotalEmissions, calculateWeeklyData, calculateImpactScore };
}
