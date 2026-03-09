import { useState } from 'react';

export const useTableFilter = (initialParams = {}) => {
  const [params, setParams] = useState({
    page: 1,
    limit: 10,
    search: "",
    ...initialParams
  });

  const updateFilter = (key, value) => {
    setParams((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  const handlePageChange = (page) => {
    setParams((prev) => ({ ...prev, page }));
  };

  return { params, updateFilter, handlePageChange };
};