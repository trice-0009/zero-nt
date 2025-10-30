export interface FeeTier {
  min: number;
  max: number;
  fee: number;
}

export interface TariffData {
  currency: string;
  source: string;
  updated_at: string;
  withdraw_fees: FeeTier[];
}

export interface CalculationInput {
  amount: number;
  agentFee: number;
  withdrawAll: boolean;
}

export interface CalculationResult {
  id: number; // Unique identifier for each calculation
  amountToWithdraw: number;
  moncashFee: number;
  amountOnAccount: number; // Total amount debited from the account
  isAmountTooHigh: boolean;
  feeTier: FeeTier | null;
}