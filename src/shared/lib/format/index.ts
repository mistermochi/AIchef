
/**
 * Formats a number as a USD currency string.
 * @param {number} num - The number to format.
 * @returns {string} Formatted currency string.
 */
export const fmtCurrency = (num: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

/**
 * Formats a quantity for display, rounding to 2 decimal places and removing trailing zeros.
 */
export const formatQty = (num: number) => Number(num.toFixed(2));
