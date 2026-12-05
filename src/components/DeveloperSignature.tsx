import { useEffect, useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';

/**
 * Configurable developer profile & social links.
 * Replace placeholder URLs and avatarUrl with your live links.
 */
export const DEVELOPER_CONFIG = {
  nameFirst: 'ALI',
  nameLast: 'TOUHEED',
  status: 'AVAILABLE FOR WORK',
  role: 'Full-Stack Developer specializing in AI automations, workflows, and building intelligent AI agents.',
  domainLabel: 'alitouheed.dev',
  avatarUrl: '/ali-touheed.webp',
  links: {
    whatsapp: 'https://wa.me/923212341746',
    linkedin: 'https://www.linkedin.com/in/ali-touheed-443844400',
    facebook: 'https://www.facebook.com/share/1QuP4aNpqd/',
    instagram: 'https://www.instagram.com/me_ali_touheed/',
    portfolio: 'https://alitouheed-portfolio.vercel.app/',
  },
} as const;

export function DeveloperSignature() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      {/* Fixed Bottom-Left Floating Signature Trigger (parallel to WhatsApp button) */}
      <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 inline-flex items-center group">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Wanna see who built it? Open developer signature"
          className="animate-dev-float relative w-9 h-9 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center shadow-[0_0_16px_rgba(129,140,248,0.22)] hover:shadow-[0_0_22px_rgba(221,80,54,0.45)] hover:border-[#DD5036]/60 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5036]"
        >
          {/* Code-Window Icon */}
          <svg viewBox="0 0 64 64" className="w-6 h-6" aria-hidden="true">
            <rect x="4" y="10" width="56" height="44" rx="8" fill="#E8EAFF" stroke="#1E2229" strokeWidth="3.5" />
            <path d="M4 18C4 13.5817 7.58172 10 12 10H52C56.4183 10 60 13.5817 60 18V22H4V18Z" fill="#C7CEFF" stroke="#1E2229" strokeWidth="3.5" />
            <circle cx="13" cy="16" r="2.6" fill="#FF6B6B" stroke="#1E2229" strokeWidth="1.5" />
            <circle cx="21" cy="16" r="2.6" fill="#22D3EE" stroke="#1E2229" strokeWidth="1.5" />
            <circle cx="29" cy="16" r="2.6" fill="#FBBF24" stroke="#1E2229" strokeWidth="1.5" />
            <path d="M23 32L16 38L23 44" stroke="#5B61A6" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M41 32L48 38L41 44" stroke="#5B61A6" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M35 29L29 47" stroke="#5B61A6" strokeWidth="3.8" strokeLinecap="round" fill="none" />
          </svg>
        </button>

        {/* Hover Tooltip (anchored left so it never overflows mobile viewports) */}
        <div
          role="tooltip"
          className="pointer-events-none absolute left-0 bottom-full mb-2.5 px-3 py-1.5 rounded-lg bg-[#1C1A17] border border-white/15 text-[#F3EDE6] text-[11.5px] font-medium whitespace-nowrap shadow-[0_10px_25px_rgba(0,0,0,0.35)] opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 z-50"
        >
          Wanna see who built it?
        </div>
      </div>

      {/* Frosted-Glass macOS Developer Profile Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-sig-title"
          onClick={handleClose}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-md animate-[fadeIn_180ms_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] rounded-[24px] overflow-hidden border border-white/65 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl text-[#1B2230] transition-transform duration-200"
            style={{
              background:
                'linear-gradient(135deg, rgba(246,248,255,0.94) 0%, rgba(237,242,252,0.92) 52%, rgba(252,240,242,0.94) 100%)',
            }}
          >
            {/* macOS Browser Titlebar */}
            <div className="relative flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#1B2230]/10 bg-white/45">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close developer modal"
                  className="w-3.5 h-3.5 rounded-full bg-[#FF5F57] hover:brightness-90 transition cursor-pointer"
                />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#28C840]" aria-hidden="true" />
              </div>

              <div className="hidden xs:flex sm:flex items-center gap-1.5 px-4 sm:px-10 py-1 rounded-lg bg-white/75 border border-[#1B2230]/10 shadow-inner text-[12px] font-medium text-[#1B2230]/75">
                <Lock className="w-3 h-3 text-[#1B2230]/55" />
                <span>{DEVELOPER_CONFIG.domainLabel}</span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#1B2230]/60 hover:text-[#1B2230] hover:bg-[#1B2230]/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inner Glass Stage */}
            <div className="relative p-6 sm:p-10">
              {/* Subtle 3x3 dot-grid accents */}
              <div aria-hidden="true" className="hidden sm:grid grid-cols-3 gap-1.5 absolute top-6 left-7 opacity-25">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-[#1B2230]" />
                ))}
              </div>
              <div aria-hidden="true" className="hidden sm:grid grid-cols-3 gap-1.5 absolute bottom-6 right-7 opacity-25">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="w-1 h-1 rounded-full bg-[#1B2230]" />
                ))}
              </div>

              <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-7 sm:gap-10">
                {/* Left Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <h2
                      id="dev-sig-title"
                      className="text-[36px] sm:text-[48px] font-black tracking-[0.05em] leading-none text-[#1A2130]"
                      style={{ fontFamily: '"Orbitron", "Plus Jakarta Sans", sans-serif' }}
                    >
                      {DEVELOPER_CONFIG.nameFirst}
                    </h2>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#1B2230]/10 shadow-sm text-[11px] font-semibold tracking-[0.08em] text-[#1B2230]/85">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                      {DEVELOPER_CONFIG.status}
                    </span>
                  </div>

                  <div
                    className="mt-1.5 text-[36px] sm:text-[48px] font-black tracking-[0.05em] leading-none text-[#1A2130]"
                    style={{ fontFamily: '"Orbitron", "Plus Jakarta Sans", sans-serif' }}
                  >
                    {DEVELOPER_CONFIG.nameLast}
                  </div>

                  <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.55] text-[#1B2230]/80 max-w-md mx-auto md:mx-0">
                    {DEVELOPER_CONFIG.role}
                  </p>

                  {/* Social Icon Dock */}
                  <div className="mt-6 inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-2.5 rounded-2xl bg-white/65 border border-white/80 shadow-[0_8px_24px_rgba(27,34,48,0.08)]">
                    {/* WhatsApp */}
                    <a
                      href={DEVELOPER_CONFIG.links.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      title="WhatsApp"
                      className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-sm hover:-translate-y-1 hover:scale-105 transition-all duration-200"
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.2-1.1-.4-1.9-.8-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5 0 .7.6.3.7.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.4.4-.2.7.2.4.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2.1 1 2.4 1.2.4.2.6.3.7.4.1.2.1.9-.1 1.6Z" />
                      </svg>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={DEVELOPER_CONFIG.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className="w-10 h-10 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-sm hover:-translate-y-1 hover:scale-105 transition-all duration-200 font-bold text-[16px]"
                    >
                      in
                    </a>

                    {/* Facebook */}
                    <a
                      href={DEVELOPER_CONFIG.links.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      title="Facebook"
                      className="w-10 h-10 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-sm hover:-translate-y-1 hover:scale-105 transition-all duration-200 font-extrabold text-[19px]"
                    >
                      f
                    </a>

                    {/* Instagram */}
                    <a
                      href={DEVELOPER_CONFIG.links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      title="Instagram"
                      className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm hover:-translate-y-1 hover:scale-105 transition-all duration-200"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                      }}
                    >
                      <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </a>

                    {/* Portfolio */}
                    <a
                      href={DEVELOPER_CONFIG.links.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Personal Portfolio"
                      title="Personal Portfolio"
                      className="w-10 h-10 rounded-xl bg-white text-[#1B2230] border border-[#1B2230]/15 flex items-center justify-center shadow-sm hover:-translate-y-1 hover:scale-105 transition-all duration-200 text-[12px] font-extrabold"
                    >
                      &lt;/&gt;
                    </a>
                  </div>
                </div>

                {/* Right Circular Profile Image */}
                <div className="shrink-0">
                  <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1.5 bg-white/85 border border-white shadow-[0_14px_34px_rgba(27,34,48,0.14)] overflow-hidden flex items-center justify-center">
                    {DEVELOPER_CONFIG.avatarUrl ? (
                      <img
                        src={DEVELOPER_CONFIG.avatarUrl}
                        alt="Ali Touheed"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1B2230] to-[#323D54] text-[#F3EDE6] flex items-center justify-center text-3xl sm:text-4xl font-extrabold tracking-wider">
                        AT
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
