// modules/pricing/engine.ts — SERVER ONLY (Operator pricing engine, TAD v1.1)

export class GroupSizeError extends Error {
  constructor(size: number) {
    super(`Invalid group size ${size}. ShaSha Journeys accepts pre-formed private groups of 2–8 pax only.`);
    this.name = 'GroupSizeError';
  }
}

export type VehicleTier = 'sedan' | 'suv_single' | 'suv_double';

export interface CostComponents {
  vehicleDayRate: number;
  stayCostPPNight: number;
  mealsCostPPNight: number;
  permitCostPP: number;
  guideCostFlat: number;
  miscCostFlat: number;
  activityCostPP: number;
  homestayOwned?: boolean;
  homestayMarginalCostPPNight?: number;
}

export interface PricingConfig {
  marginBasis: 'on_cost' | 'on_sell';
  marginRate: number; // e.g. 0.25 for 25%
  gstRate: number; // e.g. 0.05 for 5%
  marginFloorWarn: number; // 15.0
  marginFloorBlock: number; // 12.0
  advancePct: number; // 0.40
}

export interface PricingInput {
  cost: CostComponents;
  config: PricingConfig;
  days: number;
  groupSize: number;
}

export interface TierTableEntry {
  groupSize: number;
  vehicleTier: VehicleTier;
  perPersonSell: number;
  totalWithGst: number;
}

export interface PublicQuote {
  vehicleTier: VehicleTier;
  vehicleCount: number;
  perPersonSell: number;
  groupTotalSell: number;
  gstAmount: number;
  totalWithGst: number;
  advanceDue: number;
  tierTable: TierTableEntry[];
}

export interface FullPricing extends PublicQuote {
  _costPerPax: number;
  _trueCostPerPax: number;
  _costTotal: number;
  _margin: number;
  _trueMargin: number;
}

/**
 * Resolves vehicle tier and vehicle count based on group size
 * TAD §12 / PRD v1.1:
 * - 2–3 pax -> sedan (1 vehicle)
 * - 4–6 pax -> suv_single (1 vehicle)
 * - 7–8 pax -> suv_double (2 vehicles)
 * - <2 or >8 -> reject
 */
export function resolveVehicleTier(groupSize: number): { vehicleTier: VehicleTier; vehicleCount: number } {
  if (groupSize < 2 || groupSize > 8) {
    throw new GroupSizeError(groupSize);
  }
  if (groupSize <= 3) {
    return { vehicleTier: 'sedan', vehicleCount: 1 };
  } else if (groupSize <= 6) {
    return { vehicleTier: 'suv_single', vehicleCount: 1 };
  } else {
    return { vehicleTier: 'suv_double', vehicleCount: 2 };
  }
}

/**
 * Computes deterministic pricing according to TAD §12
 */
