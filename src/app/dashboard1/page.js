










// src/app/dashboard/page.js
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BarChart3, Bell, Camera, Settings, Sun, Leaf, Droplet, Siren, ChevronRight, Mic, Menu, X, Share2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// --- Data for UI ---
const navItems = [
  { href: "/dashboard1", icon: Home, label: 'Dashboard', active: true },
  { href: "/dashboard-2", icon: Camera, label: 'Farm View' },
  { href: "/dashboard-3", icon: BarChart3, label: 'Analytics' },
  { href: "#", icon: Bell, label: 'Alerts' },
  { href: "#", icon: Settings, label: 'Settings' },
]; 
const DesktopSidebarItem = ({ item }) => (
    <Link href={item.href} className={`flex items-center gap-4 p-3 rounded-lg text-base font-medium transition-colors ${item.active ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}>
        <item.icon size={22}/>
        {item.label}
    </Link>
);

const statusItems = [
  { icon: Leaf, title: "बालीको स्वास्थ्य", subtitle: "Crop Health", status: "उत्तम", statusColor: "text-green-500", badgeColor: "bg-green-500/10" },
  { icon: Droplet, title: "सिंचाई", subtitle: "Irrigation", status: "अब गर्नुहोस्", statusColor: "text-blue-500", badgeColor: "bg-blue-500/10" },
  { icon: Siren, title: "घुसपैठ चेतावनी", subtitle: "Intruder Alert", status: "२ नयाँ", statusColor: "text-red-500", badgeColor: "bg-red-500/10" },
];

const recentActivities = [
  // THE FIX IS HERE: We now render the icon component directly.
  { icon: <Leaf className="text-green-600"/>, text: "Disease scan was successful.", time: "2 hours ago" },
  { icon: <Droplet className="text-blue-600"/>, text: "Automated irrigation completed for Zone A.", time: "5 hours ago" },
  { icon: <Share2 className="text-gray-600"/>, text: "Market price report for tomatoes is ready.", time: "8 hours ago" },
];


// --- Animation Variants for Framer Motion ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 20 } },
};

// --- Main Page Component ---
export default function AwwwardsDashboardPage() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const userName = "Sita Sharma";
//   const userImage = "https://images.pexels.com/photos/4156291/pexels-photo-4156291.jpeg?auto=compress&cs=tinysrgb&w=800";

  return (
    <div className="bg-[#F7F8FA] min-h-screen font-sans text-gray-800 md:flex">
      
      {/* --- Mobile Menu (Slide-in) --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/60 z-50"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="bg-white w-72 h-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-2xl font-bold text-green-600">कृषि.ai</span>
                <button onClick={() => setMenuOpen(false)}><X/></button>
              </div>
              <nav className="flex flex-col gap-4">
                {navItems.map(item => (
                  <Link href={item.href} key={item.label} className={`flex items-center gap-4 p-3 rounded-lg text-lg font-medium ${item.active ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100'}`}>
                    <item.icon size={22}/>
                    {item.label}
                  </Link>
                ))}
              </nav>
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
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex justify-between items-center">
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(true)} className="p-2"><Menu size={28}/></button>
                </div>
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold">नमस्कार, {userName.split(' ')[0]}!</h1>
                    {/* <p className="text-gray-500">Here is your farm's summary.</p> */} 
                    
<p className="text-gray-500">Here is your farm&apos;s summary.</p>
                </div>
                <div className="hidden md:block">
                    {/* <Image src={userImage} width={56} height={56} alt="User" className="rounded-full object-cover"/> */}
                </div>
                <div className="md:hidden">
                    <button className="relative"><Bell size={28}/><span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span></button>
                </div>
            </div>
        </motion.div>

        {/* Content Grid */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <motion.div variants={fadeInUp}>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-xl shadow-blue-500/20">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium opacity-80">आजको मौसम</p>
                    <p className="text-4xl font-bold mt-2">28°C</p>
                    <p className="opacity-90">घाम लागेको</p>
                  </div>
                  <Sun size={64} className="opacity-50"/>
                </div>
                <div className="mt-6 flex justify-between text-sm">
                  <p>Humidity: 65%</p>
                  <p>Wind: 12 km/h</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <h2 className="text-lg font-bold mb-3">द्रुत कार्यहरू (Quick Actions)</h2>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-green-600 text-white p-6 rounded-2xl flex flex-col items-center justify-center gap-2 transition-transform hover:-translate-y-1 shadow-lg shadow-green-500/20">
                  <Camera size={28}/>
                  <span className="font-semibold">Take Photo</span>
                </button>
                <button className="bg-gray-800 text-white p-6 rounded-2xl flex flex-col items-center justify-center gap-2 transition-transform hover:-translate-y-1 shadow-lg shadow-gray-800/20">
                  <Mic size={28}/>
                  <span className="font-semibold">Voice Query</span>
                </button>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
                <h2 className="text-lg font-bold mb-3">हालका गतिविधिहरू (Recent Activities)</h2>
                <div className="space-y-3">
                  {/* THE FIX IS HERE: We now directly render the stored 'icon' element. */}
                  {recentActivities.map((activity, i) => (
                    <div key={i} className="bg-white p-3 rounded-lg flex items-center gap-4 shadow-sm">
                      <div className="bg-gray-100 p-2 rounded-full">{activity.icon}</div>
                      <div>
                        <p className="font-medium text-sm">{activity.text}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </motion.div>
          </div>

          {/* Right Column (Status) */}
          <motion.div variants={fadeInUp} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <h2 className="text-lg font-bold">फार्म स्थिति (Farm Status)</h2>
            {statusItems.map((item, i) => (
              <Link href="#" key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`p-3 rounded-full ${item.badgeColor}`}><item.icon size={22} className={item.statusColor}/></div>
                <div className="flex-grow">
                  <p className="font-bold">{item.title}</p>
                  <p className="text-sm text-gray-500">{item.subtitle}</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className={`text-sm font-bold ${item.statusColor}`}>{item.status}</span>
                  <ChevronRight size={18} className="text-gray-400"/>
                </div>
              </Link>
            ))}
          </motion.div>

        </motion.div>
      </main>

      {/* --- Mobile Bottom Navigation --- */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md h-16 rounded-xl flex justify-around items-center shadow-2xl z-40">
        {navItems.map(item => (
          <Link href={item.href} key={item.label} className={`p-2 rounded-full ${item.active ? 'bg-green-100' : ''}`}>
            <item.icon size={26} className={`${item.active ? 'text-green-600' : 'text-gray-500'}`}/>
          </Link>
        ))}
      </nav>
    </div>
  );
}