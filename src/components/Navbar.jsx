import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.svg';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Services', 'Process', 'Contact'];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100,
      transition: 'all 0.3s ease',
      background: scrolled ? 'var(--glass-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      padding: '1.25rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.04 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}
        >
          <img src={logo} alt="Aurex Logo" style={{ height: '40px', width: '40px', objectFit: 'contain' }} />
          <span className="text-gradient" style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-1px' }}>Aurex</span>
        </motion.a>

        {/* Desktop Nav */}
        <div style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            {navLinks.map((link, i) => (
              <motion.li 
                key={link}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <a href={`#${link.toLowerCase()}`} style={{ 
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                  transition: 'color 0.2s',
                }}
                onMouseOver={(e) => e.target.style.color = '#fff'}
                onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                >
                  {link}
                </a>
              </motion.li>
            ))}
            <motion.li initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
              <a href="https://wa.me/919944130060?text=Hi!%20I'd%20like%20to%20start%20a%20project%20with%20Aurex." target="_blank" rel="noreferrer" className="btn btn-primary">Start Project</a>
            </motion.li>
          </ul>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" style={{ cursor: 'pointer', zIndex: 101 }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Basic responsive layout via JS fallback for speed (ideally in CSS) */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
      
      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute', top: '100%', left: 0, width: '100%',
            background: 'var(--bg-secondary)', padding: '2rem',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center'
          }}
        >
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              {link}
            </a>
          ))}
          <a href="https://wa.me/919944130060?text=Hi!%20I'd%20like%20to%20start%20a%20project%20with%20Aurex." target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setMobileMenuOpen(false)}>Start Project</a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
