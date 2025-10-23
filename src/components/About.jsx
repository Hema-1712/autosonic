import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aboutImg from '../assets/images/a.jpg';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#E50914' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        AUTOSONIC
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
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-black d-flex align-items-center">Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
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

  
  
      <div className="about-section text-light" style={{ backgroundColor: '#0D0D0D' }}>
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6} data-aos="fade-right">
            <img 
              src={aboutImg} 
              alt="Car Audio System" 
              className="img-fluid rounded shadow-lg"
            />
          </Col>
          <Col md={6} data-aos="fade-left">
            <h2 className="fw-bold mb-3 text-danger">About Autosonic</h2>
            <p className="text-light">
              At <strong>AUTOSONIC</strong>, we believe every drive deserves perfect sound. 
              Founded with a passion for precision, we specialize in car audio customization, 
              sound tuning, and premium installation. From amplifiers and subwoofers to 
              DSP systems and speaker upgrades, our goal is simple — to turn your car into a 
              <em>concert on wheels</em>.
            </p>
            <h4 className="fw-semibold mt-4 text-white">Our Vision</h4>
            <p className="text-light">
              To redefine in-car entertainment by delivering studio-grade sound and 
              innovative acoustic experiences for every driver. We blend technology, 
              craftsmanship, and creativity to make every ride unforgettable.
            </p>
            <h4 className="fw-semibold mt-4 text-white">Our Mission</h4>
            <ul className="text-light list-unstyled">
              <li>Offer cutting-edge car audio systems and expert installations.</li>
              <li>Partner with global brands like JBL, Sony, and Pioneer.</li>
              <li>Deliver flawless sound tuning and reliable after-sales support.</li>
            </ul>
          </Col>
        </Row>

        <Row className="mt-5 text-center" data-aos="fade-up">
          <Col md={3} sm={6} className="mb-4">
            <div className="p-3 border border-dark rounded-3 bg-light shadow">
              <h3 className="text-danger fw-bold">12+</h3>
              <p className="text-dark">Years of Experience</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="p-3 border border-dark rounded-3 bg-light shadow">
              <h3 className="text-danger fw-bold">1000+</h3>
              <p className="text-dark">Installations Completed</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="p-3 border border-dark rounded-3 bg-light shadow">
              <h3 className="text-danger fw-bold">20+</h3>
              <p className="text-dark">Top Audio Brands</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-4">
            <div className="p-3 border border-dark rounded-3 bg-light shadow">
              <h3 className="text-danger fw-bold">5000+</h3>
              <p className="text-dark">Happy Customers</p>
            </div>
          </Col>
        </Row>

        <Row className="mt-5 text-center" data-aos="fade-up">
          <Col>
            <h4 className="fw-bold text-white">Experience the DriveBeats Difference</h4>
            <p className="text-light mb-0">
              Step into our studio, feel the clarity, and hear the bass — experience sound 
              the way it was meant to be: <strong className="text-danger">Powerful. Pure. Precise.</strong>
            </p>
          </Col>
        </Row>
      </Container>
    </div>
   
    
    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               AUTOSONIC
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
                            <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> Autosonic &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  