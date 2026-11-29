import './App.css'
import mulayIcon from './assets/mulay.svg'
import profileImage from './assets/profile.png'
import sturrlIcon from './assets/sturrl.svg'

const projects = [
  {
    name: 'Mulay',
    domain: 'mulay.dorrl.com',
    icon: mulayIcon,
    description: '모두가 음악을 추천하고, 추천된 음악을 들을 수 있습니다.',
  },
  {
    name: 'Sturrl',
    domain: 'sturrl.dorrl.com',
    icon: sturrlIcon,
    description: '로그인 없이 문제를 공유하고, 정답을 맞히면 해설을 볼 수 있는 학습 커뮤니티입니다.',
  },
]

const links = [
  { label: 'GitHub', value: 'github.com/dorrl', href: 'https://github.com/dorrl', type: 'github', external: true },
  { label: 'Discord', value: '@dorrl', href: 'https://discord.com/app', type: 'discord', external: true },
  { label: 'YouTube', value: '@dordorrl', href: 'https://www.youtube.com/@dordorrl', type: 'youtube', external: true },
  { label: 'Email', value: 'dor@dorrl.com', href: 'mailto:dor@dorrl.com', type: 'email' },
]

function LinkIcon({ type }: { type: string }) {
  if (type === 'github') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.36 6.85 9.71.5.1.68-.22.68-.49v-1.7c-2.79.63-3.38-1.38-3.38-1.38-.46-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.59 2.36 1.13 2.94.86.09-.67.35-1.13.64-1.39-2.23-.26-4.58-1.15-4.58-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.2 9.2 0 0 1 12 6.97c.85 0 1.7.12 2.5.36 1.9-1.33 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.94-2.35 4.81-4.59 5.07.36.32.68.95.68 1.92v2.84c0 .27.18.6.69.49A10.3 10.3 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z"/></svg>
  }
  if (type === 'discord') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.54 4.2A16.3 16.3 0 0 0 15.5 3l-.5 1.02a14.2 14.2 0 0 0-6 0L8.5 3a16.3 16.3 0 0 0-4.04 1.2C1.9 8.1 1.2 11.9 1.55 15.65a16.4 16.4 0 0 0 4.95 2.5l1.2-1.65c-.66-.25-1.3-.57-1.9-.94l.46-.36c3.67 1.7 7.65 1.7 11.28 0l.47.36c-.61.37-1.25.69-1.91.94l1.2 1.65a16.4 16.4 0 0 0 4.95-2.5c.41-4.36-.7-8.13-2.71-11.45ZM8.85 14.02c-1.07 0-1.94-.98-1.94-2.18s.85-2.18 1.94-2.18 1.95.98 1.94 2.18c0 1.2-.85 2.18-1.94 2.18Zm6.3 0c-1.07 0-1.94-.98-1.94-2.18s.85-2.18 1.94-2.18 1.95.98 1.94 2.18c0 1.2-.85 2.18-1.94 2.18Z"/></svg>
  }
  if (type === 'youtube') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.6 15.7V8.3l6.3 3.7-6.3 3.7Z"/></svg>
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Zm2 .3v.1l5.4 4.32a1 1 0 0 0 1.2 0L18 6.9v-.1a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5Zm12 2.4-4.15 3.32a3 3 0 0 1-3.7 0L6 9.2v8.3a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V9.2Z"/></svg>
}

function App() {
  return (
    <div className="site" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top">Dorrl</a>
        <nav className="site-nav" aria-label="페이지 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <main className="site-main">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="profile-name">도르돌</p>
            <h1 id="page-title">살아 숨쉬는 무언가</h1>
            <p className="intro">생각이 있을수도 없을수도</p>
          </div>
          <img className="profile-image" src={profileImage} alt="" width="152" height="152" />
        </section>

        <section className="section" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">프로젝트</h2>
          <div className="projects">
            {projects.map((project) => (
              <a key={project.name} className="project" href={`https://${project.domain}`} target="_blank" rel="noreferrer">
                <span className="project-icon">
                  <img src={project.icon} alt="" width="32" height="32" />
                </span>
                <div className="project-copy">
                  <div className="project-heading">
                    <h3>{project.name}</h3>
                    <span className="project-domain">{project.domain}</span>
                  </div>
                  <p>{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">연락처</h2>
          <div className="links">
            {links.map((link) => (
              <a key={link.label} className="contact-link" href={link.href}
                target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}>
                <span className="link-icon"><LinkIcon type={link.type} /></span>
                <span className="link-content">
                  <strong>{link.label}</strong>
                  <span>{link.value}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">© 2026 dorrl</footer>
    </div>
  )
}

export default App
