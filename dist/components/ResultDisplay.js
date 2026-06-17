import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function Row({ label, value }) {
    if (!value)
        return null;
    return (_jsxs("div", { style: {
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '8px 0', borderBottom: '1px solid #f3f4f6', fontSize: 13,
        }, children: [_jsx("span", { style: { color: '#6b7280' }, children: label }), _jsx("span", { style: { fontWeight: 500 }, children: value })] }));
}
function documentName(ocr) {
    if (!ocr)
        return undefined;
    const parts = [ocr.given_names, ocr.surname].filter(Boolean);
    return parts.length ? parts.join(' ') : undefined;
}
export function ResultDisplay({ result, onRetry, primaryColor }) {
    var _a, _b, _c, _d, _e, _f, _g;
    const pass = result.verified;
    const faceMatchScore = (_b = (_a = result.face_match) === null || _a === void 0 ? void 0 : _a.similarity) !== null && _b !== void 0 ? _b : 0;
    const isLive = (_d = (_c = result.liveness) === null || _c === void 0 ? void 0 : _c.is_live) !== null && _d !== void 0 ? _d : false;
    const documentNumber = (_e = result.ocr) === null || _e === void 0 ? void 0 : _e.doc_number;
    const dateOfBirth = (_f = result.ocr) === null || _f === void 0 ? void 0 : _f.date_of_birth;
    const expiryDate = (_g = result.ocr) === null || _g === void 0 ? void 0 : _g.expiry_date;
    const errorMessage = !pass ? result.message : undefined;
    const pct = Math.round(faceMatchScore * 100);
    return (_jsxs("div", { style: { padding: '1.5rem 2rem' }, children: [_jsxs("div", { style: {
                    textAlign: 'center', padding: '1.5rem',
                    background: pass ? '#f0fdf4' : '#fef2f2',
                    borderRadius: 12, marginBottom: 20,
                    border: `1px solid ${pass ? '#bbf7d0' : '#fecaca'}`,
                }, children: [_jsx("div", { style: { fontSize: 52 }, children: pass ? '✅' : '❌' }), _jsx("h2", { style: {
                            fontSize: 20, fontWeight: 700, marginTop: 10,
                            color: pass ? '#15803d' : '#b91c1c',
                        }, children: pass ? 'Identity Verified' : 'Verification Failed' }), errorMessage && (_jsx("p", { style: { color: '#b91c1c', fontSize: 12, marginTop: 6 }, children: errorMessage }))] }), _jsx("div", { style: { display: 'flex', gap: 8, marginBottom: 16 }, children: [
                    { label: 'Document OCR', ok: !!documentNumber },
                    { label: 'Liveness', ok: isLive },
                    { label: 'Face Match', ok: faceMatchScore >= 0.4 },
                ].map(c => (_jsxs("div", { style: {
                        flex: 1, textAlign: 'center', padding: '10px 6px', borderRadius: 8,
                        background: c.ok ? '#f0fdf4' : '#fef2f2',
                        border: `1px solid ${c.ok ? '#bbf7d0' : '#fecaca'}`,
                        fontSize: 12,
                    }, children: [_jsx("div", { style: { fontSize: 18 }, children: c.ok ? '✓' : '✗' }), _jsx("div", { style: { color: c.ok ? '#15803d' : '#b91c1c', marginTop: 4, fontWeight: 500 }, children: c.label })] }, c.label))) }), pass && (_jsxs("div", { style: { background: '#f9fafb', borderRadius: 8, padding: '0.5rem 1rem', marginBottom: 16 }, children: [_jsx(Row, { label: "Full Name", value: documentName(result.ocr) }), _jsx(Row, { label: "Doc Number", value: documentNumber }), _jsx(Row, { label: "Date of Birth", value: dateOfBirth }), _jsx(Row, { label: "Expiry Date", value: expiryDate }), _jsx(Row, { label: "Face Match", value: `${pct}%` })] })), _jsxs("div", { style: { marginBottom: 20 }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b7280', marginBottom: 6 }, children: [_jsx("span", { children: "Face Similarity Score" }), _jsxs("span", { style: { fontWeight: 600 }, children: [pct, "%"] })] }), _jsx("div", { style: { height: 8, background: '#e5e7eb', borderRadius: 4, overflow: 'hidden' }, children: _jsx("div", { style: {
                                height: '100%', borderRadius: 4,
                                width: `${pct}%`,
                                background: pct >= 50 ? '#22c55e' : pct >= 35 ? '#f59e0b' : '#ef4444',
                                transition: 'width 0.6s ease',
                            } }) })] }), _jsx("button", { onClick: onRetry, style: {
                    width: '100%', padding: 13,
                    background: 'transparent', color: primaryColor,
                    border: `1.5px solid ${primaryColor}`, borderRadius: 10,
                    fontSize: 14, cursor: 'pointer', fontWeight: 500,
                    transition: 'all 0.2s',
                }, children: "Start Again" })] }));
}
