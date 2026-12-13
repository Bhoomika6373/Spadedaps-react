import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';

const CODE = '7K9XQ';
const empty = { name: '', email: '', message: '', captcha: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (form.captcha.trim().toUpperCase() !== CODE) {
      setStatus('Incorrect verification code. Please try again.');
      return;
    }
    setStatus('Thank you! Your message has been sent.');
    setForm(empty);
  };

  return (
    <>
      <PageHero title="Get In Touch" subtitle="Questions, feedback, or a bit of both — we'd love to hear from you." />
      <main>
        <div className="contact-wrap">
          <div className="contact-info fade-up">
            <h2>Contact Details</h2>
            <p>Reach out for order support, collaborations, or anything else on your mind.</p>
            <address>
              123 Fashion Avenue, Kharar, Punjab, India<br />
              Email: contact@spadedaps.com<br />
              Phone: +91 98765 43210
            </address>
            <div className="socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Pinterest">PT</a>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={onSubmit}>
              <fieldset>
                <legend>Your Details</legend>
                <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={onChange} required />
                <input type="email" name="email" placeholder="Email Address" value={form.email} onChange={onChange} required />
                <textarea name="message" placeholder="Write your message..." value={form.message} onChange={onChange} required />
              </fieldset>

              <fieldset>
                <legend>Verification</legend>
                <div className="captcha-box">
                  <p className="captcha-code">
                    {CODE.split('').map((c, i) => <span key={i}>{c}</span>)}
                  </p>
                </div>
                <input type="text" name="captcha" placeholder="Enter the code above" value={form.captcha} onChange={onChange} required />
              </fieldset>

              <button type="submit" className="btn-submit">Send Message</button>
              {status && <p style={{ marginTop: 12 }}>{status}</p>}
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
