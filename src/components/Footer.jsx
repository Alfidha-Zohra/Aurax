import React from 'react';
import logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-primary)',
      padding: '4rem 0 2rem 0',
      borderTop: '1px solid var(--glass-border)'
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', marginBottom: '3rem' }}>
          <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <img src={logo} alt="Aurex Logo" style={{ height: '44px', width: '44px', objectFit: 'contain' }} />
              <div style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-1px' }}>
                <span className="text-gradient">Aurex</span>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px', fontSize: '0.9rem' }}>
              Helping your business succeed online with beautiful websites and easy-to-use digital designs.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '3rem' }}>
            <div>
              <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1rem' }}>Company</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><a href="#about" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>About Us</a></li>
                <li><a href="#services" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Services</a></li>
                <li><a href="#process" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>How We Work</a></li>
                <li><a href="#contact" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1rem' }}>Social</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><a href="https://instagram.com/aurex.web" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>Instagram</a></li>
                <li><a href="https://wa.me/919944130060?text=Hi!%20I'd%20like%20to%20start%20a%20project%20with%20Aurex." target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', transition: 'color 0.2s' }}>WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid var(--glass-border)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem'
        }}>
          <div>&copy; {new Date().getFullYear()} Aurex Digital. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
