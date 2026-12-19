import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../API/EndPoints";
import { toast } from "react-hot-toast";
import { FiImage, FiSend, FiType } from "react-icons/fi";
import BlogImage from "../components/BlogImage";

const CreateBlog = () => {
  const [blogData, setBlogData] = useState({
    title: "",
    dsc: "",
    img: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setBlogData({ ...blogData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`/blog/create-blogs`, blogData);
      if (res.status === 200 || res.status === 201) {
        toast.success("Blog created successfully!");
        setTimeout(() => navigate("/"), 1000);
      } else {
        throw new Error("Unexpected response");
      }
    } catch (error) {
      console.error("Error creating blog:", error);
      setError("Failed to create the blog. Please try again.");
      toast.error("Error creating blog.");
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <div className="page-head">
        <h1 className="page-title">Create new blog</h1>
        <p className="muted">Share your thoughts, and see a live preview as you type.</p>
      </div>

      <div className="create-layout">
        <form className="card create-blog-form" onSubmit={handleSubmit}>
          {error && <p className="error">{error}</p>}
          <label className="field">
            <span>Title</span>
            <div className="input-wrap">
              <FiType />
              <input
                type="text"
                name="title"
                placeholder="Blog Title"
                value={blogData.title}
                onChange={handleChange}
                required
              />
            </div>
          </label>
          <label className="field">
            <span>Description</span>
            <textarea
              name="dsc"
              placeholder="Blog Description"
              value={blogData.dsc}
              onChange={handleChange}
              rows={7}
              required
            />
          </label>
          <label className="field">
            <span>Image URL</span>
            <div className="input-wrap">
              <FiImage />
              <input
                type="text"
                name="img"
                placeholder="https://..."
                value={blogData.img}
                onChange={handleChange}
                required
              />
            </div>
          </label>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? (
              <span className="spinner" />
            ) : (
              <>
                <FiSend /> Create Blog
              </>
            )}
          </button>
        </form>

        <aside className="preview">
          <span className="preview-label">Live preview</span>
          <article className="blog-card">
            <div className="blog-img-wrap">
              <BlogImage src={blogData.img} alt={blogData.title} className="blog-img" />
            </div>
            <div className="blog-content">
              <h2 className="blog-title">{blogData.title || "Your blog title"}</h2>
              <p className="blog-description">
                {blogData.dsc || "Your description will appear here as you type…"}
              </p>
            </div>
          </article>
        </aside>
      </div>
    </div>
  );
};

export default CreateBlog;
