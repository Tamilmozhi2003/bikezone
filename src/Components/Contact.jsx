import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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
               
      
              <li className="nav-item mx-2 mb-2 px-2">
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
<div class="container py-5">

  <div class="row g-4 align-items-stretch">

  
    <div class="col-md-6">
      <div class="contact-form h-100">
        <h3 class="mb-4">📝 Get in Touch</h3>

        <form>
          <input class="form-control mb-3" placeholder="Full Name"/>
          <input class="form-control mb-3" placeholder="Email Address"/>
          <input class="form-control mb-3" placeholder="Phone Number"/>
          <textarea class="form-control mb-3" placeholder="Your Message"></textarea>

          <button class="btn btn-custom w-100">Send Message</button>
        </form>
      </div>
    </div>

  
    <div class="col-md-6">
      <div class="visit-card h-100">
        <h3 class="mb-4">🏬 Visit Our Store</h3>

        <p>
          Come and explore our wide range of high-quality bicycles and accessories.
           Experience test rides and expert guidance from our team.
        </p>

        <p><strong>📍 Address:</strong> Bangalore, India</p>
        <p><strong>📞 Phone:</strong> +91 9876543210</p>
        <p><strong>📧 Email:</strong> info@bicycleshop.com</p>
        <p><strong>⏰ Timing:</strong> 9:00 AM – 8:00 PM</p>

        <span style={{fontsize:"50px"}}>🚴</span>
      </div>
    </div>

  </div>


  <div class="row mt-5 g-4">

    <div class="col-md-4">
      <div class="visit-card text-center">
        <h5>⏰ Working Hours</h5>
        <p>Mon - Sat: 9AM - 8PM</p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="visit-card text-center">
        <h5>🚚 Delivery</h5>
        <p>Fast delivery across India</p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="visit-card text-center">
        <h5>🔧 Support</h5>
        <p>24/7 customer support</p>
      </div>
    </div>

  </div>

</div>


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

export default Contact;