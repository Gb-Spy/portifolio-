import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import Icon from '../components/Icon';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle();
  return (
    <>
      <section className="hero" aria-labelledby="nome">
        <h1 id="nome">Marcos <span className="accent">Gabriel.</span></h1>
        <div className="hero-copy">
          <p className="hero-role">Engenharia de Software</p>
          <p className="hero-intro">Estudo tecnologia, inteligência artificial e automação para transformar problemas do dia a dia em projetos úteis.</p>
          <div className="hero-actions">
            <Button to="/projetos" variant="solid" className="hero-cta">Ver projetos <Icon name="upRight" /></Button>
            <Link className="text-link" to="/sobre">Sobre mim</Link>
          </div>
          <p className="hero-city"><Icon name="pin" size={18} /> São Luís, Maranhão</p>
        </div>
      </section>
      <section className="feature-section" aria-labelledby="destaques">
        <h2 id="destaques" className="section-title">Projetos em destaque</h2>
        <div className="project-grid">
          {projects.filter(project => project.image).map(project => <Card key={project.slug} project={project} />)}
        </div>
      </section>
    </>
  );
}
