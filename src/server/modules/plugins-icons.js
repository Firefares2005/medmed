/* plugins-icons.js : أيقونات SVG بنمط Lucide (خطوط رفيعة) مدمجة، بلا مكتبة خارجية */
export const ICONS_JS = String.raw`
var PI={
plus:'M12 5v14M5 12h14',
back:'M19 12H5M12 19l-7-7 7-7',
sparkles:'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
code:'M16 18l6-6-6-6M8 6l-6 6 6 6',
play:'M6 4l14 8-14 8z',
refresh:'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
reset:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
file:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
filep:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M12 12v6M9 15h6',
x:'M18 6L6 18M6 6l12 12',
trash:'M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6',
edit:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
check:'M20 6L9 17l-5-5',
clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2',
xc:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M15 9l-6 6M9 9l6 6',
checkc:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6',
info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8v.01',
grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M21 21l-4.3-4.3',
phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
monitor:'M3 4h18v12H3zM8 20h8M12 16v4',
send:'M22 2L11 13M22 2l-7 20-4-9-9-4z',
puzzle:'M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z',
heart:'M12 21s-8-4.9-9.5-10A5 5 0 0 1 12 7a5 5 0 0 1 9.5 4c-1.5 5.1-9.5 10-9.5 10z',
lungs:'M9 4v8c0 3-1 6-3.5 7S2 17 2 14c0-4 3-9 5-10zM15 4v8c0 3 1 6 3.5 7s3.5-2 3.5-5c0-4-3-9-5-10zM12 3v7',
brain:'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1',
pill:'M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7',
flask:'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9',
calc:'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4',
chart:'M3 3v18h18M7 15l4-4 3 3 5-6',
drop:'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
steth:'M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
dna:'M6 3c0 6 12 6 12 12s0 6 0 6M18 3c0 6-12 6-12 12s0 6 0 6M8 7h8M8 17h8',
bone:'M5 5.5a2 2 0 1 1 3 2l9 9a2 2 0 1 1 2 3 2 2 0 1 1-3-2l-9-9a2 2 0 1 1-2-3z',
eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
needle:'M17 3l4 4M15 5l4 4M13.5 6.5L4 16l-1 5 5-1 9.5-9.5M8 12l4 4',
book:'M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4zM12 5v15',
zap:'M13 2L4 14h7l-1 8 9-12h-7z',
shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
cube:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12L4 7.5M12 12v9'
};
var PI_PICK=['puzzle','heart','lungs','brain','steth','pill','needle','flask','dna','bone','eye','drop','calc','chart','book','zap','shield','cube'];
function pic(n,c){var d=PI[n];return d?'<svg class="pi'+(c?' '+c:'')+'" viewBox="0 0 24 24"><path d="'+d+'"/></svg>':'';}
function iconHtml(k){return PI[k]?pic(k):'<span class="pie">'+esc(k||'')+'</span>';}
`;