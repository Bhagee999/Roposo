import React, { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  X,
} from "lucide-react";
import { FaWhatsapp, FaFacebookMessenger, FaLink } from "react-icons/fa";
import InputEmoji from "react-input-emoji";

const posts = [
  {
    id: 1,
    user: {
      username: "rajesh_k",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      isVerified: true,
    },
    mediaUrl: "https://picsum.photos/id/237/600/400", 
    caption: "Beautiful day out in the city! 🌆",
    likes: 120,
    isLiked: false,
    timestamp: new Date(Date.now() - 3600 * 1000 * 2),
    type: "image",
    comments: [
      { id: 1, user: "sneha_r", text: "Wow! Awesome click 😍" },
      { id: 2, user: "arjun_live", text: "City vibes 💯" },
    ],
  },
  {
    id: 2,
    user: {
      username: "sneha_r",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      isVerified: false,
    },
    mediaUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm",
    caption: "Chillin’ with some good vibes 🎶",
    likes: 560,
    isLiked: true,
    timestamp: new Date(Date.now() - 3600 * 1000 * 24),
    type: "video",
    comments: [
      { id: 1, user: "rajesh_k", text: "🔥🔥🔥" },
      { id: 2, user: "priya_art", text: "So relaxing 😌" },
    ],
  },
];
 
const PostCard = () => {
  const [postStates, setPostStates] = useState(
    posts.map((p) => ({
      id: p.id,
      isLiked: p.isLiked,
      likes: p.likes,
      comments: [...p.comments],
    }))
  );

  const [activePostId, setActivePostId] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [shareVisiblePostId, setShareVisiblePostId] = useState(null);

  const handleLike = (postId) => {
    setPostStates((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              isLiked: !p.isLiked,
              likes: p.isLiked ? p.likes - 1 : p.likes + 1,
            }
          : p
      )
    );
  };

  const handleAddComment = (postId) => {
    if (!newComment.trim()) return;
    setPostStates((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now(), user: "you", text: newComment },
              ],
            }
          : p
      )
    );
    setNewComment("");
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return diffInDays < 7 ? `${diffInDays}d` : date.toLocaleDateString();
  };

  const activePost = postStates.find((p) => p.id === activePostId);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto space-y-10">
        {postStates.map((post, index) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4">
              <div className="flex items-center gap-3">
                <img
                  src={posts[index].user.avatar}
                  alt={posts[index].user.username}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-semibold text-sm">{posts[index].user.username}</div>
                  {posts[index].user.isVerified && (
                    <span className="text-xs text-indigo-600 font-semibold">
                      ✓ Verified
                    </span>
                  )}
                </div>
              </div>
              <MoreHorizontal className="text-gray-500 w-5 h-5" />
            </div>

            {/* Media */}
            {posts[index].type === "video" ? (
              <video controls className="w-full max-h-96 object-cover">
                <source src={posts[index].mediaUrl} />
              </video>
            ) : (
              <img
                src={posts[index].mediaUrl}
                alt="Post"
                className="w-full object-cover"
              />
            )}

            {/* Actions */}
            <div className="p-4 flex justify-between">
              <div className="flex gap-5">
                <button
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-1 ${
                    post.isLiked ? "text-red-600" : "text-gray-700"
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  {post.likes}
                </button>
                <button
                  onClick={() => setActivePostId(post.id)}
                  className="flex items-center gap-1 text-gray-700"
                >
                  <MessageCircle className="w-5 h-5" />
                  {post.comments.length}
                </button>
                <div className="relative">
                  <button
                    onClick={() =>
                      setShareVisiblePostId(
                        shareVisiblePostId === post.id ? null : post.id
                      )
                    }
                    className="flex items-center gap-1 text-gray-700"
                  >
                    <Send className="w-5 h-5" />
                    Share
                  </button>
                  {shareVisiblePostId === post.id && (
                    <div className="absolute top-8 left-0 bg-white border rounded p-3 shadow-md flex gap-4 z-50 w-48">
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          posts[index].caption
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 text-2xl"
                      >
                        <FaWhatsapp />
                      </a>
                      <a
                        href={`fb-messenger://share?link=${encodeURIComponent(
                          posts[index].mediaUrl
                        )}`}
                        className="text-blue-600 text-2xl"
                      >
                        <FaFacebookMessenger />
                      </a>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(posts[index].mediaUrl);
                          alert("Link copied to clipboard!");
                          setShareVisiblePostId(null);
                        }}
                        className="text-gray-600 text-2xl"
                      >
                        <FaLink />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <Bookmark className="text-gray-700 w-5 h-5 cursor-pointer" />
            </div>

            {/* Caption & Time */}
            <div className="px-4 pb-4 text-sm">
              <p>
                <strong>{posts[index].user.username}</strong> {posts[index].caption}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {formatTimeAgo(posts[index].timestamp)}
              </p>
            </div>
          </div>
        ))}

        {/* Comments Modal */}
        {activePost && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full relative">
              <button
                className="absolute top-2 right-2 text-gray-600"
                onClick={() => setActivePostId(null)}
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-semibold text-lg mb-4">Comments</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {activePost.comments.map((c) => (
                  <div key={c.id}>
                    <strong>{c.user}</strong>: {c.text}
                  </div>
                ))}
              </div>
              <InputEmoji
                value={newComment}
                onChange={setNewComment}
                cleanOnEnter
                onEnter={() => handleAddComment(activePost.id)}
                placeholder="Add a comment..."
              />
              <button
                onClick={() => handleAddComment(activePost.id)}
                className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
              >
                Post Comment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;
