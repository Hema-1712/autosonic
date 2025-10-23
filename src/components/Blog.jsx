import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Wrench, Radio, Speaker, Settings, Shield, Truck } from 'lucide-react';
import { Award, Headphones, Star, Users } from 'lucide-react';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const services = [
    {
      icon: <Radio size={40} color="#ff3333" />,
      title: 'Audio System Installation',
      desc: 'From entry-level to high-end audio systems, we ensure perfect integration and clean sound setup for every vehicle.',
    },
    {
      icon: <Speaker size={40} color="#ff3333" />,
      title: 'Subwoofer & Amplifier Setup',
      desc: 'Get deep, distortion-free bass with expertly tuned subwoofers and amps matched to your car’s acoustics.',
    },
    {
      icon: <Settings size={40} color="#ff3333" />,
      title: 'DSP Sound Tuning',
      desc: 'We fine-tune your system using advanced DSP processors for true studio-quality sound while you drive.',
    },
    {
      icon: <Shield size={40} color="#ff3333" />,
      title: 'Soundproofing & Damping',
      desc: 'Reduce road noise and vibration with premium damping materials — enhancing audio clarity and comfort.',
    },
    {
      icon: <Wrench size={40} color="#ff3333" />,
      title: 'Custom Fabrication',
      desc: 'Custom enclosures, illuminated panels, and aesthetic installations that elevate your car interior look.',
    },
    {
      icon: <Truck size={40} color="#ff3333" />,
      title: 'On-Site Installation',
      desc: 'Convenient mobile installation — our experts visit your location for setup without disrupting your schedule.',
    },
  ];
 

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

  
  


  

    <section className="services-section py-5">
      <Container>
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold text-danger" data-aos="fade-up">
              Our Services
            </h2>
            <p className="text-light opacity-75" data-aos="fade-up" data-aos-delay="200">
              DriveBeats delivers more than just sound — we deliver experiences that move with you.
            </p>
          </Col>
        </Row>

        <Row className="g-4" data-aos="fade-up">
          {services.map((service, index) => (
            <Col md={4} sm={6} key={index}>
              <Card className="service-card p-4 text-center h-100">
                <div className="mb-3">{service.icon}</div>
                <h5 className="text-danger fw-bold mb-2">{service.title}</h5>
                <p className="text-dark">{service.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5 text-center" data-aos="fade-up">
          <Col>
            <h4 className="fw-bold text-white">Why Choose Autosonic?</h4>
            <p className="text-light opacity-75 mb-4">
              We use precision tools, expert installers, and trusted brands — ensuring every ride feels like a concert.
            </p>
            <Link to="/contact" className="btn btn-danger rounded-4 px-4">
              Book Your Service
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  
   


    <section className="other-section py-5">
      <Container>
        {/* Highlights Section */}
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold text-danger" data-aos="fade-up">
              Why Autosonic?
            </h2>
            <p className="text-light opacity-75" data-aos="fade-up" data-aos-delay="200">
              Experience next-level sound engineering and customer care that redefines your drive.
            </p>
          </Col>
        </Row>

        <Row className="g-4 mb-5" data-aos="fade-up">
          {[
            {
              icon: <Award size={40} color="#ff3333" />,
              title: 'Certified Experts',
              desc: 'Our technicians are certified in high-end car audio installation and DSP tuning.',
            },
            {
              icon: <Headphones size={40} color="#ff3333" />,
              title: 'Premium Brands',
              desc: 'We offer only trusted global brands like JBL, Pioneer, Sony, Alpine & Focal.',
            },
            {
              icon: <Star size={40} color="#ff3333" />,
              title: 'Unmatched Quality',
              desc: 'We use genuine components and advanced calibration tools for accurate performance.',
            },
            {
              icon: <Users size={40} color="#ff3333" />,
              title: 'Trusted by Enthusiasts',
              desc: 'Thousands of car owners trust DriveBeats for their sound upgrade journey.',
            },
          ].map((item, index) => (
            <Col md={3} sm={6} key={index}>
              <Card className="highlight-card text-center p-4 h-100">
                <div className="mb-3">{item.icon}</div>
                <h5 className="fw-bold text-danger mb-2">{item.title}</h5>
                <p className="text-dark">{item.desc}</p>
              </Card>
            </Col>
          ))}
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
  
  export default Blog;
  