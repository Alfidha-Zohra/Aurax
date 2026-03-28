import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code } from 'lucide-react';

const Hero = () => {
  return (
    <section className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: 'var(--nav-height)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Abstract Background Glows */}
      <div className="bg-glow glow-blue" style={{ width: '500px', height: '500px', top: '-10%', left: '-10%' }} />
      <div className="bg-glow glow-purple" style={{ width: '400px', height: '400px', bottom: '10%', right: '-5%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ 
              display: 'inline-block',
              padding: '0.4rem 1rem', 
              borderRadius: '20px', 
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-secondary)',
              fontSize: '0.875rem',
              fontWeight: 500,
              marginBottom: '1.5rem',
            }}
          >
            <span style={{ color: 'var(--accent-blue)', marginRight: '8px' }}>✦</span>
            Elite Web Development & UI/UX Design
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ 
              fontSize: 'clamp(3rem, 8vw, 5rem)', 
              fontWeight: 800, 
              lineHeight: 1.1,
              letterSpacing: '-2px',
              marginBottom: '1.5rem'
            }}
          >
            Digital Experiences That <span className="text-gradient">Demand Attention</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1.125rem, 3vw, 1.35rem)',
              color: 'var(--text-secondary)',
              marginBottom: '2.5rem',
              maxWidth: '650px',
              margin: '0 auto 2.5rem auto'
            }}
          >
            Aurex helps your business grow online with beautiful websites, easy-to-use designs, and standout personal portfolios.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <a href="#services" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Explore Services <ArrowRight size={20} />
            </a>
            <a href="#process" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              How We Work <Code size={20} />
            </a>
          </motion.div>

        </div>
      </div>
      
      {/* 3D Decorative Grid or Elements could go here */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, width: '100%', height: '30vh',
        background: 'linear-gradient(to top, var(--bg-primary), transparent)',
        zIndex: 5, pointerEvents: 'none'
      }} />
    </section>
  );
};

export default Hero;
