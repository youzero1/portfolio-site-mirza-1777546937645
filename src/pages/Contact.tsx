import { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import Button from '@/components/ui/Button';
import { ContactForm } from '@/types/index';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.heroSection}>
        <SectionTitle
          label="Contact"
          title="Let's Work Together"
          subtitle="Have a project or opportunity? Drop me a message and I'll get back to you within 24 hours."
        />
      </div>

      <div className={styles.container}>
        <div className={styles.info}>
          <h3 className={styles.infoTitle}>Get in touch</h3>
          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}><Mail size={20} /></div>
              <div>
                <p className={styles.infoLabel}>Email</p>
                <p className={styles.infoValue}>alex@example.com</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}><MapPin size={20} /></div>
              <div>
                <p className={styles.infoLabel}>Location</p>
                <p className={styles.infoValue}>San Francisco, CA</p>
              </div>
            </div>
          </div>

          <div className={styles.socialSection}>
            <p className={styles.socialLabel}>Find me on</p>
            <div className={styles.socials}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.social}>
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.social}>
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.social}>
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          {submitted ? (
            <div className={styles.success}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Message Sent!</h3>
              <p className={styles.successText}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <Button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}>
                Send Another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={6}
                  className={styles.textarea}
                />
              </div>
              <Button type="submit" size="lg" disabled={loading}>
                <Send size={18} />
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
