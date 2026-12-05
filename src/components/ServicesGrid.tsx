import { motion, useInView, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from "../lib/utils";
import { Smartphone, MousePointer2, Terminal, Server, Database, Cloud, HardDrive, GitMerge, FileCheck, Zap, Mail, Bot, Network, Monitor, ArrowRight } from 'lucide-react';

// Hook: true when viewport is ≤767px (mobile)
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches);
  useEffect(() => {
    const mql = window.matchMedia('(max-width: 768px)');
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);
  return isMobile;
};

const ServiceCard = ({ title, desc, href, index, children, className }: { title: string, desc: string, href?: string, index?: string, children: React.ReactNode, className?: string }) => {
  const isMobile = useIsMobile();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const cardNearViewport = useInView(cardRef, { margin: "200px" });
  
  // Spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D Tilt physics - Gentle and refined
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 40 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 40 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);
  const backgroundTemplate = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(234,112,8,0.12), transparent 50%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    
    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);
    
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (!isMobile) {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={cn("flex flex-col h-full group cursor-default service-card-perf perspective-[1400px] overflow-visible", className)}
    >
      <motion.div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
        style={{ 
           rotateX: isMobile ? 0 : rotateX, 
           rotateY: isMobile ? 0 : rotateY, 
           transformStyle: "preserve-3d" 
        }}
        animate={{ y: (isHovering && !isMobile) ? -6 : 0, scale: (isHovering && !isMobile) ? 1.01 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="w-full aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/10.5] min-h-[220px] sm:min-h-[280px] lg:min-h-[300px] overflow-hidden rounded-[1.5rem] bg-white border border-portfolio-gold/35 group-hover:border-portfolio-gold/60 relative flex items-center justify-center isolate mb-4 sm:mb-6 service-anim-perf transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_4px_30px_rgba(234,112,8,0.08)] group-hover:shadow-[0_4px_40px_rgba(234,112,8,0.18)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ea7008]/40 before:to-transparent before:z-30"
      >
        {/* Soft shadow spotlight following cursor */}
        {!isMobile && (
          <motion.div 
            className="pointer-events-none absolute -inset-px rounded-[1.5rem] opacity-0 transition duration-500 group-hover:opacity-100 z-50"
            style={{
              background: backgroundTemplate
            }}
          />
        )}

        {(!isMobile || cardNearViewport) && children}
      </motion.div>
      <div className="mt-auto px-1 sm:px-0">
        <h3 className="text-sm sm:text-[15px] md:text-[0.92rem] lg:text-[1.02rem] xl:text-[1.14rem] 2xl:text-[1.24rem] font-bold font-display mb-1.5 sm:mb-2 tracking-tight transition-colors duration-500 text-[#121110] whitespace-nowrap">
          {href ? (
            <Link to={href} className="cursor-target inline-flex items-center gap-1.5 sm:gap-2 group-hover:text-portfolio-gold transition-colors whitespace-nowrap">
              {index && (
                <span className="text-[#ea7008] font-mono text-[0.88em] font-bold shrink-0">
                  {index}
                </span>
              )}
              <span className="whitespace-nowrap">{title}</span>
              <ArrowRight size={17} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-portfolio-gold shrink-0 inline-block" />
            </Link>
          ) : (
            <span className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              {index && (
                <span className="text-[#ea7008] font-mono text-[0.88em] font-bold shrink-0">
                  {index}
                </span>
              )}
              <span className="whitespace-nowrap">{title}</span>
            </span>
          )}
        </h3>
        <p className="text-[#5c544d] text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
};

export const WebsiteAnimation = () => {
  const isMobile = useIsMobile();
  const d = isMobile ? 20 : 16;
  const scaleClasses = "scale-[0.65] min-[360px]:scale-[0.75] sm:scale-[0.85] md:scale-[0.75] lg:scale-100";
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 overflow-hidden">
      {/* Premium minimal dot background */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E7EB_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Main Browser Window */}
      {/* Main Browser Window */}
      <div className={cn("relative w-full max-w-[360px] h-[240px] bg-white border border-[#E5E7EB] rounded-xl shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col z-10 origin-center transition-transform duration-300", scaleClasses)}>
        
        {/* Browser Top Bar */}
        <div className="h-8 border-b border-[#E5E7EB] bg-[#F9FAFB] flex items-center px-3 gap-2 shrink-0 relative z-20">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
          </div>
          <div className="flex-1 flex justify-center">
             <div className="w-32 h-4 bg-white border border-[#E5E7EB] rounded flex items-center justify-center">
                <div className="w-16 h-1.5 bg-[#E5E7EB] rounded-full" />
             </div>
          </div>
          {/* Responsive toggles */}
          {!isMobile && (
            <div className="flex gap-1.5 items-center">
             {/* Desktop Toggle */}
             <motion.div 
                animate={{ 
                  backgroundColor: ["#F3F4F6", "#F3F4F6", "#F3F4F6", "#E5E7EB", "#E5E7EB", "#F3F4F6"],
                  color: ["#9CA3AF", "#9CA3AF", "#9CA3AF", "#1F1F1F", "#1F1F1F", "#9CA3AF"]
                }} 
                transition={{ duration: d, times: [0, 0.47, 0.5, 0.5, 0.9, 0.93], repeat: Infinity }} 
                className="w-5 h-4 rounded-[3px] border border-[#E5E7EB] flex items-center justify-center bg-[#F3F4F6] text-[#9CA3AF]"
             >
                <Monitor className="w-2.5 h-2.5" />
             </motion.div>
             {/* Tablet Toggle */}
             <motion.div 
                animate={{ 
                  backgroundColor: ["#E5E7EB", "#E5E7EB", "#E5E7EB", "#F3F4F6", "#F3F4F6", "#E5E7EB"],
                  color: ["#1F1F1F", "#1F1F1F", "#1F1F1F", "#9CA3AF", "#9CA3AF", "#1F1F1F"]
                }} 
                transition={{ duration: d, times: [0, 0.47, 0.5, 0.5, 0.9, 0.93], repeat: Infinity }} 
                className="w-3.5 h-4 rounded-[3px] border border-[#E5E7EB] flex items-center justify-center bg-[#E5E7EB] text-[#1F1F1F]"
             >
                <Smartphone className="w-2 h-2" />
             </motion.div>
            </div>
          )}
        </div>

        {/* Browser Body */}
        <div className="flex-1 flex relative">
          
          {/* Left Sidebar (Components Panel) */}
          <div className="w-16 h-full border-r border-[#E5E7EB] bg-[#F9FAFB] flex flex-col items-center py-3 gap-3 shrink-0 z-20">
             {/* Header Component icon */}
             <div className="w-10 h-8 border border-[#E5E7EB] rounded flex flex-col items-center justify-center gap-1 bg-white">
                <div className="w-5 h-1 bg-[#D1D5DB] rounded-full" />
                <div className="w-3 h-1 bg-[#D1D5DB] rounded-full" />
             </div>
             
             {/* Hero Component */}
             <motion.div 
               animate={{ 
                 borderColor: ["#E5E7EB", "#1F1F1F", "#E5E7EB", "#E5E7EB", "#E5E7EB"],
                 backgroundColor: ["#FFFFFF", "#F3F4F6", "#FFFFFF", "#FFFFFF", "#FFFFFF"]
               }}
               transition={{ duration: d, times: [0, 0.06, 0.1, 0.12, 1], repeat: Infinity }}
               className="w-10 h-10 border border-[#E5E7EB] rounded flex flex-col items-center justify-center gap-1.5 bg-white relative"
             >
                <div className="w-6 h-1.5 bg-[#1F1F1F] rounded-sm" />
                <div className="w-4 h-1 bg-[#9CA3AF] rounded-full" />
             </motion.div>
             
             {/* Cards Component */}
             <motion.div 
               animate={{ 
                 borderColor: ["#E5E7EB", "#E5E7EB", "#E5E7EB", "#1F1F1F", "#E5E7EB", "#E5E7EB"],
                 backgroundColor: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#F3F4F6", "#FFFFFF", "#FFFFFF"]
               }}
               transition={{ duration: d, times: [0, 0.6, 0.62, 0.65, 0.7, 1], repeat: Infinity }}
               className="w-10 h-10 border border-[#E5E7EB] rounded grid grid-cols-2 gap-1 p-1 bg-white"
             >
                <div className="bg-[#D1D5DB] rounded-[2px]" />
                <div className="bg-[#D1D5DB] rounded-[2px]" />
                <div className="bg-[#D1D5DB] rounded-[2px]" />
                <div className="bg-[#D1D5DB] rounded-[2px]" />
             </motion.div>
          </div>

          {/* Canvas Area */}
          <div className="flex-1 bg-[#F3F4F6] flex justify-center items-start pt-4 overflow-hidden relative">
             
             {/* Responsive Canvas Container */}
             <motion.div 
               animate={{ width: ["100%", "100%", "65%", "65%", "100%"] }}
               transition={{ duration: d, times: [0, 0.47, 0.52, 0.9, 0.95], repeat: Infinity, ease: "easeInOut" }}
               className="h-[180px] w-full bg-white border border-[#E5E7EB] rounded-t-lg shadow-sm flex flex-col relative overflow-hidden origin-top"
             >
                {/* Navbar */}
                <div className="h-8 border-b border-[#E5E7EB] flex items-center justify-between px-3 shrink-0">
                   <div className="w-12 h-2.5 bg-[#1F1F1F] rounded-full" />
                   <div className="flex gap-2">
                      <div className="w-4 h-1.5 bg-[#D1D5DB] rounded-full" />
                      <div className="w-4 h-1.5 bg-[#D1D5DB] rounded-full" />
                   </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-3 flex flex-col gap-3 overflow-hidden">
                   {/* Dropped Hero Component */}
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: [0, 0, 1, 1, 1], scale: [0.95, 0.95, 1, 1, 1] }}
                     transition={{ duration: d, times: [0, 0.24, 0.25, 0.28, 1], repeat: Infinity }}
                     className="p-4 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] flex flex-col items-center justify-center gap-2 relative overflow-hidden shrink-0"
                   >
                       {/* Text Loading Animation */}
                       <motion.div animate={{ scaleX: [0, 0, 1, 1, 1] }} transition={{ duration: d, times: [0, 0.28, 0.32, 0.35, 1], repeat: Infinity, ease: "easeOut" }} className="w-[60%] origin-center h-3 bg-[#1F1F1F] rounded-full" />
                       <motion.div animate={{ scaleX: [0, 0, 1, 1, 1] }} transition={{ duration: d, times: [0, 0.3, 0.34, 0.37, 1], repeat: Infinity, ease: "easeOut" }} className="w-[40%] origin-center h-2 bg-[#9CA3AF] rounded-full" />
                       {/* Button fading in */}
                       <motion.div animate={{ opacity: [0, 0, 1, 1, 1], y: [4, 4, 0, 0, 0] }} transition={{ duration: d, times: [0, 0.34, 0.37, 0.4, 1], repeat: Infinity, ease: "easeOut" }} className="mt-1 w-16 h-5 bg-[#1F1F1F] rounded-[4px]" />
                   </motion.div>

                   {/* Dropped Grid Component */}
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: [0, 0, 1, 1, 1], scale: [0.95, 0.95, 1, 1, 1] }}
                     transition={{ duration: d, times: [0, 0.77, 0.78, 0.81, 1], repeat: Infinity }}
                     className="flex flex-wrap gap-2"
                   >
                      <div className="flex-1 min-w-[45%] h-12 bg-[#F9FAFB] border border-[#E5E7EB] rounded-md" />
                      <div className="flex-1 min-w-[45%] h-12 bg-[#F9FAFB] border border-[#E5E7EB] rounded-md" />
                   </motion.div>
                </div>

                {/* Smart Alignment Guides */}
                {/* Guide for Hero */}
                <motion.div 
                  animate={{ opacity: [0, 0, 1, 0, 0] }}
                  transition={{ duration: d, times: [0, 0.22, 0.23, 0.25, 1], repeat: Infinity }}
                  className="absolute top-0 bottom-0 left-[calc(50%-0.5px)] w-[1px] bg-[#3B82F6] z-10"
                />
                {/* Guide for Grid */}
                <motion.div 
                  animate={{ opacity: [0, 0, 1, 0, 0] }}
                  transition={{ duration: d, times: [0, 0.75, 0.76, 0.78, 1], repeat: Infinity }}
                  className="absolute left-3 right-3 top-[118px] h-[1px] bg-[#3B82F6] z-10"
                />
             </motion.div>
          </div>

          {/* The Animated Cursor */}
          <motion.div
            animate={{
              x:     [212, 32, 32,  212, 212, 260, 325, 325, 325, 32,  32,  212, 212, 300, 300, 300, 212],
              y:     [110, 95, 95,  90,  90,  120, 16,  16,  16,  150, 150, 160, 160, 16,  16,  16,  110],
              scale: [1,   1,  0.8, 1,   0.8, 1,   1,   0.8, 1,   1,   0.8, 1,   0.8, 1,   0.8, 1,   1]
            }}
            transition={{ 
              duration: d, 
              times: [0, 0.06, 0.09, 0.22, 0.25, 0.28, 0.44, 0.47, 0.5, 0.62, 0.65, 0.75, 0.78, 0.87, 0.9, 0.93, 1], 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="absolute z-50 pointer-events-none origin-top-left"
            style={{ top: 0, left: 0 }}
          >
            <MousePointer2 className="w-5 h-5 text-[#1F1F1F] drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]" fill="white" />
            
            {/* Dragged Hero Ghost */}
            <motion.div 
              animate={{ opacity: [0, 0, 1, 1, 0, 0], scale: [0.9, 0.9, 1, 1, 0.9, 0.9] }}
              transition={{ duration: d, times: [0, 0.09, 0.1, 0.24, 0.25, 1], repeat: Infinity }}
              className="absolute top-4 left-4 w-32 h-16 bg-white/95 backdrop-blur-sm border-2 border-[#1F1F1F] border-dashed rounded-md shadow-xl flex flex-col items-center justify-center gap-1.5"
            >
               <div className="w-12 h-2 bg-[#D1D5DB] rounded-full" />
               <div className="w-8 h-1.5 bg-[#E5E7EB] rounded-full" />
            </motion.div>

            {/* Dragged Grid Ghost */}
            <motion.div 
              animate={{ opacity: [0, 0, 1, 1, 0, 0], scale: [0.9, 0.9, 1, 1, 0.9, 0.9] }}
              transition={{ duration: d, times: [0, 0.65, 0.66, 0.77, 0.78, 1], repeat: Infinity }}
              className="absolute top-4 left-4 w-32 h-12 bg-white/95 backdrop-blur-sm border-2 border-[#1F1F1F] border-dashed rounded-md shadow-xl grid grid-cols-2 gap-1.5 p-1.5"
            >
               <div className="bg-[#E5E7EB] rounded-sm" />
               <div className="bg-[#E5E7EB] rounded-sm" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export const WebAppAnimation = () => {
  const isMobile = useIsMobile();
  const d = isMobile ? 1.3 : 1;
  const scaleClasses = "scale-[0.65] min-[360px]:scale-[0.75] sm:scale-[0.85] md:scale-[0.75] lg:scale-100";
  return (
    <div className="relative w-full h-full flex items-center justify-center p-6 overflow-hidden">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_50%,transparent_100%)]" />

       {/* CI/CD Pipeline on the left */}
       <div className={cn("relative w-full max-w-[320px] h-[240px] flex items-center justify-center origin-center transition-transform duration-300", scaleClasses)}>
         {/* CI/CD Pipeline on the left */}
         <div className="absolute left-0 sm:left-6 top-1/2 -translate-y-1/2 w-8 flex flex-col gap-3 z-10">
          {(isMobile ? [1, 2, 3] : [1, 2, 3, 4]).map((_step, i) => (
             <motion.div 
               key={i}
               animate={{ 
                 backgroundColor: ["#FFFFFF", "#1F1F1F", "#FFFFFF"],
                 borderColor: ["#E5E7EB", "#1F1F1F", "#E5E7EB"]
               }}
               transition={{ duration: 4 * d, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
               className="w-7 h-7 rounded-full border bg-white flex items-center justify-center shadow-sm"
             >
                <motion.div 
                  animate={{ backgroundColor: ["#D1D5DB", "#FFFFFF", "#D1D5DB"] }}
                  transition={{ duration: 4 * d, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
                  className="w-1.5 h-1.5 rounded-full"
                />
             </motion.div>
          ))}
       </div>

       {/* Architecture diagram */}
       <div className="w-[220px] h-[220px] ml-10 relative flex flex-col items-center justify-between z-10">
          {/* Client Application */}
          <div className="w-36 h-10 bg-white border border-[#D1D5DB] rounded-lg shadow-sm flex items-center justify-center gap-2 z-20 relative">
             <Smartphone className="w-4 h-4 text-[#3A3A3A]" />
             <span className="text-[10px] font-bold text-[#1F1F1F] uppercase tracking-widest">Client App</span>
             {/* Ping pulse */}
               {!isMobile && (
                 <motion.div animate={{ opacity: [1, 0], scale: [1, 2] }} transition={{ duration: 2 * d, repeat: Infinity }} className="absolute -right-1 -top-1 w-2 h-2 bg-[#3A3A3A] rounded-full" />
               )}
            </div>

          {/* API Gateway */}
          <div className="w-48 h-10 bg-[#1F1F1F] border border-[#3A3A3A] rounded-lg shadow-lg flex items-center justify-center gap-2 z-20">
             <Network className="w-4 h-4 text-white" />
             <span className="text-[10px] font-bold text-white uppercase tracking-widest">API Gateway</span>
          </div>

          {/* Microservices */}
          <div className="w-full flex justify-between z-20 gap-2">
             <div className="w-[60px] h-[60px] bg-white border border-[#E5E7EB] rounded-xl shadow-sm flex flex-col items-center justify-center gap-1.5">
                <Database className="w-5 h-5 text-[#3A3A3A]" />
                <div className="w-8 h-1 bg-[#E5E7EB] rounded-full" />
             </div>
             <div className="w-[60px] h-[60px] bg-white border border-[#E5E7EB] rounded-xl shadow-sm flex flex-col items-center justify-center gap-1.5">
                <Server className="w-5 h-5 text-[#3A3A3A]" />
                <div className="w-8 h-1 bg-[#E5E7EB] rounded-full" />
             </div>
             <div className="w-[60px] h-[60px] bg-[#3A3A3A] border border-[#1F1F1F] rounded-xl shadow-lg flex flex-col items-center justify-center gap-1.5 relative overflow-hidden">
                <motion.div animate={{ y: ["-100%", "100%"] }} transition={{ duration: 2 * d, repeat: Infinity, ease: "linear" }} className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
                <Terminal className="w-5 h-5 text-white" />
                <div className="w-8 h-1 bg-[#6B7280] rounded-full" />
             </div>
          </div>

          {/* SVG connecting paths & Data flow */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
             {/* Lines */}
             <path d="M110,40 L110,85" className="stroke-[#D1D5DB] stroke-[1.5] fill-none" strokeDasharray="4 4" />
             <path d="M110,125 L30,160" className="stroke-[#D1D5DB] stroke-[1.5] fill-none" />
             <path d="M110,125 L110,160" className="stroke-[#D1D5DB] stroke-[1.5] fill-none" />
             <path d="M110,125 L190,160" className="stroke-[#D1D5DB] stroke-[1.5] fill-none" />
             
             {/* Animated Request Down */}
             <motion.circle r="3" fill="#1F1F1F"
                initial={{ cx: 110, cy: 40 }} animate={{ cy: [40, 85], cx: [110, 110], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear" }}
             />
             <motion.circle r="3" fill="#1F1F1F"
                initial={{ cx: 110, cy: 125 }} animate={{ cy: [125, 160], cx: [110, 30], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 1.2 * d }}
             />
             <motion.circle r="3" fill="#1F1F1F"
                initial={{ cx: 110, cy: 125 }} animate={{ cy: [125, 160], cx: [110, 110], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 1.4 * d }}
             />
             <motion.circle r="3" fill="#1F1F1F"
                initial={{ cx: 110, cy: 125 }} animate={{ cy: [125, 160], cx: [110, 190], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 1.6 * d }}
             />

             {/* Animated Response Up */}
             <motion.circle r="3" fill="#6B7280"
                initial={{ cx: 30, cy: 160 }} animate={{ cy: [160, 125], cx: [30, 110], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 2.4 * d }}
             />
             <motion.circle r="3" fill="#6B7280"
                initial={{ cx: 110, cy: 160 }} animate={{ cy: [160, 125], cx: [110, 110], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 2.6 * d }}
             />
             <motion.circle r="3" fill="#6B7280"
                initial={{ cx: 190, cy: 160 }} animate={{ cy: [160, 125], cx: [190, 110], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 2.8 * d }}
             />
                      </svg>
         </div>
       </div>
    </div>
  );
};

export const ServerAnimation = ({ isHero = false }: { isHero?: boolean } = {}) => {
  const isMobile = useIsMobile();
  const d = isMobile ? 1.3 : 1;
  const scaleClasses = "scale-[0.7] min-[360px]:scale-[0.76] sm:scale-[0.82] md:scale-[0.78] lg:scale-[0.84] xl:scale-[0.92] 2xl:scale-100";
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center overflow-hidden", isHero ? "hosting-hero-visual" : "p-3.5 sm:p-4 md:p-5 lg:p-4 xl:p-5")}>
       {/* Cloud Infrastructure Background */}
       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#D1D5DB_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />

       <div className={cn("relative z-10 flex flex-col justify-between items-center origin-center transition-transform duration-300", isHero ? "hosting-hero-diagram" : cn("w-full max-w-[280px] h-[220px]", scaleClasses))}>
          
          {/* Edge / CDN Layer */}
          <div className="hosting-clouds w-full flex justify-center gap-12 z-20">
             <motion.div animate={{ y: [-2, 2, -2] }} transition={{ duration: 4 * d, repeat: Infinity, ease: "easeInOut" }} className="w-14 h-12 bg-white border border-[#E5E7EB] rounded-2xl shadow-sm flex items-center justify-center relative">
               <Cloud className="w-6 h-6 text-[#3A3A3A]" />
               <motion.div className="absolute -right-1 -top-1 w-2.5 h-2.5 bg-[#D1D5DB] rounded-full border-2 border-white" animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 2 * d, repeat: Infinity }} />
             </motion.div>
             <motion.div animate={{ y: [2, -2, 2] }} transition={{ duration: 4 * d, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="w-14 h-12 bg-white border border-[#E5E7EB] rounded-2xl shadow-sm flex items-center justify-center relative">
               <Cloud className="w-6 h-6 text-[#3A3A3A]" />
             </motion.div>
          </div>

          {/* Compute Core */}
          <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 6 * d, repeat: Infinity, ease: "easeInOut" }} className="hosting-rack w-[220px] h-[64px] bg-[#1F1F1F] rounded-xl shadow-xl border border-[#3A3A3A] flex items-center justify-evenly p-2 z-20 relative overflow-hidden">
             {/* Scanning light effect inside core */}
             {!isMobile && (
               <motion.div animate={{ x: ["-100%", "200%"] }} transition={{ duration: 3 * d, repeat: Infinity, ease: "linear" }} className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]" />
             )}
             
             <div className="flex flex-col items-center gap-1">
               <Server className="w-5 h-5 text-white" />
               <div className="flex gap-1"><div className="w-1 h-1 bg-[#D1D5DB] rounded-full"/><div className="w-1 h-1 bg-[#6B7280] rounded-full"/></div>
             </div>
             <div className="flex flex-col items-center gap-1">
               <Server className="w-5 h-5 text-white" />
               <div className="flex gap-1"><div className="w-1 h-1 bg-[#D1D5DB] rounded-full"/><div className="w-1 h-1 bg-[#6B7280] rounded-full"/></div>
             </div>
             <div className="flex flex-col items-center gap-1">
               <Server className="w-5 h-5 text-white" />
               <div className="flex gap-1"><div className="w-1 h-1 bg-[#D1D5DB] rounded-full"/><div className="w-1 h-1 bg-[#6B7280] rounded-full"/></div>
             </div>
          </motion.div>

          {/* Data Storage Lake */}
          <div className="hosting-storage w-full flex justify-center gap-8 z-20">
             <div className="w-16 h-12 bg-white border border-[#D1D5DB] rounded-lg shadow-sm flex items-center justify-center">
               <HardDrive className="w-5 h-5 text-[#6B7280]" />
             </div>
             <div className="w-16 h-12 bg-white border border-[#D1D5DB] rounded-lg shadow-sm flex items-center justify-center">
               <Database className="w-5 h-5 text-[#6B7280]" />
             </div>
          </div>

          {/* SVG Data sync lines */}
          <svg viewBox="0 0 280 220" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none z-10">
             <path d="M85,24 L140,80" className="stroke-[#E5E7EB] stroke-2 fill-none" />
             <path d="M195,24 L140,80" className="stroke-[#E5E7EB] stroke-2 fill-none" />
             <path d="M140,144 L110,186" className="stroke-[#E5E7EB] stroke-2 fill-none" />
             <path d="M140,144 L170,186" className="stroke-[#E5E7EB] stroke-2 fill-none" />

             {/* Downward Request packets */}
             <motion.circle r="3" fill="#3A3A3A" initial={{ cx: 85, cy: 24 }} animate={{ cx: [85, 140], cy: [24, 80], opacity: [0, 1, 0] }} transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear" }} />
             <motion.circle r="3" fill="#3A3A3A" initial={{ cx: 195, cy: 24 }} animate={{ cx: [195, 140], cy: [24, 80], opacity: [0, 1, 0] }} transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 0.6 * d }} />
             
             {/* Upward Response packets */}
             <motion.circle r="3" fill="#6B7280" initial={{ cx: 110, cy: 186 }} animate={{ cx: [110, 140], cy: [186, 144], opacity: [0, 1, 0] }} transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 0.3 * d }} />
             <motion.circle r="3" fill="#6B7280" initial={{ cx: 170, cy: 186 }} animate={{ cx: [170, 140], cy: [186, 144], opacity: [0, 1, 0] }} transition={{ duration: 1.2 * d, repeat: Infinity, ease: "linear", delay: 0.9 * d }} />
          </svg>
       </div>
    </div>
  );
};

