import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getCurrentUser, getPosts, addPost, updatePost, deletePost } from "../services/authService";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const [editingPost, setEditingPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    
    setUser(currentUser);
    setPosts(getPosts());
  }, [navigate]);

  const handleAddPost = (e) => {
    e.preventDefault();
    
    if (!newPost.title.trim() || !newPost.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    
    try {
      const addedPost = addPost(newPost);
      setPosts([...posts, addedPost]);
      setNewPost({ title: "", content: "" });
      toast.success("Post created successfully!");
    } catch (error) {
      toast.error("Failed to create post");
    }
  };

  const handleUpdatePost = (e) => {
    e.preventDefault();
    
    if (!editingPost.title.trim() || !editingPost.content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    
    try {
      const updated = updatePost(editingPost.id, editingPost);
      setPosts(posts.map(post => post.id === editingPost.id ? updated : post));
      setEditingPost(null);
      toast.success("Post updated successfully!");
    } catch (error) {
      toast.error("Failed to update post");
    }
  };

  const handleDeletePost = (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        deletePost(postId);
        setPosts(posts.filter(post => post.id !== postId));
        toast.success("Post deleted successfully!");
      } catch (error) {
        toast.error("Failed to delete post");
      }
    }
  };

  const handleEditPost = (post) => {
    setEditingPost({ ...post });
  };

  if (!user) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Welcome Banner */}
      <div className="row mb-5">
        <div className="col">
          <div className="card bg-gradient bg-primary text-white shadow">
            <div className="card-body py-4">
              <div className="d-flex align-items-center">
                <div className="flex-grow-1">
                  <h1 className="h3 mb-2">Welcome back, {user.name}! 👋</h1>
                  <p className="mb-0 opacity-75">Manage your posts and account settings</p>
                </div>
                <div className="ms-3">
                  <div className="bg-white rounded-circle p-3">
                    <i className="bi bi-person-fill text-primary fs-3"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Add/Edit Post Form */}
        <div className="col-lg-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">
                <i className="bi bi-pencil-square me-2"></i>
                {editingPost ? "Edit Post" : "Create New Post"}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={editingPost ? handleUpdatePost : handleAddPost}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Post Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter post title"
                    value={editingPost ? editingPost.title : newPost.title}
                    onChange={(e) => editingPost 
                      ? setEditingPost({...editingPost, title: e.target.value})
                      : setNewPost({...newPost, title: e.target.value})
                    }
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-semibold">Content</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your post content here..."
                    value={editingPost ? editingPost.content : newPost.content}
                    onChange={(e) => editingPost
                      ? setEditingPost({...editingPost, content: e.target.value})
                      : setNewPost({...newPost, content: e.target.value})
                    }
                  />
                </div>
                
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-check-circle me-2"></i>
                    {editingPost ? "Update Post" : "Create Post"}
                  </button>
                  
                  {editingPost && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setEditingPost(null)}
                    >
                      <i className="bi bi-x-circle me-2"></i>
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Posts List */}
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="bi bi-journal-text me-2"></i>
                My Posts ({posts.length})
              </h5>
              <span className="badge bg-light text-dark">{posts.length} posts</span>
            </div>
            <div className="card-body">
              {posts.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-journal-x display-1 text-muted mb-3"></i>
                  <h5 className="text-muted">No posts yet</h5>
                  <p className="text-muted">Create your first post using the form on the left!</p>
                </div>
              ) : (
                <div className="list-group">
                  {posts.map((post) => (
                    <div key={post.id} className="list-group-item list-group-item-action">
                      <div className="d-flex w-100 justify-content-between align-items-start">
                        <div className="flex-grow-1 me-3">
                          <h6 className="mb-1">{post.title}</h6>
                          <p className="mb-1 text-muted">{post.content}</p>
                          <small className="text-muted">
                            Created: {new Date(post.createdAt).toLocaleDateString()}
                          </small>
                        </div>
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEditPost(post)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeletePost(post.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}