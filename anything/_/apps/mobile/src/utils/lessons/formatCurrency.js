export const formatCurrency = (value) => {
  if (value === 0) return "$0";
  return "$" + value.toLocaleString("en-US");
};
