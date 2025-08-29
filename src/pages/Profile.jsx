import React, { useState } from "react";

const Profile = () => {
  const [showAuthOptions, setShowAuthOptions] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" or "signup"
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ username: "" });

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      setShowAuthOptions(true);
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    setUserData({ username: email.split("@")[0] });
    setIsLoggedIn(true);
    setShowAuthOptions(false);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    setUserData({ username });
    setIsLoggedIn(true);
    setShowAuthOptions(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData({ username: "" });
    setShowAuthOptions(false);
    setAuthMode("login");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1
        className="text-xl font-bold cursor-pointer hover:text-blue-600"
        onClick={handleProfileClick}
      >
        👤 Profile
      </h1>

      {/* Logged-in view */}
      {isLoggedIn ? (
        <div className="mt-4 p-4 border rounded shadow bg-white">
          <h2 className="text-lg font-semibold">Welcome, {userData.username}!</h2>
          <button
            onClick={handleLogout}
            className="mt-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      ) : (
        <>
          {!showAuthOptions && (
            <p className="text-gray-600">Click the profile icon to login or sign up.</p>
          )}

          {showAuthOptions && (
            <div className="mt-4 p-4 border rounded shadow bg-white">
              {authMode === "login" ? (
                <>
                  <h2 className="text-lg font-semibold mb-4">Login</h2>
                  <form onSubmit={handleLoginSubmit}>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      required
                      className="w-full mb-2 px-3 py-2 border rounded"
                    />
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      required
                      className="w-full mb-2 px-3 py-2 border rounded"
                    />
                    <button
                      type="submit"
                      className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                    >
                      Login
                    </button>
                  </form>
                  <p className="mt-4 text-sm text-center">
                    Don't have an account?{" "}
                    <button
                      onClick={() => setAuthMode("signup")}
                      className="text-blue-600 underline"
                    >
                      Sign Up
                    </button>
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold mb-4">Sign Up</h2>
                  <form onSubmit={handleSignupSubmit}>
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      required
                      className="w-full mb-2 px-3 py-2 border rounded"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      required
                      className="w-full mb-2 px-3 py-2 border rounded"
                    />
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      required
                      className="w-full mb-2 px-3 py-2 border rounded"
                    />
                    <button
                      type="submit"
                      className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
                    >
                      Sign Up
                    </button>
                  </form>
                  <p className="mt-4 text-sm text-center">
                    Already have an account?{" "}
                    <button
                      onClick={() => setAuthMode("login")}
                      className="text-blue-600 underline"
                    >
                      Login
                    </button>
                  </p>
                </>
              )}

              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    setShowAuthOptions(false);
                    setAuthMode("login");
                  }}
                  className="text-gray-500 text-sm underline"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;
