import skylineBackdrop from '../assets/extracted/skyline-backdrop.webp';
import vermilionBacking from '../assets/extracted/vermilion-backing.webp';
import darkEdgePeek from '../assets/extracted/dark-edge-peek.webp';
import portraitWoman from '../assets/extracted/portrait-woman.webp';
import quoteStrategy from '../assets/extracted/quote-strategy.webp';
import cardSmartphone from '../assets/extracted/card-smartphone.webp';
import cardBrandBuilding from '../assets/extracted/card-brand-building.webp';
import cardTeam from '../assets/extracted/card-team.webp';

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
      className="hidden lg:block absolute inset-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Layer 1: Tall B&W Empire State & NYC Skyline Wedge extending to top viewport edge */}
      <div
        data-parallax="0.35"
        data-animate="skyline"
        className="absolute left-[74.20%] top-0 w-[20.35%] z-20 will-change-transform"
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
        data-parallax="0.5"
        data-animate="vermilion"
        className="absolute left-[53.11%] top-[13.28%] w-[22.25%] z-20 will-change-transform"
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
        data-parallax="0.4"
        data-animate="peek"
        className="absolute left-[95.60%] top-[37.65%] w-[4.45%] z-20 will-change-transform"
      >
        <img
          src={darkEdgePeek}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 3: Centerpiece Cutout Portrait (Woman in sunglasses & black blazer) */}
      <div
        data-parallax="0.7"
        data-animate="portrait"
        onClick={() => onCardClick?.('portrait')}
        className={`absolute left-[53.18%] top-[6.69%] w-[32.05%] z-[25] pointer-events-auto cursor-pointer will-change-transform ${focusClass(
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
        data-parallax="0.3"
        data-animate="quote"
        className="absolute left-[86.42%] top-[15.30%] w-[12.68%] z-30 will-change-transform"
      >
        <img
          src={quoteStrategy}
          alt="Handwritten note: Strategy. Creativity. Growth."
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Layer 5: Tilted Smartphone Social Media Campaign Card (bottom clipped to horizon line) */}
      <div
        data-parallax="0.95"
        data-animate="card-smartphone"
        onClick={() => onCardClick?.('smartphone')}
        className={`absolute left-[37.45%] top-[55.70%] w-[23.10%] h-[32.08%] overflow-hidden z-30 pointer-events-auto cursor-pointer will-change-transform drop-shadow-[0_6px_14px_rgba(0,0,0,0.14)] ${focusClass(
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

      {/* Layer 6: Tilted Team Collaboration Card (overlaps smartphone right edge, tucks behind Brand card) */}
      <div
        data-parallax="1.05"
        data-animate="card-team"
        onClick={() => onCardClick?.('team')}
        className={`absolute left-[54.65%] top-[61.45%] w-[30.25%] h-[26.33%] overflow-hidden z-[33] pointer-events-auto cursor-pointer will-change-transform drop-shadow-[0_8px_18px_rgba(0,0,0,0.16)] ${focusClass(
          'team'
        )}`}
      >
        <div className="w-[93%] origin-top-left rotate-[11.4deg] translate-x-[7.4%] translate-y-[0.8%] border-[0.28cqw] border-[#F5F2EC] bg-[#F5F2EC]">
          <img
            src={cardTeam}
            alt="Three smiling creative team members collaborating over a laptop"
            className="w-full aspect-[1669/880] object-cover object-top block"
            draggable={false}
          />
        </div>
      </div>

      {/* Layer 7: Tilted Architectural "Build a stronger brand." Card (foreground right, overlaps team & portrait) */}
      <div
        data-parallax="0.88"
        data-animate="card-building"
        onClick={() => onCardClick?.('building')}
        className={`absolute left-[81.00%] top-[47.95%] w-[19.85%] z-[38] pointer-events-auto cursor-pointer will-change-transform drop-shadow-[0_10px_22px_rgba(0,0,0,0.18)] ${focusClass(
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
      <div className="absolute left-[92.90%] top-[41.78%] w-[7.18%] z-10">
        <img
          src={darkEdgePeek}
          alt=""
          aria-hidden="true"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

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
        className={`absolute left-[-0.9%] top-[61.8%] w-[37.28%] h-[35.6%] overflow-hidden z-30 cursor-pointer drop-shadow-[0_4px_10px_rgba(0,0,0,0.14)] ${focusClass(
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
        className={`absolute left-[26.80%] top-[68.18%] w-[48.82%] h-[29.22%] overflow-hidden z-[33] cursor-pointer drop-shadow-[0_6px_14px_rgba(0,0,0,0.16)] ${focusClass(
          'team'
        )}`}
      >
        <div className="w-[93%] origin-top-left rotate-[11.4deg] translate-x-[7.4%] translate-y-[0.8%] border-[3px] border-[#F5F2EC] bg-[#F5F2EC]">
          <img
            src={cardTeam}
            alt="Three smiling creative team members collaborating over a laptop"
            className="w-full aspect-[1669/880] object-cover object-top block"
            draggable={false}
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
