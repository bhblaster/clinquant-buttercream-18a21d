import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useVelocity, AnimatePresence } from 'motion/react';
import { useRef, useEffect, useState, useMemo } from 'react';
import { ArrowUpRight, Code2, Instagram, Linkedin, Twitter, Home, User, FileText, Briefcase, Phone, Mail, Pencil, MessageSquare } from 'lucide-react';
import { SplineScene } from './components/ui/splite';
import { Spotlight } from './components/ui/spotlight';

// --- Components ---

const navItems = [
  { name: 'Home', icon: Home },
  { name: 'About', icon: User },
  { name: 'Projects', icon: FileText },
  { name: 'Testimonials', icon: MessageSquare },
  { name: 'Contact', icon: Phone },
];

const NavBar = () => (
  <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center gap-8 md:gap-16 px-4 md:px-12 py-4 md:py-8 bg-gradient-to-b from-black/80 via-black/60 to-transparent backdrop-blur-[24px] saturate-[1.5] contrast-[1.1] shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
    {navItems.map((item) => {
      const Icon = item.icon;
      return (
        <a 
          key={item.name} 
          href={`#${item.name.toLowerCase()}`} 
          className="relative group flex items-center justify-center overflow-hidden text-sm tracking-[0.2em] uppercase text-[#8A8A9A] hover:text-[#EAEAF0] transition-colors font-medium hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] py-1 md:py-1 w-6 h-6 md:w-auto md:h-auto"
        >
          <span className="transition-all duration-300 transform group-hover:-translate-y-full group-hover:opacity-0 hidden md:inline-block">
            {item.name}
          </span>
          <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 transform md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 opacity-100 translate-y-0">
            <Icon className="w-6 h-6 md:w-5 md:h-5" />
          </div>
        </a>
      );
    })}
  </nav>
);

