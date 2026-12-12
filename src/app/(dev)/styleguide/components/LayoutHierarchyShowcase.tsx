'use client';

import React from 'react';

export default function LayoutHierarchyShowcase() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold mb-6">Layout Hierarchy</h2>
        <p className="mb-6 text-[var(--neu-text-secondary)]">
          Demonstrating how Neumorphic elements can be nested to create a sense of depth and structural hierarchy.
        </p>

        {/* Level 1: Outer Container (already handled by StyleguideMainContainer, but let's show a card) */}
        <div className="neu-card p-8 bg-[var(--neu-surface-flat)]">
          <h3 className="text-lg font-bold mb-4">Level 1: Primary Card</h3>
          
          {/* Level 2: Nested Section */}
          <div className="neu-section py-6 border-t border-b border-[rgba(0,0,0,0.05)]">
            <h4 className="text-md font-bold mb-4">Level 2: Nested Section</h4>
            <p className="text-sm mb-4 text-[var(--neu-text-secondary)]">
              A section within a card, providing a subtle division.
            </p>

            {/* Level 3: Nested Card */}
            <div className="neu-card neu-emboss p-6 max-w-md">
              <h4 className="text-sm font-bold mb-2">Level 3: Embossed Nested Card</h4>
              <p className="text-xs text-[var(--neu-text-secondary)] mb-4">
                Adding more depth through embossing.
              </p>

              {/* Level 4: Debossed Input/Area */}
              <div className="neu-deboss p-4 rounded-md">
                <h5 className="text-xs font-bold mb-2">Level 4: Debossed Inner Area</h5>
                <p className="text-[10px] text-[var(--neu-text-secondary)]">
                  The deepest level of hierarchy, perfect for inputs or content areas.
                </p>
              </div>
            </div>
          </div>

          {/* Level 2: Another Nested Card */}
          <div className="mt-6 neu-card neu-deboss p-6 max-w-md">
            <h4 className="text-sm font-bold mb-2">Level 2: Debossed Nested Card</h4>
            <p className="text-xs text-[var(--neu-text-secondary)] mb-4">
              Using debossing to create a recessed effect within the main card.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

