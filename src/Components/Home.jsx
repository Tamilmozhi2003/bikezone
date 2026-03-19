import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/home1.jpg";


function Home() {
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

      <div className="text-dark">
  <section
    className="text-center text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

      <div className="col-md-6">
  <h1 className="fw-bold text-white">
    Ride Into a Healthier Lifestyle with Premium Bicycles.
  </h1>

  <p className="mb-4 text-white fw-bold">
    Discover high-quality bicycles designed for comfort, speed, and durability.
    Perfect for city rides, adventures, and fitness journeys.
  </p>

          <Link to="/products" className="btn btn-warning px-4 py-2 fw-bold">
            Explore 
          </Link>
        </div>

      </div>
    </div>
  </section>
</div>

<div class="container py-5">
  <h2 class="text-center mb-4">Featured Bikes</h2>
  <div class="row g-4">
    <div class="col-md-4">
      <div class="card card-3d p-3">
        <h5>Mountain Bike</h5>
        <p>Perfect for rough terrain and adventure rides.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card card-3d p-3">
        <h5>Road Bike</h5>
        <p>Designed for speed and smooth roads.</p>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card card-3d p-3">
        <h5>Electric Bike</h5>
        <p>Smart riding with electric power assist.</p>
      </div>
    </div>
  </div>
</div>
<section className="bg-primary">
  <div class="container text-center py-5">
  <h2 class="fw-bold">Start Your Cycling Journey Today 🚴</h2>
  <p>Find the perfect bike and ride with confidence.</p>
  <button class="btn btn-custom btn-lg">Explore Now</button>
</div>
</section>
<div class="container py-5">
  <h2 class="text-center fw-bold mb-4">Our Services</h2>

  <div class="row text-center g-4">

    <div class="col-md-3">
      <div class="card-3d p-3 bg-danger-subtle h-100">
        <h5>🔧 Repair</h5>
        <p>Professional bike repair and servicing.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card-3d p-3 bg-danger-subtle h-100">
        <h5>⚙ Custom Build</h5>
        <p>Build your dream bike with custom parts.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card-3d p-3 bg-danger-subtle h-100">
        <h5>🛒 Accessories</h5>
        <p>Helmets, lights, and more accessories.</p>
      </div>
    </div>

    <div class="col-md-3">
      <div class="card-3d p-3 bg-danger-subtle h-100">
        <h5>🚴 Test Ride</h5>
        <p>Try before you buy with free test rides.</p>
      </div>
    </div>

  </div>
</div>
<div class="container py-5">
  <h2 class="text-center fw-bold mb-5">🚴 Frequently Asked Questions</h2>

  <div class="accordion" id="faq">

 
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#q1">
          Do you provide warranty?
        </button>
      </h2>
      <div id="q1" class="accordion-collapse collapse show">
        <div class="accordion-body">
          Yes, all bicycles come with a 1-year warranty covering manufacturing defects.
        </div>
      </div>
    </div>


    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q2">
          Do you offer home delivery?
        </button>
      </h2>
      <div id="q2" class="accordion-collapse collapse">
        <div class="accordion-body">
          Yes, we provide fast and secure home delivery across all major cities.
        </div>
      </div>
    </div>


    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q3">
          Can I test ride a bicycle before buying?
        </button>
      </h2>
      <div id="q3" class="accordion-collapse collapse">
        <div class="accordion-body">
          Absolutely! Visit our store and enjoy a free test ride before making your decision.
        </div>
      </div>
    </div>


    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q4">
          Do you provide repair services?
        </button>
      </h2>
      <div id="q4" class="accordion-collapse collapse">
        <div class="accordion-body">
          Yes, we offer complete repair and maintenance services handled by experts.
        </div>
      </div>
    </div>

  
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q5">
          What types of bicycles do you sell?
        </button>
      </h2>
      <div id="q5" class="accordion-collapse collapse">
        <div class="accordion-body">
          We offer mountain bikes, road bikes, electric bikes, kids bikes, and hybrid bikes.
        </div>
      </div>
    </div>

    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q6">
          What payment methods are available?
        </button>
      </h2>
      <div id="q6" class="accordion-collapse collapse">
        <div class="accordion-body">
          We accept UPI, credit/debit cards, net banking, and cash on delivery.
        </div>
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

export default Home;