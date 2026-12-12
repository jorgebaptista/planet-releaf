export const initialTotals = { trees: 2450, co2: 35.2 };
export const missionImpact = { hectares: 5, trees: 250, co2: 4.2, cost: 1250 };

/** Show one simulated mission on the return trip, without accumulating updates on remount. */
export function dashboardTotals(missionSuccess) {
    if (missionSuccess !== "true") return initialTotals;
    return {
        trees: initialTotals.trees + missionImpact.trees,
        co2: Number((initialTotals.co2 + missionImpact.co2).toFixed(1)),
    };
}
