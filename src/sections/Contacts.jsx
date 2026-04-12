import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import emailjs from '@emailjs/browser';

const contactInfo = [
  { icon: Mail, label: "Email", value: "rohitkuwar9012@gmail.com", href: "mailto:rohitkuwar9012@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 9016282554", href: "tel:+919016282554" },
  { icon: MapPin, label: "Location", value: "DNH & DD, India", href: "#" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Contacts = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "EmailJS configuration is missing. Please check your environment variables."
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setSubmitStatus({ type: null, message: "" });
      }, 5000);

    } catch (err) {
      console.error("EmailJS error:", error);
      setSubmitStatus({
        type: "error",
        message:
          error.text || "Failed to send message. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // min-h-screen aur flex-col use kiya taaki content vertical center rahe
    <section id="contact" className="py-32 relative overflow-hidden">

      {/* Background Effect */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header - Margins kam kiye hain */}
        <div className="max-w-4xl mb-8">
          <span className="text-secondary-foreground  text-sm font-bold ttracking-wider uppercase animate-fade-in">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-3 text-white tracking-tight animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's build <span className="font-serif italic font-normal text-primary/90">something great.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            I'm currently looking for new opportunities. I'll try my best to get back to you!
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-5 gap-6 max-w-6xl"
        >
          {/* Form Card - Padding thodi kam ki hai */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-3 glass p-6 rounded-[1.5rem] border border-white/5 bg-white/[0.01] animate-fade-in animation-delay-300"
          >
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-zinc-500 ml-1">Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-900/40 rounded-xl border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all text-sm text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[12px] font-medium text-zinc-500 ml-1">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-zinc-900/40 rounded-xl border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all text-sm text-white"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[12px] font-medium text-zinc-500 ml-1">Message</label>
                <textarea
                  rows={3} // Rows kam kiye taaki vertical space bache
                  required
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-900/40 rounded-xl border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none text-sm text-white"
                />
              </div>

              <Button
                className="w-full"
                size="lg"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : (
                  <span className="flex items-center gap-2 font-semibold">
                    Send Message <Send size={14} />
                  </span>
                )}
              </Button>

              {submitStatus.type && (
                <div
                  className={`flex items-center gap-3
                     p-4 rounded-xl ${submitStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/20 text-green-400"
                      : "bg-red-500/10 border border-red-500/20 text-red-400"
                    }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <p className="text-sm">{submitStatus.message}</p>
                </div>
              )}
              
            </form>
          </motion.div>


          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4 animate-fade-in animation-delay-400">
            <motion.div
              variants={itemVariants}
              className="glass rounded-[1.5rem] p-6 border border-white/5 bg-white/[0.01]"
            >
              <h3 className="text-lg font-bold mb-4 text-white">Contact Info</h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <a key={i} href={item.href} className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-lg bg-zinc-900/50 flex items-center justify-center border border-white/5 group-hover:border-primary/50 transition-all shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-tighter text-zinc-500">{item.label}</p>
                      <p className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass rounded-[1.5rem] p-5 border border-green-500/10 bg-green-500/[0.02]"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[11px] font-bold text-green-400 uppercase tracking-widest">Available</span>
              </div>
              <p className="text-zinc-400 text-[12px]">Seeking SDE roles. Immediate joining.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contacts;