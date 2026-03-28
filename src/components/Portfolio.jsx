import React from 'react';
import { motion } from 'framer-motion';

const Portfolio = () => {
  const projects = [
    {
      title: "FinTech Dashboard Vue",
      category: "Web Development",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      tag: "React & Node.js"
    },
    {
      title: "Lumina Coffee Shop",
      category: "Web Design",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      tag: "Next.js & Stripe"
    },
    {
      title: "UX Case Study: NeoBank",
      category: "UI/UX Design",
      img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
      tag: "Figma & Framer"
    },
    {
      title: "Student Creative Folio",
      category: "Student Portfolios",
      img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=800",
      tag: "Vanilla JS & GSAP"
    }
  ];

  return (
    <section id="portfolio" className="section" style={{ position: 'relative' }}>
      <div className="bg-glow glow-blue" style={{ width: '600px', height: '600px', top: '20%', right: '-10%', opacity: 0.3 }} />
      
      <div className="container">
        <div className="section-header" style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="section-title"
            >
              Featured <span className="text-gradient">Work</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-subtitle" style={{ marginLeft: 0 }}
            >
              A selection of our latest and greatest projects.
            </motion.p>
          </div>
          <button className="btn btn-secondary glass-panel">View All Projects</button>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="portfolio-card glass-panel"
            >
              <div className="card-image-wrapper">
                <img src={project.img} alt={project.title} className="card-image" />
                <div className="card-tag glass-panel">{project.tag}</div>
              </div>
              <div className="card-content">
                <div className="card-category text-gradient">{project.category}</div>
                <h3 className="card-title">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <style>{`
          .portfolio-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2.5rem;
            margin-top: 4rem;
          }
          .portfolio-card {
            padding: 1rem;
            border-radius: 24px;
            overflow: hidden;
            transition: transform 0.3s ease, border-color 0.3s ease;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          .portfolio-card:hover {
            transform: translateY(-8px);
            border-color: rgba(59, 130, 246, 0.4);
          }
          .portfolio-card:hover .card-image {
            transform: scale(1.05);
          }
          .card-image-wrapper {
            width: 100%;
            height: 240px;
            border-radius: 16px;
            overflow: hidden;
            position: relative;
          }
          .card-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .card-tag {
            position: absolute;
            bottom: 1rem;
            left: 1rem;
            padding: 0.4rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 500;
            background: rgba(20, 20, 20, 0.8);
          }
          .card-content {
            padding: 0 0.5rem 0.5rem 0.5rem;
          }
          .card-category {
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            letter-spacing: 1px;
            text-transform: uppercase;
          }
          .card-title {
            font-size: 1.5rem;
            font-weight: 700;
          }
        `}</style>
      </div>
    </section>
  );
};

export default Portfolio;
