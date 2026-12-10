import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Card({ project, framed = false }) {
  const Title = framed ? 'h2' : 'h3';
  return (
    <article className={`project-card ${framed ? 'project-card-framed' : ''} ${project.image ? '' : 'project-card-compact'}`}>
      {project.image ? (
        <img className="project-thumbnail" src={project.image} alt={project.alt} loading="lazy" />
      ) : (
        <span className="project-icon"><Icon name={project.icon} size={34} /></span>
      )}
      <div className="project-card-copy">
        <p className="project-context">{project.context}</p>
        <Title className="card-title">{project.title}</Title>
        <p>{project.subtitle}</p>
        <Link className="text-link project-link" to={`/projetos/${project.slug}`} aria-label={`Ver projeto ${project.title}`}>
          Ver projeto <Icon name="right" size={17} />
        </Link>
      </div>
    </article>
  );
}
