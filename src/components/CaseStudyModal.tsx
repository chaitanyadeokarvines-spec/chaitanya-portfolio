import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle } from 'lucide-react';
import { ProjectCaseStudy } from '../types/portfolio';
import { PROJECTS } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  // Close with the Escape key and stop the page behind from scrolling
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  if (!project) return null;

  const number = PROJECTS.findIndex((p) => p.id === project.id) + 1;
  const vertical = project.videoOrientation === 'vertical';
  const hasVideo = Boolean(project.videoId || project.videoFile);
  const isYouTube = project.externalUrl.includes('youtube');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className="relative bg-[#F5F3EE] border-3 border-[#111111] rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-[10px_12px_0px_#111111] overflow-hidden text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="bg-[#111111] text-white px-5 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full border border-white" style={{ backgroundColor: project.accentColor }} />
            <span className="font-mono text-xs uppercase tracking-wider font-bold">Work 0{number}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border-2 border-white bg-white/10 hover:bg-[#FF6418] flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
          {/* Title */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#111111] text-white">
              {project.category}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-display font-black tracking-tight">{project.title}</h2>
            <p className="mt-2 text-base sm:text-lg text-gray-700">{project.shortDescription}</p>
          </div>

          {/* Video */}
          {hasVideo && (
            <figure className="flex flex-col items-center">
              <div
                className={`w-full overflow-hidden rounded-2xl border-3 border-[#111111] bg-black shadow-[6px_6px_0px_#111111] ${
                  vertical ? 'max-w-[300px] aspect-[9/16]' : 'max-w-2xl aspect-video'
                }`}
              >
                {project.videoFile ? (
                  <video
                    className="w-full h-full object-contain"
                    src={project.videoFile}
                    poster={project.thumbnail}
                    controls
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${project.videoId}?rel=0`}
                    title={`${project.title} video`}
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
              {project.videoCaption && (
                <figcaption className="mt-3 text-xs font-mono text-gray-600 text-center">{project.videoCaption}</figcaption>
              )}
            </figure>
          )}

          {/* Quick facts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="bg-white border-2 border-[#111111] rounded-2xl p-4 shadow-[3px_3px_0px_#111111]">
              <span className="text-gray-500 block uppercase">Client</span>
              <span className="font-bold text-sm">{project.client}</span>
            </div>
            <div className="bg-white border-2 border-[#111111] rounded-2xl p-4 shadow-[3px_3px_0px_#111111]">
              <span className="text-gray-500 block uppercase">{isYouTube ? 'YouTube channel' : 'Instagram'}</span>
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-sm text-[#FF6418] hover:underline inline-flex items-center gap-1 break-all"
              >
                <span>{project.handle}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
            <div className="bg-white border-2 border-[#111111] rounded-2xl p-4 shadow-[3px_3px_0px_#111111]">
              <span className="text-gray-500 block uppercase">My role</span>
              <span className="font-bold text-sm">{project.role}</span>
            </div>
          </div>

          {/* What I did */}
          <div className="bg-white border-2 border-[#111111] rounded-2xl p-5 shadow-[4px_4px_0px_#111111]">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#FF6418] mb-3">What I did</div>
            <ul className="space-y-2 text-sm sm:text-base text-gray-800">
              {project.whatIDid.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#FF6418] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags + link */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full border-2 border-[#111111] bg-white text-xs font-mono font-bold">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#111111] text-white hover:bg-[#FF6418] rounded-full font-bold text-xs uppercase tracking-wider sticker-btn transition-colors shrink-0"
            >
              <span>Visit {isYouTube ? 'Channel' : 'Profile'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
