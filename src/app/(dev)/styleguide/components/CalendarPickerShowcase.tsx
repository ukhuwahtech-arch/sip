// src/app/(dev)/styleguide/components/CalendarPickerShowcase.tsx
'use client';

import React, { useState } from 'react';

export default function CalendarPickerShowcase() {
  const [selectedDate, setSelectedDate] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);

  // Mock calendar data
  const selectedDay = 15; // Mock selected day

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold mb-6 border-b border-[var(--neu-section-divider)] pb-2">
          Date Pickers
        </h2>

        <div className="space-y-8">
          {/* Native Date Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Native Date Input</label>
            <input
              type="date"
              className="neu-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {/* Custom Mock Calendar */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Custom Neumorphic Calendar (Mock)</label>
            <div className="relative">
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className="w-full flex items-center justify-between px-4 py-2 neu-emboss-button rounded-md"
              >
                <span>{selectedDate || 'Select a date'}</span>
                <span>📅</span>
              </button>

              {showCalendar && (
                <div className="absolute z-10 w-64 mt-2 p-4 neu-card neu-emboss border border-[rgba(0,0,0,0.05)]">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold">October 2026</span>
                    <div className="flex gap-2">
                      <button className="w-6 h-6 neu-deboss rounded flex items-center justify-center text-xs">&lt;</button>
                      <button className="w-6 h-6 neu-deboss rounded flex items-center justify-center text-xs">&gt;</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-[var(--neu-text-secondary)] mb-2">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {Array.from({ length: 35 }).map((_, i) => {
                      const day = (i % 31) + 1;
                      const isSelected = day === selectedDay;
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            setSelectedDate(`2026-10-${day}`);
                            setShowCalendar(false);
                          }}
                          className={`w-8 h-8 rounded-full text-xs flex items-center justify-center transition-all ${
                            isSelected 
                              ? 'neu-deboss bg-[var(--neu-text-primary)] text-white' 
                              : 'hover:neu-deboss'
                          }`}
                        >
                          {day <= 31 ? day : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
