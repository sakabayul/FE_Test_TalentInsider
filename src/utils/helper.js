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

export function formatTimeAgo(dateString) {
  const now = new Date();

  const past = new Date(dateString);

  const diffInSeconds = Math.floor(
    (now - past) / 1000
  );

  const minute = 60;

  const hour = minute * 60;

  const day = hour * 24;

  const week = day * 7;

  const month = day * 30;

  const year = day * 365;

  if (diffInSeconds < minute) {
    return `${diffInSeconds}s`;
  }

  if (diffInSeconds < hour) {
    return `${Math.floor(
      diffInSeconds / minute
    )}m`;
  }

  if (diffInSeconds < day) {
    return `${Math.floor(
      diffInSeconds / hour
    )}h`;
  }

  if (diffInSeconds < week) {
    return `${Math.floor(
      diffInSeconds / day
    )}d`;
  }

  if (diffInSeconds < month) {
    return `${Math.floor(
      diffInSeconds / week
    )}w`;
  }

  if (diffInSeconds < year) {
    return `${Math.floor(
      diffInSeconds / month
    )}mo`;
  }

  return `${Math.floor(
    diffInSeconds / year
  )}y`;
}