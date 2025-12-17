import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("currentUser");

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient bg-primary shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <span className="material-icons me-2">account_circle</span>
          React Account Manager
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            {!user ? (
              <>
                <Link to="/login" className="nav-link btn btn-outline-light me-2">
                  <i className="bi bi-box-arrow-in-right me-1"></i> Login
                </Link>
                <Link to="/register" className="nav-link btn btn-light">
                  <i className="bi bi-person-plus me-1"></i> Register
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className="nav-link mx-2">
                  <i className="bi bi-house me-1"></i> Dashboard
                </Link>
                <Link to="/account" className="nav-link mx-2">
                  <i className="bi bi-person-circle me-1"></i> Profile
                </Link>
                <button 
                  onClick={logout} 
                  className="nav-link btn btn-outline-light ms-2"
                >
                  <i className="bi bi-box-arrow-right me-1"></i> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}