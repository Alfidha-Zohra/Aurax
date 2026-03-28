import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ─── EmailJS Config ──────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_76j7cgw';   // ← replace after setup
const EMAILJS_TEMPLATE_ID = 'template_bg076sq';  // ✅ correct template ID
const EMAILJS_PUBLIC_KEY = 'GbOiem_gI_ASoAkVi';   // ← replace after setup
// ─────────────────────────────────────────────────────────────────

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formState.name,
          name: formState.name,
          from_email: formState.email,
          message: formState.message,
          to_email: 'aurexgodigital@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative', paddingBottom: '8rem' }}>
      <div className="bg-glow glow-blue" style={{ width: '400px', height: '400px', top: '10%', right: '-5%', opacity: 0.1 }} />

      <div className="container">
        <div className="contact-wrapper glass-panel">

          {/* Left Side: Info */}
          <div className="contact-info">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#fff', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-1px' }}>
                Let's build <br />
                <span className="text-gradient">something great.</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 'var(--p-margin, 3rem)', maxWidth: '400px', lineHeight: 1.6 }}>
                Have an idea, a project, or just want to say hi? Drop us a line and we'll get back to you within 24 hours.
              </p>

              <div className="contact-methods">
                <div className="method-item">
                  <div className="method-icon"><Mail size={20} /></div>
                  <div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Email Us</div>
                    <a href="mailto:aurexgodigital@gmail.com" className="method-link">aurexgodigital@gmail.com</a>
                  </div>
                </div>

                <div className="method-item" style={{ marginBottom: 0 }}>
                  <div className="method-icon" style={{ background: 'rgba(225, 48, 108, 0.12)', color: '#e1306c' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.2rem' }}>Instagram</div>
                    <a href="https://instagram.com/aurex.web" target="_blank" rel="noreferrer" className="method-link">@aurex.web</a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Form */}
          <div className="contact-form-container">
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="clean-form"
            >
              <div className="input-group">
                <input
                  type="text"
                  id="name"
                  required
                  placeholder=" "
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
                <label htmlFor="name">Your Name</label>
              </div>

              <div className="input-group">
                <input
                  type="email"
                  id="email"
                  required
                  placeholder=" "
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                />
                <label htmlFor="email">Email Address</label>
              </div>

              <div className="input-group">
                <textarea
                  id="message"
                  required
                  placeholder=" "
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                ></textarea>
                <label htmlFor="message">Tell us about your project...</label>
              </div>


              {status === 'success' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#4ade80', fontWeight: 500, fontSize: '1rem' }}>
                  <CheckCircle size={22} /> Message sent! We'll get back to you within 24 hours.
                </div>
              )}
              {status === 'error' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f87171', fontWeight: 500, fontSize: '1rem' }}>
                  <AlertCircle size={22} /> Something went wrong. Please try again or email us directly.
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={status === 'loading' || status === 'success'}
                style={{ opacity: status === 'loading' || status === 'success' ? 0.7 : 1, cursor: status === 'loading' ? 'wait' : 'pointer' }}
              >
                {status === 'loading' ? (
                  <><Loader size={20} style={{ animation: 'spin 1s linear infinite' }} /> Sending...</>
                ) : status === 'success' ? (
                  <><CheckCircle size={20} /> Sent!</>
                ) : (
                  <>Send Message <ArrowRight size={20} /></>
                )}
              </button>

            </motion.form>
          </div>
        </div>

        <style>{`
          .contact-wrapper {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            border-radius: 32px;
            overflow: hidden;
            padding: 0;
            background: linear-gradient(145deg, rgba(30,30,30,0.4), rgba(15,15,15,0.9));
            border: 1px solid rgba(255,255,255,0.05);
            box-shadow: 0 40px 80px rgba(0,0,0,0.5);
          }

          .contact-info {
            padding: 5rem 4rem;
            position: relative;
          }

          .contact-info::after {
            content: '';
            position: absolute;
            top: 10%; right: 0; bottom: 10%; width: 1px;
            background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.1), transparent);
          }

          .method-item {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
          }

          .method-item > div:last-child {
            min-width: 0;
          }

          .method-icon {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: rgba(59, 130, 246, 0.1);
            color: var(--accent-blue);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .method-link {
            color: #fff;
            font-size: 1.1rem;
            font-weight: 500;
            text-decoration: none;
            transition: color 0.3s ease;
            display: block;
            word-break: break-all;
            overflow-wrap: anywhere;
          }

          .method-link:hover {
            color: var(--accent-blue);
          }

          .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 3rem;
          }

          .social-link {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid rgba(255,255,255,0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-secondary);
            transition: all 0.3s ease;
          }

          .social-link:hover {
            background: #fff;
            color: #000;
            transform: translateY(-3px);
          }

          .contact-form-container {
            padding: 5rem 4rem;
            background: rgba(0,0,0,0.2);
          }

          .clean-form {
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
          }

          .input-group {
            position: relative;
          }

          .clean-form input,
          .clean-form textarea {
            width: 100%;
            background: transparent;
            border: none;
            border-bottom: 2px solid rgba(255,255,255,0.1);
            color: #fff;
            font-size: 1.1rem;
            padding: 0.5rem 0;
            font-family: inherit;
            transition: all 0.3s ease;
          }

          .clean-form textarea {
            resize: vertical;
            min-height: 100px;
          }

          .clean-form input:focus,
          .clean-form textarea:focus {
            outline: none;
            border-bottom-color: var(--accent-blue);
          }

          .clean-form label {
            position: absolute;
            left: 0;
            top: 0.5rem;
            color: var(--text-secondary);
            font-size: 1.1rem;
            pointer-events: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }

          /* Floating Label Magic */
          .clean-form input:focus ~ label,
          .clean-form input:not(:placeholder-shown) ~ label,
          .clean-form textarea:focus ~ label,
          .clean-form textarea:not(:placeholder-shown) ~ label {
            transform: translateY(-1.5rem);
            font-size: 0.85rem;
            color: var(--accent-blue);
          }

          .submit-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 1rem;
            padding: 1.25rem 2rem;
            font-size: 1.1rem;
            margin-top: 1rem;
            border-radius: 30px;
          }

          @media (max-width: 968px) {
            .contact-wrapper {
              grid-template-columns: 1fr;
              border-radius: 24px;
              --p-margin: 2rem;
            }
            .contact-info::after {
              display: none;
            }
            .contact-info {
              padding: 4rem 1.5rem 2rem 1.5rem;
            }
            .contact-form-container {
              padding: 2rem 1.5rem 4rem 1.5rem;
            }
            .contact-info h2 {
              font-size: 2.5rem !important;
              line-height: 1.2 !important;
            }
            .clean-form {
              gap: 2rem;
            }
            .method-item {
              gap: 1rem;
            }
            .method-link {
              font-size: 1rem;
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Contact;
