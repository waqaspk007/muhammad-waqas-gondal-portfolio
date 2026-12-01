import { useEffect } from 'react';
import { Award, Download, ExternalLink, X } from 'lucide-react';
import { CertificateRecord } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <Award className="h-4 w-4 shrink-0 text-[#B45309]" />
              <span>{certificate.issuer}</span>
              <span aria-hidden="true">·</span>
              <span>{certificate.issueDate}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#0F172A]">ID: {certificate.credentialId}</span>
            </div>
            <h2
              id="certificate-modal-title"
              className="mt-1 truncate text-lg font-bold text-[#0F172A]"
            >
              {certificate.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-slate-50 whitespace-nowrap"
              >
                <span>Verify Official</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#B45309]" />
              </a>
            )}
            <a
              href={certificate.pdfUrl}
              download
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#0F172A] px-3 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-slate-100 p-2 sm:p-4">
          <iframe
            src={certificate.pdfUrl}
            title={`${certificate.title} Certificate PDF`}
            className="h-full w-full rounded-lg border border-slate-200 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
