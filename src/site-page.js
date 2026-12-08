import { ICON } from "./site/icon.js";
import { CSS } from "./site/styles.js";
import { BODY } from "./site/markup.js";
import { CORE } from "./site/core.js";
import { BROWSE } from "./site/browse.js";
import { QUIZ } from "./site/quiz.js";
import { PANELS } from "./site/panels.js";

const SCRIPT = [CORE, BROWSE, QUIZ, PANELS].join("\n");

export const SITE_HTML = [
  '<!doctype html><html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  "<title>sinusale</title>",
  '<link rel="icon" href="' + ICON + '">',
  '<script src="https://telegram.org/js/telegram-web-app.js"></script>',
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">',
  "<style>" + CSS + "</style></head><body>",
  BODY,
  "<script>" + SCRIPT + "</script></body></html>",
].join("\n");