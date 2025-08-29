import React, { useState, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import LoadingSpinner from "./components/LoadingSpinner";
import { useInfiniteScroll } from "./hooks/useInfiniteScroll";
import { generatePosts } from "./data/mockData";

// Pages
import Messages from "./pages/Messages";
import AddPost from "./pages/AddPost";
import Explore from "./pages/Explore";
import Notifications from "./pages/Notifications";
import Wallet from "./pages/Wallet";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";

const POSTS_PER_PAGE = 5;

const App = () => {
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
    <>
      <Header />
      <div className="pt-20 pb-14">
        <Routes>
          {/* Home / Feed */}
          <Route
            path="/"
            element={
              <div className="max-w-md mx-auto px-4">
                {/* Removed Stories */}
                <div className="space-y-6">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>

                {(loading || isFetching) && <LoadingSpinner />}

                {!hasMore && (
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-sm">
                      You're all caught up! ✨
                    </p>
                  </div>
                )}
              </div>
            }
          />

          {/* Other Pages */}
          <Route path="/messages" element={<Messages />} />
          <Route path="/add" element={<AddPost />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
