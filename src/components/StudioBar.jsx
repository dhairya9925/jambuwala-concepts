import React from 'react';

const TABS = [
  { id: '1b', label: '01B · Clinical', badge: null },
  { id: '4', label: '04 · Horizon Split', badge: null },
  { id: 'orbital', label: 'Orbital', badge: 'Lab' },
];

export default function StudioBar({
  activeDesign,
  onSelectDesign,
  onOpenCompare,
  hidden,
  onToggleHidden,
}) {
  if (hidden) {
    return (
      <button
        type="button"
        onClick={onToggleHidden}
        className="fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-full bg-brandBlueDark text-brandWhite text-xs font-bold shadow-2xl border border-white/20 hover:bg-brandRed transition"
      >
        ☰ Switch Designs (3)
      </button>
    );
  }

  return (
    <div id="studio-bar" className="gallery-studio-bar bg-brandBlueDark text-brandWhite border-b border-white/15 shadow-lg">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="bg-brandWhite px-2.5 py-1 rounded-lg inline-flex items-center">
            <img
              src="./assets/images/jambuwala-logo.png"
              alt="Jambuwala Pharmaceuticals Ltd."
              className="h-5 w-auto block"
            />
          </span>
          <span className="font-jakarta font-extrabold text-xs tracking-wider uppercase text-brandWhite hidden sm:inline">
            Design Gallery
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 max-w-full"
          role="tablist"
          aria-label="Homepage Designs"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeDesign;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDesign(tab.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-brandWhite text-brandBlue shadow-sm'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.badge && (
                  <span className="px-1.5 py-0.5 rounded bg-brandRed text-[9px] font-extrabold text-brandWhite uppercase">
                    {tab.badge}
                  </span>
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCompare}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-brandWhite transition"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={onToggleHidden}
            className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white/80 hover:text-white transition"
            title="Hide Studio Bar"
            aria-label="Hide Studio Bar"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

