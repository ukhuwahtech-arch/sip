'use client';

import React from 'react';

export default function ThemeTokensShowcase() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold mb-6">Theme Tokens</h2>
        <p className="mb-6 text-[var(--neu-text-secondary)]">
          Visual representation of the design tokens used throughout the Neumorphic system.
        </p>

        {/* Colors Section */}
        <div className="mb-12">
          <h3 className="text-lg font-bold mb-4">Colors</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[
              { name: 'Background', value: 'var(--neu-bg-base)', color: 'var(--neu-bg-base)' },
              { name: 'Text Primary', value: 'var(--neu-text-primary)', color: 'var(--neu-text-primary)' },
              { name: 'Text Secondary', value: 'var(--neu-text-secondary)', color: 'var(--neu-text-secondary)' },
              { name: 'Text Inverse', value: 'var(--neu-text-inverse)', color: 'var(--neu-text-inverse)' },
              { name: 'Surface Flat', value: 'var(--neu-surface-flat)', color: 'var(--neu-surface-flat)' },
              { name: 'Surface Emboss', value: 'var(--neu-surface-emboss)', color: 'var(--neu-surface-emboss)' },
              { name: 'Surface Deboss', value: 'var(--neu-surface-deboss)', color: 'var(--neu-surface-deboss)' },
            ].map((token, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className="w-12 h-12 border border-[rgba(0,0,0,0.1)]" 
                  style={{ backgroundColor: token.color }}
                />
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium">{token.name}</span>
                  <code className="text-[10px] text-[var(--neu-text-secondary)]">{token.value}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shadows Section */}
        <div className="mb-12">
          <h3 className="text-lg font-bold mb-4">Shadows</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { name: 'Convex', value: 'var(--neu-shadow-convex)' },
              { name: 'Concave', value: 'var(--neu-shadow-concave)' },
              { name: 'Hover Convex', value: 'var(--neu-shadow-hover-convex)' },
              { name: 'Pressed Concave', value: 'var(--neu-shadow-pressed-concave)' },
            ].map((token, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className="w-16 h-16 bg-[var(--neu-surface-flat)] rounded-xl"
                  style={{ boxShadow: token.value }}
                />
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium">{token.name}</span>
                  <code className="text-[10px] text-[var(--neu-text-secondary)]">{token.value}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Border Radii Section */}
        <div className="mb-12">
          <h3 className="text-lg font-bold mb-4">Border Radii</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { name: 'Small', value: 'var(--neu-border-radius-sm)' },
              { name: 'Medium', value: 'var(--neu-border-radius-md)' },
              { name: 'Large', value: 'var(--neu-border-radius-lg)' },
              { name: 'Extra Large', value: 'var(--neu-border-radius-xl)' },
            ].map((token, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className="w-16 h-16 bg-[var(--neu-surface-flat)] border border-[rgba(0,0,0,0.1)]"
                  style={{ borderRadius: token.value }}
                />
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium">{token.name}</span>
                  <code className="text-[10px] text-[var(--neu-text-secondary)]">{token.value}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spacing Section */}
        <div className="mb-12">
          <h3 className="text-lg font-bold mb-4">Spacing</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {[
              { name: '1', value: 'var(--neu-space-1)' },
              { name: '2', value: 'var(--neu-space-2)' },
              { name: '3', value: 'var(--neu-space-3)' },
              { name: '4', value: 'var(--neu-space-4)' },
              { name: '6', value: 'var(--neu-space-6)' },
              { name: '8', value: 'var(--neu-space-8)' },
            ].map((token, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className="bg-[var(--neu-surface-flat)] border border-[rgba(0,0,0,0.1)]"
                  style={{ width: token.value, height: '32px' }}
                />
                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium">{token.name}</span>
                  <code className="text-[10px] text-[var(--neu-text-secondary)]">{token.value}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}

