// src/app/dashboard-2/page.js
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Camera, BarChart3, Bell, Settings, CloudSun, Leaf, Droplet, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// --- Data for UI ---
const navItems = [
  { href: "/dashboard1", icon: Home, label: 'Dashboard' },
  { href: "/dashboard-2", icon: Camera, label: 'Farm View', active: true },
  { href: "/dashboard-3", icon: BarChart3, label: 'Analytics' },
  { href: "#", icon: Bell, label: 'Alerts' },
  { href: "#", icon: Settings, label: 'Settings' },
];

const farmImages = [
    { src: "/pexels/pexel1.jpg", alt: "Drone view of a lush green rice paddy" },
    { src: "/pexels/pexel2.jpg", alt: "Automated sprinkler system watering crops" },
    { src: "/pexels/pexel3.jpg", alt: "Close-up of healthy lettuce growing in a greenhouse" },
    { src: "/pexels/pexel4.jpg", alt: "Sensor monitoring a young corn stalk" },
];

const statusCards = [
  { key: "health-status", icon: Leaf, title: "बाली स्वास्थ्य", subtitle: "Crop Health", status: "उत्तम", statusColor: "text-green-500" },
  { key: "irrigation-status", icon: Droplet, title: "सिंचाई", subtitle: "Irrigation", status: "आवश्यक", statusColor: "text-blue-500" },
];

// --- Animation Variants ---
const staggerContainer = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fadeInUp = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ease: 'easeOut', duration: 0.5 } } };

