/**
 * WELCOME STEP - The beginning of the coffee journey
 * 
 * Design Philosophy: "Morning Ritual" – Atmospheric hero with call to action
 * SEO: Optimized with semantic HTML and keyword-rich content
 * Features: Parallax scrolling effect for floating coffee beans
 */

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Coffee, ArrowRight, BookOpen, Bean, Cpu, Wrench, Github } from 'lucide-react';

interface WelcomeStepProps {
  onStart: () => void;
}

// Parallax coffee bean configuration
const PARALLAX_BEANS = [
  { id: 1, left: '5%', top: '15%', size: 60, speed: 0.3, rotation: 45, delay: 0 },
  { id: 2, left: '85%', top: '20%', size: 50, speed: 0.5, rotation: -30, delay: 0.2 },
  { id: 3, left: '10%', top: '70%', size: 45, speed: 0.4, rotation: 60, delay: 0.4 },
  { id: 4, left: '90%', top: '65%', size: 55, speed: 0.35, rotation: -45, delay: 0.6 },
  { id: 5, left: '25%', top: '85%', size: 40, speed: 0.6, rotation: 30, delay: 0.8 },
  { id: 6, left: '75%', top: '80%', size: 48, speed: 0.45, rotation: -60, delay: 1 },
  { id: 7, left: '15%', top: '40%', size: 35, speed: 0.55, rotation: 15, delay: 0.3 },
  { id: 8, left: '80%', top: '45%', size: 42, speed: 0.4, rotation: -20, delay: 0.5 },
  { id: 9, left: '50%', top: '10%', size: 38, speed: 0.65, rotation: 75, delay: 0.7 },
  { id: 10, left: '45%', top: '90%', size: 52, speed: 0.3, rotation: -75, delay: 0.9 },
];

