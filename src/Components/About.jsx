import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function About() {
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
<section class="about-section">
  <div class="container">
    
    <h2 class="text-center mb-5 fw-bold">🚴 About Our Bicycle Shop</h2>

    <div class="row align-items-center">
      <div class="col-md-4 about-text">
        <div class="info-box mb-4">
          <h3>Our Mission</h3>
          <p>
            We aim to promote a healthy and eco-friendly lifestyle by providing
            high-quality bicycles that combine performance, comfort, and style.
          </p>
        </div>

        <div class="info-box">
          <h3>Our Vision</h3>
          <p>
            To become a trusted brand in cycling by delivering innovative and
            durable bicycles for riders of all levels.
          </p>
        </div>
      </div>

  
      <div class="col-md-4 text-center about-img">
        <img src="https://images.unsplash.com/photo-1505705694340-019e1e335916"
             class="img-fluid shadow" loading="eager"/>
      </div>

      <div class="col-md-4 about-text">
        <div class="info-box mb-4">
          <h3>Why Choose Us?</h3>
          <p>
            We offer a wide range of bicycles with modern designs, affordable
            pricing, and excellent customer support.
          </p>
        </div>

        <div class="info-box">
          <h3>Our Experience</h3>
          <p>
            With years of experience, we understand the needs of cyclists and
            provide the best solutions for every journey.
          </p>
        </div>
      </div>

    </div>
  </div>

<div class="container py-5">
  <div class="row g-4">

  
    <div class="col-md-4">
      <div class="glass-box text-center">
        <h4>🚴 Quality Bikes</h4>
        <p>
          Premium bicycles built with strong materials and modern design
          for long-lasting performance.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="glass-box text-center">
        <h4>⚙ Expert Service</h4>
        <p>
          Professional maintenance and repair services to keep your bike
          in perfect condition.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="glass-box text-center">
        <h4>🌍 Eco Friendly</h4>
        <p>
          Promote a greener environment by choosing bicycles for daily travel.
        </p>
      </div>
    </div>

  </div>
</div>
<h2 class="title fw-bold">⭐ What Our Customers Say</h2>

<div class="container pb-5">
  <div class="row g-4">

 
    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" class="review-img"/>
        <h5>Arun</h5>
        <p>⭐⭐⭐⭐⭐</p>
        <p>
          Amazing quality bicycle! Smooth riding experience and strong build.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/women/44.jpg" class="review-img"/>
        <h5>Priya</h5>
        <p>⭐⭐⭐⭐⭐</p>
        <p>
          Very comfortable bike for daily use. Customer service was excellent.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/men/56.jpg" class="review-img"/>
        <h5>Rahul</h5>
        <p>⭐⭐⭐⭐</p>
        <p>
          Great value for money. Delivery was quick and packaging was safe.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/women/68.jpg" class="review-img"/>
        <h5>Anjali</h5>
        <p>⭐⭐⭐⭐⭐</p>
        <p>
          Loved the design and performance. Perfect for fitness rides.
        </p>
      </div>
    </div>


    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/men/75.jpg" class="review-img"/>
        <h5>Karthik</h5>
        <p>⭐⭐⭐⭐</p>
        <p>
          Affordable pricing and high-quality materials. Highly recommend!
        </p>
      </div>
    </div>

 
    <div class="col-md-4">
      <div class="review-card text-center">
        <img src="https://randomuser.me/api/portraits/women/12.jpg" class="review-img"/>
        <h5>Meena</h5>
        <p>⭐⭐⭐⭐⭐</p>
        <p>
          Easy to ride and very stylish. Best bicycle shop experience.
        </p>
      </div>
    </div>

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

export default About;