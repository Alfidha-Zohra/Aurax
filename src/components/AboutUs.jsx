import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code2, HeartHandshake } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Decor */}
      <div className="bg-glow glow-blue" style={{ width: '600px', height: '600px', top: '10%', left: '-15%', opacity: 0.15 }} />
      <div className="bg-glow glow-purple" style={{ width: '500px', height: '500px', bottom: '10%', right: '-10%', opacity: 0.1 }} />
      
      <div className="container">
        <div className="about-grid">
          
          {/* Left Side: Images & Visuals */}
          <motion.div 
            className="about-visuals"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
          >
            <div className="main-image-container glass-panel">
              <div className="image-overlay" style={{ background: 'linear-gradient(45deg, rgba(59, 130, 246, 0.4), transparent)' }}></div>
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=100" alt="Sharp development environment" />
            </div>
            
            {/* Floating Experience Badge */}
            <motion.div 
              className="experience-badge glass-panel"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="exp-number text-gradient">100%</div>
              <div className="exp-text">Client<br/>Focus</div>
            </motion.div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.2 }}
          >
            <div style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', color: 'var(--accent-blue)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
              Who We Are
            </div>
            
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
              We transform ideas into <span className="text-gradient">digital reality.</span>
            </h2>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              Aurex was founded with a single, simple mission: to help businesses grow seamlessly online. We noticed that many agencies confuse clients with technical jargon and overpromise on results. We decided to do things differently.
            </p>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '3rem' }}>
              We are a close-knit group of passionate designers and developers who genuinely care about our clients' success. When you work with us, you're not just another project file—you're a valued partner.
            </p>

            {/* Core Values */}
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon"><Users size={24} color="var(--accent-blue)" /></div>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 600 }}>Client First</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>Your goals dictate our strategies every step of the way.</p>
              </div>
              <div className="value-item">
                <div className="value-icon"><HeartHandshake size={24} color="var(--accent-purple)" /></div>
                <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 600 }}>Honest Work</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>No hidden fees, no confusing terms. Just pure transparency.</p>
              </div>
            </div>
          </motion.div>

        </div>

        <style>{`
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 6rem;
            align-items: center;
          }
          
          .about-visuals {
            position: relative;
          }
          
          .main-image-container {
            border-radius: 24px;
            overflow: hidden;
            position: relative;
            padding: 0;
            aspect-ratio: 4/5;
            box-shadow: 0 30px 60px rgba(0,0,0,0.5);
          }
          
          .main-image-container img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          
          .image-overlay {
            position: absolute;
            inset: 0;
            z-index: 10;
            mix-blend-mode: overlay;
            pointer-events: none;
          }

          .experience-badge {
            position: absolute;
            bottom: -30px;
            right: -30px;
            padding: 1.5rem 2rem;
            border-radius: 20px;
            display: flex;
            align-items: center;
            gap: 1rem;
            background: rgba(20, 20, 20, 0.85);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 20px 40px rgba(0,0,0,0.6);
            z-index: 20;
          }

          .exp-number {
            font-size: 3.5rem;
            font-weight: 800;
            line-height: 1;
            letter-spacing: -2px;
          }

          .exp-text {
            color: var(--text-secondary);
            font-size: 0.95rem;
            font-weight: 500;
            line-height: 1.3;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .values-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }

          .value-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(255,255,255,0.03);
            border: 1px solid rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1rem;
            box-shadow: inset 0 2px 10px rgba(255,255,255,0.02);
          }

          @media (max-width: 968px) {
            .about-grid {
              grid-template-columns: 1fr;
              gap: 4rem;
            }
            .about-visuals {
              max-width: 500px;
              margin: 0 auto;
            }
            .experience-badge {
              bottom: 20px;
              right: 20px;
              padding: 1rem 1.5rem;
            }
            .exp-number {
              font-size: 2.5rem;
            }
            .section-title {
              font-size: 2.5rem !important;
            }
          }
          @media (max-width: 600px) {
            .values-grid {
              grid-template-columns: 1fr;
            }
            .experience-badge {
              padding: 0.8rem 1rem;
              gap: 0.5rem;
              bottom: 10px;
              right: 10px;
            }
            .exp-number {
              font-size: 1.8rem;
            }
            .exp-text {
              font-size: 0.7rem;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default AboutUs;