export const AutomationAnimation = ({ isHero = false }: { isHero?: boolean } = {}) => {
  const isMobile = useIsMobile();
  const d = isMobile ? 1.3 : 1;
  const scaleClasses = isHero
    ? "scale-[0.72] min-[360px]:scale-[0.82] sm:scale-[1.02] md:scale-[0.96] lg:scale-[1.15] xl:scale-[1.28] 2xl:scale-[1.35]"
    : "scale-[0.7] min-[360px]:scale-[0.75] sm:scale-[0.8] md:scale-[0.75] lg:scale-[0.8] xl:scale-[0.85] 2xl:scale-[0.9]";
  return (
    <div className="relative w-full h-full flex items-center justify-center p-3.5 sm:p-4 overflow-hidden">
       {/* Pipeline canvas */}
       <div className={cn("w-[330px] h-[170px] relative z-10 origin-center transition-transform duration-300", scaleClasses)}>
          
          {/* Pipeline Vector Paths */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
             <path d="M22,85 L74,85" className="stroke-[#D1D5DB] stroke-2 fill-none" />
             <path d="M118,85 L148,85" className="stroke-[#D1D5DB] stroke-2 fill-none" />
             <path d="M176,85 L202,36 L228,36" className="stroke-[#D1D5DB] stroke-2 fill-none" />
             <path d="M176,85 L202,132 L228,132" className="stroke-[#D1D5DB] stroke-2 fill-none" />

             {/* Moving task signals */}
             <motion.circle r="3.5" fill="#6B7280" initial={{ cx: 22, cy: 85 }} animate={{ cx: [22, 74], cy: [85, 85], opacity: [0, 1, 0] }} transition={{ duration: 1.5 * d, repeat: Infinity, ease: "linear" }} />
             <motion.circle r="3.5" fill="#3A3A3A" initial={{ cx: 118, cy: 85 }} animate={{ cx: [118, 148], cy: [85, 85], opacity: [0, 1, 0] }} transition={{ duration: 1.5 * d, repeat: Infinity, ease: "linear", delay: 1.5 * d }} />
             
             {/* Branching signals */}
             <motion.circle r="3.5" fill="#1F1F1F" initial={{ cx: 176, cy: 85 }} animate={{ cx: [176, 202, 228], cy: [85, 36, 36], opacity: [0, 1, 0] }} transition={{ duration: 2 * d, repeat: Infinity, ease: "linear", delay: 3 * d }} />
             <motion.circle r="3.5" fill="#D1D5DB" initial={{ cx: 176, cy: 85 }} animate={{ cx: [176, 202, 228], cy: [85, 132, 132], opacity: [0, 1, 0] }} transition={{ duration: 2 * d, repeat: Infinity, ease: "linear", delay: 3 * d }} />
          </svg>

          {/* Nodes */}
          {/* 1. Input Node */}
          <div className="absolute left-[4px] top-1/2 -translate-y-1/2 w-9 h-9 bg-white border border-[#E5E7EB] rounded-lg shadow-sm flex items-center justify-center z-10">
             <Mail className="w-4 h-4 text-[#6B7280]" />
          </div>

          {/* 2. AI Processing Node */}
          <div className="absolute left-[74px] top-1/2 -translate-y-1/2 w-11 h-11 bg-[#1F1F1F] border border-[#3A3A3A] rounded-xl shadow-lg flex items-center justify-center z-10 relative">
             <motion.div animate={{ rotate: 360 }} transition={{ duration: 8 * d, repeat: Infinity, ease: "linear" }}>
                <Bot className="w-6 h-6 text-white" />
             </motion.div>
             {/* Pulse ring */}
             {!isMobile && (
               <motion.div className="absolute inset-0 border border-[#1F1F1F] rounded-xl" animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2 * d, repeat: Infinity }} />
             )}
          </div>

          {/* 3. Decision Node (Diamond) */}
          <div className="absolute left-[144px] top-1/2 -translate-y-1/2 w-9 h-9 bg-white border-2 border-[#D1D5DB] rounded transform rotate-45 shadow-sm flex items-center justify-center z-10">
             <GitMerge className="w-3.5 h-3.5 text-[#3A3A3A] -rotate-45" />
          </div>

          {/* 4. Action A: Approval (Top) */}
          <div className="absolute left-[228px] top-[18px] w-[94px] h-9 bg-white border border-[#1F1F1F] rounded-lg shadow-md flex items-center justify-center gap-1.5 z-10">
             <FileCheck className="w-4 h-4 text-[#1F1F1F]" />
             <span className="text-[10px] font-bold text-[#1F1F1F]">APPROVAL</span>
          </div>

          {/* 5. Action B: System (Bottom) */}
          <div className="absolute left-[228px] top-[114px] w-[94px] h-9 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg shadow-sm flex items-center justify-center gap-1.5 z-10">
             <Zap className="w-4 h-4 text-[#6B7280]" />
             <span className="text-[10px] font-bold text-[#6B7280]">PROCESS</span>
          </div>
       </div>
    </div>
  );
};

