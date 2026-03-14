import { motion } from "framer-motion";
import {
  ShoppingBag, Plus, Zap, Search, CheckCircle2,
  LayoutGrid, Globe, ArrowRight, Package, Sparkles,
  Droplets, Sun, Thermometer, Gauge
} from "lucide-react";

// --- LOCAL ASSETS ---
import logo from "./assets/logo-removebg-preview.png";
import structureImg from "./assets/STRUCURE.png";
import vesselImg from "./assets/VESSEEL.png";

const LIME = "#9EFF00";
const CHARCOAL = "#0A1A0F";
const WHITE = "#FFFFFF";

type ProductSpec = { key: string; val: string };
type CatalogueItem = {
  id: number;
  title: string;
  sub: string;
  copy: string;
  price: string;
  img: string;
  tag: string;
  badge: string;
  specs: ProductSpec[];
};

const CATALOGUE: CatalogueItem[] = [
  {
    id: 1,
    title: "SAYA STRUCTURE",
    sub: "Vertical Wall System",
    copy: "Architectural Transformation.",
    price: "₹12,499",
    img: structureImg,
    tag: "Flagship",
    badge: "Limited Edition",
    specs: [
      { key: "Material", val: "Sandblasted Polymer" },
      { key: "Power", val: "5V USB-C" },
      { key: "Mount", val: "Zero-Damp Wall" },
      { key: "Capacity", val: "6 Plants" },
    ],
  },
  {
    id: 2,
    title: "SAYA VESSEL V.1",
    sub: "Desktop Hydro-Unit",
    copy: "Personal Growth Space.",
    price: "₹599",
    img: vesselImg,
    tag: "Core",
    badge: "Active Stock",
    specs: [
      { key: "Material", val: "Sandblasted Polymer" },
      { key: "Power", val: "5V USB-C" },
      { key: "Water", val: "3.5L Reserve" },
      { key: "Autonomy", val: "21 Days" },
    ],
  },
  {
    id: 3,
    title: "SAYA PULSE",
    sub: "Biostat Sensor",
    copy: "Soil Health via Bluetooth.",
    price: "₹1,299",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800",
    tag: "New",
    badge: "Active Stock",
    specs: [
      { key: "Connect", val: "Bluetooth 5.2" },
      { key: "Power", val: "CR2032 (12mo)" },
      { key: "Sensors", val: "pH · Moisture · Temp" },
      { key: "Range", val: "10m" },
    ],
  },
  {
    id: 4,
    title: "SAYA CELL",
    sub: "Modular Expansion Pack",
    copy: "Add Plants to Structure.",
    price: "₹899",
    img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=800",
    tag: "New",
    badge: "Active Stock",
    specs: [
      { key: "Material", val: "Sandblasted Polymer" },
      { key: "Compatibility", val: "Structure Only" },
      { key: "Plants", val: "+2 Slots" },
      { key: "Install", val: "Tool-Free" },
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const containerVariants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Root() {
  return (
    <div
      className="min-h-screen font-sans selection:bg-[#9EFF00] selection:text-[#0A1A0F] scroll-smooth"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", backgroundColor: WHITE, color: CHARCOAL }}
    >
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-[100] backdrop-blur-xl border-b border-gray-200 px-6 py-5" style={{ backgroundColor: `${WHITE}E6` }}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-12">
            <img src={logo} alt="SAYA" className="h-9 w-auto" />
            <div className="hidden lg:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em] opacity-60" style={{ color: CHARCOAL }}>
              <a href="#hero" className="hover:text-[#9EFF00] transition-colors">Story</a>
              <a href="#compare" className="hover:text-[#9EFF00] transition-colors">Why SAYA</a>
              <a href="#how-it-works" className="hover:text-[#9EFF00] transition-colors">How It Works</a>
              <a href="#dashboard" className="hover:text-[#9EFF00] transition-colors">Live OS</a>
              <a href="#inventory" className="hover:text-[#9EFF00] transition-colors">Hardware</a>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] transition-all"
            style={{ backgroundColor: LIME, color: CHARCOAL }}
          >
            <ShoppingBag size={18} />
            Shop Now
          </button>
        </div>
      </nav>

      {/* --- 1. HERO: REDUCED IMAGE SIZE VERSION --- */}
      <header id="hero" className="pt-36 pb-24 px-6 min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.5em] mb-8" style={{ color: LIME }}>
                Habitat Hardware v1.0
              </p>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-10">
                SAYA:
                <br />
                <span className="italic">THE FUTURE OF</span>
                <br />
                <span className="italic" style={{ color: LIME }}>
                  HABITAT HARDWARE.
                </span>
              </h1>
              <p className="text-xl max-w-md mb-12 leading-relaxed font-medium opacity-60" style={{ color: CHARCOAL }}>
                We don't build pots. We build life-support systems for the urban architecture of 2026.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 rounded-2xl font-bold text-[11px] uppercase tracking-[0.25em] transition-all flex items-center gap-3"
                style={{ backgroundColor: LIME, color: CHARCOAL }}
              >
                Explore the Range
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>

            {/* REDUCED HERO IMAGE SIZE HERE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:justify-end"
            >
              <img
                src={vesselImg}
                alt="SAYA Vessel"
                className="w-full max-w-md rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] grayscale hover:grayscale-0 transition-all duration-1000 object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </header>

      {/* --- 2. PROBLEM VS SOLUTION --- */}
      <section id="compare" className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2 {...fadeUp} className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic mb-20 text-center">
            The Shift.
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div className="border border-gray-200 rounded-[2.5rem] p-12" style={{ backgroundColor: WHITE }}>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-50 mb-8">Traditional</h3>
              <ul className="space-y-6">
                {["High Maintenance", "Messy Soil", "High Mortality"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg font-medium opacity-80"><span className="w-2 h-2 rounded-full bg-red-400" />{item}</li>
                ))}
              </ul>
            </motion.div>
            <motion.div className="rounded-[2.5rem] p-12 text-white" style={{ backgroundColor: CHARCOAL }}>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8" style={{ color: LIME }}>SAYA</h3>
              <ul className="space-y-6">
                {["21-Day Autonomy", "Bio-Matrix Tech", "Guaranteed Growth"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg font-bold"><CheckCircle2 size={22} style={{ color: LIME }} />{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 3. HOW IT WORKS --- */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp} className="text-4xl font-black tracking-tighter uppercase italic mb-20">How It Works</motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Audit", desc: "Assess space and light.", icon: Search },
              { step: "02", title: "Install", desc: "Modular, tool-free assembly.", icon: Package },
              { step: "03", title: "Activate", desc: "21-day self-regulation.", icon: Zap },
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${LIME}15` }}>
                  <item.icon size={28} style={{ color: LIME }} />
                </div>
                <h3 className="text-2xl font-black uppercase">{item.title}</h3>
                <p className="opacity-60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. DASHBOARD --- */}
      <section id="dashboard" className="py-32 px-6" style={{ backgroundColor: CHARCOAL }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-white uppercase italic mb-20">Operating System <span style={{ color: LIME }}>For Plants.</span></h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Humidity", val: "65%", icon: Droplets },
              { label: "Light", val: "Optimal", icon: Sun },
              { label: "Temperature", val: "22°C", icon: Thermometer },
              { label: "Water", val: "High", icon: Gauge },
            ].map((stat, i) => (
              <div key={i} className="p-8 rounded-2xl border border-white/10 bg-white/5">
                <stat.icon size={24} style={{ color: LIME }} className="mb-6" />
                <p className="text-[9px] uppercase text-white/50 mb-2">{stat.label}</p>
                <p className="text-3xl font-black" style={{ color: LIME }}>{stat.val}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. INVENTORY --- */}
      <section id="inventory" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black uppercase italic mb-20">The Inventory</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {CATALOGUE.map((item) => (
              <div key={item.id} className="group flex flex-col">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 border border-gray-100 bg-gray-50 relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="text-xl font-black uppercase">{item.title}</h3>
                <p className="text-2xl font-black mt-2">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 px-10 text-center" style={{ backgroundColor: CHARCOAL }}>
        <img src={logo} alt="SAYA" className="h-8 mx-auto mb-10 opacity-20 invert" />
        <p className="text-[9px] font-bold tracking-[0.5em] text-white/30">© 2026 SAYA IDENTITY • THE FUTURE OF HABITAT HARDWARE</p>
      </footer>
    </div>
  );
}