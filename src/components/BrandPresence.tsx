import { ArrowUpRight, Linkedin, MessageCircle, Send, Users } from "lucide-react";
import { communities, engineeringStrength, milestones, newsletter, personalInfo, professionalMetrics } from "@/data/portfolioData";
import headshot from "@/assets/headshot-optimized.jpg";
import { StaggerItem } from "@/components/animations/ScrollReveal";

const externalProps = { target: "_blank", rel: "noopener noreferrer" };

export const LinkedInPresence = () => (
  <section id="linkedin" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <div className="mb-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Professional presence</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Connect With Me on LinkedIn</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">Recognized by Favikon among India's Top 200 LinkedIn Creators, with a historical #1 JavaScript creator ranking in India. I share software development insights, learning resources, and career opportunities.</p>
      </div>
      <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm md:grid-cols-[auto_1fr_auto] md:items-center md:p-8">
        <img src={headshot} alt="Ashish Misal" width={88} height={88} loading="lazy" className="h-20 w-20 rounded-2xl object-cover" />
        <div>
          <h3 className="text-xl font-semibold">{personalInfo.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">Full-Stack Software Engineer · React, Angular, React Native, Node.js</p>
          <div className="mt-4 flex flex-wrap gap-2">{["Full-Stack Development", "Backend Engineering", "AI Agents", "Developer Learning"].map((tag) => <span key={tag} className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground">{tag}</span>)}</div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
          <a {...externalProps} href={personalInfo.linkedin} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground"><Linkedin size={17} /> View profile</a>
          <a href="#achievements" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">View recognitions <ArrowUpRight size={16} /></a>
          <a {...externalProps} href={newsletter.url} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">Follow newsletter <ArrowUpRight size={16} /></a>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5 md:flex md:items-center md:justify-between">
        <div><p className="font-semibold">{newsletter.name}</p><p className="mt-1 text-sm text-muted-foreground">{newsletter.tagline}</p></div>
        <a {...externalProps} href={newsletter.url} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary md:mt-0">Subscribe on LinkedIn <ArrowUpRight size={16} /></a>
      </div>
    </div>
  </section>
);

export const Community = () => {
  const iconFor = (icon: string) => icon === "linkedin" ? Linkedin : icon === "send" ? Send : MessageCircle;
  return (
    <section id="community" className="section-padding bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-12 text-center"><p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Learn and grow together</p><h2 className="mt-3 text-3xl font-bold md:text-4xl">Developer Communities</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">Find developer resources, technical learning, and career opportunities across the communities I help build.</p></div>
        <div className="grid gap-5 md:grid-cols-3">
          {communities.map((community, index) => { const Icon = iconFor(community.icon); return <StaggerItem key={community.name} delay={index * 0.09} className="h-full"><article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={21} /></div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{community.platform}</p><h3 className="mt-2 text-xl font-semibold">{community.name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{community.description}</p>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold"><Users size={16} className="text-primary" />{community.metric}</p><p className="mt-1 text-xs text-muted-foreground">{community.verified}</p>
            <a {...externalProps} href={community.url} className="mt-5 inline-flex min-h-11 items-center justify-between rounded-xl border border-border px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">Explore community <ArrowUpRight size={16} /></a>
          </article></StaggerItem>; })}
        </div>
      </div>
    </section>
  );
};

export const ImpactAndMilestones = () => (
  <section id="impact" className="section-padding">
    <div className="container mx-auto max-w-5xl">
      <div className="mb-12 text-center"><p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Impact in numbers</p><h2 className="mt-3 text-3xl font-bold md:text-4xl">My Journey, Achievements & Milestones</h2><p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">A growing journey of building software, sharing knowledge, and contributing to the developer community.</p></div>
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[...professionalMetrics, { title: engineeringStrength.title, label: "Engineering Strength", description: engineeringStrength.description }].map((metric, index) => <StaggerItem key={metric.label} delay={index * 0.08}><article className="h-full rounded-2xl border border-border bg-card p-5"><p className={`text-2xl font-bold ${metric.label === "Engineering Strength" ? "text-foreground" : "text-primary"}`}>{metric.title}</p><h3 className="mt-1 font-semibold">{metric.label}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{metric.description}</p></article></StaggerItem>)}</div>
      <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-border">
        {milestones.map((item, index) => <article key={item.title} className="relative grid gap-4 pl-12 sm:grid-cols-[1fr_auto] sm:items-center">
          <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background text-primary"><span className="text-xs font-semibold">{String(index + 1).padStart(2, "0")}</span></span>
          <div className="rounded-2xl border border-border bg-card p-5"><p className="text-xs font-semibold uppercase tracking-wider text-primary">{item.category}</p><h3 className="mt-2 text-lg font-semibold">{item.title}</h3>{"date" in item && item.date && <p className="mt-1 text-xs text-muted-foreground">April 9, 2025</p>}<p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p></div>
          <a {...externalProps} href={item.url} aria-label={`Open related link for ${item.title}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary">Related link <ArrowUpRight size={16} /></a>
        </article>)}
      </div>
    </div>
  </section>
);
