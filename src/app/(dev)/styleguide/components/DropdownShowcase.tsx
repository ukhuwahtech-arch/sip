'use client';

import React, { useState, useRef, useEffect } from 'react';

export default function DropdownShowcase() {
  const [selectedOption, setSelectedOption] = useState('option1');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold mb-6 border-b border-[var(--neu-section-divider)] pb-2">
          Dropdowns
        </h2>
        
        <div className="space-y-8">
          {/* Standard Select */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Standard Select</label>
            <select className="neu-input" value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)}>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
            </select>
          </div>

          {/* Custom Neumorphic Dropdown */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Custom Neumorphic Dropdown</label>
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between px-4 py-2 rounded-md transition-all duration-200 ${
                  isOpen ? 'neu-deboss' : 'neu-emboss-button'
                }`}
              >
                <span>{options.find(o => o.value === selectedOption)?.label || 'Select an option'}</span>
                <span className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {isOpen && (
                <div className="absolute z-10 w-full mt-2 neu-card neu-emboss border border-[rgba(0,0,0,0.05)] overflow-hidden">
                  {options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSelectedOption(option.value);
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-[var(--neu-bg-base)] transition-colors text-[var(--neu-text-primary)]"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
