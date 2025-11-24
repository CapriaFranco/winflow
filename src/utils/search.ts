export const searchItems = <T extends { title: string; tags?: string[] }>(
  items: T[],
  query: string
): T[] => {
  const lowerQuery = query.toLowerCase();
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(lowerQuery) ||
      item.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};
