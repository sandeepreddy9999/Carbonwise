const { calculateTotalEmissions, calculateWeeklyData, calculateImpactScore } = require('./utils');

describe('Carbon Calculations', () => {
    test('calculateTotalEmissions should sum CO2 correctly', () => {
        const logs = [{ co2: 5 }, { co2: 2.5 }, { co2: 0 }];
        expect(calculateTotalEmissions(logs)).toBe(7.5);
    });
    
    test('calculateTotalEmissions should handle empty logs', () => {
        expect(calculateTotalEmissions([])).toBe(0);
    });

    test('calculateTotalEmissions should ignore invalid logs', () => {
        const logs = [{ co2: 5 }, { invalid: 2.5 }];
        expect(calculateTotalEmissions(logs)).toBe(5);
    });

    test('calculateWeeklyData should append today to history', () => {
        const hist = [1, 2, 3, 4, 5, 6, 0];
        expect(calculateWeeklyData(hist, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    test('calculateImpactScore should return 100 for 0 emissions', () => {
        expect(calculateImpactScore(0)).toBe(100);
    });

    test('calculateImpactScore should handle exactly max emissions', () => {
        expect(calculateImpactScore(27)).toBe(0);
    });

    test('calculateImpactScore should cap at 0 for emissions > max', () => {
        expect(calculateImpactScore(30)).toBe(0); 
    });

    test('calculateImpactScore should cap at 100 for negative emissions', () => {
        expect(calculateImpactScore(-5)).toBe(100); 
    });
});
