import React, { useState } from "react";

const AddPost = () => {
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // Handle file upload (image or video)
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload an image or video!");
      return;
    }
    console.log("New Post:", { caption, file });
    alert("✅ Post added successfully!");
    // You could send this to backend/API here
    setCaption("");
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-xl font-bold mb-4">➕ Add a Post</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Caption Input */}
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write a caption..."
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          rows="3"
        ></textarea>

        {/* File Upload */}
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-600
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-600
            hover:file:bg-blue-100"
        />

        {/* Preview */}
        {preview && (
          <div className="mt-4">
            {file.type.startsWith("image/") ? (
              <img
                src={preview}
                alt="preview"
                className="rounded-lg max-h-64 mx-auto"
              />
            ) : (
              <video
                controls
                className="rounded-lg max-h-64 mx-auto"
                src={preview}
              />
            )}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default AddPost;
