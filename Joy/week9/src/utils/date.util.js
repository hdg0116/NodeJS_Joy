export const formatDateToKST = (date) => {
  if (!date) return null;

  const d = new Date(date);
  d.setHours(d.getHours() + 9);
  return d.toISOString().split("T")[0];
};