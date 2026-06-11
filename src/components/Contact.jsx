import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import HCaptcha from '@hcaptcha/react-hcaptcha';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!isCaptchaVerified || !captchaToken) newErrors.captcha = 'Please complete the hCaptcha verification';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCaptchaVerify = (token) => {
    console.log('hCaptcha verified with token:', token);
    setCaptchaToken(token);
    setIsCaptchaVerified(true);
    if (errors.captcha) {
      setErrors((prev) => ({ ...prev, captcha: '' }));
    }
  };

  const handleCaptchaExpire = () => {
    console.log('hCaptcha expired');
    setCaptchaToken(null);
    setIsCaptchaVerified(false);
    setErrors((prev) => ({ ...prev, captcha: 'Captcha expired, please verify again' }));
  };

  const handleCaptchaError = (err) => {
    console.error('hCaptcha error:', err);
    setCaptchaToken(null);
    setIsCaptchaVerified(false);
    setErrors((prev) => ({ ...prev, captcha: 'Captcha failed, please try again' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    
    // Here you would typically send the form data and captcha token to your backend
    const submissionData = {
      ...formData,
      captchaToken: captchaToken
    };
    
    console.log('Submitting form with data:', submissionData);
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setIsCaptchaVerified(false);
      setCaptchaToken(null);
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section">
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div
          className="reveal-on-scroll"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}
        >
          <MessageSquare size={16} /> Contact
        </div>
        <h2
          className="reveal-on-scroll delay-100"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          Get In <span className="gradient-text">Touch</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '3rem', width: '100%' }} className="contact-grid">
        {/* Info Column */}
        <div
          className="reveal-left"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}
        >
          <h3 style={{ fontSize: '1.75rem', fontWeight: 600 }}>Let's discuss a project!</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Have an exciting idea or need a dedicated engineer to augment your team? Feel free to reach out. I am always open to discussing new initiatives, creative integrations, or cloud opportunities.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', borderRadius: '50%', background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>Email Me</div>
                <a href="mailto:director@techproxima.com" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>director@techproxima.com</a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', borderRadius: '50%', background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
                <MessageSquare size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>Call Me</div>
                <a href="tel:+971544661641" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>+971 544661641</a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.75rem', borderRadius: '50%', background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>Location</div>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Dubai, UAE</span>
              </div>
            </div>

            {/* Small Embedded Map */}
            <div style={{ 
              borderRadius: '12px', 
              overflow: 'hidden', 
              border: '1px solid var(--border-color)',
              position: 'relative',
              height: '200px',
              marginTop: '0.5rem'
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.68726607204!2d54.947505390625!3d25.07628642024179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sin!4v1645123456789!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sheik Salim Location"
              ></iframe>
              
              {/* Small Red Map Pointer */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -100%)',
                  zIndex: 10,
                  pointerEvents: 'none'
                }}
              >
                <div
                  style={{
                    width: '20px',
                    height: '28px',
                    background: '#dc2626',
                    borderRadius: '50% 50% 50% 0',
                    transform: 'rotate(-45deg)',
                    position: 'relative',
                    boxShadow: '0 2px 4px rgba(220, 38, 38, 0.4)'
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%) rotate(45deg)',
                      width: '8px',
                      height: '8px',
                      background: 'white',
                      borderRadius: '50%'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div
          className="glass-panel reveal-right"
          style={{ padding: '2rem', textAlign: 'left' }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  background: 'var(--bg-tertiary)',
                  border: `1px solid ${errors.name ? '#ef4444' : 'var(--border-color)'}`,
                  color: 'var(--text-primary)',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
              />
              {errors.name && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertCircle size={12} /> {errors.name}
                </span>
              )}
            </div>

            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="email" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  background: 'var(--bg-tertiary)',
                  border: `1px solid ${errors.email ? '#ef4444' : 'var(--border-color)'}`,
                  color: 'var(--text-primary)',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                }}
              />
              {errors.email && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertCircle size={12} /> {errors.email}
                </span>
              )}
            </div>

            {/* Message */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="message" style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Let's build something awesome..."
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: '8px',
                  background: 'var(--bg-tertiary)',
                  border: `1px solid ${errors.message ? '#ef4444' : 'var(--border-color)'}`,
                  color: 'var(--text-primary)',
                  outline: 'none',
                  resize: 'none',
                  transition: 'border-color 0.2s',
                }}
              />
              {errors.message && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertCircle size={12} /> {errors.message}
                </span>
              )}
            </div>

            {/* hCaptcha Security Verification */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Security Verification
              </label>
              <div style={{
                padding: '1rem',
                border: `1px solid ${errors.captcha ? '#ef4444' : 'var(--border-color)'}`,
                borderRadius: '8px',
                background: 'var(--bg-secondary)',
                display: 'flex',
                justifyContent: 'center',
              }}>
                <HCaptcha
                  sitekey={import.meta.env.VITE_HCAPTCHA_SITE_KEY}
                  onVerify={handleCaptchaVerify}
                  onExpire={handleCaptchaExpire}
                  onError={handleCaptchaError}
                  theme="dark" // You can change this to "light" if needed
                />
              </div>
              {errors.captcha && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <AlertCircle size={12} /> {errors.captcha}
                </span>
              )}
            </div>

            {/* Submit Button & Status Alerts */}
            <div style={{ position: 'relative' }}>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="glow-btn"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
                <Send size={16} />
              </button>

              {status === 'success' && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: '100%',
                    marginTop: '1rem',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid #10b981',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    color: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontWeight: 500,
                    animation: 'success-alert-reveal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                  }}
                >
                  <CheckCircle size={16} />
                  Message sent successfully! Thank you.
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <style>{`        
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
export default Contact;
