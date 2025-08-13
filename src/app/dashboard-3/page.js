// src/app/dashboard-3/page.js
"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Camera, BarChart3, Bell, Settings, Menu, X, DollarSign, Sprout, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// --- Camouflaged Data: Realistic & Tells a Story of Growth ---
const yieldData = [
  { month: 'Baisakh', 'गत वर्ष': 400, 'यो वर्ष': 550 },
  { month: 'Jestha', 'गत वर्ष': 450, 'यो वर्ष': 600 },
  { month: 'Asar', 'गत वर्ष': 500, 'यो वर्ष': 720 },
  { month: 'Shrawan', 'गत वर्ष': 520, 'यो वर्ष': 780 },
  { month: 'Bhadra', 'गत वर्ष': 600, 'यो वर्ष': 850 },
]; 
const marketData = [
  { day: 'Sun', 'टमाटर मूल्य': 55 }, { day: 'Mon', 'टमाटर मूल्य': 58 }, { day: 'Tue', 'टमाटर मूल्य': 56 },
  { day: 'Wed', 'टमाटर मूल्य': 62 }, { day: 'Thu', 'टमाटर मूल्य': 65 }, { day: 'Fri', 'टमाटर मूल्य': 64 },
  { day: 'Sat', 'टमाटर मूल्य': 70 },
];
const costData = [ { name: 'मल', value: 45 }, { name: 'श्रम', value: 25 }, { name: 'बीउ', value: 15 }, { name: 'अन्य', value: 15 } ];
const COST_COLORS = ['#16A34A', '#15803D', '#14532D', '#052e16'];

// --- Data for Navigation ---
const navItems = [
  { href: "/dashboard1", icon: Home, label: 'Dashboard' },
  { href: "/dashboard-2", icon: Camera, label: 'Farm View' },
  { href: "/dashboard-3", icon: BarChart3, label: 'Analytics', active: true },
  { href: "/alerts", icon: Bell, label: 'Alerts' },
  { href: "#", icon: Settings, label: 'Settings' },
];
const filterButtons = [ { label: "This Month", value: "1M" }, { label: "Last 6 Months", value: "6M" }, { label: "Year-to-Date", value: "YTD" } ];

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


const MobileBottomNavItem = ({ item }) => ( <Link href={item.href} className={`p-2 rounded-full ${item.active ? 'bg-green-100' : ''}`}><item.icon size={26} className={`${item.active ? 'text-green-600' : 'text-gray-500'}`}/></Link> );

// --- Custom Tooltip for Charts ---
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 backdrop-blur-md p-3 rounded-lg border border-gray-200 shadow-lg">
        <p className="font-bold text-gray-800">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }} className="text-sm">{`${entry.name}: ${entry.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

// --- Main Page Component ---
export default function AwwwardsAnalyticsPage() {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [timeFilter, setTimeFilter] = useState('YTD');
    const userName = "Sita Sharma";
    // const userImage = "/profile/user-avatar.jpeg";
  
    return (
        <div className="bg-[#F7F8FA] min-h-screen font-sans text-gray-800 md:flex">
            <AnimatePresence> {isMenuOpen && ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="md:hidden fixed inset-0 bg-black/60 z-50" onClick={() => setMenuOpen(false)}> <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="bg-white w-72 h-full p-6" onClick={(e) => e.stopPropagation()}> <div className="flex justify-between items-center mb-10"><Link href="/"><Image src="/logo1.png" alt="Krishi.ai Logo" width={112} height={32} /></Link><button onClick={() => setMenuOpen(false)}><X/></button></div> <nav className="flex flex-col gap-4">{navItems.map(item => <DesktopSidebarItem key={item.label} item={item} />)}</nav> </motion.aside> </motion.div> )} </AnimatePresence>
   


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
                        <div><h1 className="text-3xl font-bold">विश्लेषण (Analytics)</h1><p className="text-gray-500">Your farm&apos;s performance over time.</p>
                        </div>
                        <div className="hidden md:flex items-center bg-gray-200/70 rounded-lg p-1">
                            {filterButtons.map(filter => <button key={filter.value} onClick={() => setTimeFilter(filter.value)} className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${timeFilter === filter.value ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>{filter.label}</button>)}
                        </div>
                        <div className="md:hidden"><button onClick={() => setMenuOpen(true)} className="p-2"><Menu size={28}/></button></div>
                    </div>
                </motion.div>

                <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Yield Comparison Chart */}
                    <motion.div variants={fadeInUp} className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm">
                        <h3 className="font-bold text-lg mb-4">उत्पादन तुलना (Yield Comparison - kg)</h3>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={yieldData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false}/>
                                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false}/>
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }} />
                                    <Legend iconType="circle" iconSize={10} verticalAlign="top" align="right" wrapperStyle={{top: -10, right: 0}}/>
                                    <Bar dataKey="गत वर्ष" fill="#A5B4FC" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="यो वर्ष" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Quick Stats Grid */}
                    <motion.div variants={fadeInUp} className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm flex flex-col justify-between">
                        <h3 className="font-bold text-lg mb-4">कुल नाफा (Net Profit)</h3>
                        <div>
                            <p className="text-4xl font-bold text-green-600">रु ५,४०,०००</p>
                            <p className="text-green-500 font-semibold flex items-center gap-1">▲ १२% vs last season</p>
                        </div>
                    </motion.div>
                    <motion.div variants={fadeInUp} className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
                        <h3 className="font-bold text-lg mb-4">खर्चको विबरण (Cost Breakdown)</h3>
                        <div className="h-40">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={costData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={2}>
                                        {costData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COST_COLORS[index % COST_COLORS.length]} />))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend iconType="circle" iconSize={8} layout="vertical" verticalAlign="middle" align="right"/>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>
                    
                    {/* Market Price Chart */}
                    <motion.div variants={fadeInUp} className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-sm">
                         <h3 className="font-bold text-lg mb-4">बजार मूल्य प्रवृत्ति (Market Price Trend - NPR/kg)</h3>
                         <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={marketData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false}/>
                                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} tickLine={false} axisLine={false}/>
                                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4F46E5', strokeWidth: 1, strokeDasharray: "3 3" }} />
                                    <Line type="monotone" dataKey="टमाटर मूल्य" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }}/>
                                </LineChart>
                            </ResponsiveContainer>
                         </div>
                    </motion.div>
                </motion.div>
            </main>

            <nav className="md:hidden fixed bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md h-16 rounded-xl flex justify-around items-center shadow-2xl z-40">
                {navItems.map(item => <MobileBottomNavItem key={item.label} item={item} />)}
            </nav>
        </div>
    );
}