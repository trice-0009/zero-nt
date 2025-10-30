import { TARIFFS } from '../constants/tariffs';
import type { CalculationInput, CalculationResult, FeeTier } from '../types';

const MIN_WITHDRAWAL = TARIFFS.withdraw_fees[0]?.min ?? 0;
const MAX_WITHDRAWAL = TARIFFS.withdraw_fees[TARIFFS.withdraw_fees.length - 1]?.max ?? Infinity;

const findFeeTier = (amount: number): FeeTier | undefined => {
  return TARIFFS.withdraw_fees.find(tier => amount >= tier.min && amount <= tier.max);
};

// FIX: Changed the return type from `CalculationResult` to `Omit<CalculationResult, 'id'>`
// to accurately reflect that this function does not generate an `id`. The `id` is a UI-layer
// concern that is correctly handled in `App.tsx`. This resolves the type errors on lines 45 and 72.
export function calculateWithdrawal(input: CalculationInput): Omit<CalculationResult, 'id'> {
  const { amount, withdrawAll } = input;

  if (withdrawAll) {
    const amountOnAccount = amount;
    
    if (amountOnAccount < MIN_WITHDRAWAL) {
      throw new Error(`Montan an sou kont lan dwe omwen ${MIN_WITHDRAWAL} ${TARIFFS.currency}.`);
    }

    // The fee tier is determined by the total amount being debited, which is the account balance.
    const applicableTier = findFeeTier(amountOnAccount);

    if (!applicableTier) {
      if (amountOnAccount > MAX_WITHDRAWAL) {
        throw new Error(`Balans kont lan (${amountOnAccount} ${TARIFFS.currency}) depase limit maksimòm tranzaksyon an (${MAX_WITHDRAWAL} ${TARIFFS.currency}).`);
      }
      throw new Error(`Pa ka jwenn frè pou yon balans ${amountOnAccount} ${TARIFFS.currency}.`);
    }
    
    const moncashFee = applicableTier.fee;
    const amountToWithdraw = amountOnAccount - moncashFee;

    // Check if the balance is sufficient to cover the fee and still meet the minimum withdrawal amount.
    if (amountToWithdraw < MIN_WITHDRAWAL) {
      throw new Error(`Balans ${amountOnAccount} ${TARIFFS.currency} pa ase pou kouvri frè retrè a (${moncashFee} ${TARIFFS.currency}) epi fè yon retrè valid (minimòm ${MIN_WITHDRAWAL} ${TARIFFS.currency}).`);
    }

    return {
      amountOnAccount,
      amountToWithdraw,
      moncashFee,
      isAmountTooHigh: false, // Not applicable here as we throw an error if the balance exceeds MAX_WITHDRAWAL
      feeTier: applicableTier,
    };
  } else {
    const amountToWithdraw = amount;

    if (amountToWithdraw < MIN_WITHDRAWAL) {
      throw new Error(`Montan pou retire a dwe omwen ${MIN_WITHDRAWAL} ${TARIFFS.currency}.`);
    }
    if (amountToWithdraw > MAX_WITHDRAWAL) {
      throw new Error(`Montan pou retire a pa ka depase ${MAX_WITHDRAWAL} ${TARIFFS.currency}.`);
    }
    
    const tier = findFeeTier(amountToWithdraw);

    if (!tier) {
      // This should ideally not happen if min/max checks are correct and tariffs are contiguous.
      throw new Error(`Pa gen frè ki defini pou montan ${amountToWithdraw} ${TARIFFS.currency}.`);
    }

    const moncashFee = tier.fee;
    const amountOnAccount = amountToWithdraw + moncashFee;

    return {
      amountOnAccount,
      amountToWithdraw,
      moncashFee,
      isAmountTooHigh: false,
      feeTier: tier,
    };
  }
}