const HeroSection = () => {
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { damping: 20, stiffness: 100 });
  
  // Mouse tracking for eyes
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth) * 2 - 1);
      mouseY.set((clientY / innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const eyeX = useTransform(mouseX, [-1, 1], [-20, 20]);
  const eyeY = useTransform(mouseY, [-1, 1], [-20, 20]);
  const pupilX = useTransform(mouseX, [-1, 1], [-10, 10]);
  const pupilY = useTransform(mouseY, [-1, 1], [-10, 10]);

  // Parallax transforms for deco elements
  const y1 = useTransform(smoothScrollY, (val) => val * 0.1);
  const y2 = useTransform(smoothScrollY, (val) => val * 0.15);
  const y3 = useTransform(smoothScrollY, (val) => val * 0.2);
  const y4 = useTransform(smoothScrollY, (val) => val * 0.12);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden pt-20">
      
      {/* Realistic 3D Floating Objects (CSS based for zero lag) */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[10%] top-[25%] w-[120px] h-[120px] rounded-full z-20 pointer-events-none"
        style={{
          y: y1,
          background: "radial-gradient(circle at 30% 30%, #ffffff, #a29bfe, #6c5ce7, #000000)",
          boxShadow: "inset -20px -20px 40px rgba(0,0,0,0.8), 0 30px 50px rgba(0,0,0,0.5)",
          filter: "drop-shadow(0 20px 30px rgba(108, 92, 231, 0.4))"
        }}
      />

      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute right-[10%] bottom-[25%] w-[90px] h-[90px] rounded-full z-20 pointer-events-none"
        style={{
          y: y2,
          background: "radial-gradient(circle at 30% 30%, #ffffff, #ff7a2f, #e040c8, #000000)",
          boxShadow: "inset -15px -15px 30px rgba(0,0,0,0.8), 0 20px 40px rgba(0,0,0,0.5)",
          filter: "drop-shadow(0 15px 25px rgba(224, 64, 200, 0.4))"
        }}
      />

      <motion.div 
        animate={{ y: [0, -25, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute right-[15%] top-[20%] w-[60px] h-[60px] rounded-full z-20 pointer-events-none"
        style={{
          y: y3,
          background: "radial-gradient(circle at 30% 30%, #ffffff, #fd79a8, #a855f7, #000000)",
          boxShadow: "inset -10px -10px 20px rgba(0,0,0,0.8), 0 15px 30px rgba(0,0,0,0.5)",
          filter: "drop-shadow(0 10px 20px rgba(168, 85, 247, 0.4))"
        }}
      />

      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute left-[15%] bottom-[20%] w-[70px] h-[70px] rounded-full z-20 pointer-events-none"
        style={{
          y: y4,
          background: "radial-gradient(circle at 30% 30%, #ffffff, #74b9ff, #0984e3, #000000)",
          boxShadow: "inset -12px -12px 25px rgba(0,0,0,0.8), 0 18px 35px rgba(0,0,0,0.5)",
          filter: "drop-shadow(0 12px 22px rgba(9, 132, 227, 0.4))"
        }}
      />

      {/* Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[5%] top-[70%] md:top-[55%] max-w-[200px] text-[0.6rem] md:text-[0.7rem] leading-[1.5] font-semibold text-white/70 tracking-[1px] z-10 hidden sm:block"
      >
        A 3D DESIGNER PASSIONATE<br/>
        ABOUT CRAFTING BOLD AND<br/>
        MEMORABLE PROJECTS
      </motion.div>

      {/* Title - BEHIND AVATAR (z-10) */}
      <motion.h1 
        style={{ y: useTransform(smoothScrollY, (val) => val * 0.3), scaleY: 1.1 }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-['Bebas_Neue',sans-serif] text-[clamp(4rem,13vw,11.2rem)] leading-[0.9] text-[#EAEAF0] tracking-[-0.02em] relative inline-block z-10 whitespace-nowrap origin-bottom mb-[450px]"
      >
        HI,&nbsp;I'M&nbsp;<span className="text-transparent ml-4 md:ml-[150px]" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.25)" }}>SHARIF</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute top-[65%] md:top-[65%] text-center z-20 flex flex-col items-center w-full px-4 mt-[15px]"
      >
        <p className="text-zinc-400 text-sm md:text-2xl font-medium tracking-widest uppercase mt-[15px]">
          Creative Developer & Designer
        </p>
        <h2 className="font-['Bebas_Neue',sans-serif] text-4xl md:text-7xl text-white mt-4 tracking-wide drop-shadow-lg">
          LET'S GET YOU LEADS
        </h2>
      </motion.div>

      {/* Realistic 3D Avatar - IN FRONT OF TITLE (z-30) */}
      <motion.div 
        style={{ y: useTransform(smoothScrollY, (val) => val * 0.1) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] md:w-[350px] md:h-[350px] z-30 pointer-events-auto"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-full relative overflow-hidden"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffb199, #ff0844, #5a001a)",
            boxShadow: "inset -30px -30px 60px rgba(0,0,0,0.7), inset 10px 10px 30px rgba(255,255,255,0.3), 0 30px 50px rgba(0,0,0,0.6)"
          }}
        >
          {/* Eyes Container */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center gap-10"
            style={{ x: eyeX, y: eyeY }}
          >
            {/* Left Eye */}
            <div className="w-[70px] h-[90px] bg-white rounded-full relative shadow-[inset_0_-10px_20px_rgba(0,0,0,0.3),0_10px_20px_rgba(0,0,0,0.4)]">
              <motion.div 
                className="absolute w-[35px] h-[35px] bg-[#0f0f1a] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ x: pupilX, y: pupilY }}
              >
                {/* Catchlight */}
                <div className="absolute top-[15%] left-[20%] w-[10px] h-[10px] bg-white rounded-full opacity-80" />
              </motion.div>
            </div>
            {/* Right Eye */}
            <div className="w-[70px] h-[90px] bg-white rounded-full relative shadow-[inset_0_-10px_20px_rgba(0,0,0,0.3),0_10px_20px_rgba(0,0,0,0.4)]">
              <motion.div 
                className="absolute w-[35px] h-[35px] bg-[#0f0f1a] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ x: pupilX, y: pupilY }}
              >
                {/* Catchlight */}
                <div className="absolute top-[15%] left-[20%] w-[10px] h-[10px] bg-white rounded-full opacity-80" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="absolute right-[5%] bottom-[5%] md:bottom-[15%] z-40 hidden sm:block"
      >
        <a href="#contact" className="group relative flex items-center gap-6 pl-8 pr-2 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full overflow-hidden hover:border-white/30 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="text-[0.7rem] font-semibold tracking-[0.25em] text-white uppercase relative z-10">Start a Project</span>
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-95 transition-transform duration-500 relative z-10">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500">
              <line x1="5" y1="19" x2="19" y2="5"></line>
              <polyline points="10 5 19 5 19 14"></polyline>
            </svg>
          </div>
        </a>
      </motion.div>

      {/* Scroll Hint */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 z-30"
      >
        <span className="text-[0.65rem] tracking-[3px] text-white/50 font-semibold">SCROLL</span>
        <div className="w-6 h-9 border-2 border-white/30 rounded-full relative">
          <motion.div 
            animate={{ y: [0, 15], opacity: [1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-1 h-2 bg-white/80 rounded-sm absolute top-1.5 left-1/2 -translate-x-1/2"
          />
        </div>
      </motion.div>
    </section>
  );
};

const LiquidHeading = () => {
  return (
    <div className="w-full max-w-[800px] h-[120px] md:h-[200px] mb-8 font-display">
      <svg viewBox="0 0 100 20" className="w-full h-full font-bold">
        <defs>
          <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#a855f7" />
            <stop offset="95%" stopColor="#ec4899" />
          </linearGradient>
          <pattern id="wave" x="0" y="-0.5" width="100%" height="100%" patternUnits="userSpaceOnUse">
            <path id="wavePath" d="M-40 9 Q-30 7 -20 9 T0 9 T20 9 T40 9 T60 9 T80 9 T100 9 T120 9 V20 H-40z" fill="url(#gradient)"> 
              <animateTransform
                  attributeName="transform"
                  begin="0s"
                  dur="1.5s"
                  type="translate"
                  from="0,0"
                  to="40,0"
                  repeatCount="indefinite" />
            </path>
          </pattern>
        </defs>
        <text textAnchor="middle" x="50" y="15" fontSize="17" fill="white" fillOpacity="0.1">ABOUT ME</text>
        <text textAnchor="middle" x="50" y="15" fontSize="17" fill="url(#wave)" fillOpacity="1">ABOUT ME</text>
      </svg>
    </div>
  );
};

const PremiumImageCard = ({ src, alt }: { src: string, alt: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position relative to center of card (-1 to 1)
  const xPct = useMotionValue(0);
  const yPct = useMotionValue(0);
  
  // Spring physics for inertia
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const springXPct = useSpring(xPct, springConfig);
  const springYPct = useSpring(yPct, springConfig);

  // 3D Tilt transforms
  const rotateX = useTransform(springYPct, [-1, 1], [15, -15]);
  const rotateY = useTransform(springXPct, [-1, 1], [-15, 15]);

  // Glare position
  const mouseX = useMotionValue(400);
  const mouseY = useMotionValue(300);
  const springMouseX = useSpring(mouseX, springConfig);
  const springMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);
    
    xPct.set((x / rect.width) * 2 - 1);
    yPct.set((y / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    xPct.set(0);
    yPct.set(0);
  };

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${springMouseX}px ${springMouseY}px, rgba(255,255,255,0.2) 0%, transparent 50%)`;

  return (
    <motion.div 
      ref={containerRef}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group relative w-[25vw] aspect-[4/3] rounded-[2rem] overflow-hidden flex-shrink-0 cursor-pointer bg-zinc-900 shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out hover:z-50 border border-white/5"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Base Image */}
      <img 
        src={src} 
        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" 
        alt={alt} 
        referrerPolicy="no-referrer" 
      />
      
      {/* Smooth Glare */}
      <motion.div 
        className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
        style={{ background: glareBackground }}
      />
      
      {/* Subtle Vignette */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 group-hover:opacity-0 transition-opacity duration-500" />
    </motion.div>
  );
};

const abstractImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1614850715649-1d0106293bd1?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=800&auto=format&fit=crop"
];

const tools = [
  { name: "WordPress", icon: "https://cdn.simpleicons.org/wordpress" },
  { name: "Elementor", icon: "https://cdn.simpleicons.org/elementor" },
  { name: "Webflow", icon: "https://cdn.simpleicons.org/webflow" },
  { name: "Figma", icon: "https://cdn.simpleicons.org/figma" },
  { name: "React", icon: "https://cdn.simpleicons.org/react" },
  { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify" },
  { name: "Custom Coding", icon: "custom" },
];

const ToolsMarquee = () => {
  return (
    <section className="py-10 bg-[#050505] border-y border-white/5 overflow-hidden flex items-center">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-20 md:gap-24 pr-20 md:pr-24 items-center flex-shrink-0">
            {tools.map((tool, index) => (
              <div key={index} className="flex items-center gap-5 group cursor-pointer">
                {tool.icon === 'custom' ? (
                  <Code2 className="w-10 h-10 text-zinc-500 transition-colors duration-300 group-hover:text-white" />
                ) : (
                  <img 
                    src={tool.icon} 
                    alt={tool.name} 
                    className="w-10 h-10 object-contain filter grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100" 
                  />
                )}
                <span className="font-sans font-bold text-xl tracking-[0.2em] text-zinc-500 transition-colors duration-300 group-hover:text-white uppercase whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

const ProjectsGallery = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth the scroll progress for weighty momentum
  const smoothProgress = useSpring(scrollYProgress, { damping: 25, stiffness: 100 });

  const x1 = useTransform(smoothProgress, [0, 1], ["0%", "-30%"]);
  const x2 = useTransform(smoothProgress, [0, 1], ["-30%", "0%"]);

  return (
    <section ref={containerRef} className="py-32 bg-black overflow-hidden relative flex flex-col items-center justify-center min-h-[100vh]">
      
      <div className="flex flex-col gap-3 w-full origin-center" style={{ transform: "rotateZ(-6deg) scale(1.15)" }}>
        {/* Row 1 */}
        <motion.div 
          style={{ x: x1, willChange: "transform" }} 
          className="flex gap-3 w-[300vw] -ml-[20vw]"
        >
          <div className="flex gap-3 w-full origin-center">
            {abstractImages.map((src, i) => (
              <PremiumImageCard key={`r1-${i}`} src={src} alt="Abstract 3D Render" />
            ))}
          </div>
        </motion.div>
        {/* Row 2 */}
        <motion.div 
          style={{ x: x2, willChange: "transform" }} 
          className="flex gap-3 w-[300vw] -ml-[40vw]"
        >
          <div className="flex gap-3 w-full origin-center">
            {[...abstractImages].reverse().map((src, i) => (
              <PremiumImageCard key={`r2-${i}`} src={src} alt="Abstract 3D Render" />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const BouncingLetter = ({ letter }: { letter: string }) => {
  const { repeatDelay, initialDelay, bounceRotate } = useMemo(() => ({
    repeatDelay: Math.random() * 5 + 3,
    initialDelay: 2 + Math.random() * 2,
    bounceRotate: Math.random() > 0.5 ? 10 : -10
  }), []);

  return (
    <motion.span 
      variants={{
        hidden: { opacity: 0, y: 80, x: -40, rotate: -30 },
        visible: {
          opacity: 1, y: 0, x: 0, rotate: 0,
          transition: { type: "spring", damping: 12, stiffness: 100 }
        }
      }} 
      className="inline-block"
    >
      <motion.span
        className="inline-block"
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1], rotate: [0, bounceRotate, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatDelay: repeatDelay,
          delay: initialDelay,
          ease: "easeInOut"
        }}
      >
        {letter === " " ? "\u00A0" : letter}
      </motion.span>
    </motion.span>
  );
};

const ScrubbingShape = ({ src, className, x, y, rotate, opacity, scale = 1, customFilter = "" }: any) => (
  <motion.div
    style={{ x, y, rotate, opacity, scale, willChange: "transform, opacity" }}
    className={`absolute z-0 pointer-events-none ${className}`}
  >
    <motion.div
      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="w-full h-full"
    >
      <div className="w-full h-full">
        <img 
          src={src} 
          alt="3D Abstract Shape" 
          className="w-full h-full object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]" 
          style={{ filter: customFilter }}
          referrerPolicy="no-referrer"
        />
      </div>
    </motion.div>
  </motion.div>
);

const AboutSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Apply spring for inertia
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // Shape 1: Purple Balloon Cube (Right Side)
  // Enters first, leaves early
  const x1 = useTransform(smoothProgress, [0, 0.35, 0.6, 1], ["100%", "30%", "30%", "100%"]);
  const y1 = useTransform(smoothProgress, [0, 1], ["-20%", "20%"]);
  const rotate1 = useTransform(smoothProgress, [0, 1], [-45, 45]);
  const opacity1 = useTransform(smoothProgress, [0, 0.15, 0.75, 1], [0, 1, 1, 0]);

  // Shape 2: Flower (Right Side)
  // Enters last, leaves late
  const x2 = useTransform(smoothProgress, [0.15, 0.5, 0.7, 1], ["100%", "-200%", "-200%", "100%"]);
  const y2 = useTransform(smoothProgress, [0, 1], ["0%", "0%"]);
  const rotate2 = useTransform(smoothProgress, [0, 1], [0, 0]);
  const opacity2 = useTransform(smoothProgress, [0.05, 0.25, 0.85, 1], [0, 1, 1, 0]);

  // Shape 3: Silver Balloon Catalyst (Left Side)
  // Enters second, leaves last
  const x3 = useTransform(smoothProgress, [0.05, 0.45, 0.8, 1], ["-100%", "-30%", "-30%", "-100%"]);
  const y3 = useTransform(smoothProgress, [0, 1], ["10%", "-10%"]);
  const rotate3 = useTransform(smoothProgress, [0, 1], [-90, 90]);
  const opacity3 = useTransform(smoothProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  // Shape 4: Heart (Left Side)
  // Enters third, leaves early
  const x4 = useTransform(smoothProgress, [0.1, 0.4, 0.65, 1], ["-100%", "-20%", "-20%", "-100%"]);
  const y4 = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);
  const rotate4 = useTransform(smoothProgress, [0, 1], [-30, 30]);
  const opacity4 = useTransform(smoothProgress, [0.05, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="about" ref={containerRef} className="py-40 bg-black relative flex flex-col items-center justify-center text-center px-6 overflow-hidden perspective-1000">
      
      {/* Background 3D Object 1 (Purple Balloon Cube - Right) */}
      <ScrubbingShape
        src="/purple balloon cube.png"
        className="top-[5%] right-0 w-[340px] h-[340px] md:w-[500px] md:h-[500px] hidden md:block"
        x={x1} y={y1} rotate={rotate1} opacity={opacity1}
      />

      {/* Background 3D Object 2 (Flower - Right) */}
      <ScrubbingShape
        src="/pink flower.png"
        className="-bottom-6 md:-bottom-10 right-0 w-[120px] h-[120px] md:w-[320px] md:h-[320px] opacity-30 md:opacity-100 pointer-events-none"
        x={x2} y={y2} rotate={rotate2} opacity={opacity2}
      />

      {/* Background 3D Object 3 (Silver Balloon Catalyst - Left) */}
      <ScrubbingShape
        src="/silver balloon catalyst.png"
        className="top-[5%] left-0 w-[260px] h-[260px] md:w-[390px] md:h-[390px] hidden md:block"
        x={x3} y={y3} rotate={rotate3} opacity={opacity3}
      />

      {/* Background 3D Object 4 (Red Heart - Left) */}
      <ScrubbingShape
        src="/red heart.png"
        className="bottom-[5%] left-0 w-[100px] h-[100px] md:w-[360px] md:h-[360px] opacity-30 md:opacity-100 pointer-events-none"
        x={x4} y={y4} rotate={rotate4} opacity={opacity4}
      />

      {/* Text Content (Middle Layer) */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center w-full"
      >
        <div className="flex flex-col items-center w-full">
          <LiquidHeading />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <p className="max-w-2xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-12 font-medium drop-shadow-lg">
              With over five years of experience in design, I specialize in branding, web design, and user experience. I love collaborating with businesses that want to stand out and showcase their best side.
              <br/><br/>
              Let's create something amazing together!
            </p>
            <button className="group relative px-10 py-3.5 rounded-full text-white font-bold tracking-wide text-sm transition-all duration-500 hover:scale-105 hover:-rotate-3 hover:shadow-[0_0_0_2px_white]">
              {/* Button Background with Liquid Gravity Shift */}
              <div 
                className="absolute inset-0 rounded-full transition-all duration-700 ease-in-out bg-[length:200%_100%] bg-[position:0%_0%] group-hover:bg-[position:100%_0%]"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #000000 5%, #90005a 15%, #e60099 25%, #9b33ff 37.5%, #f48c67 50%, #9b33ff 62.5%, #e60099 75%, #90005a 85%, #000000 95%)'
                }}
              ></div>
              
              {/* Crisp Inner Border */}
              <div className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] pointer-events-none"></div>

              {/* Text */}
              <span className="relative z-10">CONTACT ME</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
};

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 60%", "start 10%"]
  });

  const fillColor = useTransform(scrollYProgress, [0, 1], ["rgba(0,0,0,0)", "rgba(0,0,0,1)"]);

  const services = [
    { num: "01", title: "3D MODELING", desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations." },
    { num: "02", title: "3D RENDERING", desc: "High-quality photorealistic renders that showcase designs with realistic lighting, textures, and shadows." },
    { num: "03", title: "3D ANIMATION", desc: "Dynamic animations to bring characters, products, or environments to life for marketing, gaming, or storytelling." },
    { num: "04", title: "PRODUCT DESIGN", desc: "Precise 3D modeling and rendering for showcasing or prototyping consumer products." },
    { num: "05", title: "OPTIMIZATION", desc: "Optimizing 3D designs prepared and optimized for 3D printing technology and real-time engines." }
  ];

  const headingText1 = "MY";
  const headingText2 = "SERVICES";
  const descText = "Elevating brands through premium 3D design, animation, and photorealistic rendering.";
  const descWords = descText.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const descContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.015, delayChildren: 0.4 }
    }
  };

  const headingLetterVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        opacity: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
      } 
    }
  };

  const descLetterVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-white text-black px-4 md:px-24 relative overflow-hidden rounded-t-[3rem] -mt-12 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8">
          <motion.h2 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="font-display text-5xl md:text-8xl leading-none uppercase tracking-tight flex flex-col"
          >
            <div className="flex overflow-hidden pb-2">
              {headingText1.split("").map((char, i) => (
                <motion.span key={i} variants={headingLetterVariants} style={{ color: fillColor, WebkitTextStroke: "2px #000" }}>{char}</motion.span>
              ))}
            </div>
            <div className="flex overflow-hidden pb-2">
              {headingText2.split("").map((char, i) => (
                <motion.span key={i} variants={headingLetterVariants} style={{ color: fillColor, WebkitTextStroke: "2px #000" }}>{char}</motion.span>
              ))}
            </div>
          </motion.h2>
          <motion.p 
            variants={descContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-xl text-zinc-500 max-w-md pb-4 font-medium flex flex-wrap gap-x-1.5 gap-y-1"
          >
            {descWords.map((word, i) => (
              <span key={i} className="inline-flex overflow-hidden pb-1">
                {word.split("").map((char, j) => (
                  <motion.span key={j} variants={descLetterVariants}>{char}</motion.span>
                ))}
              </span>
            ))}
          </motion.p>
        </div>
        
        <div className="flex flex-col w-full border-t-2 border-zinc-100">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              className="border-b-2 border-zinc-100 overflow-hidden group"
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="py-10 flex items-center cursor-pointer relative z-10">
                <span 
                  className={`font-display text-4xl md:text-5xl w-16 md:w-24 transition-all duration-500 ${activeIndex === i ? 'text-transparent bg-clip-text animate-gradient-shift' : 'text-zinc-300'}`}
                  style={activeIndex === i ? { 
                    backgroundImage: 'linear-gradient(90deg, #000000 5%, #90005a 15%, #e60099 25%, #9b33ff 37.5%, #f48c67 50%, #9b33ff 62.5%, #e60099 75%, #90005a 85%, #000000 95%)',
                    backgroundSize: '200% auto'
                  } : {}}
                >
                  {s.num}
                </span>
                <h3 className={`font-display text-3xl md:text-6xl transition-all duration-500 ${activeIndex === i ? 'md:translate-x-4 text-black' : 'text-zinc-400 group-hover:text-zinc-600'}`}>
                  {s.title}
                </h3>
                <div className={`ml-auto transition-all duration-500 hidden md:block ${activeIndex === i ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                  <div className="w-16 h-16 rounded-full overflow-hidden relative flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]">
                    <div className="absolute inset-[-20%] liquid-mesh blur-[2px]"></div>
                    <ArrowUpRight className="w-8 h-8 text-white relative z-10" />
                  </div>
                </div>
              </div>
              
              <motion.div 
                initial={false}
                animate={{ height: activeIndex === i ? 'auto' : 0, opacity: activeIndex === i ? 1 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pb-12 md:pl-24 pr-0 md:pr-8 flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                  <p className="text-xl md:text-2xl text-zinc-600 leading-relaxed max-w-xl font-medium">
                    {s.desc}
                  </p>
                  <div className="flex-1 w-full h-[200px] md:h-[300px] rounded-[2rem] overflow-hidden relative group/img">
                     <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/20 to-violet-600/20 mix-blend-multiply z-10 transition-opacity duration-500 group-hover/img:opacity-0" />
                     <img 
                       src={`https://picsum.photos/seed/3dservice${i}/800/600`} 
                       className="w-full h-full object-cover grayscale transition-all duration-700 group-hover/img:grayscale-0 group-hover/img:scale-110" 
                       alt={s.title} 
                       referrerPolicy="no-referrer" 
                     />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedProjects = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  const bgY1 = useTransform(smoothProgress, [0, 1], [0, -500]);
  const bgY2 = useTransform(smoothProgress, [0, 1], [0, 500]);

  const projects = [
    { num: "01", title: "CLIENT", subtitle: "FruitSphere", images: ["projA1", "projA2", "projA3"] },
    { num: "02", title: "CLIENT", subtitle: "Steel Forge", images: ["projB1", "projB2", "projB3"] },
    { num: "03", title: "CLIENT", subtitle: "Abstract Creations", images: ["projC1", "projC2", "projC3"] }
  ];

  // Card 0
  const y0 = useTransform(smoothProgress, [0, 0.05, 0.15, 1], ["50vh", "25vh", "0vh", "0vh"]);
  const scale0 = useTransform(smoothProgress, [0, 0.15, 0.35, 0.55, 1], [1, 1, 0.95, 0.9, 0.9]);
  const rotate0 = useTransform(smoothProgress, [0, 0.05, 0.15, 1], [-4, -2, 0, 0]);

  // Card 1
  const y1 = useTransform(smoothProgress, [0, 0.15, 0.35, 1], ["100vh", "100vh", "4vh", "4vh"]);
  const scale1 = useTransform(smoothProgress, [0, 0.15, 0.35, 0.55, 1], [0.95, 0.95, 1, 0.95, 0.95]);
  const rotate1 = useTransform(smoothProgress, [0, 0.15, 0.35, 1], [2, 2, 0, 0]);

  // Card 2
  const y2 = useTransform(smoothProgress, [0, 0.35, 0.55, 1], ["100vh", "100vh", "8vh", "8vh"]);
  const scale2 = useTransform(smoothProgress, [0, 0.35, 0.55, 1], [0.9, 0.9, 1, 1]);
  const rotate2 = useTransform(smoothProgress, [0, 0.35, 0.55, 1], [-2, -2, 0, 0]);

  const transforms = [
    { y: y0, scale: scale0, rotate: rotate0 },
    { y: y1, scale: scale1, rotate: rotate1 },
    { y: y2, scale: scale2, rotate: rotate2 },
  ];

  return (
    <section id="projects" ref={containerRef} className="h-[500vh] bg-black relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col pt-20 md:pt-32 pb-12 md:pb-24 px-4 md:px-24">
        
        {/* Floating 3D Elements */}
        <motion.div 
          style={{ y: bgY1, willChange: "transform" }}
          className="absolute left-[5%] top-[30%] z-0 pointer-events-none hidden md:block"
        >
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.webp" alt="3D Rocket" className="w-32 h-32 object-contain drop-shadow-2xl opacity-80" />
        </motion.div>
        <motion.div 
          style={{ y: bgY2, willChange: "transform" }}
          className="absolute right-[5%] bottom-[20%] z-0 pointer-events-none hidden md:block"
        >
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.webp" alt="3D Sparkles" className="w-40 h-40 object-contain drop-shadow-2xl opacity-80" />
        </motion.div>

        <div className="relative z-10 flex flex-col h-full max-w-6xl mx-auto w-full">
          <h2 className="font-display text-5xl md:text-8xl mb-8 md:mb-12 text-center">PROJECTS</h2>
          <div className="relative flex-1 w-full">
            {projects.map((p, i) => (
              <motion.div 
                key={i} 
                style={{ 
                  y: transforms[i].y, 
                  scale: transforms[i].scale,
                  rotate: transforms[i].rotate,
                  zIndex: 10 + i
                }}
                className="absolute top-0 left-0 w-full h-full border-2 border-white rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-12 items-stretch bg-black origin-top"
              >
                <div className="w-full md:w-1/3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <span className="font-display text-6xl text-transparent [-webkit-text-stroke:2px_white]">{p.num}</span>
                      <div className="h-[2px] flex-1 bg-white"></div>
                    </div>
                    <h4 className="font-bold tracking-widest uppercase text-sm text-white mb-2">{p.title}</h4>
                    <p className="font-display text-4xl md:text-5xl text-transparent [-webkit-text-stroke:1px_white] leading-none">{p.subtitle}</p>
                  </div>
                  
                  <div className="mt-12 md:mt-0">
                    <button className="group flex items-center gap-4 px-8 py-4 rounded-full border-2 border-white bg-transparent text-white hover:bg-white hover:text-black transition-colors uppercase text-sm font-bold tracking-wider whitespace-nowrap">
                      Live Project
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                  </div>
                </div>
                
                <div className="w-full md:w-2/3 grid grid-cols-3 gap-4 h-full">
                   <div className="col-span-2 rounded-3xl border-2 border-white relative overflow-hidden group">
                     <img src={`https://picsum.photos/seed/${p.images[0]}/800/600`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Project" referrerPolicy="no-referrer" />
                   </div>
                   <div className="col-span-1 flex flex-col gap-4 h-full">
                     <div className="rounded-3xl border-2 border-white relative overflow-hidden flex-1 group">
                       <img src={`https://picsum.photos/seed/${p.images[1]}/400/300`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Project" referrerPolicy="no-referrer" />
                     </div>
                     <div className="rounded-3xl border-2 border-white relative overflow-hidden flex-1 group">
                       <img src={`https://picsum.photos/seed/${p.images[2]}/400/300`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Project" referrerPolicy="no-referrer" />
                     </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial, index }: { testimonial: any, index: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(200);
  const mouseY = useMotionValue(150);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div 
      ref={containerRef}
      className="group relative w-[400px] flex-shrink-0 border-[3px] border-white/40 rounded-[2rem] p-8 bg-transparent transition-all duration-500 ease-out cursor-pointer overflow-hidden flex flex-col justify-between"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Liquid Ripple Inversion Overlay */}
      <motion.div 
        className="absolute pointer-events-none bg-white rounded-full mix-blend-difference z-50"
        style={{ 
          width: 1000, 
          height: 1000, 
          left: useTransform(mouseX, x => x - 500), 
          top: useTransform(mouseY, y => y - 500) 
        }}
        initial={{ scale: 0 }}
        animate={{ scale: isHovered ? 1.5 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <p className="text-white mb-8 leading-relaxed font-medium">"{testimonial.text}"</p>
        
        {/* Outlined User Info */}
        <div className="flex items-center gap-4 border-[2px] border-white/40 rounded-2xl p-4 mt-auto">
          <img src={`https://picsum.photos/seed/user${index}/100/100`} className="relative z-[60] w-12 h-12 rounded-full object-cover border border-white/40" alt="User" referrerPolicy="no-referrer" />
          <div>
            <h4 className="font-bold uppercase tracking-wider text-sm text-white">{testimonial.name}</h4>
            <p className="text-white/80 text-xs uppercase tracking-widest">{testimonial.title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  const x1 = useTransform(smoothProgress, [0, 1], ["-10%", "10%"]);
  const x2 = useTransform(smoothProgress, [0, 1], ["10%", "-10%"]);

  const testimonials = [
    { name: "JOHN DOE", title: "CEO, TechCorp", text: "Alex is an absolute professional. He delivered beyond our expectations and brought our vision to life with incredible 3D animations." },
    { name: "SARAH SMITH", title: "Design Lead", text: "The attention to detail in the 3D models was astounding. It completely elevated our product launch." },
    { name: "MIKE JOHNSON", title: "Creative Director", text: "Working with Alex was a breeze. Fast turnaround, excellent communication, and top-tier results." },
    { name: "EMILY CHEN", title: "Marketing Head", text: "Our engagement skyrocketed after using the 3D assets Alex created for our campaign." },
    { name: "DAVID LEE", title: "Founder, StartupX", text: "A true visionary in the 3D space. The abstract creations were exactly what our brand needed." },
    { name: "ANNA WILSON", title: "Art Director", text: "Incredible photorealism. The renders looked better than the actual physical products." }
  ];

  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section ref={containerRef} className="py-20 md:py-32 bg-black px-4 md:px-8 overflow-hidden relative z-20 mt-[-100vh] border-t border-zinc-800 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      {/* Floating 3D Background Objects */}
      <motion.div 
        style={{ y: useTransform(smoothProgress, [0, 1], [100, -100]), rotate: useTransform(smoothProgress, [0, 1], [0, 90]), willChange: "transform" }}
        className="absolute left-10 top-20 z-0 pointer-events-none hidden md:block"
      >
        <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f498/512.webp" alt="3D Heart" className="w-32 h-32 object-contain drop-shadow-2xl opacity-60" />
      </motion.div>
      <motion.div 
        style={{ y: useTransform(smoothProgress, [0, 1], [-100, 100]), rotate: useTransform(smoothProgress, [0, 1], [0, -90]), willChange: "transform" }}
        className="absolute right-10 bottom-20 z-0 pointer-events-none hidden md:block"
      >
        <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f389/512.webp" alt="3D Party Popper" className="w-40 h-40 object-contain drop-shadow-2xl opacity-60" />
      </motion.div>

      <h2 className="font-display text-4xl md:text-7xl mb-12 md:mb-20 text-center relative z-10">
        WHAT CLIENTS<br/>ARE SAYING 😍
      </h2>
      
      <div className="flex flex-col gap-8 relative z-10">
        {/* Row 1 - Slides Right */}
        <motion.div style={{ x: x1, willChange: "transform" }} className="flex gap-6 w-[200vw] -ml-[50vw] justify-center">
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} testimonial={t} index={i} />
          ))}
        </motion.div>

        {/* Row 2 - Slides Left */}
        <motion.div style={{ x: x2, willChange: "transform" }} className="flex gap-6 w-[200vw] -ml-[50vw] justify-center">
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} testimonial={t} index={i + 10} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const FooterLink = ({ href, children, icon: Icon }: { href: string, children: React.ReactNode, icon?: any }) => (
  <a href={href} className="group relative flex items-center overflow-hidden text-lg text-zinc-300 w-fit py-1">
    <span className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full">{children}</span>
    <span className="absolute inset-0 flex items-center transition-transform duration-300 ease-in-out translate-y-full group-hover:translate-y-0 text-white">
      {Icon ? <Icon className="w-5 h-5" /> : children}
    </span>
  </a>
);

const footerShapes = [
  {
    baseColor: "text-white",
    hoverColor: "hover:text-[#00f0ff]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <circle cx="30" cy="30" r="30"/>
        <circle cx="70" cy="30" r="30"/>
        <circle cx="30" cy="70" r="30"/>
        <circle cx="70" cy="70" r="30"/>
      </svg>
    )
  },
  {
    baseColor: "text-[#f472b6]",
    hoverColor: "hover:text-[#e0ff00]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <circle cx="25" cy="25" r="22"/>
        <circle cx="75" cy="25" r="22"/>
        <circle cx="25" cy="75" r="22"/>
        <circle cx="75" cy="75" r="22"/>
      </svg>
    )
  },
  {
    baseColor: "text-white",
    hoverColor: "hover:text-[#e0ff00]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <path d="M 100 0 V 50 A 50 50 0 0 1 0 50 H 35 A 15 15 0 0 0 65 50 V 0 Z" />
      </svg>
    )
  },
  {
    baseColor: "text-[#a855f7]",
    hoverColor: "hover:text-[#00ff00]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <circle cx="50" cy="50" r="50"/>
      </svg>
    )
  },
  {
    baseColor: "text-white",
    hoverColor: "hover:text-[#00ff00]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <polygon points="40,0 100,0 80,45 20,45" />
        <polygon points="20,55 80,55 60,100 0,100" />
      </svg>
    )
  },
  {
    baseColor: "text-[#fb923c]",
    hoverColor: "hover:text-[#00aaff]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <path d="M 45 5 A 45 45 0 0 0 45 95 Z" />
        <path d="M 55 5 A 45 45 0 0 1 55 95 Z" />
      </svg>
    )
  },
  {
    baseColor: "text-white",
    hoverColor: "hover:text-[#00aaff]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full fill-current transition-colors duration-500">
        <polygon points="50,0 100,45 0,45" />
        <polygon points="50,55 100,100 0,100" />
      </svg>
    )
  },
  {
    baseColor: "text-[#ff0055]",
    hoverColor: "hover:text-[#00f0ff]",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full transition-colors duration-500">
        <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="30"/>
      </svg>
    )
  }
];

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white rounded-t-[3rem] pt-24 pb-12 px-4 md:px-12 relative z-30 -mt-12 flex flex-col">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start gap-12 mb-20 px-4 md:px-12">
        {/* Left: Name */}
        <div className="w-full md:w-1/3">
          <h3 className="font-display text-4xl md:text-6xl leading-none mb-4 uppercase">SHARIF<br/>PATHAN</h3>
          <p className="text-zinc-400 text-sm max-w-xs">Crafting bold and memorable digital experiences.</p>
        </div>

        {/* Middle: Links */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          <h4 className="font-bold uppercase tracking-widest text-sm text-zinc-500 mb-4">Navigation</h4>
          {navItems.map((item) => (
            <FooterLink key={item.name} href={`#${item.name.toLowerCase()}`} icon={item.icon}>
              {item.name}
            </FooterLink>
          ))}
        </div>

        {/* Right: Contact & Social */}
        <div className="w-full md:w-1/3 flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-sm text-zinc-500 mb-2">Contact</h4>
            <FooterLink href="mailto:sharif@example.com" icon={Mail}>sharif@example.com</FooterLink>
            <FooterLink href="tel:+1234567890" icon={Phone}>+1 (234) 567-890</FooterLink>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-sm text-zinc-500 mb-2">Social</h4>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-300 hover:text-white transition-transform hover:scale-110 duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-zinc-300 hover:text-white transition-transform hover:scale-110 duration-300">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-zinc-300 hover:text-white transition-transform hover:scale-110 duration-300">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Shapes */}
      <div className="w-full pt-12 border-t border-white/10 flex justify-between items-center gap-1 md:gap-2 px-2 md:px-4">
        {footerShapes.map((shape, index) => (
          <div 
            key={index} 
            className={`w-[11%] aspect-square cursor-pointer transition-colors duration-500 ${shape.baseColor} ${shape.hoverColor}`}
          >
            {shape.svg}
          </div>
        ))}
      </div>
    </footer>
  );
};

const AnimatedContactHeading = () => {
  const text = "LET'S\nGET IN\nTOUCH";
  const lines = text.split('\n');

  return (
    <motion.h2 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="font-display text-6xl md:text-8xl mb-4 leading-none flex flex-col"
    >
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex overflow-visible">
          {line.split('').map((char, charIndex) => {
            const globalIndex = lineIndex * 10 + charIndex;
            const xOffset = (globalIndex % 2 === 0 ? 1 : -1) * (20 + (globalIndex % 5) * 10);
            const rotateOffset = (globalIndex % 3 === 0 ? 1 : -1) * (10 + (globalIndex % 4) * 5);
            
            return (
              <motion.span 
                key={charIndex} 
                variants={{
                  hidden: { opacity: 0, y: 100, x: xOffset, rotate: rotateOffset },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    x: 0, 
                    rotate: 0,
                    transition: { 
                      type: "spring", 
                      damping: 12, 
                      stiffness: 150,
                      delay: globalIndex * 0.05 
                    }
                  }
                }}
                className="inline-block whitespace-pre"
              >
                {char}
              </motion.span>
            );
          })}
        </div>
      ))}
    </motion.h2>
  );
};

const AnimatedInput = ({ placeholder, type = "text", isTextArea = false, delay = 0, name, required }: { placeholder: string, type?: string, isTextArea?: boolean, delay?: number, name?: string, required?: boolean }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const isActive = isFocused || hasValue;
  const baseClasses = "w-full bg-zinc-100 hover:bg-zinc-200/80 focus:bg-white transition-all duration-300 rounded-2xl px-6 pt-8 pb-3 outline-none text-lg text-black border-2 border-transparent focus:shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative z-10";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="relative mb-6 group"
    >
      {isTextArea ? (
        <textarea 
          name={name}
          required={required}
          rows={4} 
          className={`${baseClasses} resize-none`}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => { setIsFocused(false); setHasValue(e.target.value.length > 0); }}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
        />
      ) : (
        <input 
          name={name}
          required={required}
          type={type} 
          className={baseClasses}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => { setIsFocused(false); setHasValue(e.target.value.length > 0); }}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
        />
      )}

      <div className={`absolute left-6 pointer-events-none flex transition-all duration-300 z-20 ${isActive ? 'top-3 text-xs font-bold tracking-wider text-black/40 uppercase' : 'top-5 text-lg text-black/60'}`}>
        {placeholder}
      </div>

      <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible rounded-2xl">
        <motion.rect
          x="0" y="0" width="100%" height="100%" rx="16" ry="16"
          fill="none" stroke="#d946ef" strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay, ease: "linear", opacity: { duration: 1.8, delay, times: [0, 0.1, 0.9, 1] } }}
        />
      </svg>

      <motion.div
        initial={{ left: "16px", top: "0%", opacity: 0 }}
        whileInView={{ 
          left: ["16px", "calc(100% - 16px)", "100%", "100%", "calc(100% - 16px)", "16px", "0%", "0%", "16px"],
          top:  ["0%", "0%", "16px", "calc(100% - 16px)", "100%", "100%", "calc(100% - 16px)", "16px", "0%"],
          opacity: [0, 1, 1, 0]
        }}
        viewport={{ once: true }}
        transition={{ 
          left: { duration: 1.5, delay, ease: "linear", times: [0, 0.412, 0.440, 0.472, 0.500, 0.912, 0.940, 0.972, 1] },
          top: { duration: 1.5, delay, ease: "linear", times: [0, 0.412, 0.440, 0.472, 0.500, 0.912, 0.940, 0.972, 1] },
          opacity: { duration: 1.5, delay, ease: "linear", times: [0, 0.1, 0.9, 1] }
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 text-fuchsia-600 z-30"
      >
        <Pencil className="w-5 h-5 drop-shadow-md" />
      </motion.div>
    </motion.div>
  );
};

const AnimatedSubmitButton = ({ isSubmitting }: { isSubmitting?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.button 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 1.3, duration: 0.4 }}
      type="submit" 
      disabled={isSubmitting}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative self-start flex items-center gap-6 pl-8 pr-2 py-2 bg-black/5 backdrop-blur-xl border border-black/10 rounded-full overflow-hidden transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.05)] mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      <motion.div 
        className="absolute pointer-events-none rounded-full z-0"
        style={{ 
          width: 400, 
          height: 400, 
          left: useTransform(mouseX, x => x - 200), 
          top: useTransform(mouseY, y => y - 200),
          background: "radial-gradient(circle, #d946ef 0%, #a855f7 50%, #ec4899 100%)"
        }}
        initial={{ scale: 0 }}
        animate={{ scale: isHovered ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <span className="text-[0.7rem] font-bold tracking-[0.25em] text-black group-hover:text-white transition-colors duration-300 uppercase relative z-10">
        {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
      </span>
      <div className="w-12 h-12 bg-black group-hover:bg-white rounded-full flex items-center justify-center group-hover:scale-95 transition-all duration-500 relative z-10">
        <ArrowUpRight className="w-5 h-5 text-white group-hover:text-fuchsia-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
      </div>
    </motion.button>
  );
};

const ThankYouPopup = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white text-black p-8 md:p-12 rounded-[2rem] max-w-md w-full shadow-2xl flex flex-col items-center text-center relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-fuchsia-100 text-fuchsia-600 rounded-full flex items-center justify-center mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 className="font-display text-3xl md:text-4xl mb-4">THANK YOU!</h3>
            <p className="text-zinc-600 font-medium mb-8">Your message has been sent successfully. I'll get back to you as soon as possible.</p>
            <button 
              onClick={onClose}
              className="px-8 py-3 bg-black text-white rounded-full font-bold tracking-widest text-sm uppercase hover:bg-zinc-800 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ContactSection = () => {
  const containerRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
  const y = useTransform(smoothProgress, [0, 1], [100, -100]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch("https://formspree.io/f/xqegvlrq", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      if (response.ok) {
        setShowPopup(true);
        e.currentTarget.reset();
      }
    } catch (error) {
      console.error(error);
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" ref={containerRef} className="bg-white text-black rounded-t-[3rem] pt-20 md:pt-32 mt-12 md:mt-20 relative z-20 overflow-hidden">
      <ThankYouPopup isOpen={showPopup} onClose={() => setShowPopup(false)} />
      <motion.div style={{ y, willChange: "transform" }} className="max-w-6xl mx-auto px-4 md:px-24 mb-20 md:mb-32">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-20">
          <div className="w-full md:w-1/2">
            <AnimatedContactHeading />
            <motion.a 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5, duration: 0.5 }}
              href="mailto:alex@3dturner.com" 
              className="text-2xl md:text-3xl font-medium text-fuchsia-600 hover:text-fuchsia-700 transition-colors inline-block mt-8"
            >
              alex@3dturner.com
            </motion.a>
          </div>
          
          <div className="w-full md:w-1/2 pt-4">
            <form className="flex flex-col" onSubmit={handleSubmit}>
              <AnimatedInput placeholder="Full Name" name="name" required type="text" delay={0.1} />
              <AnimatedInput placeholder="Email Address" name="email" required type="email" delay={0.4} />
              <AnimatedInput placeholder="Contact Number" name="phone" type="tel" delay={0.7} />
              <AnimatedInput placeholder="Project Details" name="message" required isTextArea={true} delay={1.0} />
              
              <AnimatedSubmitButton isSubmitting={isSubmitting} />
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default function App() {
  return (
    <div className="bg-black min-h-screen">
      <NavBar />
      <HeroSection />
      <ToolsMarquee />
      <ProjectsGallery />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjects />
      <Testimonials />
      <ContactSection />
      <Footer />
    </div>
  );
}
