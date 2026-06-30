import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MoveRight } from "lucide-react";
import { portfolioData, CATEGORIES } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return [
    { category: "kitchens" },
    { category: "bathrooms" },
    { category: "apartments" },
    { category: "bedrooms" },
  ];
}

export default async function CategoryPage({ params }: PageProps) {
  const resolvedParams = await params;
  const categoryId = resolvedParams.category;

  const currentCategory = CATEGORIES.find((cat) => cat.id === categoryId);

  if (!currentCategory) {
    notFound();
  }

  const projects = portfolioData.filter((p) => p.category === categoryId);

  return (
    <div className="flex flex-col gap-20 md:gap-32 pb-24 max-w-6xl mx-auto w-full px-6">
      
      {/* Category Header */}
      <section className="flex flex-col gap-8 md:gap-12 mt-8 md:mt-12">
        {/* Back Link */}
        <Link
          href="/"
          className="group text-xs uppercase tracking-widest text-espresso/60 hover:text-espresso flex items-center gap-2 self-start transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
          Back to Home
        </Link>

        {/* Title & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-rose/10 pb-12">
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-rose font-bold">Curated Category</span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-espresso">
              {currentCategory.name}
            </h1>
          </div>
          <div className="col-span-1 lg:col-span-6">
            <p className="text-base text-charcoal/80 font-light leading-relaxed max-w-md">
              {currentCategory.description}
            </p>
          </div>
        </div>

        {/* Sub-Navigation (Category Toggle) */}
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = cat.id === categoryId;
            return (
              <Link
                key={cat.id}
                href={`/portfolio/${cat.id}`}
                className={`px-5 py-2 text-xs uppercase tracking-widest rounded-full transition-all duration-500 border ${
                  isActive
                    ? "bg-espresso text-alabaster border-espresso"
                    : "bg-cream/40 text-espresso/70 border-rose/5 hover:bg-cream hover:text-espresso"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Projects List */}
      <section className="flex flex-col gap-24 md:gap-36">
        {projects.map((project, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div key={project.id} id={project.id} className="scroll-mt-28 flex flex-col gap-12 md:gap-16">
              
              {/* Asymmetrical Description block */}
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}>
                {/* Images Box */}
                <div className={`col-span-1 lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <ScrollReveal>
                    <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-diffused border border-rose/10">
                      <Image
                        src={project.imageUrl}
                        alt={`${project.title} Primary View`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover hover:scale-103 transition-transform duration-[1500ms] ease-out"
                      />
                    </div>
                  </ScrollReveal>
                </div>

                {/* Narrative Details */}
                <div className={`col-span-1 lg:col-span-5 flex flex-col gap-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <ScrollReveal delay={0.1}>
                    <div className="flex items-center gap-4 text-xs uppercase tracking-widest text-rose font-semibold">
                      <span>{project.location}</span>
                      <span className="w-1 h-1 rounded-full bg-rose/40" />
                      <span className="text-espresso/45">{project.year}</span>
                    </div>
                  </ScrollReveal>
                  
                  <ScrollReveal delay={0.15}>
                    <h2 className="font-serif text-3xl md:text-4xl font-light text-espresso">
                      {project.title}
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                    <p className="text-sm text-charcoal/80 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </ScrollReveal>

                  <ScrollReveal delay={0.25}>
                    <div className="bg-cream/40 p-5 rounded-2xl border border-rose/5">
                      <h4 className="font-serif text-sm font-medium text-espresso mb-1">Architectural Concept</h4>
                      <p className="text-xs text-charcoal/70 leading-relaxed font-light">{project.concept}</p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.3}>
                    <div className="flex flex-wrap gap-2">
                      {project.materials.map((mat) => (
                        <span
                          key={mat}
                          className="px-3.5 py-1 bg-cream text-espresso/70 text-xs tracking-wider rounded-full border border-rose/5"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              {/* Detail Specifications & Secondary Image Block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start mt-4">
                
                {/* Secondary details table */}
                <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
                  <ScrollReveal>
                    <h3 className="font-serif text-xl font-light text-espresso border-b border-rose/10 pb-3">
                      Space Specifications
                    </h3>
                    <div className="flex flex-col">
                      {project.specs.map((spec, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex justify-between py-3 border-b border-rose/5 text-sm"
                        >
                          <span className="text-espresso/50 font-light">{spec.label}</span>
                          <span className="text-espresso font-medium">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollReveal>
                </div>

                {/* Secondary Image with Organic Mask */}
                <div className="col-span-1 lg:col-span-7">
                  <ScrollReveal delay={0.1}>
                    <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-diffused border border-rose/10">
                      <Image
                        src={project.secondaryImageUrl}
                        alt={`${project.title} Detailed Perspective`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover hover:scale-103 transition-transform duration-[1500ms] ease-out"
                      />
                    </div>
                  </ScrollReveal>
                </div>

              </div>

              {/* Decorative spacer line */}
              {idx < projects.length - 1 && (
                <div className="w-24 h-px bg-rose/15 mx-auto my-8" />
              )}

            </div>
          );
        })}
      </section>

      {/* Cross-linking footer inside portfolio category page */}
      <section className="border-t border-rose/10 pt-16 mt-8 flex flex-col items-center gap-6 text-center">
        <ScrollReveal className="flex flex-col gap-4 items-center">
          <h3 className="font-serif text-2xl font-light text-espresso">Explore more categories</h3>
          <p className="text-xs text-charcoal/60 max-w-xs font-light">
            View how we apply the same wabi-sabi philosophy on other architectural scales.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {CATEGORIES.filter((c) => c.id !== categoryId).map((cat) => (
              <Link
                key={cat.id}
                href={`/portfolio/${cat.id}`}
                className="px-5 py-2.5 bg-cream/40 hover:bg-cream text-espresso text-xs uppercase tracking-widest rounded-full transition-all duration-300 border border-rose/5 inline-flex items-center gap-1.5 group"
              >
                {cat.name}
                <MoveRight className="w-3.5 h-3.5 text-rose group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
