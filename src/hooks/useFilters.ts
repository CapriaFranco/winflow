import { useState } from 'react';

export const useFilters = () => {
  const [category, setCategory] = useState<string>('');
  const [tags, setTags] = useState<string[]>([]);
  const [search, setSearch] = useState<string>('');

  return {
    category,
    setCategory,
    tags,
    setTags,
    search,
    setSearch,
  };
};
