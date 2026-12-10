import Button from '../components/Button';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Página não encontrada');
  return (
    <section className="page-section">
      <h1 className="page-title">Página não encontrada<span className="accent">.</span></h1>
      <Button to="/projetos" variant="solid" className="mt-6">Ver projetos</Button>
    </section>
  );
}
