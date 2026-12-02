import { GitHubIcon, GlobeIcon } from "@/components/ui/icons";
import type { Project } from "@/lib/content";
import styles from "./RepoLinks.module.css";

type Props = { project: Project; className?: string };

export function RepoLinks({ project, className }: Props) {
  return (
    <ul role="list" className={`${styles.links} ${className ?? ""}`}>
      {project.links.map((link) => {
        const host = link.url.includes("gitlab") ? "GitLab" : link.url.includes("github.com") ? "GitHub" : null;
        const name = link.label === host ? project.title : `${project.title} ${link.label}`;
        const label = host ? `${name} on ${host}` : `${project.title} ${link.label.toLowerCase()}`;
        return (
          <li key={link.url}>
            <a
              className={styles.link}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
            >
              {host ? <GitHubIcon size={22} /> : <GlobeIcon size={22} />}
              {link.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
