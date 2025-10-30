export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('fr-HT', { style: 'currency', currency: 'HTG' })
    .format(amount)
    .replace('HTG', 'GDS')
    .replace(/,00$/, ''); // Remove trailing decimal zeros for whole numbers
};
