import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';

import image2 from "../assets/images/p1.jpg";
import image3 from "../assets/images/p2.jpg";
import image4 from "../assets/images/p3.jpg";
import image5 from "../assets/images/p4.jpg";
import image6 from "../assets/images/p5.jpg";
import image7 from "../assets/images/p6.jpg";
import image8 from "../assets/images/p7.jpg";
import image9 from "../assets/images/p8.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

 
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
<section className="mt-2 mb-2">
<h1 class="title text-black">🚴 Our Bicycle Collection</h1>

<div class="container pb-5">
  <div class="row g-4">


    <div class="col-md-3">
      <div class="card product-card">
        <img src={image2} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Mountain Bike</h5>
          <p>₹18,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

   
    <div class="col-md-3">
      <div class="card product-card">
        <img src={image3} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Road Bike</h5>
          <p>₹22,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card product-card">
        <img src={image4} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Electric Bike</h5>
          <p>₹35,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card product-card">
        <img src={image5} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Hybrid Bike</h5>
          <p>₹16,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

 
    <div class="col-md-3">
      <div class="card product-card">
        <img src={image6} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Kids Bike</h5>
          <p>₹6,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

    
    <div class="col-md-3">
      <div class="card product-card">
        <img src={image7} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>City Bike</h5>
          <p>₹14,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

  
    <div class="col-md-3">
      <div class="card product-card">
        <img src={image8} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Sports Bike</h5>
          <p>₹28,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
      </div>
    </div>

    
    <div class="col-md-3">
      <div class="card product-card">
        <img src={image9} class="card-img-top"/>
        <div class="card-body text-center">
          <h5>Adventure Bike</h5>
          <p>₹25,000</p>
          <button class="btn btn-buy">Buy Now</button>
        </div>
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

export default product;