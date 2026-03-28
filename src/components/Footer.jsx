import React from 'react';
import logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo-wrapper">
              <img src={logo} alt="Aurex Logo" className="footer-logo" />
              <div className="logo-text">
                <span className="text-gradient">Aurex</span>
              </div>
            </div>
            <p className="footer-description">
              Helping your business succeed online with beautiful websites and easy-to-use digital designs.
            </p>
          </div>
          
          <div className="footer-links-container">
            <div className="footer-nav">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-list">
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">How We Work</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-social">
              <h4 className="footer-heading" id="social-heading">Connect With Us</h4>
              <div className="social-icons">
                <a href="https://instagram.com/aurex.web" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://wa.me/919944130060?text=Hi!%20I'd%20like%20to%20start%20a%20project%20with%20Aurex." target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">&copy; {new Date().getFullYear()} Aurex Digital. All rights reserved.</div>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-section {
          background: var(--bg-primary);
          padding: 6rem 0 3rem;
          border-top: 1px solid var(--glass-border);
          position: relative;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 2fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }

        .logo-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .footer-logo {
          height: 48px;
          width: 48px;
          object-fit: contain;
        }

        .logo-text {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .footer-description {
          color: var(--text-secondary);
          max-width: 320px;
          font-size: 1rem;
          line-height: 1.6;
        }

        .footer-links-container {
          display: flex;
          justify-content: flex-end;
          gap: 5rem;
        }

        .footer-heading {
          color: #fff;
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .footer-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-list a {
          color: var(--text-secondary);
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .footer-list a:hover {
          color: var(--accent-blue);
          transform: translateX(4px);
        }

        .social-icons {
          display: flex;
          gap: 1.5rem;
        }

        .social-icons a {
          color: var(--text-secondary);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .social-icons a:hover {
          color: #fff;
          transform: translateY(-3px);
        }

        .footer-bottom {
          border-top: 1px solid var(--glass-border);
          padding-top: 2.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .legal-links {
          display: flex;
          gap: 2rem;
        }

        .legal-links a:hover {
          color: #fff;
        }

        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3.5rem;
          }

          .logo-wrapper {
            justify-content: center;
          }

          .footer-description {
            margin: 0 auto;
          }

          .footer-links-container {
            justify-content: center;
            flex-direction: column;
            gap: 3.5rem;
          }

          .social-icons {
            justify-content: center;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }

          .footer-list a:hover {
            transform: none;
            color: var(--accent-blue);
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
