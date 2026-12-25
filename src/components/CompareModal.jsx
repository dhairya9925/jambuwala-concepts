import React from 'react';

const DESIGNS = [
  {
    id: '1b',
    badge: 'Design 1B',
    title: 'Clinical Precision',
    desc: 'Clean executive pharmaceutical homepage with tabbed facility showcases, KPI grid, and Space Grotesk + IBM Plex Sans.',
    btnClass: 'bg-brandBlue text-brandWhite hover:bg-brandRed',
    cardClass: 'bg-brandIce border border-brandBlue/15',
  },
  {
    id: '4',
    badge: 'Design 04',
    title: 'Horizon Split',
    desc: '50/50 split-screen hero with diagonal video blade, dark blueprint KPI band, and interactive 4-stage CDMO stepper.',
    btnClass: 'bg-brandRed text-brandWhite hover:bg-brandRedDark',
    cardClass: 'bg-brandIce border-2 border-brandRed/30',
  },
  {
    id: 'orbital',
    badge: 'Experimental · Orbital',
    title: 'Orbital Studio Edition',
    desc: 'Wider precision layout strictly in #FEFEFE, #D1262A & #063C85 with a 3-ring rotating orbital dial, ±3°/±4° 3D tilt video stage, 3D-tilt spotlight bento grid, 5-stage CDMO lifecycle wheel & rotating audit seal.',
    btnClass: 'bg-brandRed text-brandWhite hover:bg-brandBlue',
    cardClass: 'bg-brandBlue text-brandWhite border-2 border-brandRed',
  },
];

export default function CompareModal({ open, onClose, activeDesign, onSelectDesign }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-brandBlueDark/80 backdrop-blur-sm p-4 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Compare Designs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-brandWhite text-brandBlue rounded-3xl max-w-5xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-brandBlue/15 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-brandBlue/10 pb-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brandRed">
              Curated Gallery
            </span>
            <h3 className="font-jakarta font-extrabold text-2xl text-brandBlue">
              Compare All 3 Homepage Designs
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-brandIce hover:bg-brandRed hover:text-brandWhite font-bold transition"
            aria-label="Close Compare"
          >
            ✕
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {DESIGNS.map((d) => {
            const isActive = d.id === activeDesign;
            const isDark = d.id === 'orbital';
            return (
              <div
                key={d.id}
                className={`p-5 rounded-2xl flex flex-col justify-between gap-4 ${d.cardClass}`}
              >
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded inline-block ${
                      isDark ? 'bg-brandRed text-brandWhite' : 'text-brandRed bg-brandWhite border border-brandRed/20'
                    }`}
                  >
                    {d.badge}
                  </span>
                  <h4
                    className={`font-display font-bold text-lg mt-2.5 ${
                      isDark ? 'text-brandWhite' : 'text-brandBlue'
                    }`}
                  >
                    {d.title}
                  </h4>
                  <p
                    className={`text-xs mt-1.5 leading-relaxed ${
                      isDark ? 'text-white/85' : 'text-brandBlue/75'
                    }`}
                  >
                    {d.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectDesign(d.id);
                    onClose();
                  }}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition ${d.btnClass}`}
                >
                  {isActive ? 'Currently Viewing' : `Open ${d.title} →`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

