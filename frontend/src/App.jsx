import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Trials from './pages/Trials';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import About from './pages/About';
import Careers from './pages/Careers';
import TrialDetail from './pages/TrialDetail';
import ErrorBoundary from './components/ErrorBoundary';
import DarkModeToggle from './components/DarkModeToggle';
import CapsuleLoader from './components/CapsuleLoader';
import NotificationPanel from './components/NotificationPanel';
import { Bell, Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube, ChevronDown } from 'lucide-react';

// Scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
};

// Animated page wrapper
const PageTransition = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.div>
    );
};

const Layout = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = React.useRef(null);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/' },
        { name: 'Trials', path: '/trials' },
        { name: 'Reports', path: '/reports' },
        { name: 'Analytics', path: '/analytics' },
        { name: 'About', path: '/about' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        // Close notifications on click outside
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col transition-colors duration-300">
            {/* Skip to main content link for keyboard users */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#006666] focus:text-white focus:rounded-lg focus:shadow-lg"
            >
                Skip to main content
            </a>
            {/* Top Bar - Mankind Pharma Style */}
            <div className="bg-[#006666] text-white text-sm hidden md:block">
                <div className="container mx-auto px-6 py-2.5 flex justify-between items-center">
                    <div className="flex items-center gap-8">
                        <a href="tel:+918295993664" className="flex items-center gap-2 hover:opacity-80 transition-opacity" aria-label="Call us at +91 829 599 3664">
                            <Phone size={14} />
                            <span>+91 829 599 3664</span>
                        </a>
                        <a href="mailto:infoquantaraa@gmail.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity" aria-label="Email us at infoquantaraa@gmail.com">
                            <Mail size={14} />
                            <span>infoquantaraa@gmail.com</span>
                        </a>
                    </div>
                    <div className="flex items-center gap-6">
                        <button onClick={() => document.getElementById('contact-footer')?.scrollIntoView({ behavior: 'smooth' })} className="hover:opacity-80 transition-opacity" aria-label="Scroll to contact section">Contact</button>
                        <DarkModeToggle />
                    </div>
                </div>
            </div>

            {/* Main Header - Fixed Navbar */}
            <motion.header
                className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-card/95 backdrop-blur-lg shadow-lg border-b'
                    : 'bg-card border-b'
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-6">
                    <div className="h-20 flex items-center justify-between">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-3 group" aria-label="PharmaSight home">
                            <motion.img
                                src="/logo.jpg"
                                alt="PharmaSight Logo"
                                className="w-12 h-12 object-contain"
                                loading="lazy"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            />
                            <div>
                                <span className="font-brand font-bold text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
                                    PharmaSight
                                </span>
                                <p className="text-xs text-muted-foreground -mt-0.5">Clinical Intelligence Platform</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="relative px-4 py-2.5"
                                    aria-current={isActive(link.path) ? 'page' : undefined}
                                >
                                    <motion.span
                                        className={`text-sm font-medium transition-colors ${isActive(link.path)
                                            ? 'text-[#006666]'
                                            : 'text-muted-foreground hover:text-[#006666]'
                                            }`}
                                        whileHover={{ y: -1 }}
                                    >
                                        {link.name}
                                    </motion.span>
                                    {isActive(link.path) && (
                                        <motion.div
                                            className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#006666] rounded-full"
                                            layoutId="navbar-indicator"
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}
                                </Link>
                            ))}
                        </nav>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">
                            {/* Notification Bell */}
                            <div className="relative" ref={notificationRef}>
                                <motion.button
                                    className={`p-2.5 rounded-xl hover:bg-accent transition-colors relative ${showNotifications ? 'bg-accent' : ''}`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    aria-label="Notifications"
                                    aria-expanded={showNotifications}
                                    aria-haspopup="dialog"
                                >
                                    <Bell size={20} className="text-muted-foreground" />
                                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#008080] rounded-full ring-2 ring-card animate-pulse"></span>
                                </motion.button>

                                <AnimatePresence>
                                    {showNotifications && (
                                        <NotificationPanel onClose={() => setShowNotifications(false)} />
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* CTA Button */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Link
                                    to="/trials"
                                    className="hidden md:inline-flex items-center gap-2 bg-[#006666] hover:bg-[#005555] text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-[#006666]/20"
                                >
                                    Get Started
                                </Link>
                            </motion.div>

                            {/* User Avatar */}
                            <motion.img
                                src="/logo.jpg"
                                alt="User profile"
                                className="w-10 h-10 rounded-full object-contain cursor-pointer shadow-md hover:shadow-lg transition-shadow"
                                whileHover={{ scale: 1.05 }}
                                loading="lazy"
                                role="button"
                                tabIndex={0}
                                aria-label="User menu"
                            />

                            {/* Mobile Menu Toggle */}
                            <motion.button
                                className="lg:hidden p-2 rounded-xl hover:bg-accent transition-colors"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                whileTap={{ scale: 0.95 }}
                                aria-label="Toggle mobile menu"
                                aria-expanded={mobileMenuOpen}
                            >
                                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </motion.button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    <AnimatePresence>
                        {mobileMenuOpen && (
                            <motion.nav
                                className="lg:hidden border-t py-4 space-y-1 overflow-hidden"
                                aria-label="Mobile navigation"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <Link
                                            to={link.path}
                                            className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(link.path)
                                                ? 'text-[#006666] bg-[#006666]/10'
                                                : 'text-muted-foreground hover:text-[#006666] hover:bg-[#006666]/5'
                                                }`}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                                <div className="pt-4 flex items-center gap-3 px-4">
                                    <DarkModeToggle />
                                    <Link
                                        to="/trials"
                                        className="flex-1 flex items-center justify-center gap-2 bg-[#006666] text-white px-4 py-2 rounded-xl font-semibold transition-all shadow-lg shadow-[#006666]/20"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </motion.nav>
                        )}
                    </AnimatePresence>
                </div>
            </motion.header>

            <main id="main-content" className="flex-1" role="main">
                <ErrorBoundary resetKey={location.pathname}>
                    {children}
                </ErrorBoundary>
            </main>

            {/* Footer - Mankind Pharma Inspired */}
            <footer className="bg-[#1a1a2e] text-white mt-auto" role="contentinfo">
                {/* Main Footer */}
                <div className="container mx-auto px-6 py-14">
                    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                        {/* Company Info */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-3 mb-5">
                                <img src="/logo.jpg" alt="PharmaSight" className="w-10 h-10 object-contain" loading="lazy" />
                                <span className="font-brand font-bold text-xl">PharmaSight</span>
                            </div>
                            <p className="text-sm text-white/60 leading-relaxed mb-5">
                                Advancing clinical excellence through AI-powered intelligence and comprehensive trial monitoring.
                                Your trusted partner in pharmaceutical research.
                            </p>
                            <div className="flex items-center gap-3">
                                {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                                    <motion.a
                                        key={i}
                                        href="#"
                                        className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-[#006666] transition-all duration-200"
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        aria-label={`Follow us on ${['Facebook', 'Twitter', 'LinkedIn', 'YouTube'][i]}`}
                                    >
                                        <Icon size={18} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="font-semibold text-lg mb-5">Quick Links</h4>
                            <ul className="space-y-3">
                                {['Dashboard', 'Clinical Trials', 'Risk Analysis', 'Reports', 'Analytics'].map((item) => (
                                    <li key={item}>
                                        <a href="#" className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors flex items-center gap-2">
                                            <ChevronDown size={12} className="rotate-[-90deg]" />
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="font-semibold text-lg mb-5">Company</h4>
                            <ul className="space-y-3">
                                {['About Us', 'Careers', 'News & Media', 'Partners', 'Contact'].map((item) => (
                                    <li key={item}>
                                        {item === 'Contact' ? (
                                            <button
                                                onClick={() => document.getElementById('contact-footer')?.scrollIntoView({ behavior: 'smooth' })}
                                                className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors flex items-center gap-2"
                                            >
                                                <ChevronDown size={12} className="rotate-[-90deg]" />
                                                {item}
                                            </button>
                                        ) : item === 'Careers' ? (
                                            <Link to="/careers" className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors flex items-center gap-2">
                                                <ChevronDown size={12} className="rotate-[-90deg]" />
                                                {item}
                                            </Link>
                                        ) : (
                                            <a href="#" className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors flex items-center gap-2">
                                                <ChevronDown size={12} className="rotate-[-90deg]" />
                                                {item}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div id="contact-footer">
                            <h4 className="font-semibold text-lg mb-5">Contact Us</h4>
                            <ul className="space-y-4">
                                <motion.li
                                    className="flex items-start gap-3"
                                    whileHover={{ x: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <MapPin size={18} className="text-[#00a0a0] mt-0.5 flex-shrink-0" />
                                    <span className="text-sm text-white/60">
                                        UIET, Panjab University,<br />
                                        Chandigarh
                                    </span>
                                </motion.li>
                                <li className="flex items-center gap-3">
                                    <Phone size={18} className="text-[#00a0a0] flex-shrink-0" />
                                    <a href="tel:+918295993664" className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors">
                                        +91 829 599 3664
                                    </a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail size={18} className="text-[#00a0a0] flex-shrink-0" />
                                    <a href="mailto:infoquantaraa@gmail.com" className="text-sm text-white/60 hover:text-[#00a0a0] transition-colors">
                                        infoquantaraa@gmail.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10">
                    <div className="container mx-auto px-6 py-5">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-sm text-white/50">
                                © 2026 PharmaSight. All rights reserved.
                            </p>
                            <div className="flex items-center gap-6 text-sm text-white/50">
                                <a href="#" className="hover:text-[#00a0a0] transition-colors">Privacy Policy</a>
                                <a href="#" className="hover:text-[#00a0a0] transition-colors">Terms of Service</a>
                                <a href="#" className="hover:text-[#00a0a0] transition-colors">Disclaimer</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

function AppContent() {
    const location = useLocation();
    const navigate = useNavigate();

    // Force navigation removed to allow deep linking
    // useEffect(() => {
    //     if (location.pathname !== '/') {
    //         navigate('/');
    //     }
    // }, []);

    return (
        <Layout>
            <ScrollToTop />
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={
                        <PageTransition>
                            <Dashboard />
                        </PageTransition>
                    } />
                    <Route path="/trials" element={
                        <PageTransition>
                            <Trials />
                        </PageTransition>
                    } />
                    <Route path="/trials/:id" element={
                        <PageTransition>
                            <TrialDetail />
                        </PageTransition>
                    } />
                    <Route path="/reports" element={
                        <PageTransition>
                            <Reports />
                        </PageTransition>
                    } />
                    <Route path="/analytics" element={
                        <PageTransition>
                            <Analytics />
                        </PageTransition>
                    } />
                    <Route path="/about" element={
                        <PageTransition>
                            <About />
                        </PageTransition>
                    } />
                    <Route path="/careers" element={
                        <PageTransition>
                            <Careers />
                        </PageTransition>
                    } />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AnimatePresence>
        </Layout>
    );
}

function App() {
    const [loading, setLoading] = useState(true);
    const [showContent, setShowContent] = useState(false);

    const handleLoaderComplete = () => {
        setShowContent(true);
        setTimeout(() => setLoading(false), 100);
    };

    return (
        <Router>
            <AnimatePresence>
                {loading && (
                    <CapsuleLoader onComplete={handleLoaderComplete} />
                )}
            </AnimatePresence>

            {showContent && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <AppContent />
                </motion.div>
            )}
        </Router>
    );
}

export default App;
