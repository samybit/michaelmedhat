"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { portfolioData, CATEGORIES, philosophyText } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";
import TrailingImage from "@/components/animata/image/trailing-image";

export default function Home() {
  const featuredProjects = portfolioData.filter((p) => p.isFeatured);

  // Animation variants for Hero text staggered fade
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <div className="flex flex-col gap-24 md:gap-36 pb-24">
      {/* Hero Section */}
      <section className="min-h-[85vh] flex flex-col justify-center px-6 md:px-16 max-w-7xl mx-auto w-full relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Headline Text */}
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-6 md:gap-8 z-10">
            <motion.div variants={itemVariants} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sage" />
              <span className="text-xs uppercase tracking-widest text-rose font-semibold">
                Studio Michael Medhat
              </span>
            </motion.div>
            
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-espresso leading-[1.1]"
            >
              Curating Tactile <br />
              <span className="italic font-normal text-sage">Silence</span> & Space.
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-charcoal/80 font-light max-w-md leading-relaxed tracking-wide"
            >
              Curated interior compositions blending Japanese restraint with Nordic warmth. Built upon honest materials, asymmetrical balance, and quiet breathing room.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex items-center gap-6 mt-2">
              <Link
                href="/contact"
                className="px-6 py-3 bg-espresso text-alabaster text-xs uppercase tracking-widest rounded-full hover:bg-sage transition-all duration-500 hover:shadow-diffused hover:translate-y-[-2px]"
              >
                Start a Project
              </Link>
              <Link
                href="#portfolio"
                className="group text-xs uppercase tracking-widest text-espresso font-semibold flex items-center gap-2"
              >
                View Selected Works
                <ArrowRight className="w-4 h-4 text-rose group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>

          {/* Hero Ambient Image */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end mt-8 lg:mt-0"
          >
            <div className="relative w-full max-w-[500px] aspect-[4/5] overflow-hidden organic-mask-1 shadow-diffused-lg border border-rose/10">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt="Minimalist Japandi living room featuring neutral palette and organic textures"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Philosophy Statement */}
      <section className="bg-cream/40 py-20 md:py-32 border-y border-rose/10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-4">
            <span className="text-xs uppercase tracking-widest text-rose font-semibold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Design Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-espresso leading-snug">
              Wabi-Sabi <br />& The Art of Pause
            </h2>
          </div>
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-8">
            <p className="font-serif text-xl md:text-2xl font-light italic leading-relaxed text-espresso/80 border-l border-sage pl-6">
              "{philosophyText.quote}"
            </p>
            <p className="text-charcoal/80 font-light leading-relaxed tracking-wide text-base">
              {philosophyText.intro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-4">
              {philosophyText.points.slice(0, 2).map((point, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <h4 className="font-serif text-lg font-medium text-espresso">{point.title}</h4>
                  <p className="text-sm text-charcoal/70 leading-relaxed font-light">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Gallery Section */}
      <section id="portfolio" className="px-6 max-w-6xl mx-auto w-full flex flex-col gap-12 md:gap-16">
        <ScrollReveal className="text-center max-w-xl mx-auto flex flex-col gap-4">
          <span className="text-xs uppercase tracking-widest text-rose font-semibold">Portfolio Directory</span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-espresso">Curated Spaces</h2>
          <p className="text-sm text-charcoal/60 leading-relaxed font-light">
            We structure our architectural interventions across four residential scales. Explore each focus area below to see material palettes, structural specifications, and conceptual details.
          </p>
        </ScrollReveal>

        {/* Asymmetrical Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
          {CATEGORIES.map((cat, idx) => {
            // Pick image and custom mask based on index
            const isEven = idx % 2 === 0;
            const maskClass = idx === 0 ? "organic-mask-1" : idx === 1 ? "organic-mask-2" : idx === 2 ? "organic-mask-3" : "organic-mask-1";
            const heightClass = idx === 0 || idx === 3 ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[4/5]";
            const offsetClass = isEven ? "" : "md:translate-y-12";
            
            // Map category IDs to Unsplash pictures
            const categoryImages: Record<string, string> = {
              kitchens: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
              bathrooms: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
              apartments: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
              bedrooms: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
            };

            return (
              <ScrollReveal key={cat.id} delay={idx * 0.1} className={`flex flex-col gap-6 ${offsetClass}`}>
                <Link href={`/portfolio/${cat.id}`} className="group block relative">
                  <div className={`relative w-full ${heightClass} overflow-hidden ${maskClass} shadow-diffused border border-rose/10`}>
                    <Image
                      src={categoryImages[cat.id]}
                      alt={`${cat.name} Category Cover`}
                      fill
                      sizes="(max-width: 768px) 100vw, 500px"
                      className="object-cover group-hover:scale-105 transition-transform duration-[1500ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-espresso/5 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </Link>
                <div className="flex flex-col gap-2 px-4 max-w-md">
                  <span className="text-xs uppercase tracking-widest text-rose font-bold">Category {idx + 1}</span>
                  <Link href={`/portfolio/${cat.id}`} className="group flex items-center gap-2">
                    <h3 className="font-serif text-2xl font-light text-espresso group-hover:text-sage transition-colors duration-300">
                      {cat.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-rose group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <p className="text-sm text-charcoal/70 leading-relaxed font-light">
                    {cat.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Featured Projects Showcase (Asymmetrical Layout) */}
      <section className="px-6 bg-cream/20 py-24 md:py-36 border-t border-rose/10">
        <div className="max-w-6xl mx-auto w-full flex flex-col gap-16 md:gap-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-rose font-semibold">Exhibitions & Commissions</span>
              <h2 className="font-serif text-3xl md:text-5xl font-light text-espresso">Selected Works</h2>
            </div>
            <Link
              href="/portfolio/kitchens"
              className="text-xs uppercase tracking-widest text-espresso font-bold border-b border-espresso pb-1 hover:text-sage hover:border-sage transition-colors duration-300 inline-block self-start"
            >
              View Full Gallery
            </Link>
          </div>

          <div className="flex flex-col gap-24 md:gap-36">
            {featuredProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <ScrollReveal key={project.id}>
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                    
                    {/* Project Image */}
                    <div className={`col-span-1 lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                      <Link href={`/portfolio/${project.category}#${project.id}`} className="group block relative">
                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-3xl shadow-diffused border border-rose/10">
                          <Image
                            src={project.imageUrl}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 700px"
                            className="object-cover group-hover:scale-102 transition-transform duration-[1500ms] ease-out"
                          />
                        </div>
                      </Link>
                    </div>

                    {/* Project Details */}
                    <div className={`col-span-1 lg:col-span-5 flex flex-col gap-6 ${isEven ? "lg:order-2" : "lg:order-1 lg:pr-8"}`}>
                      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-rose font-semibold">
                        <span>{project.categoryLabel}</span>
                        <span className="text-espresso/45">{project.location}</span>
                      </div>
                      <h3 className="font-serif text-3xl md:text-4xl font-light text-espresso">
                        {project.title}
                      </h3>
                      <p className="text-sm text-charcoal/80 font-light leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 py-2">
                        {project.materials.map((mat) => (
                          <span
                            key={mat}
                            className="px-3.5 py-1 bg-cream text-espresso/70 text-xs tracking-wider rounded-full border border-rose/5"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/portfolio/${project.category}`}
                        className="group text-xs uppercase tracking-widest text-espresso font-bold flex items-center gap-2 self-start border-b border-transparent hover:border-espresso pb-1 transition-all duration-300"
                      >
                        Explore Project Details
                        <ArrowRight className="w-4 h-4 text-rose group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </div>

                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gentle CTA Section */}
      <section className="px-6 max-w-4xl mx-auto w-full text-center">
        <ScrollReveal className="glass-panel p-8 md:p-16 rounded-3xl shadow-diffused border border-rose/10 flex flex-col items-center gap-8 relative overflow-hidden group">
          <TrailingImage contained className="absolute inset-0 pointer-events-none opacity-30 z-0" />
          
          <span className="relative z-10 text-xs uppercase tracking-widest text-rose font-bold">Collaborations</span>
          <h2 className="relative z-10 font-serif text-3xl md:text-4xl lg:text-5xl font-light text-espresso leading-snug">
            Interested in creating <br />a space of <span className="italic text-sage">pause</span>?
          </h2>
          <p className="relative z-10 text-sm text-charcoal/70 font-light max-w-lg leading-relaxed">
            We are accepting architectural consultancies, interior design commissions, and material inquiries for 2026. Let's build a space crafted with sensory clarity.
          </p>
          <Link
            href="/contact"
            className="relative z-10 px-8 py-3.5 bg-espresso text-alabaster text-xs uppercase tracking-widest rounded-full hover:bg-sage transition-all duration-500 hover:shadow-diffused hover:translate-y-[-2px]"
          >
            Inquire & Connect
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