export const WebAndSoftwareAnimation = ({ isHero = false }: { isHero?: boolean } = {}) => {
  const isMobile = useIsMobile();
  const d = isMobile ? 16 : 12;
  const scaleClasses = isHero ? "max-w-full h-[90%] max-h-[360px]" : "max-w-[360px] h-[240px] scale-[0.7] min-[360px]:scale-[0.76] sm:scale-[0.82] md:scale-[0.78] lg:scale-[0.84] xl:scale-[0.92] 2xl:scale-100";
  return (
    <div className="relative w-full h-full flex items-center justify-center p-3.5 sm:p-4 md:p-5 lg:p-4 xl:p-5 overflow-hidden">
      {/* Premium minimal dot background */}
      <div className="absolute inset-0 bg-[radial-gradient(#E5E7EB_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Main Container */}
      <div className={cn("relative w-full bg-white border border-[#E5E7EB] rounded-xl shadow-[0_12px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col z-10 origin-center transition-transform duration-300", scaleClasses)}>
        
        {/* Browser / App Top Bar */}
        <div className="h-8 border-b border-[#E5E7EB] bg-[#F9FAFB] flex items-center justify-between px-3 gap-2 shrink-0 relative z-20">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB]" />
          </div>
          
          {/* Address / Route badge */}
          <div className="flex-1 max-w-[170px] h-4 bg-white border border-[#E5E7EB] rounded flex items-center justify-center px-2 gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
             <span className="text-[8px] font-mono text-[#6B7280] tracking-tight truncate">foremark.in/app</span>
          </div>

          {/* Viewport / Fullstack badge */}
          <div className="flex gap-1 items-center">
             <div className="px-1.5 py-0.5 rounded-[3px] border border-[#E5E7EB] bg-[#1F1F1F] text-white text-[7px] font-bold uppercase tracking-wider">
                Full-Stack
             </div>
          </div>
        </div>

        {/* App & Web Canvas */}
        <div className="flex-1 flex relative bg-[#F9FAFB]">
          
          {/* Left Sidebar (Components & APIs) */}
          <div className="w-14 h-full border-r border-[#E5E7EB] bg-[#FFFFFF] flex flex-col items-center py-2.5 gap-2 shrink-0 z-20">
             {/* UI Module */}
             <div className="w-9 h-7 border border-[#E5E7EB] rounded flex flex-col items-center justify-center gap-1 bg-[#F9FAFB]">
                <div className="w-5 h-1 bg-[#1F1F1F] rounded-full" />
                <div className="w-3 h-0.5 bg-[#9CA3AF] rounded-full" />
             </div>
             
             {/* API / Backend Module */}
             <motion.div 
               animate={{ 
                 borderColor: ["#E5E7EB", "#1F1F1F", "#E5E7EB", "#E5E7EB"],
                 backgroundColor: ["#FFFFFF", "#F3F4F6", "#FFFFFF", "#FFFFFF"]
               }}
               transition={{ duration: d, times: [0, 0.2, 0.4, 1], repeat: Infinity }}
               className="w-9 h-7 border border-[#E5E7EB] rounded flex flex-col items-center justify-center gap-0.5 bg-white"
             >
                <div className="w-4 h-1 bg-[#3B82F6] rounded-sm" />
                <div className="w-3 h-0.5 bg-[#9CA3AF] rounded-full" />
             </motion.div>
             
             {/* Database / Cloud */}
             <div className="w-9 h-7 border border-[#E5E7EB] rounded flex flex-col items-center justify-center gap-0.5 bg-white">
                <Database className="w-3 h-3 text-[#6B7280]" />
             </div>
          </div>

          {/* Center Canvas Area */}
          <div className="flex-1 bg-[#F3F4F6] p-2.5 flex flex-col gap-2 overflow-hidden relative">
             
             {/* Dynamic Hero / UI Bar */}
             <div className="bg-white border border-[#E5E7EB] rounded-lg p-2.5 shadow-sm flex items-center justify-between">
                <div className="flex flex-col gap-1 flex-1">
                   <motion.div 
                     animate={{ scaleX: [4 / 7, 1, 1, 4 / 7] }}
                     transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }} 
                     className="w-[70%] origin-left h-2.5 bg-[#1F1F1F] rounded-full"
                   />
                   <div className="w-24 h-1.5 bg-[#D1D5DB] rounded-full" />
                </div>
                <div className="w-12 h-5 bg-[#1F1F1F] rounded text-white flex items-center justify-center text-[7px] font-bold">
                   PROD
                </div>
             </div>

             {/* Split Grid: Live Data Cards & Microservices Pulse */}
             <div className="grid grid-cols-2 gap-2 flex-1">
                {/* Metric Card */}
                <div className="bg-white border border-[#E5E7EB] rounded-lg p-2 flex flex-col justify-between shadow-xs">
                   <div className="flex items-center justify-between">
                      <span className="text-[8px] font-bold text-[#6B7280]">Speed Score</span>
                      <span className="text-[8px] font-bold text-[#22C55E]">100</span>
                   </div>
                   <div className="flex items-end gap-1 h-6 pt-1">
                      <div className="flex-1 bg-[#E5E7EB] h-3 rounded-xs" />
                      <div className="flex-1 bg-[#E5E7EB] h-4 rounded-xs" />
                      <div className="flex-1 bg-[#1F1F1F] h-6 rounded-xs" />
                      <div className="flex-1 bg-[#22C55E] h-5 rounded-xs" />
                   </div>
                </div>

                {/* API & Data Stream Card */}
                <div className="bg-[#1F1F1F] border border-[#374151] rounded-lg p-2 flex flex-col justify-between text-white shadow-xs overflow-hidden relative">
                   <div className="flex items-center justify-between">
                      <span className="text-[7px] font-mono text-[#9CA3AF]">API Gateway</span>
                      <motion.div 
                        animate={{ opacity: [0.3, 1, 0.3] }} 
                        transition={{ duration: 1.5, repeat: Infinity }} 
                        className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" 
                      />
                   </div>
                   <div className="font-mono text-[7px] text-[#D1D5DB] flex flex-col gap-0.5">
                      <span className="text-[#60A5FA]">GET /api/v1/data</span>
                      <span className="text-[#34D399]">200 OK • 12ms</span>
                   </div>
                </div>
             </div>

             {/* Animated interactive cursor */}
             <motion.div
                animate={{
                  x: [180, 50, 50, 140, 140, 180],
                  y: [80, 20, 20, 70, 70, 80],
                  scale: [1, 1, 0.85, 1, 0.85, 1]
                }}
                transition={{ duration: d, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-40 pointer-events-none"
             >
                <MousePointer2 className="w-4 h-4 text-[#1F1F1F] drop-shadow-md" fill="white" />
             </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

const ServicesGrid = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "200px" });
  const isMobile = useIsMobile();

  // Do not run the JS-driven illustrations when the section is far offscreen.
  const shouldPause = isMobile && !isInView;
  const showIllustrations = isInView;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-16 md:py-28 w-full mx-auto overflow-visible"
    >
      <div className="text-center mb-16 sm:mb-20">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3 sm:mb-4"
        >
          Core Capabilities
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight mb-5 sm:mb-6 text-[#121110] leading-tight"
        >
          Engineered systems <br /> for modern scale
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#5c544d] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          From concept to production code, we engineer resilient software architectures, high-availability hosting, and autonomous business workflows.
        </motion.p>
      </div>

      <div className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 xl:gap-8 w-auto md:-mx-4 lg:-mx-8 xl:-mx-12 p-2 overflow-visible",
        shouldPause && "service-paused"
      )}>
        <ServiceCard 
          index="01"
          href="/services/website-software-development"
          title="Website & Software Development" 
          desc="Crafting bespoke websites, scalable web applications, and modern software systems tailored to your business goals."
        >
          {showIllustrations && <WebAndSoftwareAnimation />}
        </ServiceCard>

        <ServiceCard 
          index="02"
          href="/services/cloud-hosting"
          title="Web Servers & Hosting" 
          desc="Secure, scalable infrastructure and managed hosting for high-performance applications."
        >
          {showIllustrations && <ServerAnimation />}
        </ServiceCard>

        <ServiceCard 
          index="03"
          href="/services/business-automation"
          title="Business Automation" 
          desc="We map your business processes and build intelligent automations that save time."
        >
          {showIllustrations && <AutomationAnimation />}
        </ServiceCard>
      </div>
    </section>
  );
};

export default ServicesGrid;