import type { GitLabProject, ProjectContent, SkillGroup } from '../types'

export const TECH_TAGS = ['.NET', 'Angular', 'Node.js', 'TypeScript', 'SQL Server', 'C#']

export const SKILL_GROUPS: SkillGroup[] = [
  { category: 'Backend', skills: ['C#', '.NET / ASP.NET Core', 'ASP.NET MVC', 'Entity Framework', 'Node.js', 'Express.js', 'REST APIs', 'SignalR'] },
  { category: 'Frontend', skills: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS'] },
  { category: 'Database', skills: ['SQL Server', 'T-SQL', 'PostgreSQL', 'MongoDB', 'Stored Procedures'] },
  { category: 'Tools & Practices', skills: ['Git', 'Docker', 'Azure', 'CI/CD', 'Agile / Scrum', 'Clean Architecture', 'SOLID', 'Unit Testing', 'Technical Documentation', 'Development Planning'] },
]

export const INTEREST_ICONS = ['gamepad', 'camera', 'music', 'pen'] as const

export const MOCK_PROJECTS: GitLabProject[] = [
  {
    id: 101, name: 'FinanceTracker',
    description: 'A tax-aware stock portfolio tracker built around the Croatian 2-year capital-gains exemption rule. Multi-user, with per-holding countdowns to tax-exempt status.',
    topics: ['dotnet', 'angular', 'sql-server', 'finance', 'typescript'],
    star_count: 14, forks_count: 3, last_activity_at: '2026-05-12T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/financetracker',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
  {
    id: 102, name: 'fiscalization-toolkit',
    description: 'Reusable .NET library encapsulating French & German fiscalization rules — signing, receipt sequencing, and country-specific compliance export.',
    topics: ['dotnet', 'csharp', 'compliance', 'fiscalization'],
    star_count: 9, forks_count: 1, last_activity_at: '2026-04-28T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/fiscalization-toolkit',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
  {
    id: 103, name: 'ng-cancellation-flow',
    description: 'Angular reference implementation of a centralised order-cancellation workflow — state machine, optimistic UI, and audit trail.',
    topics: ['angular', 'typescript', 'rxjs', 'state-machine'],
    star_count: 7, forks_count: 2, last_activity_at: '2026-03-19T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/ng-cancellation-flow',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
  {
    id: 104, name: 'invoice-module-poc',
    description: 'Proof-of-concept invoicing module: line items, VAT handling, PDF generation, and a clean domain layer following SOLID principles.',
    topics: ['dotnet', 'csharp', 'pdf', 'domain-driven'],
    star_count: 5, forks_count: 0, last_activity_at: '2026-02-08T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/invoice-module-poc',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
  {
    id: 105, name: 'sql-query-lab',
    description: 'A collection of T-SQL patterns, window-function recipes, and performance notes gathered from real production query tuning.',
    topics: ['sql', 'tsql', 'performance', 'database'],
    star_count: 4, forks_count: 1, last_activity_at: '2026-01-22T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/sql-query-lab',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
  {
    id: 106, name: 'portfolio',
    description: 'This portfolio — a React + TypeScript single-page site with a live GitLab feed, bilingual content, and a dual design-direction system.',
    topics: ['react', 'typescript', 'vite', 'css'],
    star_count: 3, forks_count: 0, last_activity_at: '2026-05-30T10:00:00Z',
    default_branch: 'main', web_url: 'https://gitlab.com/kuharhrvojemail/portfolio',
    visibility: 'public', namespace: { name: 'kuharhrvojemail', path: 'kuharhrvojemail' }, avatar_url: null,
  },
]

export const PROJECT_CONTENT: Record<string, ProjectContent> = {
  financetracker: {
    challenge: {
      en: 'After getting into stock investing I realised there was no simple tool tailored to Croatian tax law — specifically the 2-year holding period rule that exempts capital gains from tax. Existing apps were either too generic or country-specific to other markets. Friends showed interest, so a personal script had to evolve into a multi-user web application.',
      hr: 'Kad sam počeo ulagati u dionice, shvatio sam da ne postoji jednostavan alat prilagođen hrvatskom poreznom zakonodavstvu — posebno pravilu o 2-godišnjem razdoblju držanja koje oslobađa kapitalne dobitke od poreza. Prijatelji su iskazali interes, pa je osobna skripta morala prerasti u web aplikaciju za više korisnika.',
    },
    solution: {
      en: 'Built a full-stack web app with user accounts, portfolio tracking, and automatic calculation of tax-exempt vs. taxable positions based on purchase date. Each holding shows days held, remaining days to reach the 2-year threshold, and a clear tax-status indicator so users always know exactly where they stand before selling.',
      hr: 'Izgradio sam full-stack web aplikaciju s korisničkim računima, praćenjem portfelja i automatskim izračunom oslobođenih i oporezivih pozicija na temelju datuma kupnje. Svaka pozicija prikazuje broj dana držanja, preostale dane do 2-godišnjeg praga i jasan indikator poreznog statusa.',
    },
    highlights: {
      en: ['Croatian 2-year capital-gains exemption built into core logic', 'Per-holding countdown to the tax-exempt threshold', 'Multi-user support with individual portfolios', 'Real-time status: taxable / tax-exempt / days remaining'],
      hr: ['Hrvatsko pravilo o 2-godišnjem oslobođenju ugrađeno u temeljnu logiku', 'Odbrojavanje za svaku poziciju do praga oslobođenja', 'Podrška za više korisnika s individualnim portfeljima', 'Status u realnom vremenu: oporezivo / oslobođeno / preostali dani'],
    },
  },
}
