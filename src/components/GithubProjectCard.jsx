import { motion } from 'framer-motion'
import { formatRelativeTime } from '../githubProjects'
import { PROJECT_DETAILS } from '../projectDetails'
import './GithubProjectCard.css'

const LANGUAGE_COLORS = {
  JavaScript: '#facc15',
  TypeScript: '#60a5fa',
  Python: '#3b82f6',
  HTML: '#f97316',
  CSS: '#a78bfa',
}
const DEFAULT_LANGUAGE_COLOR = '#8b93a3'

export function GithubProjectCard({ project }) {
  const languageColor = LANGUAGE_COLORS[project.language] ?? DEFAULT_LANGUAGE_COLOR
  const details = PROJECT_DETAILS[project.name]
  const summary = details?.summary || project.description

  return (
    // An article, not one big link, so a deployed project can also offer a "Live site" link.
    // The title link stretches over the whole card, so clicking anywhere still opens GitHub.
    <motion.article
      className="github-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
    >
      {project.language && (
        <span
          className="github-card-lang-dot"
          style={{ backgroundColor: languageColor }}
          aria-hidden="true"
        />
      )}
      <a className="github-card-title" href={project.url} target="_blank" rel="noreferrer">
        {project.name}
      </a>
      <p className="github-card-desc">{summary}</p>
      {details?.highlights && (
        <ul className="github-card-highlights">
          {details.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
      {details?.liveUrl && (
        <a className="github-card-live" href={details.liveUrl} target="_blank" rel="noreferrer">
          Live site ↗
        </a>
      )}
      <div className="github-card-sync">
        <span className="github-card-sync-dot" aria-hidden="true" />
        synced from GitHub · {formatRelativeTime(project.pushedAt)}
      </div>
    </motion.article>
  )
}
