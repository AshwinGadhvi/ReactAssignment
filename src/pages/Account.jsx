import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getCurrentUser, updateUser } from "../services/authService";

export default function Account() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    
    setUser(currentUser);
    setForm({
      name: currentUser.name || "",
      email: currentUser.email || "",
      bio: currentUser.bio || "Tell us something about yourself..."
    });
  }, [navigate]);

  const handleUpdate = (e) => {
    e.preventDefault();
    
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    
    try {
      const updatedUser = updateUser(form);
      setUser(updatedUser);
      setIsEditing(false);
      toast.success("Profile updated successfully! 🎉");
    } catch (error) {
      toast.error("Failed to update profile");
    }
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
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-gradient bg-primary text-white py-4">
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-0">
                  <i className="bi bi-person-circle me-2"></i>
                  My Profile
                </h3>
                <button
                  className={`btn ${isEditing ? 'btn-light' : 'btn-outline-light'}`}
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <i className={`bi ${isEditing ? 'bi-x-circle' : 'bi-pencil'} me-2`}></i>
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>
            </div>
            
            <div className="card-body p-4">
              {isEditing ? (
                <form onSubmit={handleUpdate}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        value={form.email}
                        disabled
                      />
                      <div className="form-text">Email cannot be changed</div>
                    </div>
                    
                    <div className="col-12 mb-4">
                      <label className="form-label fw-semibold">Bio</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        value={form.bio}
                        onChange={(e) => setForm({ ...form, bio: e.target.value })}
                        placeholder="Tell us something about yourself..."
                      />
                    </div>
                    
                    <div className="col-12">
                      <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                        <button
                          type="button"
                          className="btn btn-outline-secondary me-2"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          <i className="bi bi-check-circle me-2"></i>
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="row">
                  <div className="col-md-4 text-center mb-4">
                    <div className="bg-primary rounded-circle p-4 d-inline-block">
                      <i className="bi bi-person-fill text-white display-4"></i>
                    </div>
                    <h5 className="mt-3">{user.name}</h5>
                    <span className="badge bg-success">Active User</span>
                  </div>
                  
                  <div className="col-md-8">
                    <div className="row mb-3">
                      <div className="col-sm-4 fw-semibold">Name:</div>
                      <div className="col-sm-8">{user.name}</div>
                    </div>
                    
                    <div className="row mb-3">
                      <div className="col-sm-4 fw-semibold">Email:</div>
                      <div className="col-sm-8">{user.email}</div>
                    </div>
                    
                    <div className="row mb-3">
                      <div className="col-sm-4 fw-semibold">Member Since:</div>
                      <div className="col-sm-8">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
                      </div>
                    </div>
                    
                    <div className="row mb-3">
                      <div className="col-sm-4 fw-semibold">Bio:</div>
                      <div className="col-sm-8">
                        <p className="text-muted">{user.bio || 'No bio provided'}</p>
                      </div>
                    </div>
                    
                    <div className="row">
                      <div className="col-sm-4 fw-semibold">Total Posts:</div>
                      <div className="col-sm-8">
                        <span className="badge bg-primary">{user.posts?.length || 0}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Stats Cards */}
              <div className="row mt-5">
                <div className="col-md-4 mb-3">
                  <div className="card bg-info bg-gradient text-white shadow-sm">
                    <div className="card-body text-center">
                      <i className="bi bi-journal-text display-6 mb-2"></i>
                      <h4>{user.posts?.length || 0}</h4>
                      <p className="mb-0">Total Posts</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="card bg-success bg-gradient text-white shadow-sm">
                    <div className="card-body text-center">
                      <i className="bi bi-calendar-check display-6 mb-2"></i>
                      <h4>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</h4>
                      <p className="mb-0">Member Since</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <div className="card bg-warning bg-gradient text-white shadow-sm">
                    <div className="card-body text-center">
                      <i className="bi bi-activity display-6 mb-2"></i>
                      <h4>Active</h4>
                      <p className="mb-0">Account Status</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}