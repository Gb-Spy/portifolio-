import { useRef } from 'react';
import Button from './Button';
import Icon from './Icon';

export default function ProjectImage({ project }) {
  const dialog = useRef(null);

  return (
    <figure className="project-figure">
      <button type="button" className="image-trigger" aria-label={`Ampliar imagem de ${project.title}`}
        onClick={() => dialog.current.showModal()}>
        <img src={project.image} alt={project.alt} />
        <span className="image-expand"><Icon name="expand" size={17} /> Ampliar</span>
      </button>
      <figcaption>{project.caption}</figcaption>
      <dialog className="image-dialog" ref={dialog} aria-labelledby="titulo-imagem">
        <div className="dialog-header">
          <strong id="titulo-imagem">{project.title}</strong>
          <Button onClick={() => dialog.current.close()} autoFocus><Icon name="close" size={18} /> Fechar</Button>
        </div>
        <img src={project.image} alt={project.alt} loading="lazy" />
      </dialog>
    </figure>
  );
}
