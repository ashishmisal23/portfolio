import { Heart } from "lucide-react";
import { communities, newsletter, personalInfo } from "@/data/portfolioData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
          Built with <Heart size={14} className="text-primary" /> by{" "}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-mono"
          >
            {personalInfo.name}
          </a>
        </p>
        <p className="text-muted-foreground/60 text-xs mt-2">
          © {currentYear} All rights reserved.
        </p>
        <nav aria-label="Community and learning links" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <a href={newsletter.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Newsletter</a>
          <a href="https://topmate.io/ashishmisal" target="_blank" rel="noopener noreferrer" className="hover:text-primary">Topmate</a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub</a>
          {communities.map((community) => <a key={community.name} href={community.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{community.platform}</a>)}
          <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Instagram</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
