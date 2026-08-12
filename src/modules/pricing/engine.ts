// modules/pricing/engine.ts — SERVER ONLY (Operator pricing engine)

export class GroupSizeError extends Error {
  constructor(size: number) {
    super(`Invalid group size ${size}. ShaSha Journeys accepts pre-formed private groups of 4–8 pax only.`);
    this.name = 'GroupSizeError';
  }
}

export type CostComponent = {
  label: string;
  basis: 'per_pax' | 'group_fixed';
  amount: number;
  perDay?: boolean;
};

export type CostModel = {
  vehicleDayRate: number;
  bufferPct: number;
  components: CostComponent[];
};

export type PricingConfig = {
  gstRate: number;            // 5.0
  marginFloorWarn: number;    // 15.0
  marginFloorBlock: number;   // 12.0
};

export type CostBreakdown = {
  tier: 'A' | 'B';
  vehicleCount: number;
  perPaxTotal: number;
  groupFixedTotal: number;
  costPerPax: number;
  trueCostPerPax: number;
};

/**
 * Resolves pricing tier and vehicle count based on group size
 * FR-020: 4–5 pax -> 1 vehicle (Tier A); 6–8 pax -> 2 vehicles (Tier B)
 * FR-023: Reject <4 or >8
 */
export function resolveTier(groupSize: number) {
  if (groupSize < 4 || groupSize > 8) {
    throw new GroupSizeError(groupSize);
  }
  return {
    tier: groupSize <= 5 ? ('A' as const) : ('B' as const),
    vehicleCount: groupSize <= 5 ? 1 : 2,
  };
}

/**
 * Computes exact cost breakdown per person for a given group size and itinerary duration
 */
export function computeCost(
  model: CostModel,
  days: number,
  groupSize: number
): CostBreakdown {
  const { tier, vehicleCount } = resolveTier(groupSize);

  const vehicleTotal = model.vehicleDayRate * days * vehicleCount;

  const groupFixedTotal = vehicleTotal + model.components
    .filter(c => c.basis === 'group_fixed')
    .reduce((sum, c) => sum + (c.perDay ? c.amount * days : c.amount), 0);

  const perPaxTotal = model.components
    .filter(c => c.basis === 'per_pax')
    .reduce((sum, c) => sum + (c.perDay ? c.amount * days : c.amount), 0);

  const costPerPax = perPaxTotal + groupFixedTotal / groupSize;
  const trueCostPerPax = costPerPax / (1 + (model.bufferPct || 0) / 100);

  return {
    tier,
    vehicleCount,
    perPaxTotal,
    groupFixedTotal,
    costPerPax,
    trueCostPerPax,
  };
}

/**
 * Validates manual list_price against margin floor constraints
 * FR-030: list_price is manually set and authoritative
 * FR-033: Warn if margin < 15%
 * FR-034: Hard-block if margin < 12%
 */
export function evaluateMargin(
  listPrice: number,
  costPerPax: number,
  cfg: PricingConfig = { gstRate: 5, marginFloorWarn: 15, marginFloorBlock: 12 }
) {
  const basePrice = listPrice / (1 + cfg.gstRate / 100);
  const margin = ((basePrice - costPerPax) / basePrice) * 100;

  const status =
    margin < cfg.marginFloorBlock
      ? ('BLOCKED' as const)
      : margin < cfg.marginFloorWarn
      ? ('WARN' as const)
      : ('OK' as const);

  const costPlusSuggestion = (costPerPax / (1 - 0.20)) * (1 + cfg.gstRate / 100);

  return {
    margin: Math.round(margin * 10) / 10,
    status,
    costPlusSuggestion: Math.round(costPlusSuggestion),
    isBlocked: status === 'BLOCKED',
    hasWarning: status === 'WARN',
  };
}
