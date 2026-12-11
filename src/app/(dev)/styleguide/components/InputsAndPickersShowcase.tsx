'use client';

import React, { useState } from 'react';

export default function InputsAndPickersShowcase() {
  const [text, setText] = useState('');
  const [password, setPassword] = useState('');
  const [textarea, setTextarea] = useState('');
  const [checked, setChecked] = useState(false);
  const [radio, setRadio] = useState('option1');
  const [isToggled, setIsToggled] = useState(false);

  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-xl font-bold text-[var(--neu-text-primary)] mb-6 border-b border-[var(--neu-section-divider)] pb-2">
          Text Inputs
        </h2>
        <div className="space-y-6">
          {/* Text Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Text Input</label>
            <input
              type="text"
              className="neu-input"
              placeholder="Type something..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Password Input</label>
            <input
              type="password"
              className="neu-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Textarea */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--neu-text-secondary)]">Textarea</label>
            <textarea
              className="neu-input h-24 resize-none"
              placeholder="Enter multi-line text..."
              value={textarea}
              onChange={(e) => setTextarea(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-[var(--neu-text-primary)] mb-6 border-b border-[var(--neu-section-divider)] pb-2">
          Selections & Pickers
        </h2>
        <div className="space-y-8">
          {/* Checkbox */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setChecked(!checked)}
              className={`w-6 h-6 rounded-md transition-all duration-200 ${
                checked 
                  ? 'neu-deboss scale-95' 
                  : 'neu-emboss-button scale-100'
              } flex items-center justify-center`}
            >
              {checked && <div className="w-3 h-3 bg-[var(--neu-text-primary)] rounded-sm" />}
            </button>
            <span className="text-[var(--neu-text-primary)]">Checkbox</span>
          </div>

          {/* Radio Buttons */}
          <div className="flex flex-col gap-4">
            <span className="text-sm font-medium text-[var(--neu-text-secondary)]">Radio Options</span>
            <div className="flex gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <div 
                  onClick={() => setRadio('option1')}
                  className={`w-5 h-5 rounded-full transition-all duration-200 ${
                    radio === 'option1' ? 'neu-deboss scale-90' : 'neu-emboss-button scale-100'
                  } flex items-center justify-center`}
                >
                  {radio === 'option1' && <div className="w-2.5 h-2.5 bg-[var(--neu-text-primary)] rounded-full" />}
                </div>
                <span className="text-[var(--neu-text-primary)]">Option 1</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <div 
                  onClick={() => setRadio('option2')}
                  className={`w-5 h-5 rounded-full transition-all duration-200 ${
                    radio === 'option2' ? 'neu-deboss scale-90' : 'neu-emboss-button scale-100'
                  } flex items-center justify-center`}
                >
                  {radio === 'option2' && <div className="w-2.5 h-2.5 bg-[var(--neu-text-primary)] rounded-full" />}
                </div>
                <span className="text-[var(--neu-text-primary)]">Option 2</span>
              </label>
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center gap-4">
            <div 
              onClick={() => setIsToggled(!isToggled)}
              className={`w-14 h-7 rounded-full p-1 transition-all duration-300 cursor-pointer ${
                isToggled ? 'neu-deboss' : 'neu-emboss-button'
              }`}
            >
              <div 
                className={`w-5 h-5 rounded-full transition-all duration-300 ${
                  isToggled 
                    ? 'translate-x-7 bg-[var(--neu-text-primary)]' 
                    : 'translate-x-0 bg-[var(--neu-text-secondary)]'
                } shadow-sm`}
              />
            </div>
            <span className="text-[var(--neu-text-primary)]">Toggle Switch</span>
          </div>
        </div>
      </section>
    </div>
  );
}

