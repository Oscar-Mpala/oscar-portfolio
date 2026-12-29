import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import { Mail, Send, Instagram, CheckCircle } from 'lucide-react';

interface ContactProps {
  siteInfo: any;
}

export default function Contact({ siteInfo }: ContactProps) {
  const form = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [referrer, setReferrer] = useState('Organic (Google/Direct)');

  useEffect(() => {
    const savedRef = sessionStorage.getItem('affiliate_ref');
    if (savedRef) {
      setReferrer(savedRef);
    }
  }, []);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    setIsSubmitting(true);

    emailjs
      .sendForm('service_kre130q', 'template_c6bk6md', form.current, 'rwuMEi1EWS0jey8s2')
      .then(
        () => {
          setIsSubmitting(false);
          setIsSubmitted(true);
          if (form.current) form.current.reset();
        },
        () => {
          setIsSubmitting(false);
          alert('Failed to send the message. Please try again.');
        }
      );
  };

  return (
    <section id="contact" className="py-20 relative scroll-mt-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Get In <span className="text-sky-600">Touch</span>
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Have a project in mind, need a quote, or want to connect about an engineering opportunity? Reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white border border-slate-200 p-8 rounded-2xl h-full shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-3">
                  Let's Connect
                </h3>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-8">
                  Message me directly on WhatsApp for the fastest response on quotes, or send an email for detailed briefs and engineering inquiries.
                </p>

                <div className="space-y-3.5">
                  <a
                    href={`mailto:${siteInfo.email}`}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-colors group"
                  >
                    <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-2xs border border-slate-200 shrink-0">
                      <Mail className="w-5 h-5 text-slate-500 group-hover:text-sky-600 transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-slate-900 font-semibold text-sm">Email</h4>
                      <p className="text-slate-500 text-sm truncate">{siteInfo.email}</p>
                    </div>
                  </a>

                  <a
                    href={siteInfo.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-colors group"
                  >
                    <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-2xs border border-slate-200 shrink-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="w-5 h-5 text-slate-500 group-hover:text-[#25D366] transition-colors"
                        aria-hidden="true"
                      >
                        <path
                          d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.3"
                          strokeLinejoin="miter"
                        />
                        <path
                          d="M17.859 16.078c-.25.703-1.438 1.344-1.984 1.422-.516.078-1.172.109-1.906-.125-.453-.141-1.031-.344-1.766-.656-3.109-1.344-5.141-4.5-5.297-4.703-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.25.625.875 2.141.953 2.297.078.156.125.344.031.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.203-.328.422-.266.703-.156.281.109 1.813.859 2.125 1.016.313.156.516.234.594.359.078.141.078.781-.172 1.484z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-semibold text-sm">WhatsApp</h4>
                      <p className="text-slate-500 text-sm">Chat directly for a quick quote</p>
                    </div>
                  </a>

                  <a
                    href={siteInfo.instagram}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-colors group"
                  >
                    <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-2xs border border-slate-200 shrink-0">
                      <Instagram className="w-5 h-5 text-slate-500 group-hover:text-[#E1306C] transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-semibold text-sm">Instagram</h4>
                      <p className="text-slate-500 text-sm">@oscarmpala.dev</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-center"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center space-y-3 py-10"
              >
                <CheckCircle className="w-14 h-14 text-sky-600 mb-2" />
                <h3 className="text-2xl font-bold text-slate-900">Message Sent</h3>
                <p className="text-slate-600 text-sm sm:text-base">
                  Thanks for reaching out—I will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-5 py-2.5 border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form ref={form} className="space-y-5" onSubmit={sendEmail}>
                <input type="hidden" name="title" value="New Portfolio Inquiry" />
                <input type="hidden" name="referrer" value={referrer} />

                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={isSubmitting}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={isSubmitting}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    disabled={isSubmitting}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-sky-500 focus:bg-white transition-colors resize-none"
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-70 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  {!isSubmitting && <Send className="w-4 h-4" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
