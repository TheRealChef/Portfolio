import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import type { SkillGroup } from '../types'
import { useLanguage } from '../context/LanguageContext'

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend',
    skills: ['C#', '.NET / ASP.NET Core', 'ASP.NET MVC', 'Entity Framework', 'Node.js', 'Express.js', 'REST APIs', 'SignalR'],
  },
  {
    category: 'Frontend',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS'],
  },
  {
    category: 'Database',
    skills: ['SQL Server', 'T-SQL', 'PostgreSQL', 'MongoDB', 'Entity Framework', 'Stored Procedures'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git', 'Docker', 'Azure', 'CI/CD', 'Agile / Scrum', 'Clean Architecture', 'SOLID', 'Unit Testing', 'Technical Documentation', 'Development Planning'],
  },
]

const CATEGORY_COLORS: Record<string, string> = {
  Backend: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/30 text-indigo-400',
  Frontend: 'from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-400',
  Database: 'from-sky-500/20 to-sky-500/5 border-sky-500/30 text-sky-400',
  'Tools & Practices': 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
}

const BADGE_COLORS: Record<string, string> = {
  Backend: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20 hover:border-indigo-500/50',
  Frontend: 'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:border-violet-500/50',
  Database: 'bg-sky-500/10 text-sky-300 border-sky-500/20 hover:border-sky-500/50',
  'Tools & Practices': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:border-emerald-500/50',
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="section-shell section-rule bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.skills.label}
          title={t.skills.title}
          description={t.skills.description}
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <FadeIn key={group.category} delay={groupIdx * 0.08}>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-full hover:border-zinc-700 transition-colors">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r border text-sm font-medium mb-5 ${CATEGORY_COLORS[group.category]}`}>
                  {t.skills.categories[group.category as keyof typeof t.skills.categories] ?? group.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${BADGE_COLORS[group.category]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
