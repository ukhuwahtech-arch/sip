'use client';

import React from 'react';

export default function InteractiveControlsShowcase() {
  return (
    <div className="space-y-12">
      {/* Buttons Section */}
      <section>
        <h2 className="text-xl font-bold mb-6">Buttons</h2>
        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex flex-col items-center gap-2">
            <button className="neu-button neu-button-primary">Primary</button>
            <span className="text-xs text-[var(--neu-text-secondary)]">Primary</span>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <button className="neu-button neu-button-secondary">Secondary</button>
            <span className="text-xs text-[var(--neu-text-secondary)]">Secondary</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button className="neu-button neu-button-danger">Danger</button>
            <span className="text-xs text-[var(--neu-text-secondary)]">Danger</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button className="neu-button neu-button-secondary neu-button-pressed">Pressed</button>
            <span className="text-xs text-[var(--neu-text-secondary)]">Pressed</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button className="neu-button neu-button-primary" disabled>Disabled</button>
            <span className="text-xs text-[var(--neu-text-secondary)]">Disabled</span>
          </div>
        </div>
      </section>

      {/* Inputs Section */}
      <section>
        <h2 className="text-xl font-bold mb-6">Inputs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-[var(--neu-text-secondary)]">Text Input</label>
              <input type="text" className="neu-input" placeholder="Type something..." />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-[var(--neu-text-secondary)]">Disabled Input</label>
              <input type="text" className="neu-input" disabled value="I am disabled" />
            </div>
          </div>
          
          <div className="flex items-end">
            <button className="neu-button neu-button-primary w-full">
              Submit Form
            </button>
          </div>
        </div>
      </section>

      {/* Surfaces Section */}
      <section>
        <h2 className="text-xl font-bold mb-6">Surfaces & Depth</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="neu-card neu-emboss flex flex-col items-center justify-center p-8 text-center min-h-[150px]">
            <span className="font-bold">Embossed</span>
            <span className="text-xs text-[var(--neu-text-secondary)]">Convex</span>
          </div>
          
          <div className="neu-card neu-deboss flex flex-col items-center justify-center p-8 text-center min-h-[150px]">
            <span className="font-bold">Debossed</span>
            <span className="text-xs text-[var(--neu-text-secondary)]">Concave</span>
          </div>

          <div className="neu-card flex flex-col items-center justify-center p-8 text-center min-h-[150px] border border-[rgba(0,0,0,0.05)]">
            <span className="font-bold">Flat</span>
            <span className="text-xs text-[var(--neu-text-secondary)]">Standard</span>
          </div>
        </div>
      </section>
    </div>
  );
}

