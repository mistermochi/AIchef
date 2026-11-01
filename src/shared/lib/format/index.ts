
/**
 * Formats a number as a USD currency string.
 * @param {number} num - The number to format.
 * @returns {string} Formatted currency string.
 */
export const fmtCurrency = (num: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

/**
 * Rounds a number to at most 2 decimal places and returns it as a number.
 * Used for displaying quantities in recipes and shopping lists.
 * @param {number} num - The number to format.
 * @returns {number} Formatted number.
 */
export const formatQty = (num: number) => Number(num.toFixed(2));
