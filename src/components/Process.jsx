import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      num: "01",
      title: "Discovery & Planning",
      desc: "We start by listening to you. We'll hop on a call to understand your business, your goals, and exactly what your website needs to achieve.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      glow: "var(--accent-blue)"
    },
    {
      num: "02",
      title: "Custom Design",
      desc: "Based on our chat, we create beautiful, custom designs. We'll share these with you and make tweaks until you are 100% happy with how everything looks.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
      glow: "var(--accent-purple)"
    },
    {
      num: "03",
      title: "Fast Development",
      desc: "Once the design is approved, we get to work building it. We write clean, modern code to make sure your site runs perfectly on phones, tablets, and computers.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      glow: "var(--accent-blue)"
    },
    {
      num: "04",
      title: "Launch & Support",
      desc: "We test everything out, launch your new website to the world, and show you exactly how to use it. We're also here to help if you ever need future updates!",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      glow: "var(--accent-purple)"
    }
  ];

  return (
    <section id="process" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-glow glow-blue" style={{ width: '600px', height: '600px', top: '20%', left: '-10%', opacity: 0.15 }} />
      <div className="bg-glow glow-purple" style={{ width: '600px', height: '600px', bottom: '10%', right: '-10%', opacity: 0.15 }} />
      
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', color: 'var(--accent-blue)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}
          >
            How We Work
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title text-gradient"
          >
            Our Simple Process
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            We make getting a new website completely stress-free. Here is exactly what happens when you work with us.
          </motion.p>
        </div>

        <div className="process-timeline" style={{ position: 'relative' }}>
          {/* Vertical Connecting Line */}
          <div className="timeline-line"></div>

          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={i} className={`timeline-row ${!isEven ? 'timeline-row-reverse' : ''}`}>
                
                {/* Text Side */}
                <motion.div 
                  className="timeline-content"
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
                >
                  <div className="timeline-num" style={{ color: step.glow }}>{step.num}</div>
                  <h3 className="timeline-title">{step.title}</h3>
                  <p className="timeline-desc">{step.desc}</p>
                </motion.div>

                {/* Timeline Center Dot */}
                <div className="timeline-dot-container">
                  <motion.div 
                    className="timeline-dot"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, type: 'spring', delay: 0.2 }}
                  >
                    <div className="timeline-dot-inner" style={{ background: step.glow }}></div>
                  </motion.div>
                </div>

                {/* Image Side */}
                <motion.div 
                  className="timeline-image"
                  initial={{ opacity: 0, x: isEven ? 50 : -50, scale: 0.95 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, type: 'spring', bounce: 0.4, delay: 0.1 }}
                >
                  <div className="glass-panel image-card">
                    <div className="image-overlay" style={{ background: `linear-gradient(45deg, ${step.glow}40, transparent)` }}></div>
                    <img src={step.image} alt={step.title} />
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

        <style>{`
          .process-timeline {
            display: flex;
            flex-direction: column;
            gap: 6rem;
            max-width: 1280px;
            margin: 0 auto;
          }
          .timeline-line {
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0px;
            width: 2px;
            background: linear-gradient(180deg, transparent, var(--glass-border) 10%, var(--glass-border) 90%, transparent);
            transform: translateX(-50%);
            z-index: 1;
          }
          .timeline-row {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
            gap: 4rem;
            align-items: center;
            position: relative;
            z-index: 2;
          }
          .timeline-row-reverse .timeline-content {
            grid-column: 3 / 4;
            text-align: left;
          }
          .timeline-row-reverse .timeline-image {
            grid-column: 1 / 2;
            grid-row: 1;
          }
          .timeline-row-reverse .timeline-dot-container {
            grid-column: 2 / 3;
            grid-row: 1;
          }
          
          .timeline-content {
            text-align: right;
          }
          .timeline-num {
            font-size: 5rem;
            font-weight: 800;
            line-height: 1;
            opacity: 0.2;
            margin-bottom: -1rem;
            font-family: inherit;
            letter-spacing: -2px;
          }
          .timeline-title {
            font-size: 1.75rem;
            font-weight: 700;
            color: #fff;
            margin-bottom: 1rem;
            position: relative;
            z-index: 2;
          }
          .timeline-desc {
            color: var(--text-secondary);
            font-size: 1.1rem;
            line-height: 1.6;
          }

          .timeline-dot-container {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
          }
          .timeline-dot {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background: var(--bg-primary);
            border: 2px solid var(--glass-border);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 4px;
          }
          .timeline-dot-inner {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            box-shadow: 0 0 15px currentColor;
          }

          .image-card {
            border-radius: 20px;
            overflow: hidden;
            position: relative;
            padding: 0;
            aspect-ratio: 4/3;
          }
          .image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s ease;
          }
          .image-card:hover img {
            transform: scale(1.05);
          }
          .image-overlay {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 10;
            mix-blend-mode: overlay;
            pointer-events: none;
          }

          @media (max-width: 768px) {
            .timeline-line {
              left: 20px;
            }
            .timeline-row {
              grid-template-columns: 40px 1fr;
              gap: 2rem;
            }
            .timeline-row-reverse .timeline-content {
              grid-column: 2 / 3;
            }
            .timeline-row-reverse .timeline-image {
              grid-column: 2 / 3;
              grid-row: 2;
            }
            .timeline-row-reverse .timeline-dot-container {
              grid-column: 1 / 2;
              grid-row: 1;
            }
            .timeline-content {
              text-align: left;
              grid-column: 2 / 3;
            }
            .timeline-image {
              grid-column: 2 / 3;
            }
            .timeline-dot-container {
              grid-column: 1 / 2;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Process;