export function computePrice(input: PricingInput): FullPricing {
  const { cost, config, days, groupSize } = input;
  const { vehicleTier, vehicleCount } = resolveVehicleTier(groupSize);

  const vehicleTotal = cost.vehicleDayRate * days * vehicleCount;
  const stayNominalTotal = cost.stayCostPPNight * days * groupSize;
  const stayMarginalPPNight = (cost.homestayOwned && cost.homestayMarginalCostPPNight !== undefined)
    ? cost.homestayMarginalCostPPNight
    : cost.stayCostPPNight;
  const stayTrueTotal = stayMarginalPPNight * days * groupSize;

  const mealsTotal = cost.mealsCostPPNight * days * groupSize;
  const permitTotal = cost.permitCostPP * groupSize;
  const activityTotal = cost.activityCostPP * groupSize;
  const groupFixedTotal = vehicleTotal + cost.guideCostFlat + cost.miscCostFlat;

  const costTotalNominal = stayNominalTotal + mealsTotal + permitTotal + activityTotal + groupFixedTotal;
  const costPerPax = costTotalNominal / groupSize;

  const costTotalTrue = stayTrueTotal + mealsTotal + permitTotal + activityTotal + groupFixedTotal;
  const trueCostPerPax = costTotalTrue / groupSize;

  // Margin calculation (pre-GST)
  let perPersonSell = 0;
  if (config.marginBasis === 'on_sell') {
    perPersonSell = Math.round(costPerPax / (1 - config.marginRate));
  } else {
    perPersonSell = Math.round(costPerPax * (1 + config.marginRate));
  }

  const groupTotalSell = perPersonSell * groupSize;
  const gstAmount = Math.round(groupTotalSell * config.gstRate);
  const totalWithGst = groupTotalSell + gstAmount;
  const advanceDue = Math.round(totalWithGst * config.advancePct);

  const basePricePerPax = perPersonSell;
  const margin = Math.round(((basePricePerPax - costPerPax) / basePricePerPax) * 1000) / 10;
  const trueMargin = Math.round(((basePricePerPax - trueCostPerPax) / basePricePerPax) * 1000) / 10;

  // Generate tier table for standard sizes: 2, 4, 6, 8 pax
  const tierTable: TierTableEntry[] = [2, 4, 6, 8].map((size) => {
    const { vehicleTier: vt, vehicleCount: vc } = resolveVehicleTier(size);
    const vTot = cost.vehicleDayRate * days * vc;
    const gFix = vTot + cost.guideCostFlat + cost.miscCostFlat;
    const pPax = (cost.stayCostPPNight + cost.mealsCostPPNight) * days + cost.permitCostPP + cost.activityCostPP;
    const cPP = pPax + gFix / size;

    let pSell = 0;
    if (config.marginBasis === 'on_sell') {
      pSell = Math.round(cPP / (1 - config.marginRate));
    } else {
      pSell = Math.round(cPP * (1 + config.marginRate));
    }
    const gSell = pSell * size;
    const gst = Math.round(gSell * config.gstRate);
    return {
      groupSize: size,
      vehicleTier: vt,
      perPersonSell: pSell,
      totalWithGst: gSell + gst,
    };
  });

  return {
    vehicleTier,
    vehicleCount,
    perPersonSell,
    groupTotalSell,
    gstAmount,
    totalWithGst,
    advanceDue,
    tierTable,
    _costPerPax: Math.round(costPerPax),
    _trueCostPerPax: Math.round(trueCostPerPax),
    _costTotal: Math.round(costTotalNominal),
    _margin: margin,
    _trueMargin: trueMargin,
  };
}

/**
 * Strips all internal confidential fields to output a cost-blind PublicQuote (NFR-SEC-01)
 */
export function toPublicQuote(full: FullPricing): PublicQuote {
  return {
    vehicleTier: full.vehicleTier,
    vehicleCount: full.vehicleCount,
    perPersonSell: full.perPersonSell,
    groupTotalSell: full.groupTotalSell,
    gstAmount: full.gstAmount,
    totalWithGst: full.totalWithGst,
    advanceDue: full.advanceDue,
    tierTable: full.tierTable,
  };
}

/**
 * Evaluates a list price against gross margin floor constraints (FR-030, FR-033, FR-034)
 */
export function evaluateMargin(
  listPriceWithGst: number,
  costPerPax: number,
  cfg: PricingConfig = {
    marginBasis: 'on_cost',
    marginRate: 0.25,
    gstRate: 0.05,
    marginFloorWarn: 15.0,
    marginFloorBlock: 12.0,
    advancePct: 0.40,
  }
) {
  const basePrice = listPriceWithGst / (1 + cfg.gstRate);
  const margin = ((basePrice - costPerPax) / basePrice) * 100;

  const status =
    margin < cfg.marginFloorBlock
      ? ('BLOCKED' as const)
      : margin < cfg.marginFloorWarn
      ? ('WARN' as const)
      : ('OK' as const);

  const costPlusSuggestion = Math.round((costPerPax / (1 - 0.20)) * (1 + cfg.gstRate));

  return {
    margin: Math.round(margin * 10) / 10,
    status,
    costPlusSuggestion,
    isBlocked: status === 'BLOCKED',
    hasWarning: status === 'WARN',
  };
}
