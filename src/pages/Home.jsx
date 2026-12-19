import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import axios from "../API/EndPoints";
import { toast } from "react-hot-toast";
import {
  FiArrowRight,
  FiMaximize2,
  FiMessageCircle,
  FiSearch,
  FiSend,
  FiThumbsDown,
  FiThumbsUp,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import Reveal from "../components/Reveal";
import BlogImage from "../components/BlogImage";
import useAuth from "../hooks/useAuth";

const timeAgo = (iso) => {
  if (!iso) return "";
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(iso).toLocaleDateString();
};

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [viewer, setViewer] = useState(null);
  const { isLogin } = useAuth();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`/blog/get-all-blogs`);
        console.log("API Response:", response.data);

        // Handle different API response structures
        if (Array.isArray(response.data)) {
          setBlogs(response.data);
        } else if (Array.isArray(response.data.blogs)) {
          setBlogs(response.data.blogs);
        } else {
          console.error("Unexpected data structure:", response.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const applyCounts = (id, res) => {
    const { likesCount, dislikesCount } = res.data || {};
    setBlogs((prev) =>
      prev.map((b) =>
        b._id === id
          ? {
              ...b,
              likes: Array(likesCount).fill(0),
              dislikes: Array(dislikesCount || 0).fill(0),
            }
          : b,
      ),
    );
  };

  const handleLike = async (id) => {
    try {
      const res = await axios.post(`/blog/${id}/like`);
      applyCounts(id, res);
    } catch (error) {
      toast.error("Failed to like post");
    }
  };

  const handleDislike = async (id) => {
    try {
      const res = await axios.post(`/blog/${id}/dislike`);
      applyCounts(id, res);
    } catch (error) {
      toast.error("Failed to dislike post");
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter(
      (b) =>
        (b.title || "").toLowerCase().includes(q) ||
        (b.dsc || "").toLowerCase().includes(q),
    );
  }, [blogs, query]);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero container">
        <span className="pill hero-pill">✨ Stories worth sharing</span>
        <h1 className="hero-title">
          Write. Share. <span className="grad-text">Inspire.</span>
        </h1>
        <p className="hero-sub">
          Discover fresh ideas from our community, react to what you love and
          join the conversation, all in one beautiful place.
        </p>
        <div className="hero-cta">
          <Link
            to={isLogin ? "/create-blog" : "/register"}
            className="btn btn-primary btn-lg"
          >
            {isLogin ? "Write a blog" : "Get started free"} <FiArrowRight />
          </Link>
          <a href="#latest" className="btn btn-ghost btn-lg">
            Browse posts
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-chip">
            <strong>{loading ? "–" : blogs.length}</strong>
            <span>Posts</span>
          </div>
          <div className="stat-chip">
            <strong>
              {loading
                ? "–"
                : blogs.reduce(
                    (n, b) => n + (Array.isArray(b.likes) ? b.likes.length : 0),
                    0,
                  )}
            </strong>
            <span>Likes</span>
          </div>
          <div className="stat-chip">
            <strong>
              {loading
                ? "–"
                : blogs.reduce(
                    (n, b) =>
                      n + (Array.isArray(b.comments) ? b.comments.length : 0),
                    0,
                  )}
            </strong>
            <span>Comments</span>
          </div>
        </div>
      </section>

      {/* ---------- Feed ---------- */}
      <section className="container section" id="latest">
        <div className="section-head">
          <div>
            <h2 className="section-title">Latest posts</h2>
            <p className="muted">Fresh from the community</p>
          </div>
          <div className="search">
            <FiSearch />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search posts…"
              aria-label="Search posts"
            />
            {query && (
              <button
                className="search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>

        <div className="blogs-container feed">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div className="blog-card skeleton-card" key={i}>
                <div className="sk sk-img" />
                <div className="blog-content">
                  <div className="sk sk-line w60" />
                  <div className="sk sk-line" />
                  <div className="sk sk-line w80" />
                </div>
              </div>
            ))
          ) : filtered.length > 0 ? (
            filtered.map((blog, i) => (
              <Reveal key={blog._id || blog.id} delay={(i % 3) * 90}>
                <article className="blog-card">
                  <TapImage
                    blog={blog}
                    onLike={() => handleLike(blog._id)}
                    onOpen={() =>
                      setViewer({ src: blog.img, title: blog.title })
                    }
                  />
                  <div className="blog-content">
                    <h2 className="blog-title">{blog.title}</h2>
                    <p className="blog-description">{blog.dsc}</p>
                    <div className="blog-actions">
                      <button
                        className="react-btn like"
                        onClick={() => handleLike(blog._id)}
                        aria-label="Like"
                      >
                        <FiThumbsUp />
                        <span>
                          {Array.isArray(blog.likes) ? blog.likes.length : 0}
                        </span>
                      </button>
                      <button
                        className="react-btn dislike"
                        onClick={() => handleDislike(blog._id)}
                        aria-label="Dislike"
                      >
                        <FiThumbsDown />
                        <span>
                          {Array.isArray(blog.dislikes)
                            ? blog.dislikes.length
                            : 0}
                        </span>
                      </button>
                    </div>
                    <CommentBox
                      blogId={blog._id}
                      initialCount={
                        Array.isArray(blog.comments) ? blog.comments.length : 0
                      }
                    />
                  </div>
                </article>
              </Reveal>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-emoji">📝</div>
              <h3>{query ? "No matching posts" : "No blogs available."}</h3>
              <p className="muted">
                {query
                  ? "Try a different keyword."
                  : "Be the first one to publish something amazing."}
              </p>
              {!query && (
                <Link
                  to={isLogin ? "/create-blog" : "/register"}
                  className="btn btn-primary"
                >
                  {isLogin ? "Create a blog" : "Join now"}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {viewer && (
        <Lightbox
          src={viewer.src}
          title={viewer.title}
          onClose={() => setViewer(null)}
        />
      )}
    </>
  );
};

/* Single tap -> open full image. Double tap -> like (with heart burst). */
const TapImage = ({ blog, onLike, onOpen }) => {
  const timer = useRef(null);
  const [burst, setBurst] = useState(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => blog.img && onOpen();

  const handleClick = () => {
    if (timer.current) {
      // second tap within the window => double tap
      clearTimeout(timer.current);
      timer.current = null;
      setBurst((n) => n + 1);
      onLike();
      return;
    }
    timer.current = setTimeout(() => {
      timer.current = null;
      open();
    }, 300);
  };

  return (
    <div
      className="blog-img-wrap tappable"
      onClick={handleClick}
      onKeyDown={(e) => e.key === "Enter" && open()}
      role="button"
      tabIndex={0}
      aria-label={`View full image of ${blog.title}. Double tap to like.`}
    >
      <BlogImage src={blog.img} alt={blog.title} className="blog-img" />
      {blog.createdAt && (
        <span className="blog-date">{timeAgo(blog.createdAt)}</span>
      )}
      <span className="expand-hint" aria-hidden="true">
        <FiMaximize2 />
      </span>
      {burst > 0 && (
        <span className="heart-burst" key={burst} aria-hidden="true">
          <FaHeart />
        </span>
      )}
    </div>
  );
};

const Lightbox = ({ src, title, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        className="icon-btn lightbox-close"
        onClick={onClose}
        aria-label="Close image"
      >
        <FiX />
      </button>
      <figure>
        <img src={src} alt={title} />
        {title && <figcaption>{title}</figcaption>}
      </figure>
    </div>,
    document.body,
  );
};

const CommentBox = ({ blogId, initialCount = 0 }) => {
  const [text, setText] = useState("");
  const [show, setShow] = useState(false);
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState([]);
  const [count, setCount] = useState(initialCount);

  const toggleShow = async () => {
    if (!show) {
      setLoading(true);
      try {
        const res = await axios.get(`/blog/${blogId}/comments`);
        const list = res?.data?.comments || [];
        setComments(list);
      } catch (error) {
        toast.error("Failed to load comments");
      } finally {
        setLoading(false);
      }
    }
    setOpened(true);
    setShow((prev) => !prev);
  };

  const handleAdd = async (e) => {
    e?.preventDefault();
    if (!text || !text.trim()) return;
    try {
      await axios.post(`/blog/${blogId}/comments`, { text });
      setText("");
      setCount((c) => c + 1);
      if (show) {
        setComments((prev) => [
          {
            text: text.trim(),
            userId: { userName: "You" },
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
      toast.success("Comment added");
    } catch (error) {
      toast.error("Failed to add comment");
    }
  };

  return (
    <div className="comment-box">
      <div className="comment-summary">
        <button className="link-btn" onClick={toggleShow}>
          <FiMessageCircle />
          {count} comments · {show ? "Hide" : "Show"}
        </button>
      </div>

      <form className="comment-input" onSubmit={handleAdd}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment"
        />
        <button
          type="submit"
          className="send-btn"
          aria-label="Post comment"
          disabled={!text.trim()}
        >
          <FiSend />
        </button>
      </form>

      <div className={`collapse ${show ? "open" : ""}`}>
        <div className="collapse-inner">
          {opened && (
            <div className="comment-list">
              {loading ? (
                <p className="muted small">Loading comments...</p>
              ) : comments.length === 0 ? (
                <p className="muted small">No comments yet.</p>
              ) : (
                comments.map((c, idx) => (
                  <CommentItem
                    key={c._id || idx}
                    comment={c}
                    blogId={blogId}
                    onDeleted={(deletedId) => {
                      setComments((prev) =>
                        prev.filter((pc) => (pc._id || "") !== deletedId),
                      );
                      setCount((n) => Math.max(0, n - 1));
                    }}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CommentItem = ({ comment, blogId, onDeleted }) => {
  const userId =
    typeof window !== "undefined" ? localStorage.getItem("userId") : null;
  const canDelete =
    !!comment._id &&
    userId &&
    (comment.userId?._id === userId || comment.userId === userId);

  const handleDelete = async () => {
    try {
      await axios.delete(`/blog/${blogId}/comments/${comment._id}`);
      if (typeof onDeleted === "function") onDeleted(comment._id);
      toast.success("Comment deleted");
    } catch (error) {
      toast.error("Failed to delete comment");
    }
  };

  const name = comment.userId?.userName || "User";

  return (
    <div className="comment-item">
      <div className="avatar">{name.charAt(0).toUpperCase()}</div>
      <div className="comment-body">
        <div className="comment-meta">
          <strong>{name}</strong>
          <span>{timeAgo(comment.createdAt)}</span>
        </div>
        <p>{comment.text}</p>
      </div>
      {canDelete && (
        <button
          className="icon-btn danger sm"
          onClick={handleDelete}
          aria-label="Delete comment"
        >
          <FiTrash2 />
        </button>
      )}
    </div>
  );
};

export default Home;
