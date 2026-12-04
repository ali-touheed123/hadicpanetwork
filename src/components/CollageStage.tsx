const skylineBackdrop = 'https://hadicpanetwork.com/media/assets/extracted/skyline-backdrop-extended.webp';
const vermilionBacking = 'https://hadicpanetwork.com/media/assets/extracted/vermilion-backing.webp';
const portraitWoman = 'https://hadicpanetwork.com/media/assets/extracted/portrait-woman.webp';
const quoteStrategy = 'https://hadicpanetwork.com/media/assets/extracted/quote-strategy.webp';
const cardSmartphone = 'https://hadicpanetwork.com/media/assets/extracted/card-smartphone.webp';
const cardBrandBuilding = 'https://hadicpanetwork.com/media/assets/extracted/card-brand-building.webp';
const cardTeam = 'https://hadicpanetwork.com/media/assets/extracted/card-team.webp';

export type CollageHighlightTarget = 'smartphone' | 'team' | 'building' | 'portrait' | null;

interface CollageStageProps {
  highlightedCard: CollageHighlightTarget;
  onCardClick?: (target: Exclude<CollageHighlightTarget, null>) => void;
}

export function DesktopCollageLayers({
  highlightedCard,
  onCardClick,
}: CollageStageProps) {
  const focusClass = (target: Exclude<CollageHighlightTarget, null>) =>
    highlightedCard === target
      ? 'scale-[1.028] transition-transform duration-300 ease-out'
      : 'transition-transform duration-300 ease-out';

  return (
    <div
      aria-label="Hadicpa Network creative campaign showcase"
      className="hidden lg:block absolute right-0 top-0 bottom-0 w-[calc(100*var(--u))] pointer-events-none select-none overflow-hidden"
    >
      {/* Layer 1: Tall B&W Empire State & NYC Skyline Wedge extending seamlessly to top viewport edge */}
      <div
        data-animate="skyline"
        className="absolute left-[74.34%] top-0 w-[18.25%] z-20"
      >
        <img
          src={skylineBackdrop}
          alt="Black and white New York City skyline with the Empire State Building"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 2: Tilted Vermilion Backing Plane behind Portrait */}
      <div
        data-animate="vermilion"
        className="absolute left-[53.25%] top-[15.55%] w-[21.85%] z-20"
      >
        <img
          src={vermilionBacking}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 2b: Far-Right Dark Geometric Card Edge Peek */}
      <div
        data-animate="peek"
        aria-hidden="true"
        className="absolute left-[95.60%] top-[38.20%] w-[5.50%] h-[17.50%] bg-[#161616] -rotate-[9.5deg] origin-top-left z-20"
      />

      {/* Layer 3: Centerpiece Cutout Portrait (Woman in sunglasses & black blazer) */}
      <div
        data-animate="portrait"
        onClick={() => onCardClick?.('portrait')}
        className={`absolute left-[53.20%] top-[6.70%] w-[32.10%] z-[25] pointer-events-auto cursor-pointer ${focusClass(
          'portrait'
        )}`}
      >
        <img
          src={portraitWoman}
          alt="Editorial monochrome portrait of a woman wearing sunglasses and a black blazer"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 4: Pure-Alpha Handwritten Calligraphy ("Strategy. Creativity. Growth.") */}
      <div
        data-animate="quote"
        className="absolute left-[86.25%] top-[15.55%] w-[13.00%] z-30"
      >
        <img
          src={quoteStrategy}
          alt="Handwritten note: Strategy. Creativity. Growth."
          className="w-full h-auto block mix-blend-multiply"
          draggable={false}
        />
      </div>

      {/* Layer 6: Upright Team Collaboration Card (behind Smartphone and Building cards) */}
      <div
        data-animate="card-team"
        onClick={() => onCardClick?.('team')}
        className={`absolute left-[55.00%] top-[62.10%] w-[29.20%] h-[25.68%] z-[33] pointer-events-auto cursor-pointer drop-shadow-[0_8px_18px_rgba(0,0,0,0.16)] ${focusClass(
          'team'
        )}`}
      >
        <div
          className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#ECEBE7] to-[#D9D8D4]"
          style={{
            clipPath: 'polygon(0% 0%, 100% 35.5%, 100% 100%, 0% 100%)',
          }}
        >
          <img
            src={cardTeam}
            alt="Three smiling creative team members collaborating over a laptop"
            className="absolute left-0 top-[19%] w-full h-[81%] object-cover object-[47%_top] block"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
            }}
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute left-[-1%] top-0 w-[108%] h-[calc(0.30*var(--u))] bg-[#F5F2EC] origin-top-left rotate-[10.15deg] pointer-events-none"
          />
        </div>
      </div>

      {/* Layer 5: Tilted Smartphone Social Media Campaign Card (overlaps Team card left edge, clipped to horizon line) */}
      <div
        data-animate="card-smartphone"
        onClick={() => onCardClick?.('smartphone')}
        className={`absolute left-[38.65%] top-[56.45%] w-[20.60%] h-[31.33%] overflow-hidden z-[35] pointer-events-auto cursor-pointer drop-shadow-[0_6px_14px_rgba(0,0,0,0.14)] ${focusClass(
          'smartphone'
        )}`}
      >
        <img
          src={cardSmartphone}
          alt="Smartphone displaying social media platforms on a vermilion backdrop"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 7: Tilted Architectural "Build a stronger brand." Card (foreground right, overlaps team & portrait) */}
      <div
        data-animate="card-building"
        onClick={() => onCardClick?.('building')}
        className={`absolute left-[80.95%] top-[48.95%] w-[20.15%] z-[38] pointer-events-auto cursor-pointer drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)] ${focusClass(
          'building'
        )}`}
      >
        <img
          src={cardBrandBuilding}
          alt="Architectural photography card reading Build a stronger brand"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>
    </div>
  );
}

