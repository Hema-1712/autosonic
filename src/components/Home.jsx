import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/m1.webp';
import image2 from '../assets/images/m2.webp';
import image3 from '../assets/images/m3.webp';
import image4 from '../assets/images/m4.webp';
import ampImg from "../assets/images/d1.webp";
import subImg from "../assets/images/d4.webp";
import speakerImg from "../assets/images/d3.webp";
import dspImg from "../assets/images/d2.webp";
import image5 from '../assets/images/m5.webp';
import image6 from '../assets/images/m6.webp';
import brand1 from "../assets/images/b1.webp";
import brand2 from "../assets/images/b2.webp";
import brand3 from "../assets/images/b3.webp";
import brand4 from "../assets/images/b4.webp";
import { Radio, Star, Headphones, Shield } from "lucide-react";
function Home() {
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

  
  
      {/* Carousel */}
      <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={image1} className="d-block w-100" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src={image2} className="d-block w-100" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src={image3} className="d-block w-100" alt="Slide 3" />
          </div>
           <div className="carousel-item">
            <img src={image4} className="d-block w-100" alt="Slide 3" />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                    <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>

        </div>
      </div>
  


   
   




    <div className="home-section mt-5 mb-5">
      {/* Hero Section */}
      
        <div className="overlay"></div>
        <Container data-aos="fade-up" className="position-relative">
          <h1 className="fw-bold display-4 text-danger">AUTOSONIC</h1>
          <p className="lead text-light opacity-75 mb-4">
            Turn your drive into a concert. Experience precision-tuned car audio
            with DriveBeats.
          </p>
          <Button variant="danger" className="rounded-4 px-4">
            Explore Products
          </Button>
        </Container>


<div className="container mt-5 mb-5">
<div className="row">
  <div className="col-md-6">
    <img src={image5} alt="autosonic image" className='img-fluid' style={{borderRadius:'12px'}}/>
  </div>
   <div className="col-md-6">
    <img src={image6} alt="autosonic image" className='img-fluid' style={{borderRadius:'12px'}}/>
  </div>
</div>
</div>
      {/* Highlights */}
      <section className="py-5 bg-black text-center">
        <Container>
          <Row className="g-4">
            {[
              {
                icon: <Radio size={40} color="#ff3333" />,
                title: "Top Audio Brands",
                desc: "We bring you the best from JBL, Sony, Pioneer, and Alpine.",
              },
              {
                icon: <Star size={40} color="#ff3333" />,
                title: "5-Star Installation",
                desc: "Expert technicians ensuring flawless sound integration.",
              },
              {
                icon: <Headphones size={40} color="#ff3333" />,
                title: "Studio Sound Tuning",
                desc: "Get DSP calibration for unmatched in-car audio experience.",
              },
              {
                icon: <Shield size={40} color="#ff3333" />,
                title: "Lifetime Support",
                desc: "Enjoy post-installation tuning and free sound check-ups.",
              },
            ].map((item, index) => (
              <Col md={3} sm={6} key={index}>
                <Card className="highlight-card p-4 h-100 text-center">
                  <div className="mb-3">{item.icon}</div>
                  <h5 className="fw-bold text-danger">{item.title}</h5>
                  <p className="text-dark">{item.desc}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5" style={{ backgroundColor: "#0d0d0d" }}>
        <Container>
          <h2 className="fw-bold text-danger text-center mb-4" data-aos="fade-up">
            Featured Products
          </h2>
          <Row className="g-4" data-aos="fade-up">
            {[
              {
                img: ampImg,
                title: "High-Power Amplifiers",
                price: "₹12,499",
              },
              {
                img: subImg,
                title: "Deep Bass Subwoofers",
                price: "₹9,999",
              },
              {
                img: speakerImg,
                title: "Crystal Clear Speakers",
                price: "₹7,499",
              },
              {
                img: dspImg,
                title: "Digital Sound Processors (DSP)",
                price: "₹15,499",
              },
            ].map((product, index) => (
              <Col md={3} sm={6} key={index}>
                <Card className="product-card text-center h-100">
                  <Card.Img variant="top" src={product.img} className="rounded-top-4" />
                  <Card.Body>
                    <h6 className="fw-bold text-danger">{product.title}</h6>
                    <p className="text-dark">{product.price}</p>
                    <Button variant="danger" className="rounded-4 px-3">
                      Buy Now
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-black text-center">
        <Container data-aos="fade-up">
          <h2 className="fw-bold text-danger mb-3">Why Choose Autosonic?</h2>
          <p className="text-light opacity-75 mb-4">
            Because your car deserves more than ordinary sound — it deserves perfection.
          </p>
          <Button variant="outline-danger" className="rounded-4 px-4">
            Learn More
          </Button>
        </Container>
      </section>
    </div>
 <div className="container bg-light mt-5 mb-5">

  <Row className="text-center mb-5" data-aos="fade-up">
          <Col>
            <h2 className="fw-bold text-danger mb-4 mt-5">Our Audio Partners</h2>
            <Row className="justify-content-center align-items-center g-3">
              {[brand1, brand2, brand3, brand4].map((brand, i) => (
                <Col xs={6} sm={3} md={2} key={i}>
                  <img src={brand} alt="Brand" className="brand-logo mt-5 mb-5" />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
    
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
  
  export default Home;
  