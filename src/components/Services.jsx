import React from 'react';
import { motion } from 'framer-motion';
import { Code2, MonitorSmartphone, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';

const Services = () => {
  // We removed E-Commerce and simplified the text to be friendly and easy to understand
  const servicesData = [
    {
      id: "web-dev",
      icon: <Code2 size={32} className="text-gradient" />,
      title: 'Web Development',
      subtitle: 'Built for Your Business',
      desc: 'We build beautiful, fast, and secure websites from the ground up. Whether you need a simple page to show off your business or a custom app, we make sure it works perfectly for you and your customers.',
      features: ['Custom Website Creation', 'Works Great on Mobile', 'Fast Loading Speeds', 'Easy to Update by Yourself'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      glow: 'var(--accent-blue)',
      reverse: false
    },
    {
      id: "ui-ux",
      icon: <MonitorSmartphone size={32} className="text-gradient" />,
      title: 'UI/UX Design',
      subtitle: 'Beautiful & Easy to Use',
      desc: 'We design websites and apps that not only look modern and premium, but are also incredibly simple for people to use. We put your customers first so they enjoy exploring your site.',
      features: ['Attractive Visual Designs', 'Simple Customer Navigation', 'Interactive Moving Elements', 'Clear Layout Planning'],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80',
      glow: 'var(--accent-purple)',
      reverse: true
    },
    {
      id: "portfolios",
      icon: <GraduationCap size={32} className="text-gradient" />,
      title: 'Student Portfolios',
      subtitle: 'Stand Out From The Crowd',
      desc: 'We help ambitious students create stunning personal websites to show off their hard work. Impress your future employers and land your dream job with a portfolio that looks incredibly professional.',
      features: ['Unique Personal Branding', 'Resume Display & Downloads', 'Project Showcases', 'Eye-Catching Animations'],
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      glow: 'var(--accent-blue)',
      reverse: false
    }
  ];

  return (
    <section id="services" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-glow glow-blue" style={{ width: '800px', height: '800px', top: '20%', right: '-20%', opacity: 0.2 }} />
      <div className="bg-glow glow-purple" style={{ width: '600px', height: '600px', bottom: '10%', left: '-10%', opacity: 0.15 }} />
      
      <div className="container">
        <div className="section-header" style={{ marginBottom: '6rem' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="section-title text-gradient"
          >
            What We Do
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            style={{ color: 'var(--text-secondary)' }}
          >
            We use modern tools to build online experiences that help you succeed.
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className={`service-showcase ${service.reverse ? 'reverse' : ''}`}
            >
              {/* Image Side */}
              <motion.div 
                className="service-image-container"
                initial={{ opacity: 0, x: service.reverse ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
              >
                <div className="image-wrapper">
                  <div className="image-overlay" style={{ background: `linear-gradient(45deg, ${service.glow}40, transparent)` }}></div>
                  <img src={service.image} alt={service.title} />
                </div>
              </motion.div>

              {/* Text Side */}
              <motion.div 
                className="service-content"
                initial={{ opacity: 0, x: service.reverse ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.2 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <span style={{ color: service.glow, fontSize: '1rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>
                    {service.subtitle}
                  </span>
                </div>
                
                <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#fff', marginBottom: '1.5rem', lineHeight: 1.1, letterSpacing: '-1px' }}>
                  {service.title}
                </h3>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  {service.desc}
                </p>

                <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                  {service.features.map((feat, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#e4e4e7', fontSize: '0.95rem' }}>
                      <CheckCircle2 size={18} color={service.glow} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="btn btn-secondary" style={{ 
                  borderColor: 'var(--glass-border)', 
                  padding: '1rem 2rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  Explore {service.title} <ArrowRight size={18} />
                </a>
              </motion.div>
            </div>
          ))}
        </div>

        <style>{`
          .service-showcase {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
            align-items: center;
          }
          .service-showcase.reverse {
            direction: rtl;
          }
          .service-showcase.reverse > * {
            direction: ltr;
          }
          .service-image-container {
            position: relative;
            width: 100%;
          }
          .image-wrapper {
            position: relative;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            border: 1px solid var(--glass-border);
            aspect-ratio: 4/3;
          }
          .image-wrapper img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.7s ease;
          }
          .image-wrapper:hover img {
            transform: scale(1.05);
          }
          .image-overlay {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1;
            mix-blend-mode: overlay;
            pointer-events: none;
          }
          @media (max-width: 968px) {
            .service-showcase {
              grid-template-columns: 1fr;
              gap: 3rem;
            }
            .service-showcase.reverse {
              direction: ltr;
            }
            ul {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Services;
