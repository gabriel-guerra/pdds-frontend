export function truncate(text, limit = 300) {
  if (text.length <= limit) return text;
  return text.slice(0, limit) + "...";
}
