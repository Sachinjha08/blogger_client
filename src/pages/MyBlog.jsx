import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../API/EndPoints";
import { toast } from "react-hot-toast";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import Modal from "../components/Modal";
import BlogImage from "../components/BlogImage";
import Reveal from "../components/Reveal";

const MyBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editBlogId, setEditBlogId] = useState(null);
  const [updatedBlog, setUpdatedBlog] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchMyBlogs = async () => {
    try {
      const response = await axios.get(`/blog/get-user-blogs`);
      setBlogs(response.data.blogs || []);
    } catch (error) {
      toast.error("Error fetching your blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  const handleEdit = (blog) => {
    setEditBlogId(blog._id);
    setUpdatedBlog({
      title: blog.title || "",
      description: blog.dsc || "",
      img: blog.img || "",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const partialUpdate = {};

    if (updatedBlog.title) partialUpdate.title = updatedBlog.title;
    if (updatedBlog.description) partialUpdate.dsc = updatedBlog.description;
    if (updatedBlog.img) partialUpdate.img = updatedBlog.img; // Ensure image is updated correctly

    try {
      await axios.put(`/blog/update-blogs/${editBlogId}`, partialUpdate);
      toast.success("Blog updated successfully!");
      fetchMyBlogs();
      setEditBlogId(null);
    } catch (error) {
      toast.error("Error updating blog");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/blog/delete-blogs/${id}`);
      toast.success("Blog deleted successfully!");
      fetchMyBlogs();
    } catch (error) {
      toast.error("Error deleting blog");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="container section">
      <div className="page-head row">
        <div>
          <h1 className="page-title">My Blogs</h1>
          <p className="muted">
            {loading ? "Loading…" : `${blogs.length} post${blogs.length === 1 ? "" : "s"} published`}
          </p>
        </div>
        <Link to="/create-blog" className="btn btn-primary">
          <FiPlus /> New blog
        </Link>
      </div>

      <div className="blogs-container">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div className="blog-card skeleton-card" key={i}>
              <div className="sk sk-img" />
              <div className="blog-content">
                <div className="sk sk-line w60" />
                <div className="sk sk-line" />
              </div>
            </div>
          ))
        ) : blogs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-emoji">✍️</div>
            <h3>You haven’t written anything yet</h3>
            <p className="muted">Your first story is just a click away.</p>
            <Link to="/create-blog" className="btn btn-primary">
              Create your first blog
            </Link>
          </div>
        ) : (
          blogs.map((blog, i) => (
            <Reveal key={blog._id} delay={(i % 3) * 90}>
              <article className="blog-card">
                <div className="blog-img-wrap">
                  <BlogImage src={blog.img} alt={blog.title} className="blog-img" />
                </div>
                <div className="blog-content">
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-description">{blog.dsc}</p>
                  <div className="blog-actions between">
                    <button className="btn btn-soft btn-sm" onClick={() => handleEdit(blog)}>
                      <FiEdit2 /> Edit
                    </button>
                    <button
                      className="btn btn-danger-soft btn-sm"
                      onClick={() => setDeleteTarget(blog)}
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))
        )}
      </div>

      {editBlogId && (
        <Modal title="Edit blog" onClose={() => setEditBlogId(null)}>
          <form onSubmit={handleUpdate} className="edit-form">
            <label className="field">
              <span>Title</span>
              <input
                type="text"
                value={updatedBlog.title}
                onChange={(e) => setUpdatedBlog({ ...updatedBlog, title: e.target.value })}
                placeholder="Title"
              />
            </label>
            <label className="field">
              <span>Description</span>
              <textarea
                rows={5}
                value={updatedBlog.description}
                onChange={(e) =>
                  setUpdatedBlog({ ...updatedBlog, description: e.target.value })
                }
                placeholder="Description"
              />
            </label>
            <label className="field">
              <span>Image URL</span>
              <input
                type="text"
                value={updatedBlog.img} // Updated field name to img
                onChange={(e) => setUpdatedBlog({ ...updatedBlog, img: e.target.value })}
                placeholder="Image URL"
              />
            </label>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setEditBlogId(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Update
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteTarget && (
        <Modal title="Delete this blog?" onClose={() => setDeleteTarget(null)} size="sm">
          <p className="muted">
            “{deleteTarget.title}” will be permanently removed. This can’t be undone.
          </p>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={() => handleDelete(deleteTarget._id)}>
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default MyBlog;
