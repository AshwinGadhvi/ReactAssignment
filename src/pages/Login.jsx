import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../services/authService";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
    
    if (!form.password) newErrors.password = "Password is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }
    
    setIsLoading(true);
    
    try {
      const user = loginUser(form.email, form.password);
      
      if (user) {
        toast.success("🎉 Welcome back! Login successful.");
        navigate("/dashboard");
      } else {
        toast.error("Invalid credentials. Please try again.");
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-lg border-0 col-md-5 col-lg-4">
        <div className="card-header bg-success text-white text-center py-4">
          <h3 className="mb-0">
            <i className="bi bi-box-arrow-in-right me-2"></i>
            Welcome Back
          </h3>
          <p className="text-light mb-0 opacity-75">Sign in to your account</p>
        </div>
        <div className="card-body p-4">
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                disabled={isLoading}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
            
            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                disabled={isLoading}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              <div className="form-text">
                <Link to="/register" className="text-decoration-none">
                  Forgot password?
                </Link>
              </div>
            </div>
            
            <button 
              className="btn btn-success btn-lg w-100 mb-3" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Signing In...
                </>
              ) : (
                <>
                  <i className="bi bi-lock me-2"></i> Sign In
                </>
              )}
            </button>
            
            <div className="text-center">
              <p className="mb-0">
                Don't have an account?{" "}
                <Link to="/register" className="text-decoration-none fw-semibold">
                  Create Account
                </Link>
              </p>
            </div>
            
            <div className="text-center mt-3">
              <Link to="/register" className="btn btn-outline-primary w-100">
                <i className="bi bi-person-plus me-2"></i> New User? Register Here
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}