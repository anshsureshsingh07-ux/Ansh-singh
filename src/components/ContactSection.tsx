import React, { useState } from 'react';
import { Check, ExternalLink, Github, Instagram, Mail, MapPin, Send, Twitter } from 'lucide-react';
import { AUTHOR_INFO } from '../data/authorData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    targetEmail: string;
    mailtoUrl: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSubmitting) return;

    setIsSubmitting(true);
    const targetEmail = AUTHOR_INFO.socials.email;
    const mailtoSubject = encodeURIComponent(subject.trim() || `Message from ${name.trim()}`);
    const mailtoBody = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    const fallbackMailto = `mailto:${targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setSubmittedData({
          targetEmail: data.targetEmail || targetEmail,
          mailtoUrl: data.mailtoUrl || fallbackMailto,
        });
      } else {
        setSubmittedData({
          targetEmail,
          mailtoUrl: fallbackMailto,
        });
      }
    } catch {
      setSubmittedData({
        targetEmail,
        mailtoUrl: fallbackMailto,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { name: 'GitHub', href: AUTHOR_INFO.socials.github, icon: Github },
    { name: 'Twitter / X', href: AUTHOR_INFO.socials.twitter, icon: Twitter },
    { name: 'Instagram', href: AUTHOR_INFO.socials.instagram, icon: Instagram },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#09090d]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Info & Verified Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">06. Contact</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
                Start a conversation.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
                For literary inquiries, publishing correspondence, or collaboration on AI and software projects, reach out directly via email or the contact form.
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${AUTHOR_INFO.socials.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#111116] border border-zinc-800/90 hover:border-violet-500/50 transition-colors"
                >
                  <Mail className="w-5 h-5 text-violet-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Email</p>
                    <p className="text-sm font-medium text-white truncate">
                      {AUTHOR_INFO.socials.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#111116] border border-zinc-800/90">
                  <MapPin className="w-5 h-5 text-violet-400 shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500">Location</p>
                    <p className="text-sm font-medium text-white">{AUTHOR_INFO.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800/80">
              <p className="text-xs text-zinc-500 mb-3">Social Channels</p>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#111116] border border-zinc-800/90 hover:border-violet-500/50 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                      <Icon className="w-4 h-4 text-violet-400" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#111116] border border-zinc-800/90 p-6 sm:p-8">
              {!submittedData ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Inquiry topic"
                      className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full px-4 py-3 rounded-lg bg-[#070709] border border-zinc-800 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-white">
                    Message Ready
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    Thank you, {name}. Your message has been prepared for{' '}
                    <span className="text-zinc-200">{submittedData.targetEmail}</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={submittedData.mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold transition-colors"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
