// src/app/alerts/page.js
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Camera, BarChart3, Bell, Settings, Menu, X, Siren, AlertTriangle, Info, CheckCircle, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// --- Data: Realistic & Actionable Alerts ---
const initialAlerts = [
  { id: 1, type: 'critical', icon: Siren, color: 'red', title: "घुसपैठ पत्ता लाग्यो!", description: "Zone B मा अज्ञात गतिविधि पत्ता लागेको छ।", time: "2 minutes ago", actions: [{label: "View Camera", href: "/dashboard-2"}] },
  { id: 2, type: 'warning', icon: AlertTriangle, color: 'yellow', title: "फंगल संक्रमणको उच्च जोखिम", description: "बढ्दो आर्द्रताले टमाटरमा फंगल संक्रमणको जोखिम बढाएको छ।", time: "1 hour ago", actions: [{label: "Apply Treatment", href: "#"}] },
  { id: 3, type: 'info', icon: Info, color: 'blue', title: "नयाँ बजार रिपोर्ट तयार छ", description: "आलुको लागि नयाँ बजार मूल्य विश्लेषण उपलब्ध छ।", time: "4 hours ago", actions: [{label: "View Report", href: "/dashboard-3"}] },
  { id: 4, type: 'warning', icon: AlertTriangle, color: 'yellow', title: "कम मल स्तर", description: "Zone A को माटोमा नाइट्रोजनको स्तर कम छ।", time: "8 hours ago", actions: [{label: "Add Fertilizer", href: "#"}] },
  { id: 5, type: 'resolved', icon: CheckCircle, color: 'green', title: "सिंचाई पूरा भयो", description: "Zone C को स्वचालित सिंचाई चक्र पूरा भयो।", time: "1 day ago", actions: [] },
];
const DesktopSidebarItem = ({ item }) => (
    <Link href={item.href} className={`flex items-center gap-4 p-3 rounded-lg text-base font-medium transition-colors ${item.active ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}>
        <item.icon size={22}/>
        {item.label}
    </Link>
);
// --- Data for Navigation ---
const navItems = [
  { href: "/dashboard1", icon: Home, label: 'Dashboard' },
  { href: "/dashboard-2", icon: Camera, label: 'Farm View' },
  { href: "/dashboard-3", icon: BarChart3, label: 'Analytics' },
  { href: "/alerts", icon: Bell, label: 'Alerts', active: true },
  { href: "#", icon: Settings, label: 'Settings' },
];
const filterTabs = ['All', 'Critical', 'Warning', 'Info'];

// --- Animation Variants ---
const staggerContainer = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fadeInUp = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 }, exit: { scale: 0.95, opacity: 0, transition: { duration: 0.2 } } };

// --- Reusable Navigation Components ---
// const DesktopSidebarItem = ({ item }) => ( <Link href={item.href} className={`flex items-center gap-4 p-3 rounded-lg text-base font-medium transition-colors ${item.active ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}><item.icon size={22}/>{item.label}</Link> );
const MobileBottomNavItem = ({ item }) => ( <Link href={item.href} className={`p-2 rounded-full ${item.active ? 'bg-green-100' : ''}`}><item.icon size={26} className={`${item.active ? 'text-green-600' : 'text-gray-500'}`}/></Link> );

// --- The Awwwards-Level Alert Card ---
const AlertCard = ({ alert, onDismiss }) => {
    const alertStyles = {
        critical: { border: 'border-l-red-500', bg: 'bg-red-500/5', iconColor: 'text-red-500', button: 'bg-red-500 text-white hover:bg-red-600' },
        warning: { border: 'border-l-yellow-500', bg: 'bg-yellow-500/5', iconColor: 'text-yellow-500', button: 'bg-yellow-500 text-black hover:bg-yellow-600' },
        info: { border: 'border-l-blue-500', bg: 'bg-blue-500/5', iconColor: 'text-blue-500', button: 'bg-blue-500 text-white hover:bg-blue-600' },
        resolved: { border: 'border-l-green-500', bg: 'bg-green-500/5', iconColor: 'text-green-500' },
    }[alert.type];

    return (
        <motion.div layout variants={fadeInUp} initial="hidden" animate="show" exit="exit" className={`bg-white rounded-xl shadow-sm overflow-hidden border-l-4 ${alertStyles.border}`}>
            <div className={`p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${alertStyles.bg}`}>
                <div className={`shrink-0 ${alertStyles.iconColor}`}><alert.icon size={32}/></div>
                <div className="flex-grow">
                    <h3 className="font-bold text-gray-800">{alert.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                    <p className="text-xs text-gray-400 mt-2">{alert.time}</p>
                </div>
                <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                    {alert.actions && alert.actions.map(action => (
                        <Link key={action.label} href={action.href} className={`px-4 py-2 text-sm font-semibold rounded-lg shadow-sm transition-all ${alertStyles.button}`}>
                            {action.label}
                        </Link>
                    ))}
                    <button onClick={() => onDismiss(alert.id)} className="p-2 text-gray-400 hover:bg-gray-200 rounded-full transition-colors"><X size={18}/></button>
                </div>
            </div>
        </motion.div>
    );
};

// --- Main Page Component ---
export default function AwwwardsAlertsPage() {
    const [alerts, setAlerts] = useState(initialAlerts);
    const [activeFilter, setActiveFilter] = useState('All');
    const [isMenuOpen, setMenuOpen] = useState(false);
    const userName = "Sita Sharma";
    const userImage = "/profile/user-avatar.jpeg";

    const handleDismiss = (id) => setAlerts(currentAlerts => currentAlerts.filter(a => a.id !== id));

    const filteredAlerts = alerts.filter(alert => {
        if (activeFilter === 'All') return true;
        return alert.type.toLowerCase() === activeFilter.toLowerCase();
    });

    return (
        <div className="bg-[#F7F8FA] min-h-screen font-sans text-gray-800 md:flex">
            <AnimatePresence> {isMenuOpen && ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden fixed inset-0 bg-black/60 z-50" onClick={() => setMenuOpen(false)}> <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="bg-white w-72 h-full p-6" onClick={(e) => e.stopPropagation()}> <div className="flex justify-between items-center mb-10"><Link href="/"><Image src="/logo1.png" alt="Krishi.ai Logo" width={112} height={32} /></Link><button onClick={() => setMenuOpen(false)}><X/></button></div> <nav className="flex flex-col gap-4">{navItems.map(item => <DesktopSidebarItem key={item.label} item={item} />)}</nav> </motion.aside> </motion.div> )} </AnimatePresence>
            {/* <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-100 p-6"> <Link href="/" className="relative h-8 w-28 mb-10"><Image src="/logo1.png" alt="Krishi.ai Logo" fill className="object-contain" priority/></Link> <nav className="flex flex-col gap-4">{navItems.map(item => <DesktopSidebarItem key={item.label} item={item} />)}</nav> <div className="mt-auto p-4 bg-gray-100 rounded-lg flex items-center gap-4"><Image src={userImage} width={48} height={48} alt="User" className="rounded-full object-cover"/><div><p className="font-bold">{userName}</p><p className="text-sm text-gray-500">किसान</p></div></div> </aside> */}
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
            <main className="w-full p-4 sm:p-6 lg:p-8 pb-24 md:pb-8">
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="flex justify-between items-center mb-8">
                        <div><h1 className="text-3xl font-bold">सचेत (Alerts)</h1><p className="text-gray-500">Actionable insights from your farm.</p></div>
                        <div className="md:hidden"><button onClick={() => setMenuOpen(true)} className="p-2"><Menu size={28}/></button></div>
                    </div>
                    <div className="flex items-center border-b border-gray-200">
                        {filterTabs.map(tab => (
                            <button key={tab} onClick={() => setActiveFilter(tab)} className={`px-4 py-2 text-sm font-semibold transition-all ${activeFilter === tab ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-500'}`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" animate="show" className="mt-6 flex flex-col gap-4">
                    <AnimatePresence>
                        {filteredAlerts.length > 0 ? (
                            filteredAlerts.map(alert => <AlertCard key={alert.id} alert={alert} onDismiss={handleDismiss} />)
                        ) : (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
                                <CheckCircle size={48} className="mx-auto text-green-500" />
                                <h3 className="mt-4 text-xl font-bold">सबै ठिक छ! (All Clear!)</h3>
                                <p className="mt-2 text-gray-500">You have no active alerts.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </main>

            <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md h-16 rounded-xl flex justify-around items-center shadow-2xl z-40">
                {navItems.map(item => <MobileBottomNavItem key={item.label} item={item} />)}
            </nav>
        </div>
    );
}