import { useState } from 'react';

export const usePagination = (itemsPerPage: number = 12) => {
  const [currentPage, setCurrentPage] = useState(1);

  const paginate = <T,>(items: T[]): T[] => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return items.slice(start, end);
  };

  return {
    currentPage,
    setCurrentPage,
    paginate,
    itemsPerPage,
  };
};
