import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef, useState } from 'react';
export function IDCapture({ onCaptured, primaryColor }) {
    const fileRef = useRef(null);
    const [drag, setDrag] = useState(false);
    const [preview, setPreview] = useState(null);
    function handle(file) {
        if (!file.type.startsWith('image/'))
            return;
        const reader = new FileReader();
        reader.onload = e => { var _a; return setPreview((_a = e.target) === null || _a === void 0 ? void 0 : _a.result); };
        reader.readAsDataURL(file);
        onCaptured(file);
    }
    return (_jsxs("div", { style: { padding: '1.5rem 2rem' }, children: [_jsx("h2", { style: { fontSize: 18, fontWeight: 600, marginBottom: 6 }, children: "Upload ID Document" }), _jsx("p", { style: { color: '#6b7280', fontSize: 13, marginBottom: 20, lineHeight: 1.5 }, children: "Passport, national ID card, or driver's licence \u2014 any government-issued photo ID." }), _jsxs("div", { onClick: () => { var _a; return (_a = fileRef.current) === null || _a === void 0 ? void 0 : _a.click(); }, onDragOver: e => { e.preventDefault(); setDrag(true); }, onDragLeave: () => setDrag(false), onDrop: e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f)
                    handle(f); }, style: {
                    border: `2px dashed ${drag ? primaryColor : primaryColor + '60'}`,
                    borderRadius: 12, padding: preview ? '1rem' : '2.5rem 1.5rem',
                    textAlign: 'center', cursor: 'pointer',
                    background: drag ? `${primaryColor}10` : `${primaryColor}06`,
                    transition: 'all 0.2s',
                }, children: [preview ? (_jsx("img", { src: preview, alt: "ID preview", style: { maxWidth: '100%', maxHeight: 180, borderRadius: 8, objectFit: 'contain' } })) : (_jsxs(_Fragment, { children: [_jsx("div", { style: { fontSize: 44, marginBottom: 12 }, children: "\uD83E\uDEAA" }), _jsx("p", { style: { color: '#374151', fontWeight: 500, marginBottom: 4 }, children: "Drop your ID here or click to browse" }), _jsx("p", { style: { color: '#9ca3af', fontSize: 12 }, children: "JPG, PNG, WEBP \u2014 up to 10 MB" })] })), _jsx("input", { ref: fileRef, type: "file", accept: "image/*", style: { display: 'none' }, onChange: e => { var _a; const f = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]; if (f)
                            handle(f); } })] }), preview && (_jsx("p", { style: { textAlign: 'center', marginTop: 12, fontSize: 13, color: primaryColor, fontWeight: 500 }, children: "\u2713 ID document ready \u2014 proceeding to selfie\u2026" }))] }));
}
