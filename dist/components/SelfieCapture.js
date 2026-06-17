import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useState } from 'react';
export function SelfieCapture({ onCaptured, primaryColor }) {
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
    return (_jsxs("div", { style: { padding: '1.5rem 2rem' }, children: [_jsx("h2", { style: { fontSize: 18, fontWeight: 600, marginBottom: 6 }, children: "Take a Selfie" }), _jsx("p", { style: { color: '#6b7280', fontSize: 13, marginBottom: 20, lineHeight: 1.5 }, children: "A clear, front-facing photo with good lighting. No sunglasses or hats." }), _jsx("div", { style: { display: 'flex', gap: 10, marginBottom: 16 }, children: [
                    { icon: '💡', text: 'Good lighting' },
                    { icon: '👀', text: 'Face the camera' },
                    { icon: '🚫', text: 'No obstructions' },
                ].map(tip => (_jsxs("div", { style: {
                        flex: 1, background: '#f9fafb', borderRadius: 8,
                        padding: '8px 6px', textAlign: 'center', fontSize: 11, color: '#6b7280',
                    }, children: [_jsx("div", { style: { fontSize: 18, marginBottom: 4 }, children: tip.icon }), tip.text] }, tip.text))) }), _jsxs("div", { onClick: () => { var _a; return (_a = fileRef.current) === null || _a === void 0 ? void 0 : _a.click(); }, onDragOver: e => { e.preventDefault(); setDrag(true); }, onDragLeave: () => setDrag(false), onDrop: e => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f)
                    handle(f); }, style: {
                    border: `2px dashed ${drag ? primaryColor : primaryColor + '60'}`,
                    borderRadius: 12, padding: preview ? '1rem' : '2rem 1.5rem',
                    textAlign: 'center', cursor: 'pointer',
                    background: drag ? `${primaryColor}10` : `${primaryColor}06`,
                    transition: 'all 0.2s',
                }, children: [preview ? (_jsx("img", { src: preview, alt: "Selfie preview", style: { maxWidth: '100%', maxHeight: 200, borderRadius: 8, objectFit: 'contain' } })) : (_jsxs(_Fragment, { children: [_jsx("div", { style: { fontSize: 44, marginBottom: 12 }, children: "\uD83E\uDD33" }), _jsx("p", { style: { color: '#374151', fontWeight: 500, marginBottom: 4 }, children: "Upload a selfie or drag & drop" }), _jsx("p", { style: { color: '#9ca3af', fontSize: 12 }, children: "JPG, PNG, WEBP \u2014 up to 10 MB" })] })), _jsx("input", { ref: fileRef, type: "file", accept: "image/*", capture: "user", style: { display: 'none' }, onChange: e => { var _a; const f = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0]; if (f)
                            handle(f); } })] }), preview && (_jsx("p", { style: { textAlign: 'center', marginTop: 12, fontSize: 13, color: primaryColor, fontWeight: 500 }, children: "\u2713 Selfie captured \u2014 ready to verify." }))] }));
}