// --- Reusable Navigation Components ---
const DesktopSidebarItem = ({ item }) => (
    <Link href={item.href} className={`flex items-center gap-4 p-3 rounded-lg text-base font-medium transition-colors ${item.active ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}>
        <item.icon size={22}/>
        {item.label}
    </Link>
);
const MobileBottomNavItem = ({ item }) => (
    <Link href={item.href} className={`p-2 rounded-full ${item.active ? 'bg-green-100' : ''}`}>
        <item.icon size={26} className={`${item.active ? 'text-green-600' : 'text-gray-500'}`}/>
    </Link>
);

// --- Main Page Component ---
export default function AwwwardsDashboardTwoPage() {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const userName = "Sita Sharma";
    // const userImage = "/profile/user-avatar.jpeg";
  
    return (
        <div className="bg-[#F7F8FA] min-h-screen font-sans text-gray-800 md:flex">
            
            {/* --- Mobile Menu (Slide-in) --- */}
            <AnimatePresence>
                {isMenuOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden fixed inset-0 bg-black/60 z-50" onClick={() => setMenuOpen(false)}>
                    <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="bg-white w-72 h-full p-6" onClick={(e) => e.stopPropagation()}>
                    {/* THE FIX IS HERE (Mobile Menu Logo) */}
                    <div className="flex justify-between items-center mb-10">
                        <Link href="/" className="relative h-8 w-28">
                            <Image src="/images/logo1.png" alt="Krishi.ai Logo" fill className="object-contain" priority/>
                        </Link>
                        <button onClick={() => setMenuOpen(false)}><X/></button>
                    </div>
                    <nav className="flex flex-col gap-4">{navItems.map(item => <DesktopSidebarItem key={item.label} item={item} />)}</nav>
                    </motion.aside>
                </motion.div>
                )}
            </AnimatePresence>

            {/* --- Desktop Sidebar --- */}
            <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-100 p-6">
                {/* THE FIX IS HERE (Desktop Sidebar Logo) */}
                <Link href="/" className="relative h-28 w-28 mb-10">
                    <Image src="/images/logo1.png" alt="Krishi.ai Logo" fill className="object-contain" priority/>
                </Link>
                <nav className="flex flex-col gap-4">{navItems.map(item => <DesktopSidebarItem key={item.label} item={item} />)}</nav>
                <div className="mt-auto p-4 bg-gray-100 rounded-lg flex items-center gap-4">
                    {/* <Image src={userImage} width={48} height={48} alt="User" className="rounded-full object-cover"/> */}
                    <div><p className="font-bold">{userName}</p><p className="text-sm text-gray-500">किसान</p></div>
                </div>
            </aside>

            {/* --- Main Content --- */}
            <main className="w-full p-4 sm:p-6 lg:p-8 pb-24 md:pb-8">
                {/* Header Section... (No changes here) */}
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="flex justify-between items-center">
                        <div className="md:hidden"><button onClick={() => setMenuOpen(true)} className="p-2"><Menu size={28}/></button></div>
                        <div><h1 className="text-3xl font-bold">खेतको आँखा</h1><p className="text-gray-500">Live Farm View</p></div>
                        {/* <div className="hidden md:block"><Image src={userImage} width={56} height={56} alt="User" className="rounded-full object-cover"/></div> */}
                        <div className="md:hidden"><button className="relative"><Bell size={28}/><span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span></button></div>
                    </div>
                </motion.div>
                
                {/* Image Grid & Status Cards Section... (No changes here) */}
                <motion.div variants={staggerContainer} initial="hidden" animate="show" className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <motion.div variants={fadeInUp}>
                            <div className="flex justify-between items-end mb-4">
                                <div><h2 className="text-xl font-bold">प्रत्यक्ष दृश्य (Live Feed)</h2><p className="text-sm text-gray-500">Updated just now</p></div>
                                <button className="bg-green-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-green-500/20 hover:bg-green-700 transition-all transform hover:-translate-y-0.5"><Camera size={18} /><span>नयाँ फोटो</span></button>
                            </div>
                            <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[30rem]">
                                {farmImages.map((image, i) => (
                                    <motion.div key={image.src} variants={fadeInUp} className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${i === 0 ? 'col-span-2 row-span-1 md:col-span-1 md:row-span-2' : ''}`}>
                                        <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" priority={i === 0}/>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                        <p className="absolute bottom-4 left-4 text-white font-semibold text-sm">{image.alt}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                    <div className="lg:col-span-1 flex flex-col gap-8">
                        <motion.div variants={fadeInUp}>
                            <h2 className="text-xl font-bold mb-4">मौसम (Weather)</h2>
                            <div className="bg-white p-6 rounded-2xl shadow-md">
                                <div className="flex justify-between items-start">
                                    <div><p className="text-5xl font-bold">28°C</p><p className="text-gray-500 font-medium">Partly Cloudy</p></div>
                                    <CloudSun size={48} className="text-yellow-400"/>
                                </div>
                                <div className="mt-6 border-t border-gray-100 pt-4 flex justify-between text-sm">
                                    <div className="text-center"><p className="text-gray-400">Humidity</p><p className="font-bold">65%</p></div>
                                    <div className="text-center"><p className="text-gray-400">Rain Chance</p><p className="font-bold">20%</p></div>
                                    <div className="text-center"><p className="text-gray-400">Wind</p><p className="font-bold">12 km/h</p></div>
                                </div>
                            </div>
                        </motion.div>
                        <motion.div variants={fadeInUp}>
                            <h2 className="text-xl font-bold mb-4">स्थिति (Status)</h2>
                            <div className="space-y-4">
                                {statusCards.map((card) => (
                                    <Link href="#" key={card.key} className="bg-white p-4 rounded-2xl shadow-md flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                        <div className="p-3 bg-gray-100 rounded-full"><card.icon size={24} className={card.statusColor} /></div>
                                        <div className="flex-grow"><p className="font-bold">{card.title}</p><p className="text-sm text-gray-500">{card.subtitle}</p></div>
                                        <span className={`text-sm font-bold ${card.statusColor}`}>{card.status}</span>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </main>

            {/* --- Mobile Bottom Navigation --- */}
            <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md h-16 rounded-xl flex justify-around items-center shadow-2xl z-40">
                {navItems.map(item => <MobileBottomNavItem key={item.label} item={item} />)}
            </nav>
        </div>
    );
}