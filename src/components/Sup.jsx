import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Accordion, Card } from 'react-bootstrap';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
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

  
  


    <section className="help-section py-5">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold text-danger" data-aos="fade-up">Help & Support</h2>
            <p className="text-light opacity-75" data-aos="fade-up" data-aos-delay="200">
              Need assistance? We're here to make your DriveBeats experience smooth and satisfying.
            </p>
          </Col>
        </Row>

        {/* Support Categories */}
        <Row className="mb-5" data-aos="fade-up">
          {[
            { title: 'Installation Support', desc: 'Guides and FAQs on setting up your car audio system.' },
            { title: 'Product Warranty', desc: 'Learn about warranty coverage and claim process.' },
            { title: 'Technical Assistance', desc: 'Get expert help for sound tuning or troubleshooting.' },
            { title: 'Order & Returns', desc: 'Manage orders, returns, or refund inquiries easily.' }
          ].map((item, i) => (
            <Col md={3} sm={6} key={i} className="mb-4">
              <Card className="support-card p-3 text-center h-100">
                <h5 className="text-danger fw-bold">{item.title}</h5>
                <p className="text-dark mb-0">{item.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>

        {/* FAQ Section */}
        <Row data-aos="fade-up">
          <Col md={8} className="mx-auto">
            <h3 className="fw-bold text-white mb-3 text-center">Frequently Asked Questions</h3>
            <Accordion defaultActiveKey="0" className="faq-accordion">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Do you offer installation services?</Accordion.Header>
                <Accordion.Body>
                  Yes, we provide professional in-house and on-site installations by certified technicians.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>Can I return or exchange a product?</Accordion.Header>
                <Accordion.Body>
                  Absolutely. Products can be returned within 7 days in original packaging.  
                  For detailed policy, visit our <span className="text-danger">Returns & Refunds</span> section.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>How long is the warranty period?</Accordion.Header>
                <Accordion.Body>
                  Warranty varies by brand, typically between 1 to 3 years. We handle all claims with the manufacturer.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>How do I contact customer support?</Accordion.Header>
                <Accordion.Body>
                  You can reach us via email at <span className="text-danger">support@drivebeats.com</span>  
                  or call <strong>+91 98765 43210</strong> (Mon–Sat, 10 AM–7 PM).
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>

        {/* Contact Support Section */}
        <Row className="mt-5 text-center" data-aos="fade-up">
          <Col>
            <h4 className="fw-bold text-white">Still Need Help?</h4>
            <p className="text-light opacity-75">
              Contact our support team for personalized guidance.
            </p>
            <a href="mailto:support@drivebeats.com" className="btn btn-danger rounded-4 px-4 mt-2">
              Email Support
            </a>
          </Col>
        </Row>
      </Container>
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
  
  export default Sup;
  