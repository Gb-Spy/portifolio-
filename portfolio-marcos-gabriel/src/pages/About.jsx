import CityData from '../components/CityData';
import Portrait from '../components/Portrait';
import { usePageTitle } from '../hooks/usePageTitle';

const skills = [
  { title: 'Organização e projetos', text: 'Planejamento, organização de atividades e equipes, comunicação, colaboração e resolução de problemas.' },
  { title: 'Pesquisa e inovação', text: 'Pesquisa com usuários, identificação de necessidades, propostas de valor e validação de soluções.' },
  { title: 'Tecnologia', text: 'Fundamentos de Engenharia de Software e interesse em inteligência artificial, automação e desenvolvimento de produtos digitais.' },
];

export default function About() {
  usePageTitle('Sobre mim');
  return (
    <section className="page-section" aria-labelledby="perfil">
      <h1 id="perfil" className="page-title">Sobre mim<span className="accent">.</span></h1>
      <div className="about-intro">
        <Portrait />
        <div className="profile-copy">
          <p>Sou Marcos Gabriel, tenho 18 anos e estudo Engenharia de Software no Centro Universitário Ceuma, em São Luís. Gosto de entender como as pessoas trabalham e explorar como a tecnologia pode simplificar processos e melhorar experiências.</p>
          <p>Na graduação, tenho me interessado por inteligência artificial generativa, automação, experiência do usuário e desenvolvimento de produtos digitais. Valorizo trabalho em equipe, comunicação e organização durante os projetos.</p>
        </div>
      </div>
      <div className="about-facts">
        <dl>
          <div>
            <dt>Formação</dt>
            <dd><strong>Engenharia de Software</strong><br />Centro Universitário Ceuma (UNICEUMA)<br />2º período em 2026</dd>
          </div>
          <div>
            <dt>Idiomas</dt>
            <dd>Português nativo<br />Inglês intermediário</dd>
          </div>
        </dl>
        <CityData />
      </div>
      <section className="profile-section" aria-labelledby="habilidades">
        <h2 id="habilidades" className="section-title">Habilidades</h2>
        <div className="skills">
          {skills.map(skill => <div key={skill.title}><h3>{skill.title}</h3><p>{skill.text}</p></div>)}
        </div>
      </section>
      <div className="about-details">
        <section><h2>Experiência</h2><p>Busco trazer para minha formação o que aprendi no ambiente de trabalho sobre responsabilidade, colaboração e adaptação a novos desafios.</p></section>
        <section><h2>Cursos</h2><p>Faço cursos e capacitações pela Coursera para complementar meus estudos de tecnologia, inovação e Engenharia de Software.</p></section>
        <section><h2>Objetivos profissionais</h2><p>Quero ganhar experiência prática em projetos de IA, automação e desenvolvimento de software. Meu objetivo é participar da criação de produtos digitais que resolvam necessidades reais.</p></section>
      </div>
    </section>
  );
}
