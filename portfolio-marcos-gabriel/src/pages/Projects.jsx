import { useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';

const filters = [
  { value: '', label: 'Todos' },
  { value: 'desafio', label: 'Desafios' },
  { value: 'pesquisa', label: 'Pesquisa e inovação' },
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const category = filters.find(filter => filter.value === params.get('tipo'))?.value || '';
  const visibleProjects = projects.filter(project => !category || category === project.category);
  usePageTitle('Projetos');

  return (
    <section className="page-section" aria-labelledby="projetos">
      <h1 id="projetos" className="page-title">Projetos<span className="accent">.</span></h1>
      <p className="page-intro">Desafios práticos e estudos de inovação que desenvolvi durante a graduação.</p>
      <div className="my-7 flex flex-wrap gap-2.5" role="group" aria-label="Filtrar projetos">
        {filters.map(({ value, label }) => (
          <Button key={value} aria-pressed={category === value}
            onClick={() => setParams(value ? { tipo: value } : {})}>
            {label}
          </Button>
        ))}
      </div>
      <p className="sr-only" role="status">{visibleProjects.length} projetos encontrados</p>
      <div className="project-grid">
        {visibleProjects.map(project => <Card key={project.slug} project={project} framed />)}
      </div>
    </section>
  );
}
