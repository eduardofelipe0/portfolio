import { useEffect, useState } from 'react';
import Icon from '../Icon/Icon';
import './ProjectCard.css';

function ProjectVisual({ project, onOpen }) {
  if (project.coverImage) {
    return (
      <button
        type="button"
        className={`project-visual project-visual-button theme-${project.theme}`}
        onClick={onOpen}
        aria-label={`Abrir galeria do projeto ${project.title}`}
      >
        <img
          src={project.coverImage}
          alt={`Prévia do projeto ${project.title}`}
          className="project-cover-image"
        />
        <span className="visual-number">PROJECT / {project.number}</span>
        <span className="visual-gallery-badge">{project.screenshots.length} telas</span>
        <span className="visual-caption">Clique para ampliar</span>
      </button>
    );
  }

  return (
    <div className={`project-visual theme-${project.theme}`} aria-hidden="true">
      <div className="project-visual-grid" />
      <span className="visual-number">PROJECT / {project.number}</span>
      <div className="project-symbol">
        <Icon name={project.icon} size={38} />
      </div>
      <div className="visual-lines">
        <i />
        <i />
        <i />
      </div>
      <span className="visual-caption">{project.stack.slice(0, 2).join(' / ')}</span>
    </div>
  );
}

function ProjectGalleryModal({ project, selectedImage, setSelectedImage, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="project-modal-overlay" onClick={onClose} role="presentation">
      <div className="project-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`Galeria do projeto ${project.title}`}>
        <div className="project-modal-header">
          <div>
            <p className="project-modal-kicker">Capturas reais do sistema</p>
            <h4>{project.title}</h4>
          </div>
          <button type="button" className="project-modal-close" onClick={onClose} aria-label="Fechar galeria">
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="project-modal-body">
          <figure className="project-modal-figure">
            <img src={selectedImage.src} alt={selectedImage.alt} className="project-modal-main-image" />
            <figcaption>
              <strong>{selectedImage.label}</strong>
              <span>{selectedImage.description}</span>
            </figcaption>
          </figure>

          <aside className="project-modal-sidebar">
            <div className="project-modal-meta">
              <p>{project.description}</p>
              <ul className="tags">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            <div className="project-modal-thumbnails">
              {project.screenshots.map((image) => (
                <button
                  type="button"
                  key={image.src}
                  className={`project-thumbnail ${selectedImage.src === image.src ? 'is-active' : ''}`}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Visualizar ${image.label}`}
                >
                  <img src={image.src} alt={image.alt} />
                  <span>{image.label}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(project.screenshots?.[0] || null);

  const openGallery = () => {
    if (!project.screenshots?.length) return;
    setSelectedImage(project.screenshots[0]);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => setIsGalleryOpen(false);

  return (
    <article className={`project-card ${isGalleryOpen ? 'is-gallery-open' : ''}`.trim()}>
      <ProjectVisual project={project} onOpen={openGallery} />

      <div className="project-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="tags">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <details className="project-details">
          <summary>
            Detalhes do projeto <span aria-hidden="true">+</span>
          </summary>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>

        <div className="project-links">
          {project.screenshots?.length ? (
            <button type="button" className="project-link-button" onClick={openGallery}>
              Ver telas <Icon name="external" size={14} />
            </button>
          ) : null}

          {project.repository ? (
            <a href={project.repository} target="_blank" rel="noreferrer">
              <Icon name="github" size={17} /> Código <Icon name="external" size={14} />
            </a>
          ) : null}

          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              {project.demoLabel || 'Acessar projeto'} <Icon name="external" size={15} />
            </a>
          ) : null}
        </div>
      </div>

      {isGalleryOpen && selectedImage ? (
        <ProjectGalleryModal
          project={project}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          onClose={closeGallery}
        />
      ) : null}
    </article>
  );
}
