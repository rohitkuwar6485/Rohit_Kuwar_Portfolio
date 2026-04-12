import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    const navLinks = [
        { href: '#about', label: 'About', id: 'about' },
        { href: '#projects', label: 'Projects', id: 'projects' },
        { href: '#experience', label: 'Experience', id: 'experience' },
        { href: '#skills', label: 'Skills', id: 'skills' },
        { href: '#education', label: 'Education', id: 'education' },

    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Sirf top par hone par section clear karein
            if (window.scrollY < 50) {
                setActiveSection('');
            }
        };

        window.addEventListener('scroll', handleScroll);

        const observerOptions = {
            root: null,
            // rootMargin ko thoda adjust kiya hai taaki precise detection ho
            rootMargin: '-20% 0px -20% 0px',
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Agar user contact section par hai, toh active tab clear kar do
                    if (entry.target.id === 'contact') {
                        setActiveSection('');
                    } else {
                        setActiveSection(entry.target.id);
                    }
                }
            });
        }, observerOptions);

        // Contact section ko bhi observe karein bhale hi wo navLinks array mein na ho
        const sectionsToObserve = [...navLinks.map(l => l.id), 'contact'];

        sectionsToObserve.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            observer.disconnect();
        };
    }, []);

    const menuVariants = {
        hidden: {
            opacity: 0,
            y: -10,
            scale: 0.95,
            transition: { staggerChildren: 0.05, staggerDirection: -1 }
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 300,
                damping: 25,
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled
            ? 'py-3 bg-[#030712]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl'
            : 'py-6 bg-transparent'
            }`}>
            <nav className='container mx-auto px-6 flex items-center justify-between relative'>
                {/* Logo */}
                <motion.a
                    href='#'
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveSection('')}
                    className='text-2xl font-bold tracking-tighter hover:text-primary transition-colors text-white'
                >
                    Rohit Kuwar<span className='text-primary'>.</span>
                </motion.a>

                {/* Desktop Nav */}
                <div className='hidden md:flex items-center gap-1'>
                    <div className={`rounded-full px-2 py-1 flex items-center border border-white/10 transition-all duration-300 ${isScrolled ? 'bg-white/5 backdrop-blur-md' : 'bg-transparent'
                        }`}>
                        {navLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.href}
                                onClick={() => setActiveSection(link.id)}
                                className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 relative group ${activeSection === link.id ? 'text-primary' : 'text-zinc-400 hover:text-white'
                                    }`}
                            >
                                {link.label}
                                {activeSection === link.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Desktop CTA */}
                <div className='hidden md:block'>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                        <a href="#contact" alt="Contact">
                            <Button
                                size='sm'
                                className="rounded-full px-6 bg-primary text-primary-foreground font-medium group relative overflow-hidden transition-all shadow-lg shadow-primary/20"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Contact Me <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Button>
                        </a>
                    </motion.div>
                </div>

                {/* Mobile Toggle Button */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    className='md:hidden p-2 rounded-xl bg-white/5 border border-white/10 relative z-[110]'
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <AnimatePresence mode='wait'>
                        {isMobileMenuOpen ? (
                            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                                <X size={22} className="text-primary" />
                            </motion.div>
                        ) : (
                            <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                                <Menu size={22} className="text-white" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>

                {/* MOBILE MENU DROPDOWN */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            className='fixed top-[70px] left-5 right-5 md:hidden z-[100]'
                        >
                            <div className='flex flex-col gap-1 p-3 rounded-[2rem] bg-[#0d0d0d] border border-white/10 shadow-2xl backdrop-blur-3xl overflow-hidden'>
                                {navLinks.map((link) => (
                                    <motion.a
                                        key={link.id}
                                        variants={itemVariants}
                                        href={link.href}
                                        onClick={() => {
                                            setActiveSection(link.id);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`px-5 py-3.5 rounded-2xl text-md font-medium transition-all flex items-center justify-between ${activeSection === link.id ? 'text-primary bg-primary/10' : 'text-zinc-400 hover:bg-white/5'
                                            }`}
                                    >
                                        {link.label}
                                        {activeSection === link.id && (
                                            <motion.div layoutId="mobileBullet" className="w-1.5 h-1.5 rounded-full bg-primary" />
                                        )}
                                    </motion.a>
                                ))}

                                <motion.div variants={itemVariants} className="pt-2 mt-1 border-t border-white/5">
                                    <a
                                        href="#contact"
                                        alt="Contact"
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                        }}
                                    >
                                        <Button
                                            size='sm'
                                            className="w-full rounded-xl bg-primary text-primary-foreground py-4 font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                                        >
                                            Contact Me <ArrowRight size={16} />
                                        </Button>
                                    </a>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
};

export default Navbar;