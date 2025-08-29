import { useState, useEffect, useCallback } from 'react';



export const useInfiniteScroll = ({ loadMore, hasMore, loading }) => {
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isFetching) return;
    fetchMoreData();
  }, [isFetching]);

  const handleScroll = () => {
    if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight || isFetching || loading || !hasMore) {
      return;
    }
    setIsFetching(true);
  };

  const fetchMoreData = useCallback(() => {
    loadMore();
    setIsFetching(false);
  }, [loadMore]);

  return { isFetching };
};