/**
 * Responsive proportional collage stage for tablet & mobile (< lg)
 * Preserves the exact layered composition without cropping or distorting assets.
 */
export function MobileCollageStage({
  highlightedCard,
  onCardClick,
}: CollageStageProps) {
  const focusClass = (target: Exclude<CollageHighlightTarget, null>) =>
    highlightedCard === target
      ? 'scale-[1.028] transition-transform duration-300 ease-out'
      : 'transition-transform duration-300 ease-out';

  return (
    <div
      aria-label="Hadicpa Network creative campaign showcase"
      className="lg:hidden relative w-full max-w-[680px] mx-auto aspect-[1036/848] overflow-hidden select-none mt-4 sm:mt-6"
    >
      {/* Skyline Wedge */}
      <div className="absolute left-[58.0%] top-0 w-[33.8%] z-10">
        <img
          src={skylineBackdrop}
          alt="Black and white New York City skyline with the Empire State Building"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Vermilion Backing */}
      <div className="absolute left-[24.32%] top-[14.74%] w-[35.91%] z-10">
        <img
          src={vermilionBacking}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Far-Right Dark Edge Peek */}
      <div
        aria-hidden="true"
        className="absolute left-[92.90%] top-[42.20%] w-[8.50%] h-[18.00%] bg-[#161616] -rotate-[9.5deg] origin-top-left z-10"
      />

      {/* Portrait */}
      <div
        onClick={() => onCardClick?.('portrait')}
        className={`absolute left-[24.4%] top-[7.4%] w-[51.7%] z-20 cursor-pointer ${focusClass(
          'portrait'
        )}`}
      >
        <img
          src={portraitWoman}
          alt="Editorial monochrome portrait of a woman wearing sunglasses and a black blazer"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Pure-Alpha Handwritten Quote */}
      <div className="absolute left-[78.1%] top-[16.98%] w-[20.45%] z-[25]">
        <img
          src={quoteStrategy}
          alt="Handwritten note: Strategy. Creativity. Growth."
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Smartphone Card */}
      <div
        onClick={() => onCardClick?.('smartphone')}
        className={`absolute left-[-0.9%] top-[61.8%] w-[37.28%] h-[35.6%] overflow-hidden z-[35] cursor-pointer drop-shadow-[0_4px_10px_rgba(0,0,0,0.14)] ${focusClass(
          'smartphone'
        )}`}
      >
        <img
          src={cardSmartphone}
          alt="Smartphone displaying social media platforms on a vermilion backdrop"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Team Card */}
      <div
        onClick={() => onCardClick?.('team')}
        className={`absolute left-[26.80%] top-[67.50%] w-[47.45%] h-[29.50%] z-[33] cursor-pointer drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)] ${focusClass(
          'team'
        )}`}
      >
        <div
          className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#ECEBE7] to-[#D9D8D4]"
          style={{
            clipPath: 'polygon(0% 0%, 100% 35.5%, 100% 100%, 0% 100%)',
          }}
        >
          <img
            src={cardTeam}
            alt="Three smiling creative team members collaborating over a laptop"
            className="absolute left-0 top-[19%] w-full h-[81%] object-cover object-[47%_top] block"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%)',
            }}
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="absolute left-[-1%] top-0 w-[108%] h-[3px] bg-[#F5F2EC] origin-top-left rotate-[10.15deg] pointer-events-none"
          />
        </div>
      </div>

      {/* Building Card */}
      <div
        onClick={() => onCardClick?.('building')}
        className={`absolute left-[69.34%] top-[53.20%] w-[32.03%] z-[38] cursor-pointer drop-shadow-[0_8px_16px_rgba(0,0,0,0.18)] ${focusClass(
          'building'
        )}`}
      >
        <img
          src={cardBrandBuilding}
          alt="Architectural photography card reading Build a stronger brand"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>
    </div>
  );
}
