import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '../components/common/Header';
import doctorImage from '../assets/img/freepik__adjust__48586.png';
import bannerImg1 from '../assets/img/banner/banner-img1.svg';
import bannerImg2 from '../assets/img/banner/banner-img2.svg';
import bannerImg3 from '../assets/img/banner/banner-img3.svg';
import headerIcon from '../assets/img/icons/header-icon.svg';
import '../styles/pages/home.css';
import logger from '../utils/logger';

const Home = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    logger.info('User clicked Book Now', null, 'Home');
    navigate('/search');
  };

  return (
    <div className="home-page">
      <Header />
      
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-title-wrapper">
                <h1 className="hero-title">
                Consult <span className="highlight">Best Doctors</span> Your 
                Nearby Location.
                </h1>

                <img src={headerIcon} alt="Header Icon" className="header-icon" /> 
            </div>
            
             
              
              
            <p className="hero-description">
              Your health, your care, your way – experience affordable and 
              trusted care with MedicWay.
            </p>
            <button className="hero-cta" onClick={handleBookNow}>
              Book Now
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="hero-visual">
            <img 
              src={doctorImage} 
              alt="Professional Doctor" 
              className="hero-doctor-image"
            />
            <img 
            src={bannerImg1} 
            alt="Regular Check-up" 
            className="banner-img banner-img-1 animate-float"
            />

            <img 
            src={bannerImg2} 
            alt="Doctor Profile" 
            className="banner-img banner-img-2 animate-float"
            style={{ animationDelay: "1s" }}
            />

            <img 
            src={bannerImg3} 
            alt="Meet Our Doctors" 
            className="banner-img banner-img-3 animate-float"
            style={{ animationDelay: "2s" }}
            />

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;