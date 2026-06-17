import React from 'react';

export interface StepIndicatorProps {
  currentStep: number;
  primaryColor: string;
}

const STEPS = ['ID Document', 'Selfie', 'Confirm', 'Result'];

export function StepIndicator({ currentStep, primaryColor }: StepIndicatorProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', padding: '8px 0' }}>
      {STEPS.map((label, i) => {
        const done    = i < currentStep;
        const active  = i === currentStep;
        const dotColor = done || active ? primaryColor : '#e5e7eb';
        const textColor = active ? primaryColor : done ? '#374151' : '#9ca3af';
        return (
          <React.Fragment key={i}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 56 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                backgroundColor: dotColor,
                color: done || active ? '#fff' : '#9ca3af',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
                transition: 'background-color 0.3s',
                boxShadow: active ? `0 0 0 4px ${primaryColor}30` : 'none',
              }}>
                {done ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 10, marginTop: 5, color: textColor, textAlign: 'center', lineHeight: 1.2 }}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{
                flex: 1, height: 2, marginTop: 13,
                backgroundColor: done ? primaryColor : '#e5e7eb',
                transition: 'background-color 0.3s',
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
