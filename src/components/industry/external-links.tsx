import { ArrowUpRight } from "lucide-react";

type ExternalLinksProps = {
  links: { title: string; url: string }[];
};

export function ExternalLinks({ links }: ExternalLinksProps) {
  return (
    <div className="border border-primary p-4 h-full">
      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between text-foreground/80 hover:text-primary group transition-colors"
            >
              <span>{link.title}</span>
              <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
