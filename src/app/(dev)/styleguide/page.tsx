'use client';

import React from 'react';
import InputsAndPickersShowcase from './components/InputsAndPickersShowcase';
import InteractiveControlsShowcase from './components/InteractiveControlsShowcase';
import LayoutHierarchyShowcase from './components/LayoutHierarchyShowcase';
import ThemeTokensShowcase from './components/ThemeTokensShowcase';
import DropdownShowcase from './components/DropdownShowcase';
import CalendarPickerShowcase from './components/CalendarPickerShowcase';
import ColorPaletteShowcase from './components/ColorPaletteShowcase';

interface StyleguideMainContainerProps {
  children: React.ReactNode;
}

/**
 * A reusable container component following the Neumorphic theme.
 */
function StyleguideMainContainer({ children }: StyleguideMainContainerProps) {
  return (
    <div className="neu-card w-[80%] p-8">
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <StyleguideMainContainer>
        <h1 className="mb-4">
          Neu Container
        </h1>
        <p className="mb-8">
          This is a new container using the Neumorphic theme.
        </p>
        
        <div className="neu-section mt-12">
          <InputsAndPickersShowcase />
        </div>

        <div className="neu-section mt-12">
          <InteractiveControlsShowcase />
        </div>

        <div className="neu-section mt-12">
          <DropdownShowcase />
        </div>

        <div className="neu-section mt-12">
          <CalendarPickerShowcase />
        </div>

        <div className="neu-section mt-12">
          <ColorPaletteShowcase />
        </div>

        <div className="neu-section mt-12">
          <LayoutHierarchyShowcase />
        </div>

        <div className="neu-section mt-12">
          <ThemeTokensShowcase />
        </div>
      </StyleguideMainContainer>
    </div>
  );
}
