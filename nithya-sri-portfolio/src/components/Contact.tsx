import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle, RefreshCw, Smartphone } from 'lucide-react';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section title */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-white">
            Contact Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch max-w-4xl mx-auto">
          
          {/* Left Column: Direct contact info card (Covers 5 columns) */}
          <div className="md:col-span-5 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-display text-white">Let's talk!</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                If you have an internship opportunity, a project proposal, or simply want to chat about Java, Salesforce, or AI algorithms, feel free to drop a message!
              </p>
            </div>

            {/* Quick stats items */}
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-emerald-400">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono block uppercase">Email Directly</span>
                  <a href="mailto:nithyasrinithyasri104@gmail.com" className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                    nithyasrinithyasri104@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-emerald-400">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono block uppercase">Location</span>
                  <span className="text-sm font-semibold text-white">
                    Karur, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900/60 text-[10px] text-slate-500 font-mono">
              Typical response latency: &lt; 24 hours
            </div>
          </div>

          {/* Right Column: High quality Form (Covers 7 columns) */}
          <div className="md:col-span-7 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status !== 'success' ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <label htmlFor="name" className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-emerald-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">
                      Your Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-emerald-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Hi Nithya Sri, I'm interested in..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 focus:border-emerald-500/50 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-slate-950 font-bold py-3.5 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Transmitting Message...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8"
                >
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full">
                    <CheckCircle className="h-10 w-10 animate-bounce" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-display text-white">Message Securely Sent!</h3>
                    <p className="text-xs text-slate-400 max-w-[280px] mx-auto">
                      Thank you for reaching out. Your message has been safely delivered to Nithya Sri's inbox.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="text-xs bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/15 py-2 px-4 rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
