import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
const STEPS = ['ID Document', 'Selfie', 'Confirm', 'Result'];
export function StepIndicator({ currentStep, primaryColor }) {
    return (_jsx("div", { style: { display: 'flex', alignItems: 'flex-start', padding: '8px 0' }, children: STEPS.map((label, i) => {
            const done = i < currentStep;
            const active = i === currentStep;
            const dotColor = done || active ? primaryColor : '#e5e7eb';
            const textColor = active ? primaryColor : done ? '#374151' : '#9ca3af';
            return (_jsxs(React.Fragment, { children: [_jsxs("div", { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 56 }, children: [_jsx("div", { style: {
                                    width: 28, height: 28, borderRadius: '50%',
                                    backgroundColor: dotColor,
                                    color: done || active ? '#fff' : '#9ca3af',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 12, fontWeight: 700,
                                    transition: 'background-color 0.3s',
                                    boxShadow: active ? `0 0 0 4px ${primaryColor}30` : 'none',
                                }, children: done ? '✓' : i + 1 }), _jsx("span", { style: { fontSize: 10, marginTop: 5, color: textColor, textAlign: 'center', lineHeight: 1.2 }, children: label })] }), i < STEPS.length - 1 && (_jsx("div", { style: {
                            flex: 1, height: 2, marginTop: 13,
                            backgroundColor: done ? primaryColor : '#e5e7eb',
                            transition: 'background-color 0.3s',
                        } }))] }, i));
        }) }));
}