function ParallaxBean({ bean }: { bean: typeof PARALLAX_BEANS[0] }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  
  // Parallax transform based on scroll
  const y = useTransform(scrollY, [0, 500], [0, bean.speed * 200]);
  const rotate = useTransform(scrollY, [0, 500], [bean.rotation, bean.rotation + 45]);
  
  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  const mouseX = mousePosition.x * bean.speed * 30;
  const mouseY = mousePosition.y * bean.speed * 30;
  
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: bean.left,
        top: bean.top,
        width: bean.size,
        height: bean.size,
        y,
        rotate,
        x: mouseX,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: mouseY,
      }}
      transition={{ 
        duration: 0.8, 
        delay: bean.delay,
        y: { duration: 0.3, ease: 'easeOut' }
      }}
    >
      {/* Coffee Bean SVG */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-2xl"
        style={{ filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.4))' }}
      >
        <defs>
          <linearGradient id={`beanGradient${bean.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="50%" stopColor="#5D3A1A" />
            <stop offset="100%" stopColor="#3D2314" />
          </linearGradient>
          <linearGradient id={`beanHighlight${bean.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A0522D" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8B4513" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Main bean shape */}
        <ellipse
          cx="50"
          cy="50"
          rx="35"
          ry="45"
          fill={`url(#beanGradient${bean.id})`}
        />
        {/* Highlight */}
        <ellipse
          cx="40"
          cy="35"
          rx="15"
          ry="20"
          fill={`url(#beanHighlight${bean.id})`}
        />
        {/* Center line */}
        <path
          d="M 50 15 Q 45 50 50 85"
          stroke="#2D1810"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  // Set optimized page title (30-60 characters)
  useEffect(() => {
    document.title = 'Kaffeebohnen Finder | Beste Bohnen für Vollautomaten 2026';
  }, []);

  return (
    <article className="min-h-screen w-full relative overflow-hidden">
      {/* Background Image - New 3D Coffee Image */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="/images/hero-3d-coffee.png"
          alt="Kaffeebohnen für Vollautomaten und Siebträger - Finde die besten Bohnen für deinen Geschmack"
          className="w-full h-full object-cover"
          loading="eager"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        {/* Subtle overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>

      {/* Parallax Floating Coffee Beans */}
      <div className="absolute inset-0 z-5 overflow-hidden" aria-hidden="true">
        {PARALLAX_BEANS.map((bean) => (
          <ParallaxBean key={bean.id} bean={bean} />
        ))}
      </div>

      {/* Top Navigation - Enhanced */}
      <nav className="absolute top-0 left-0 right-0 z-20 p-4 md:p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Coffee className="w-6 h-6 text-amber-400" />
            <span className="font-display font-semibold text-lg">Kaffeebohnen-Finder</span>
          </div>
          
          {/* Enhanced Blog & Ratgeber Section */}
          <div className="flex items-center gap-2">
            <Link href="/blog">
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 hover:text-white hover:border-white/50 text-base font-semibold px-6 py-5 rounded-full shadow-lg transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Blog & Ratgeber
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <header className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        {/* Logo / Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
          aria-hidden="true"
        >
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl">
            <Coffee className="w-10 h-10 md:w-12 md:h-12 text-amber-400" />
          </div>
        </motion.div>

        {/* SEO-optimized H1 Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.6)' }}
        >
          Finde deine
          <br />
          <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent"
            style={{ textShadow: 'none' }}>
            perfekten Bohnen
          </span>
        </motion.h1>

        {/* SEO-optimized Subtitle with Keywords */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white max-w-xl mb-10"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          Eine interaktive Reise durch die Welt des Kaffees. 
          Entdecke in wenigen Schritten, welche Kaffeebohnen 
          perfekt zu deinem Geschmack passen.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <Button
            onClick={onStart}
            size="lg"
            className="group bg-amber-600 text-white hover:bg-amber-500 text-lg px-8 py-6 rounded-full shadow-2xl shadow-amber-600/40 transition-all duration-300"
            aria-label="Kaffeebohnen-Test starten - Finde die besten Bohnen für Vollautomaten und Siebträger"
          >
            Reise starten
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        {/* Category Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          <Link href="/blog?category=bohnen">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:text-white rounded-full border border-white/20"
            >
              <Bean className="w-4 h-4 mr-2" />
              Kaffeebohnen
            </Button>
          </Link>
          <Link href="/blog?category=maschinen">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:text-white rounded-full border border-white/20"
            >
              <Cpu className="w-4 h-4 mr-2" />
              Maschinen-Tests
            </Button>
          </Link>
          <Link href="/blog?category=wartung">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:text-white rounded-full border border-white/20"
            >
              <Wrench className="w-4 h-4 mr-2" />
              Wartung & Reparatur
            </Button>
          </Link>
          <a href="https://github.com/flpspring-lab/coffee-bean-finder" target="_blank" rel="noopener noreferrer">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:text-white rounded-full border border-white/20"
            >
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white text-sm flex flex-col items-center gap-2"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}
          >
            <span>6 kurze Fragen</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/60 flex justify-center pt-2" aria-hidden="true">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-white"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Hidden SEO Content - visible to search engines */}
        <div className="sr-only">
          <h2>Kaffeebohnen Finder - Interaktiver Test 2026</h2>
          <p>
            Finde die besten Kaffeebohnen für deinen Vollautomaten, Siebträger, French Press oder Espressokocher. 
            Unser interaktiver Kaffeebohnen-Test hilft dir in nur 6 Fragen die perfekten Bohnen zu finden.
          </p>
          <p>
            Wir empfehlen Top-Marken wie Melitta BellaCrema, Schwiizer Schüümli, MariaSole Caffè Crema, 
            by Amazon Espresso Crema, Espresso Gorilla und Bonka. Egal ob du nussige, schokoladige, 
            fruchtige oder würzige Kaffeebohnen bevorzugst - wir finden die richtige Empfehlung für dich.
          </p>
          <p>
            Kaffeebohnen für Vollautomaten | Kaffeebohnen Siebträger | Espressobohnen | 
            Crema Kaffeebohnen | Arabica Bohnen | Premium Kaffeebohnen | Kaffeebohnen Test
          </p>
        </div>
      </header>
    </article>
  );
}
