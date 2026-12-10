import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProjectImage from '../components/ProjectImage';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

function ProjectDetail({ project }) {
  usePageTitle(project.title);
  return (
    <article className="page-section case-page">
      <Link className="text-link back-link" to="/projetos"><Icon name="left" size={17} /> Todos os projetos</Link>
      <h1 className="page-title">{project.title}<span className="accent">.</span></h1>
      <p className="project-context case-context">{project.context}</p>
      <p className="case-intro">{project.intro}</p>
      {project.image && <ProjectImage project={project} />}
      <div className="case-grid">
        <section><h2>O problema</h2><p>{project.problem}</p></section>
        <section><h2>A proposta</h2><p>{project.solution}</p></section>
      </div>
      <section className="case-items">
        <h2>{project.itemsTitle || 'Pontos da proposta'}</h2>
        <ul className="list-disc space-y-2 pl-5">
          {project.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>
    </article>
  );
}

export default function Project() {
  const { slug } = useParams();
  const project = projects.find(entry => entry.slug === slug);
  return project ? <ProjectDetail project={project} /> : <NotFound />;
}
