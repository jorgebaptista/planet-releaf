export const initialTotals = { trees: 2450, co2: 35.2, hectares: 12, cost: 15000 };
export const missionImpact = { hectares: 5, trees: 250, co2: 4.2, cost: 1250 };

/** Show one simulated mission on the return trip, without accumulating updates on remount. */
export function dashboardTotals(missionSuccess) {
    if (missionSuccess !== "true") return initialTotals;
    return {
        hectares: initialTotals.hectares + missionImpact.hectares,
        cost: initialTotals.cost + missionImpact.cost,
        trees: initialTotals.trees + missionImpact.trees,
        co2: Number((initialTotals.co2 + missionImpact.co2).toFixed(1)),
    };
}

/** Format the demo's whole-euro estimates consistently in both views. */
export function formatCost(amount) {
    return amount.toLocaleString("pt-PT", {
        style: "currency", currency: "EUR", maximumFractionDigits: 0, useGrouping: "always",
    });
}
