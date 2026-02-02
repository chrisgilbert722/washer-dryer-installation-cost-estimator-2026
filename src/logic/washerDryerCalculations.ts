export interface WasherDryerInput {
    applianceType: 'washer' | 'dryer' | 'set';
    location: 'existing' | 'new';
    dryerType: 'electric' | 'gas';
    venting: 'existing' | 'new';
    stackingKit: 'no' | 'yes';
    oldUnitRemoval: 'no' | 'yes';
    region: 'low' | 'average' | 'high';
}

export interface WasherDryerResult {
    totalLow: number;
    totalHigh: number;
    laborLow: number;
    laborHigh: number;
    hookupLow: number;
    hookupHigh: number;
    ventingLow: number;
    ventingHigh: number;
    stackingLow: number;
    stackingHigh: number;
    removalLow: number;
    removalHigh: number;
}

export const defaultValues: WasherDryerInput = {
    applianceType: 'set',
    location: 'existing',
    dryerType: 'electric',
    venting: 'existing',
    stackingKit: 'no',
    oldUnitRemoval: 'yes',
    region: 'average'
};

export function calculateWasherDryerCost(input: WasherDryerInput): WasherDryerResult {
    // Base installation labor by appliance type
    const baseLaborCosts: Record<string, { low: number; high: number }> = {
        'washer': { low: 100, high: 250 },
        'dryer': { low: 120, high: 300 },
        'set': { low: 200, high: 450 }
    };

    // New location surcharge
    const locationCosts: Record<string, { low: number; high: number }> = {
        'existing': { low: 0, high: 0 },
        'new': { low: 300, high: 800 }
    };

    // Gas hookup costs (only applies to dryers)
    const gasCosts: Record<string, { low: number; high: number }> = {
        'electric': { low: 0, high: 0 },
        'gas': { low: 150, high: 400 }
    };

    // Venting costs
    const ventingCosts: Record<string, { low: number; high: number }> = {
        'existing': { low: 0, high: 0 },
        'new': { low: 200, high: 500 }
    };

    // Stacking kit costs
    const stackingCosts: Record<string, { low: number; high: number }> = {
        'no': { low: 0, high: 0 },
        'yes': { low: 150, high: 300 }
    };

    // Old unit removal costs
    const removalCosts: Record<string, { low: number; high: number }> = {
        'no': { low: 0, high: 0 },
        'yes': { low: 50, high: 150 }
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 0.85,
        'average': 1.0,
        'high': 1.25
    };

    // Get base values
    const regionMult = regionMultipliers[input.region];

    // Calculate base labor
    const baseLabor = baseLaborCosts[input.applianceType];
    let laborLow = baseLabor.low;
    let laborHigh = baseLabor.high;

    // Add location surcharge to labor
    const location = locationCosts[input.location];
    laborLow += location.low;
    laborHigh += location.high;

    // Apply region multiplier to labor
    laborLow *= regionMult;
    laborHigh *= regionMult;

    // Get hookup costs (gas only applies if dryer or set)
    let hookupLow = 0;
    let hookupHigh = 0;
    if (input.applianceType === 'dryer' || input.applianceType === 'set') {
        const gas = gasCosts[input.dryerType];
        hookupLow = gas.low * regionMult;
        hookupHigh = gas.high * regionMult;
    }

    // Get venting costs (only applies if dryer or set)
    let ventingLow = 0;
    let ventingHigh = 0;
    if (input.applianceType === 'dryer' || input.applianceType === 'set') {
        const venting = ventingCosts[input.venting];
        ventingLow = venting.low * regionMult;
        ventingHigh = venting.high * regionMult;
    }

    // Get stacking kit costs
    const stacking = stackingCosts[input.stackingKit];
    const stackingLow = stacking.low;
    const stackingHigh = stacking.high;

    // Get removal costs (scale for set)
    const removal = removalCosts[input.oldUnitRemoval];
    let removalLow = removal.low;
    let removalHigh = removal.high;
    if (input.applianceType === 'set' && input.oldUnitRemoval === 'yes') {
        removalLow *= 1.5;
        removalHigh *= 1.5;
    }

    // Calculate totals
    const totalLow = Math.round(laborLow + hookupLow + ventingLow + stackingLow + removalLow);
    const totalHigh = Math.round(laborHigh + hookupHigh + ventingHigh + stackingHigh + removalHigh);

    return {
        totalLow,
        totalHigh,
        laborLow: Math.round(laborLow),
        laborHigh: Math.round(laborHigh),
        hookupLow: Math.round(hookupLow),
        hookupHigh: Math.round(hookupHigh),
        ventingLow: Math.round(ventingLow),
        ventingHigh: Math.round(ventingHigh),
        stackingLow,
        stackingHigh,
        removalLow: Math.round(removalLow),
        removalHigh: Math.round(removalHigh)
    };
}
