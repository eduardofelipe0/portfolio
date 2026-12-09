import { useLanguage } from '../../i18n/useLanguage';
import { useEffect, useState } from 'react';
import Icon from '../Icon/Icon';
import './ProjectCard.css';

function ProjectVisual({ project, onOpen }) {
  const { t } = useLanguage();
  if (project.coverImage) {
    return (
      <button
        type="button"
        className={`project-visual project-visual-button theme-${project.theme}`}
        onClick={onOpen}
        aria-label={`${t("Abrir galeria do projeto")} ${t(project.title)}`}
      >
        <img
          src={project.coverImage}
          alt={`${t("Prévia do projeto")} ${t(project.title)}`}
          className="project-cover-image"
        />
        <span className="visual-number">PROJECT / {project.number}</span>
        <span className="visual-gallery-badge">{project.screenshots.length} {t("telas")}</span>
        <span className="visual-caption">{t("Clique para ampliar")}</span>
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
  const { t } = useLanguage();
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
      <div className="project-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`${t("Galeria do projeto")} ${t(project.title)}`}>
        <div className="project-modal-header">
          <div>
            <p className="project-modal-kicker">{t("Capturas reais do sistema")}</p>
            <h4>{t(project.title)}</h4>
          </div>
          <button type="button" className="project-modal-close" onClick={onClose} aria-label={t("Fechar galeria")}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="project-modal-body">
          <figure className="project-modal-figure">
            <img src={selectedImage.src} alt={t(selectedImage.alt)} className="project-modal-main-image" />
            <figcaption>
              <strong>{t(selectedImage.label)}</strong>
              <span>{t(selectedImage.description)}</span>
            </figcaption>
          </figure>

          <aside className="project-modal-sidebar">
            <div className="project-modal-meta">
              <p>{t(project.description)}</p>
              <ul className="tags">
                {project.stack.map((tech) => (
                  <li key={tech}>{t(tech)}</li>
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
                  aria-label={`${t("Visualizar")} ${t(image.label)}`}
                >
                  <img src={image.src} alt={t(image.alt)} />
                  <span>{t(image.label)}</span>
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
  const { t } = useLanguage();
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
        <p className="project-category">{t(project.category)}</p>
        <h3>{t(project.title)}</h3>
        <p className="project-description">{t(project.description)}</p>

        <ul className="tags">
          {project.stack.map((tech) => (
            <li key={tech}>{t(tech)}</li>
          ))}
        </ul>

        <details className="project-details">
          <summary>
            {t("Detalhes do projeto")} <span aria-hidden="true">+</span>
          </summary>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{t(feature)}</li>
            ))}
          </ul>
        </details>

        <div className="project-links">
          {project.screenshots?.length ? (
            <button type="button" className="project-link-button" onClick={openGallery}>
              {t("Ver telas")} <Icon name="external" size={14} />
            </button>
          ) : null}

          {project.repository ? (
            <a href={project.repository} target="_blank" rel="noreferrer">
              <Icon name="github" size={17} /> {t("Código")} <Icon name="external" size={14} />
            </a>
          ) : null}

          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              {t(project.demoLabel || 'Acessar projeto')} <Icon name="external" size={15} />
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
