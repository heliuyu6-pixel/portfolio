import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProject,projects } from '../../data/projects';

export function generateStaticParams() {
  return projects.map(project => ({ slug:project.slug }));
}

export async function generateMetadata({ params }:{ params:Promise<{slug:string}> }):Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title:`${project.cn} / ${project.en} — 何柳雨`,
    description:project.note,
    openGraph:{ title:`${project.cn} / ${project.en} — 何柳雨`,description:project.note,images:[{url:project.image}] },
    twitter:{ card:'summary_large_image',title:`${project.cn} / ${project.en}`,description:project.note,images:[project.image] },
  };
}

export default async function ProjectPage({ params }:{ params:Promise<{slug:string}> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex(item => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main className="project-page">
      <header className="project-topbar">
        <a className="brand" href="/" aria-label="返回作品集首页">HLY<sup>®</sup></a>
        <span>{project.id} / 08 — CASE STUDY</span>
        <a href="/#selected">INDEX / CLOSE ×</a>
      </header>

      <section className="project-hero" aria-labelledby="project-title">
        <img className="project-hero-image" src={project.image} alt="" />
        <div className="project-hero-grid" aria-hidden="true" />
        <div className="project-hero-code" aria-hidden="true">SYSTEM.OPEN / {project.slug.toUpperCase()} / IMAGE→MEANING / GRID[12]</div>
        <div className="project-hero-number" aria-hidden="true">{project.id}</div>
        <div className="project-hero-title">
          <p>{project.type} / {project.year}</p>
          <h1 id="project-title">{project.cn}<span>{project.en}</span></h1>
        </div>
        <a className="project-scroll" href="#overview">SCROLL / READ THE SYSTEM ↓</a>
      </section>

      <section className="project-overview" id="overview">
        <aside>
          <span>PROJECT DATA</span>
          <dl><dt>YEAR</dt><dd>{project.year}</dd><dt>ROLE</dt><dd>{project.role}</dd><dt>OUTPUT</dt><dd>{project.services.join(' / ')}</dd></dl>
        </aside>
        <div className="project-statement">
          <span>01 / CONTEXT & INTENT</span>
          <p>{project.overview}</p>
          <div className="project-services">{project.services.map((service,serviceIndex)=><span key={service}>{String(serviceIndex+1).padStart(2,'0')} / {service}</span>)}</div>
        </div>
      </section>

      <section className="project-boards" aria-label={`${project.cn}项目展示`}>
        <header><span>02 / VISUAL ARCHIVE</span><span>{project.boards.length} BOARD{project.boards.length>1?'S':''} / SOURCE: PORTFOLIO</span></header>
        {project.boards.map((board,boardIndex)=>(
          <figure key={board.src}>
            <figcaption><span>{String(boardIndex+1).padStart(2,'0')}</span><span>{project.en} / DESIGN BOARD</span></figcaption>
            <img src={board.src} width={board.width} height={board.height} loading={boardIndex===0?'eager':'lazy'} decoding="async" alt={`${project.cn}项目设计展示 ${boardIndex+1}`} />
          </figure>
        ))}
      </section>

      <nav className="next-project" aria-label="下一个项目">
        <a href={`/projects/${nextProject.slug}`}><span>NEXT PROJECT — {nextProject.id} / 08</span><strong>{nextProject.cn}</strong><em>{nextProject.en}</em><i>↗</i></a>
      </nav>
      <footer className="project-footer"><span>HLY © 2026</span><a href="/">BACK TO INDEX ↑</a><span>I TURN CURIOSITY INTO VISUAL SYSTEMS.</span></footer>
    </main>
  );
}
