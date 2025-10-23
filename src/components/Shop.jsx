import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/s1.webp';
import img2 from '../assets/images/s2.webp';
import img3 from '../assets/images/d1.webp';
import img4 from '../assets/images/d3.webp';
import img5 from '../assets/images/s5.webp';
import img6 from '../assets/images/s6.webp';
import img7 from '../assets/images/s7.webp';
import img8 from '../assets/images/s8.webp';
import img9 from '../assets/images/s9.webp';
import img10 from '../assets/images/s10.webp';
import img11 from '../assets/images/s11.webp';
import img12 from '../assets/images/s12.webp';
import img13 from '../assets/images/s13.webp';
import img14 from '../assets/images/s14.webp';
import img15 from '../assets/images/s15.webp';
import img16 from '../assets/images/s16.webp';
import img17 from '../assets/images/s17.webp';

function Shop() {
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

  




    <section className="product-detail-section py-5">
      <Container>
        {/* Product Info */}
        <Row className="align-items-center mb-5" data-aos="fade-up">
          

          <Col md={12}>
            <h2 className="fw-bold text-danger mb-3">Pioneer 4-Channel Amplifier</h2>
            <p className="text-light opacity-75">
              Elevate your driving experience with crystal-clear audio and powerful bass. 
              The Pioneer 4-Channel Amplifier delivers consistent sound quality, low distortion, 
              and efficient performance even at high volumes.
            </p>

           

              <Button variant="danger" className="rounded-4 px-4 mx-4">
                Add to Cart
              </Button>
              <Button variant="outline-light" className="rounded-4 px-4">
                Enquire Now
              </Button>
          </Col>
        </Row>

        {/* Related Products */}
        <Row data-aos="fade-up">
          <h3 className="fw-bold text-danger mb-4 text-center">Our Products</h3>
          {[ 
            {
              img: img1,
              name: "Globe Camera For Car",
              price: "₹7,499",
            },
            {
              img: img2,
              name: "Mini Camera For Car",
              price: "₹19,499",
            },
            {
              img: img3,
              name: "High Power Amplifier",
              price: "₹3,499",
            },
            {
              img: img4,
              name: "Crystal Clear Woofers",
              price: "₹5,499",
            }, {
              img: img5,
              name: "Blaupunkt DVR BP2",
              price: "₹6,499",
            }, {
              img: img6,
              name: "Blaupunkt Tyre Inflator",
              price: "₹3,499",
            }, {
              img: img7,
              name: "Pioneer VREC -100CH",
              price: "₹9,499",
            }, {
              img: img8,
              name: "Rearview mirror With 5inch Display",
              price: "₹5,499",
            }, {
              img: img9,
              name: "Blaupunkt Car  Air Purifier",
              price: "₹1,499",
            }, {
              img: img10,
              name: "Onkyo R MS-25",
              price: "₹7,499",
            }, {
              img: img11,
              name: "JL Audio vx600",
              price: "₹10,499",
            }, {
              img: img12,
              name: "Digital Sound Processor",
              price: "₹8,499",
            }, {
              img: img13,
              name: "Digital Mobile Processor",
              price: "₹11,499",
            }, {
              img: img14,
              name: "Mini Tv Processor",
              price: "₹10,499",
            }, {
              img: img15,
              name: "LED Mini Tv Processor",
              price: "₹14,499",
            },
             {
              img: img16,
              name: "Car Dashboard With Outer Layer",
              price: "₹4,499",
            }, {
              img: img17,
              name: "Mini Audio setup Dashboard",
              price: "₹2,499",
            },
          ].map((prod, i) => (
            <Col md={4} sm={6} key={i}>
              <div className="row mb-2 mx-2">

              <Card className="related-card h-100">
                <img
                  src={prod.img}
                  alt='prod.name'
                  className="img-fluid mx-5"
                />
                <Card.Body>
                  <h5 className="fw-bold text-danger">{prod.name}</h5>
                  <p className="text-dark fw-semibold">{prod.price}</p>
                  <Button variant="dark" size="sm" className="rounded-4">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
                            </div>

            </Col>
          ))}
        </Row>
      </Container>
    </section>
  

     
     <section className="services-section py-5">
         <Container>
     {/* Promotional Section */}
        <Row className="align-items-center" data-aos="fade-up">
          <Col md={6}>
            <h3 className="fw-bold text-white">Feel Every Beat. Drive Every Vibe.</h3>
            <p className="text-light opacity-75 mb-4">
              Upgrade your ride with DriveBeats’ precision-tuned car audio systems.
              We blend design, acoustics, and innovation — giving you music that moves with you.
            </p>
            <a href="#shop" className="btn btn-danger rounded-4 px-4">
              Explore Products
            </a>
          </Col>
          <Col md={6} data-aos="fade-left" className="text-center mt-4 mt-md-0">
            <div className="promo-box p-4 rounded-4">
              <h4 className="fw-bold text-danger">🔥 Limited Time Offer</h4>
              <p className="text-light opacity-75">
                Get up to <strong>20% off</strong> on complete sound system installations this month!
              </p>
              <a href="#contact" className="btn btn-outline-danger rounded-4 px-4">
                Book Now
              </a>
            </div>
          </Col>
        </Row>
    </Container>
     <Row className="text-center mt-5" data-aos="fade-up">
          <Col>
            <div className="promo-banner p-4 rounded-4">
              <h4 className="fw-bold text-white">Upgrade Your Sound Today!</h4>
              <p className="text-light opacity-75">
                Get up to <span className="text-danger fw-bold">15% OFF</span> on premium installations this week.
              </p>
              <a href="#contact" className="btn btn-danger rounded-4 px-4">
                Book Now
              </a>
            </div>
          </Col>
        </Row>
    </section>
     
  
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
  
  export default Shop;
  