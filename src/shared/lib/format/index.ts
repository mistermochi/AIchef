
/**
 * Formats a number as a USD currency string.
 * @param {number} num - The number to format.
 * @returns {string} Formatted currency string.
 */
export const fmtCurrency = (num: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

/**
 * Standardizes numerical quantity display by rounding to a maximum of 2 decimal places.
 * @param {number} num - The quantity to format.
 * @returns {number} The formatted number.
 */
export const formatQty = (num: number) => Number(num.toFixed(2));
