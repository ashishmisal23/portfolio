import { ArrowUpRight, Award, MapPin, Trophy } from "lucide-react";
import { achievements } from "@/data/portfolioData";
import { StaggerItem } from "@/components/animations/ScrollReveal";

const Achievements = () => (
  <section id="achievements" className="section-padding bg-card/30">
    <div className="container mx-auto max-w-6xl">
      <div className="mb-12 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Recognitions</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Achievements &amp; Recognition</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">Milestones that reflect my journey in software engineering, technical content creation, mentorship, and contributions to the developer community.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {achievements.map((item, index) => (
          <StaggerItem key={item.id} delay={index * 0.09} className="h-full">
          <article className={`flex h-full flex-col rounded-3xl border bg-card p-6 shadow-sm ${index === 0 ? "border-primary/40 lg:-translate-y-2" : "border-border"}`}>
            {item.image && <img src={item.image} alt={`${item.title} recognition`} loading="lazy" className="mb-5 aspect-[16/9] w-full rounded-2xl object-cover" />}
            <div className="mb-5 flex items-center justify-between"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">{index === 0 ? <Award size={22} /> : <Trophy size={21} />}</div><span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium uppercase tracking-wide">{item.category}</span></div>
            <p className="text-sm font-semibold text-primary">{item.organization}</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
            {item.recognition && <p className="mt-4 rounded-xl bg-primary/5 p-3 text-sm font-semibold leading-6">{item.recognition}</p>}
            {item.location && <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><MapPin size={15} className="text-primary" />{item.location} · April 9, 2025</p>}
            {item.highlights && <ul className="mt-4 space-y-2">{item.highlights.map((highlight) => <li key={highlight} className="flex gap-2 text-sm text-muted-foreground"><span aria-hidden="true" className="text-primary">•</span>{highlight}</li>)}</ul>}
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-primary">{item.ctaLabel}<ArrowUpRight size={16} /></a>
          </article>
          </StaggerItem>
        ))}
      </div>
    </div>
  </section>
);

export default Achievements;
