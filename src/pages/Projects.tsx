import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { ProjectCTA } from '../components/ProjectCTA';

const projectsData = [
  {
    title: "Nappa Dori",
    image: "/projects/project1.webp",
    url: "https://www.nappadori.com/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "PDR",
    image: "/projects/project9.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Sharma & Associates",
    image: "/projects/project10.webp",
    url: "https://www.advocatesharma.com",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Regius",
    image: "/projects/project11.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "The CenterSpread",
    image: "/projects/project12.webp",
    url: "https://www.thecenterspread.com",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Tech Guru Store",
    image: "/projects/project2.webp",
    url: "https://techgurustore.in/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "GetVantage",
    image: "/projects/project3.webp",
    url: "https://getvantage.co/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Samruddhi",
    image: "/projects/project4.webp",
    url: "https://www.samruddhiretail.com/en/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Mainstay",
    image: "/projects/project5.webp",
    url: "https://mainstayconsulting.in/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Athena",
    image: "/projects/project6.webp",
    url: "https://www.aesc.co.in/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Karma",
    image: "/projects/project7.webp",
    url: "https://karmamgmt.com/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Anjusmriti",
    image: "/projects/project8.webp",
    url: "https://www.anjusmriti.com/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Vertex Business Solutions",
    image: "/projects/project13.webp",
    url: "https://vertexbiz.com",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Truecable",
    image: "/projects/project14.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Scooboo",
    image: "/projects/project15.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Soulflower",
    image: "/projects/project16.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Glassybaby",
    image: "/projects/project17.webp",
    url: "#",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Slursh",
    image: "/projects/project18.webp",
    url: "https://slursh.in/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Farda",
    image: "/projects/project19.webp",
    url: "https://fardaclothing.com/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "JhaJi Store",
    image: "/projects/project20.webp",
    url: "https://jhajistore.com/",
    aspect: "aspect-[4/3]"
  },
  {
    title: "Bengal Luxe",
    image: "/projects/project21.webp",
    url: "https://bengal-luxe.vercel.app/",
    aspect: "aspect-[4/3]"
  }
];

const ProjectsPage = () => {
  return (
    <>
      <SEO title="Projects" description="Explore our portfolio of premium web applications, websites, and digital products built for modern businesses." canonicalUrl="https://foremark.in/projects" />
      <div className="relative w-full bg-white text-[#1a1816] overflow-hidden">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#ea7008_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-24 sm:pb-40">

          {/* Section Header */}
          <div className="flex flex-col mb-16 relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
            >
              Production Releases
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold font-display tracking-tight mb-4 sm:mb-6 text-[#121110] leading-tight"
            >
              Engineered platforms <br /> and digital products
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-[#5c544d] max-w-xl leading-relaxed mb-6 font-normal"
            >
              A curated index of production web applications, high-concurrency commerce systems, and bespoke digital platforms delivered for forward-thinking brands.
            </motion.p>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-[3px] border-white bg-[#f8f6f3] overflow-hidden shadow-md">
                    <img loading="lazy" decoding="async" src={`/avatars/acc${i}.jpg`} alt="Client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="font-bold text-sm text-[#121110]">50+ happy clients!</p>
                <Link to="/contact" className="text-[12px] text-portfolio-gold hover:brightness-125 font-bold flex items-center gap-1 transition-all cursor-target mt-0.5">
                  Join them now <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Brand Logos Row - Infinite Marquee */}
          <div className="w-full border-b border-[#ebe5df] pb-12 sm:pb-16 mb-16 sm:mb-24 overflow-hidden relative z-10">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

            <motion.div
              className="flex gap-16 md:gap-24 items-center w-max opacity-80"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-16 md:gap-24 shrink-0">
                  {[
                    { name: "Anju Smriti", logo: "/anjusmritilogo.png" },
                    { name: "PDR", logo: "/pdrlogo.png" },
                    { name: "Samruddhi", logo: "/samruddhilogo.png" },
                    { name: "Tech Guru", logo: "/techgurulogo.png" },
                    { name: "Athena", logo: "/athenalogo.png" },
                    { name: "Mainstay", logo: "/mainstaylogo.png" },
                    { name: "Karma", logo: "/karmalogo.png" },
                    { name: "Slursh", logo: "/slurshlogo.png?v=2" },
                    { name: "Farda", logo: "/fardalogo.png" },
                    { name: "JhaJi Store", logo: "/jhajilogo.png" },
                    { name: "Bengal Luxe", logo: "/bengalluxe.svg" },
                  ].map((brand, j) => (
                    <div key={j} className="flex items-center justify-center gap-3 min-w-[120px] group cursor-default">
                      <img loading="lazy" decoding="async"
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        className="h-10 md:h-12 w-auto object-contain transition-transform duration-400 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Editorial Project Grid */}
          <div className="max-w-[1050px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-10 sm:gap-y-16 md:gap-y-20 md:gap-x-12 lg:gap-x-16 items-start relative z-10 mt-6 sm:mt-10">
            {projectsData.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: (i % 2) * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="group/card flex flex-col cursor-target"
              >
                {/* Outer Container */}
                <div className={`relative w-full ${project.aspect} rounded-2xl sm:rounded-3xl bg-[#faf8f5] mb-4 sm:mb-6 border border-portfolio-gold/35 group-hover/card:border-portfolio-gold/65 shadow-[0_4px_30px_rgba(234,112,8,0.08)] group-hover:shadow-[0_4px_45px_rgba(234,112,8,0.18)] pt-6 px-6 sm:pt-8 sm:px-8 md:pt-12 md:px-12 lg:pt-16 lg:px-16 overflow-hidden flex items-center justify-center transition-all duration-500 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ea7008]/40 before:to-transparent before:z-20`}>

                  <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d="M0,100 C30,80 70,80 100,50 L100,100 Z" fill="currentColor" />
                      <path d="M0,0 C30,30 70,30 100,0 L0,0 Z" fill="currentColor" />
                    </svg>
                  </div>

                  <div className="relative w-full h-full rounded-t-xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] group-hover/card:scale-110 bg-[#f8f6f3]">
                    <picture className="contents">
                      <source media="(max-width: 767px)" srcSet={project.image.replace('/projects/', '/projects-mobile/')} type="image/webp" />
                      <img loading="lazy" decoding="async" width="1254" height="1254"
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </picture>
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/[0.05] rounded-xl pointer-events-none" />
                  </div>
                </div>

                {/* Title */}
                <div className="px-1 md:px-2">
                  <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-[#121110] group-hover/card:text-portfolio-gold transition-colors duration-400 flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight size={18} className="opacity-0 group-hover/card:opacity-100 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all text-portfolio-gold" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="project-cta-container">
          <ProjectCTA />
        </div>
      </div>
    </>
  );
};

export default ProjectsPage;