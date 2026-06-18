
/**
 * Formats a number as a USD currency string.
 * @param {number} num - The number to format.
 * @returns {string} Formatted currency string.
 */
export const fmtCurrency = (num: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

/**
 * Formats a quantity number to a maximum of 2 decimal places and returns it as a number.
 * @param {number} num - The quantity to format.
 * @returns {number} The formatted quantity.
 */
export const formatQty = (num: number) => Number(num.toFixed(2));
