'use client';

import React, { useState, useRef, useEffect } from 'react';

export default function ColorPaletteShowcase() {
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const paletteRef = useRef<HTMLDivElement>(null);

  const colors = [
    { name: 'Blue', hex: '#3b82f6' },
    { name: 'Red', hex: '#ef4444' },
    { name: 'Green', hex: '#22c55e' },
    { name: 'Yellow', hex: '#eab308' },
    { name: 'Purple', hex: '#a855f7' },
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Indigo', hex: '#6366f1' },
    { name: 'Cyan', hex: '#06b6d4' },
  ];

  // Handle clicking outside the collapsible palette
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (paletteRef.current && !paletteRef.current.contains(event.target as Node)) {
        setIsPaletteOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedColor(e.target.value);
  };

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold mb-6 border-b border-[var(--neu-section-divider)] pb-2">
          Color Selection
        </h2>

        <div className="space-y-12">
          {/* 1. Predefined Palette Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Predefined Palette</h3>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
              {colors.map((color) => (
                <div key={color.hex} className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => setSelectedColor(color.hex)}
                    className={`w-12 h-12 rounded-full transition-all duration-200 ${
                      selectedColor === color.hex 
                        ? 'neu-deboss scale-90' 
                        : 'neu-emboss-button scale-100'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-[10px] text-[var(--neu-text-secondary)]">{color.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Custom Color Picker Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Custom Color Picker</h3>
            <div className="flex items-center gap-6">
              <div className="relative group">
                <input
                  type="color"
                  value={selectedColor}
                  onChange={handleCustomColorChange}
                  className="absolute opacity-0 w-12 h-12 cursor-pointer"
                />
                <div 
                  className="w-16 h-16 rounded-xl neu-emboss flex items-center justify-center cursor-pointer transition-transform group-hover:scale-105"
                  style={{ backgroundColor: selectedColor }}
                >
                  <span className="text-[10px] text-white font-bold drop-shadow-md">PICK</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[var(--neu-text-secondary)]">Hex Code</span>
                <span className="text-lg font-mono text-[var(--neu-text-primary)] uppercase">{selectedColor}</span>
              </div>
            </div>
          </div>

          {/* 3. Collapsible Palette Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold">Collapsible Palette</h3>
            <div className="relative" ref={paletteRef}>
              <button
                onClick={() => setIsPaletteOpen(!isPaletteOpen)}
                className={`w-full flex items-center justify-between px-6 py-3 rounded-md transition-all duration-200 ${
                  isPaletteOpen ? 'neu-deboss' : 'neu-emboss-button'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">🎨</span>
                  <span>Open Color Palette</span>
                </span>
                <span className={`transition-transform duration-200 ${isPaletteOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {isPaletteOpen && (
                <div className="absolute z-20 w-full mt-2 p-6 neu-card neu-emboss border border-[rgba(0,0,0,0.05)] animate-in fade-in slide-in-from-top-2">
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
                    {colors.map((color) => (
                      <div key={color.hex} className="flex flex-col items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedColor(color.hex);
                            setIsPaletteOpen(false);
                          }}
                          className={`w-10 h-10 rounded-full transition-all duration-200 ${
                            selectedColor === color.hex 
                              ? 'neu-deboss scale-90' 
                              : 'hover:scale-110'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview Section */}
          <div className="pt-8 border-t border-[var(--neu-section-divider)]">
            <h3 className="text-lg font-bold mb-4">Live Preview</h3>
            <div 
              className="w-full h-32 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg transition-all duration-500"
              style={{ backgroundColor: selectedColor }}
            >
              {selectedColor.toUpperCase()}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
