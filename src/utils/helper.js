export const capitalizeFirstLetter = (text) => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const formatPrice = (price) => {
  const number = Number(price);

  if (number >= 1000000000) {
    return `${(number / 1000000000)
      .toFixed(1)
      .replace(".0", "")}M`;
  }

  if (number >= 1000000) {
    return `${(number / 1000000)
      .toFixed(1)
      .replace(".0", "")}JT`;
  }

  return number.toLocaleString("id-ID");
};