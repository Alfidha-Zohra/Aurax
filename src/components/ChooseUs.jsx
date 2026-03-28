import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Target, Rocket, Activity, Star } from 'lucide-react';

const ChooseUs = () => {
  const reasons = [
    {
      icon: <Zap size={40} color="#3b82f6" />,
      bgGlow: "rgba(59, 130, 246, 0.15)",
      title: "Fast & Reliable",
      desc: "We make sure your website loads instantly. A lightning-fast site keeps your customers engaged and significantly boosts your Google search rankings."
    },
    {
      icon: <Shield size={40} color="#8b5cf6" />,
      bgGlow: "rgba(139, 92, 246, 0.15)",
      title: "Safe & Secure",
      desc: "Using the most modern web standards, we ensure your website and your customers' private information are completely protected against modern threats."
    },
    {
      icon: <Target size={40} color="#d946ef" />,
      bgGlow: "rgba(217, 70, 239, 0.15)",
      title: "Helps You Grow",
      desc: "Every design decision we make is completely focused on one goal: increasing your conversion rate to get you more customers, contacts, and sales."
    },
    {
      icon: <Rocket size={40} color="#3b82f6" />,
      bgGlow: "rgba(59, 130, 246, 0.15)",
      title: "Ready for the Future",
      desc: "As your ideas and your business grow over the years, the scalable architecture we build for you is ready to easily grow right alongside it."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { type: 'spring', damping: 25, stiffness: 100 } 
    }
  };

  return (
    <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Subtle Background Glows */}
      <div className="bg-glow glow-blue" style={{ width: '800px', height: '800px', top: '0', right: '-20%', opacity: 0.1 }} />
      <div className="bg-glow glow-purple" style={{ width: '600px', height: '600px', bottom: '0', left: '-10%', opacity: 0.1 }} />
      
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Top Header & Stats Banner */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem', textAlign: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'inline-block', padding: '0.4rem 1rem', borderRadius: '20px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', color: 'var(--accent-purple)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}
          >
            The Aurex Advantage
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-gradient"
            style={{ marginBottom: '1rem' }}
          >
            Why Choose Us?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subtitle"
            style={{ maxWidth: '700px', margin: '0 auto 4rem auto' }}
          >
            We don't just build websites. We partner with you to create online experiences that are easy to use, beautiful to look at, and helpful to your business.
          </motion.p>
          
          {/* Stats Bar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="stats-banner glass-panel"
          >
            <div className="stat-item">
              <Activity size={32} className="text-gradient" style={{ marginBottom: '0.5rem' }} />
              <div className="stat-number">100%</div>
              <div className="stat-label">Custom Built</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Star size={32} className="text-gradient" style={{ marginBottom: '0.5rem' }} />
              <div className="stat-number">10x</div>
              <div className="stat-label">Faster Delivery</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Shield size={32} className="text-gradient" style={{ marginBottom: '0.5rem' }} />
              <div className="stat-number">24/7</div>
              <div className="stat-label">Dedicated Support</div>
            </div>
          </motion.div>
        </div>

        {/* perfectly Balanced 2x2 Grid */}
        <motion.div 
          className="advantages-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {reasons.map((reason, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="advantage-card"
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              {/* Radial glow background effect inside the card */}
              <div className="card-ambient-glow" style={{ background: `radial-gradient(circle at top right, ${reason.bgGlow}, transparent 70%)` }}></div>
              
              <div className="advantage-icon-wrapper" style={{ background: 'rgba(255,255,255,0.03)' }}>
                {reason.icon}
              </div>
              <h3 className="advantage-title">{reason.title}</h3>
              <p className="advantage-desc">{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <style>{`
          .stats-banner {
            display: flex;
            align-items: center;
            justify-content: space-around;
            width: 100%;
            max-width: 1100px;
            padding: 3rem;
            border-radius: 24px;
            background: linear-gradient(90deg, rgba(30, 30, 30, 0.4), rgba(20, 20, 20, 0.8));
          }
          .stat-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .stat-number {
            font-size: 3rem;
            font-weight: 800;
            color: #fff;
            line-height: 1;
          }
          .stat-label {
            color: var(--text-secondary);
            font-size: 1rem;
            margin-top: 0.5rem;
            font-weight: 500;
          }
          .stat-divider {
            width: 1px;
            height: 80px;
            background: linear-gradient(to bottom, transparent, var(--glass-border), transparent);
          }

          .advantages-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 3rem;
            max-width: 1300px;
            margin: 0 auto;
          }
          
          .advantage-card {
            background: rgba(20, 20, 20, 0.6);
            border-radius: 20px;
            border: 1px solid var(--glass-border);
            padding: 3rem;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            text-align: left;
            transition: border-color 0.3s ease, box-shadow 0.3s ease;
          }
          
          .advantage-card:hover {
            border-color: rgba(139, 92, 246, 0.3);
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          }

          .card-ambient-glow {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            pointer-events: none;
            z-index: 0;
            opacity: 0.5;
            transition: opacity 0.5s ease;
          }

          .advantage-card:hover .card-ambient-glow {
            opacity: 1;
          }

          .advantage-icon-wrapper {
            position: relative;
            z-index: 1;
            width: 72px;
            height: 72px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 2rem;
            border: 1px solid rgba(255,255,255,0.05);
            box-shadow: inset 0 2px 10px rgba(255,255,255,0.02);
          }

          .advantage-title {
            position: relative;
            z-index: 1;
            font-size: 1.5rem;
            font-weight: 700;
            color: #fff;
            margin-bottom: 1rem;
            letter-spacing: -0.5px;
          }

          .advantage-desc {
            position: relative;
            z-index: 1;
            color: var(--text-secondary);
            font-size: 1.05rem;
            line-height: 1.7;
            margin: 0;
          }

          @media (max-width: 900px) {
            .stats-banner {
              flex-direction: column;
              gap: 2.5rem;
              padding: 3rem 2rem;
            }
            .stat-divider {
              width: 80%;
              height: 1px;
              background: linear-gradient(to right, transparent, var(--glass-border), transparent);
            }
            .advantages-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default ChooseUs;
