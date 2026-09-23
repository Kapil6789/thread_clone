const formatRelativeTime = (value) => {
  if (!value) return "";

  const timestamp = new Date(value);
  if (Number.isNaN(timestamp.getTime())) return "";

  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - timestamp.getTime()) / 1000));
  if (elapsedSeconds < 60) return "now";
  if (elapsedSeconds < 3600) return `${Math.floor(elapsedSeconds / 60)}m`;
  if (elapsedSeconds < 86400) return `${Math.floor(elapsedSeconds / 3600)}h`;
  if (elapsedSeconds < 604800) return `${Math.floor(elapsedSeconds / 86400)}d`;

  return timestamp.toLocaleDateString(undefined, { month: "short", day: "numeric", year: timestamp.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined });
};

export default formatRelativeTime;
