import React, { useState, useCallback } from "react";
import PostCard from "../components/PostCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { generatePosts } from "../data/mockData";

const POSTS_PER_PAGE = 5;

const Home = () => {
  const [posts, setPosts] = useState(() => generatePosts(POSTS_PER_PAGE));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(() => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      const newPosts = generatePosts(POSTS_PER_PAGE, posts.length);
      setPosts((prev) => [...prev, ...newPosts]);
      setLoading(false);

      if (posts.length >= 50) setHasMore(false);
    }, 1000);
  }, [posts.length, loading]);

  const { isFetching } = useInfiniteScroll({
    loadMore,
    hasMore,
    loading,
  });

  return (
    <div>
      {/* Posts Feed */}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Loading Spinner */}
      {(loading || isFetching) && <LoadingSpinner />}

      {/* End of Feed Message */}
      {!hasMore && (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">
            You're all caught up! ✨
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
