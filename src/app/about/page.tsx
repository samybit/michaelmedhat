import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function AboutPage() {
  const processSteps = [
    {
      num: "01",
      title: "Contextual Listening",
      desc: "Every project begins with understanding the site’s natural parameters: the path of the sun, local weather habits, and the physical routines of the inhabitants.",
    },
    {
      num: "02",
      title: "Material Redirection",
      desc: "We curate raw material palettes directly from local quarries and sustainable forest suppliers, refusing artificial synthetics in favor of stone, wood, and clay.",
    },
    {
      num: "03",
      title: "Atmospheric Editing",
      desc: "Before building cabinets or laying screens, we define the negative spaces. We remove unnecessary partitions to allow light to pool and shadows to breathe.",
    },
    {
      num: "04",
      title: "Sourcing & Assembly",
      desc: "We work alongside local woodworkers, plasterers, and clay artisans to execute the final composition with deliberate, handcrafted patience.",
    },
  ];

  const materialStudies = [
    {
      name: "Lime Plaster",
      desc: "Natural lime washes that absorb and softly diffuse bright daylight, changing texture as the sun moves across the room.",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Travertine Stone",
      desc: "Unfilled natural stone surfaces, preserving geological pockets and tactile imperfections that request to be touched.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "White Oak",
      desc: "Slow-growing European white oak finished with white linseed oils to preserve the matte, raw state of the wood.",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="flex flex-col gap-24 md:gap-36 pb-24 max-w-6xl mx-auto w-full px-6">
      
      {/* Intro Header Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-8 md:mt-16">
        
        {/* Bio Text Column */}
        <div className="col-span-1 lg:col-span-6 flex flex-col gap-6 md:gap-8 lg:pr-6">
          <ScrollReveal className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" />
            <span className="text-xs uppercase tracking-widest text-rose font-semibold">Biography</span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-espresso leading-[1.1]">
              Evelyn Sterling
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="text-base sm:text-lg text-charcoal/80 font-light leading-relaxed max-w-md">
              Evelyn is a fine arts graduate from the Royal Danish Academy, specializing in interior architecture and wabi-sabi composition. Her projects are not mere rooms; they are spatial canvases sculpted from raw stone, untreated wood, and unrefined fibers.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col gap-4 text-sm text-charcoal/70 font-light leading-relaxed max-w-md border-l border-rose/10 pl-6">
              <p>
                "My training in fine art taught me that a composition is defined as much by what is omitted as what is included. In interior design, we often rush to fill empty corners. My practice focuses on preserving those corners, allowing light and shadow to act as active, moving materials."
              </p>
              <p>
                Currently operating between Copenhagen and Kyoto, Evelyn designs high-end residential interiors, gallery spaces, and culinary wet-rooms for clients who seek physical grounding and mental clarity in their daily spaces.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Portrait Image Column */}
        <div className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end">
          <ScrollReveal delay={0.15}>
            <div className="relative w-full max-w-[450px] aspect-[4/5] overflow-hidden organic-mask-2 shadow-diffused-lg border border-rose/10 bg-cream">
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
                alt="Portrait of artist Evelyn Sterling in natural lighting"
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover hover:scale-103 transition-transform duration-[1500ms] ease-out"
              />
            </div>
          </ScrollReveal>
        </div>

      </section>

      {/* The Creative Process */}
      <section className="bg-cream/40 py-20 md:py-32 border-y border-rose/10 -mx-6 px-6">
        <div className="max-w-6xl mx-auto w-full flex flex-col gap-12 md:gap-16">
          <ScrollReveal className="max-w-xl flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-rose font-semibold flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-rose" /> Spatial Methodology
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-espresso">
              The Art of Slow Design
            </h2>
            <p className="text-sm text-charcoal/60 leading-relaxed font-light">
              We reject rapid, off-the-shelf staging. Our process is collaborative, local, and deliberately slow.
            </p>
          </ScrollReveal>

          {/* Process Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {processSteps.map((step, idx) => (
              <ScrollReveal key={step.num} delay={idx * 0.1} className="flex flex-col gap-4 p-6 bg-alabaster rounded-2xl border border-rose/5 shadow-sm">
                <span className="font-serif text-4xl font-light text-rose/30">{step.num}</span>
                <h4 className="font-serif text-lg font-medium text-espresso">{step.title}</h4>
                <p className="text-xs text-charcoal/70 leading-relaxed font-light">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Material & Texture Studies */}
      <section className="flex flex-col gap-12 md:gap-16">
        <ScrollReveal className="text-center max-w-xl mx-auto flex flex-col gap-3">
          <span className="text-xs uppercase tracking-widest text-rose font-semibold">Material Sourcing</span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-espresso">Textural Studies</h2>
          <p className="text-sm text-charcoal/60 leading-relaxed font-light">
            We explore how materials change under natural light. We select substances that acquire a graceful patina over decades of continuous use.
          </p>
        </ScrollReveal>

        {/* Asymmetrical materials list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {materialStudies.map((study, idx) => {
            const isMiddle = idx === 1;
            const maskClass = idx === 0 ? "organic-mask-1" : idx === 1 ? "organic-mask-3" : "organic-mask-2";
            return (
              <ScrollReveal key={study.name} delay={idx * 0.15} className={`flex flex-col gap-6 ${isMiddle ? "md:translate-y-6" : ""}`}>
                <div className={`relative w-full aspect-[4/3] overflow-hidden ${maskClass} shadow-diffused border border-rose/5`}>
                  <Image
                    src={study.image}
                    alt={`${study.name} Material Study`}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover hover:scale-105 transition-transform duration-[1500ms] ease-out"
                  />
                </div>
                <div className="flex flex-col gap-2 px-2">
                  <h3 className="font-serif text-xl font-light text-espresso">{study.name}</h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed font-light">
                    {study.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* CTA Inquiry */}
      <section className="text-center max-w-3xl mx-auto w-full mt-12">
        <ScrollReveal className="flex flex-col items-center gap-6">
          <h3 className="font-serif text-2xl font-light text-espresso">Curious about our material samples?</h3>
          <p className="text-sm text-charcoal/60 leading-relaxed font-light">
            We maintain a library of native wood samples, natural lime stucco plasters, and unfilled travertine variants at our studio. Consultations can be scheduled in person or digitally.
          </p>
          <Link
            href="/contact"
            className="group px-6 py-3.5 bg-espresso text-alabaster text-xs uppercase tracking-widest rounded-full hover:bg-sage transition-all duration-500 hover:shadow-diffused inline-flex items-center gap-2"
          >
            Schedule a Studio Call
            <ArrowRight className="w-4 h-4 text-rose group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>
      </section>

    </div>
  );
}
