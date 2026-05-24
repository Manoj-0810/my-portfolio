import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { PROJECTS } from '../../constants/projects';
import ProjectCard from './ProjectCard';

export default function ProjectGrid() {
  const headlineRef = useScrollAnimation();

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Section headline */}
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: 'translateY(40px)',
            transition:
              'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="animate-target"
        >
          <h2 className="section-headline">The Systems</h2>
        </div>

        {/* Bento Grid */}
        <div
          className="project-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-lg)',
            gridAutoRows: 'minmax(280px, auto)',
          }}
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      <style>{`
        .animate-target.animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        /* Bento grid sizing */
        .bento-large {
          grid-column: span 2;
          grid-row: span 2;
        }
        .bento-medium {
          grid-column: span 2;
          grid-row: span 1;
        }
        .bento-small {
          grid-column: span 1;
          grid-row: span 1;
        }

        @media (max-width: 1024px) {
          .project-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .bento-large {
            grid-column: span 2;
            grid-row: span 1;
          }
          .bento-medium {
            grid-column: span 1;
          }
        }

        @media (max-width: 640px) {
          .project-grid {
            grid-template-columns: 1fr !important;
          }
          .bento-large,
          .bento-medium,
          .bento-small {
            grid-column: span 1;
            grid-row: span 1;
          }
        }
      `}</style>
    </section>
  );
}
