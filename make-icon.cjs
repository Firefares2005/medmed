// شغّله مرة واحدة من جذر المشروع:  node make-icon.cjs
// يقرأ icon.png ويكتب src/icon-data.js ليظهر الأيقونة داخل الصفحة مباشرة بدون أي route.
const fs = require('fs');
const b64 = fs.readFileSync('icon.png').toString('base64');
fs.writeFileSync('src/icon-data.js', "export const ICON='" + b64 + "';\n");
console.log('OK icon-data.js', Math.round(b64.length / 1024) + ' KB');