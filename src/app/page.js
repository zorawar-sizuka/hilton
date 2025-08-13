// src/app/page.js
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Sun, Droplet, BarChart3 } from 'lucide-react';
import Link from 'next/link'; 
import Image from 'next/image'; 

// --- Reusable Animated Components ---
const FeatureCard = ({ icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: delay * 0.2 }}
        viewport={{ once: true }}
        className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10"
    >
        <div className="text-green-400 mb-4">{icon}</div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-300">{description}</p>
    </motion.div>
);

// --- Main Homepage Component ---
export default function AwwwardsHomepage() {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="bg-[#0D1117] text-white font-sans">
            {/* --- Header --- */}
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? 'bg-black/50 backdrop-blur-xl border-b border-gray-800' : 'bg-transparent'}`}
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                <Link href="/" className="relative h-28 w-28"> {/* Adjust h- and w- for size */}
    <Image
        src="/images/logo1.png" // This path points to public/logo.png
        alt="Krisha.ai Logo"
        fill
        className="object-contain" // Ensures your logo fits without distortion
        priority // Helps load the logo faster
    />
</Link>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link href="#features" className="text-gray-300 hover:text-white transition-colors">विशेषताहरु</Link>
                        <Link href="#testimonial" className="text-gray-300 hover:text-white transition-colors">प्रतिक्रिया</Link>
                    </nav>
                    <button onClick={() => setMenuOpen(true)} className="md:hidden p-2">
                        <Menu size={28} />
                    </button>
                </div>
            </motion.header>

            {/* --- Mobile Menu --- */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50" onClick={() => setMenuOpen(false)}>
                        <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="absolute top-0 right-0 h-full w-full max-w-sm bg-[#161B22] p-6" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-16">
                                <span className="text-2xl font-bold">Menu</span>
                                <button onClick={() => setMenuOpen(false)}><X/></button>
                            </div>
                            <nav className="flex flex-col gap-8 text-2xl font-medium">
                                <Link href="#features" onClick={() => setMenuOpen(false)}>विशेषताहरु</Link>
                                <Link href="#testimonial" onClick={() => setMenuOpen(false)}>प्रतिक्रिया</Link>
                            </nav>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Hero Section --- */}
            <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                <video
                    src="https://videos.pexels.com/video-files/3616640/3616640-hd_1920_1080_24fps.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative z-20 px-4"
                >
                    <h1 className="text-4xl md:text-7xl font-extrabold leading-tight text-shadow-lg">
                        डिजिटल माटो, डिजिटल आत्मा
                    </h1>
                    <p className="max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-200">
                        नेपालको कृषि क्रान्तिलाई शक्ति दिनुहोस्। डाटा-संचालित अन्तरदृष्टि, तपाईंको औंलाको छेउमा।
                    </p>
                    <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link href="/dashboard1" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-4 rounded-xl shadow-lg shadow-green-500/20 transition-all">
                                ड्यासबोर्ड हेर्नुहोस्
                                <ArrowRight/>
                            </Link>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link href="/dashboard-2" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all">
                                खेतको दृश्य
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* --- Features Section --- */}
            <section id="features" className="py-24 sm:py-32 bg-[#161B22]">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold">स्पष्टता। नियन्त्रण। वृद्धि।</h2>
                        <p className="mt-4 text-gray-400">हाम्रो एआईले अनुमानलाई हटाउँछ, तपाईंलाई स्मार्ट निर्णय लिन सशक्त बनाउँछ।</p>
                    </motion.div>
                    <div className="mt-16 grid md:grid-cols-3 gap-8">
                        <FeatureCard icon={<Sun size={32} />} title="मौसम पूर्वानुमान" description="तपाईंको खेतको लागि अति-स्थानीय मौसम भविष्यवाणी।" delay={0} />
                        <FeatureCard icon={<Droplet size={32} />} title="स्मार्ट सिंचाई" description="पानी कहिले र कति दिने भनेर ठ्याक्कै जान्नुहोस्।" delay={1} />
                        <FeatureCard icon={<BarChart3 size={32} />} title="बजार विश्लेषण" description="अधिकतम नाफाको लागि आफ्नो फसल बेच्न उत्तम समय पत्ता लगाउनुहोस्।" delay={2} />
                    </div>
                </div>
            </section>

            {/* --- Testimonial Section --- */}
            <section id="testimonial" className="py-24 sm:py-32 bg-[#0D1117] text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
                        <img src="https://images.pexels.com/photos/19379895/pexels-photo-19379895/free-photo-of-a-woman-in-a-hat-and-blue-jacket-is-smiling.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Farmer Rina Thapa" width={100} height={100} className="rounded-full mx-auto mb-6 border-4 border-gray-700" />
                        <blockquote className="text-xl md:text-2xl italic text-gray-200">
                            “कृषि.ai मेरो लागि एक खेल-परिवर्तक भएको छ। मेरो फसल कहिल्यै यति स्वस्थ भएको थिएन, र मेरो नाफा पनि। यो भविष्य हो।”
                        </blockquote>
                        <p className="mt-6 font-bold text-white text-lg">रिना थापा</p>
                        <p className="text-sm text-green-400">तरकारी किसान, काभ्रे</p>
                    </motion.div>
                </div>
            </section>
            
            {/* --- Footer --- */}
            <footer className="py-8 bg-[#161B22] border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} कृषि.ai. For a better Nepal.</p>
                </div>
            </footer>
        </div>
    );
}