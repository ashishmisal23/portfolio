import { ArrowUpRight, BookOpen, Star } from "lucide-react";
import { learningResources } from "@/data/portfolioData";
import { StaggerItem } from "@/components/animations/ScrollReveal";

const Articles = () => (
  <section id="resources" className="section-padding">
    <div className="container mx-auto max-w-6xl">
      <div className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Topmate Learning Resources</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Learn, Build &amp; Grow With Me</h2>
        <p className="mt-3 text-lg font-semibold text-primary">Stop collecting courses. Start building skills.</p>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-muted-foreground">Explore practical educational resources designed to help developers strengthen their fundamentals, improve their technical knowledge, and build real-world software development skills.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {learningResources.map((resource, index) => (
          <StaggerItem key={resource.id} delay={index * 0.09} className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-transform duration-300 hover:-translate-y-1">
            {resource.coverImage ? <img src={resource.coverImage} alt={`${resource.title} product cover`} loading="lazy" className="aspect-[16/9] w-full object-cover" /> : <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-primary/15 via-secondary to-card"><BookOpen size={38} className="text-primary/70" /></div>}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3"><span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium uppercase tracking-wide">{resource.category}</span><span className="text-xs font-semibold text-muted-foreground">{resource.platform}</span></div>
              <h3 className="mt-4 text-xl font-semibold leading-snug">{resource.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{resource.description}</p>
              {resource.topics && <div className="mt-4 flex flex-wrap gap-2">{resource.topics.map((topic) => <span key={topic} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-secondary-foreground">{topic}</span>)}</div>}
              {resource.rating && <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium"><Star size={15} className="fill-amber-400 text-amber-400" />{resource.rating} <span className="text-muted-foreground">({resource.reviewCount} reviews)</span></p>}
              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center justify-between rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">{resource.ctaLabel}<ArrowUpRight size={17} /></a>
            </div>
          </article>
          </StaggerItem>
        ))}
      </div>
      <div className="mt-8 text-center"><a href="https://topmate.io/ashishmisal" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold hover:border-primary hover:text-primary">Explore My Topmate Profile <ArrowUpRight size={16} /></a></div>
    </div>
  </section>
);

export default Articles;
