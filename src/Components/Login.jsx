import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function login() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
     style={{background: "linear-gradient(45deg, #d34d13ff, #ab72e0ff)"}}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
   BIKEZONE
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
                              <li className="nav-item mx-2">
                                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                              </li>
                           <li className="nav-item mx-2">
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">Bicycle</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                              </li>
                              
                               <li className="nav-item mx-2">
                                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                              </li>
              <li className="nav-item mx-2  mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
    
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
 
 <section className="py-5 mt-2 mb-2" style={{ backgroundColor: "#d4f5ff" }}>

<div className="container d-flex justify-content-center align-items-center vh-100">

<div className="card shadow-lg border-0 p-4" 
     style={{ maxWidth: "420px", width: "100%", borderRadius: "15px" }}>

{/* HEADER */}
<div className="text-center mb-4">

<h2 className="fw-bold text-primary">
<i className="bi bi-bicycle me-2"></i> BIKEZONE
</h2>

<p className="text-muted">
Login to explore and manage your bicycle journey
</p>

</div>

{/* FORM */}
<form>

{/* EMAIL */}
<div className="mb-3">
<label className="form-label">Email Address</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-envelope"></i>
</span>

<input type="email" className="form-control" placeholder="Enter your email"/>
</div>
</div>

{/* PASSWORD */}
<div className="mb-3">
<label className="form-label">Password</label>

<div className="input-group">
<span className="input-group-text">
<i className="bi bi-lock"></i>
</span>

<input type="password" className="form-control" placeholder="Enter password"/>
</div>
</div>

{/* OPTIONS */}
<div className="d-flex justify-content-between mb-3">

<div className="form-check">
<input className="form-check-input" type="checkbox"/>
<label className="form-check-label">Remember me</label>
</div>

<a href="#" className="text-decoration-none">Forgot?</a>

</div>

{/* LOGIN BUTTON */}
<Link to="/sign" className="btn btn-primary w-100 mb-3 fw-bold">
<i className="bi bi-bicycle me-2"></i> Ride In
</Link>

{/* SOCIAL LOGIN */}
<div className="text-center mb-3">

<p className="text-muted">or connect with</p>

<div className="d-flex justify-content-center gap-3 fs-4">

<a href="#" className="text-danger">
<i className="bi bi-google"></i>
</a>

<a href="#" className="text-primary">
<i className="bi bi-facebook"></i>
</a>

<a href="#" className="text-dark">
<i className="bi bi-github"></i>
</a>

</div>

</div>

{/* REGISTER */}
<div className="text-center">

<p className="small">
New to BikeZone?
<a href="#" className="text-decoration-none fw-bold"> Register</a>
</p>

</div>

</form>

</div>

</div>

</section>


<footer class="text-light pt-5 pb-3"  style={{ backgroundColor: 'hsla(294, 58%, 38%, 1.00)' }}>

  <div class="container">
    <div class="row g-4">

    
      <div class="col-md-4">
        <h5 class="fw-bold">🚴 BikeZone</h5>
        <p>
          Your trusted bicycle shop offering high-quality bikes, accessories,
          and professional services for every rider.
        </p>
      </div>

      
      <div class="col-md-2">
        <h6 class="fw-bold">Quick Links</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-light text-decoration-none">Home</a></li>
        <li><a href="#" class="text-light text-decoration-none">Bicycle</a></li>
          <li><a href="#" class="text-light text-decoration-none">About</a></li>
          <li><a href="#" class="text-light text-decoration-none">Contact</a></li>
        </ul>
      </div>

      
      <div class="col-md-3">
        <h6 class="fw-bold">Services</h6>
        <ul class="list-unstyled">
          <li>Bike Repair</li>
          <li>Custom Build</li>
          <li>Accessories</li>
          <li>Test Ride</li>
        </ul>
      </div>

 
      <div class="col-md-3">
        <h6 class="fw-bold">Contact Us</h6>
        <p>📍 Bangalore, India</p>
        <p>📞 +91 9876543210</p>
        <p>📧 info@bikezone.com</p>

  
        <div class="d-flex gap-3 fs-5 mt-2">
          <a href="#" class="text-light"><i class="bi bi-facebook"></i></a>
          <a href="#" class="text-light"><i class="bi bi-instagram"></i></a>
          <a href="#" class="text-light"><i class="bi bi-twitter"></i></a>
        </div>
      </div>

    </div>

    <hr class="border-light mt-4"/>

    <div class="text-center">
      <p class="mb-0">© 2026 BikeZone | All Rights Reserved</p>
    </div>

  </div>

</footer>
      </>
  );
}

export default login;