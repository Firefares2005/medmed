# هيكلة مشروع sinusale

المشروع مقسّم بوضوح إلى 3 طبقات رئيسية: **الواجهة الأمامية (`frontend`)**، **الخادم (`backend` + `server`)**، و**قاعدة البيانات (`db`)**.

---

## 1. الواجهة الأمامية (`src/frontend/`)
كل صفحة وكل مكون واجهة في ملف مستقل:

- **`src/frontend/index.js`**: نقطة التجميع الرئيسية التي تدمج جميع المكونات والصفحات وتصدّر `FRONTEND_CSS` و `FRONTEND_JS`.
- **`src/frontend/styles/theme.css.js`**: التنسيقات الكاملة، متغيرات الألوان (`light` / `cream` / `dark`)، الشريط الجانبي، الدردشة، اللوحة الجانبية، وتجاوب الهاتف.
- **`src/frontend/components/sidebar.js`**: الشريط الجانبي (`جلسة جديدة`، `مكتبتك`، `Explore`) وإدارة جلسات المحادثة المحفوظة لكل مستخدم على حدة.
- **`src/frontend/components/composer.js`**: مربع الإدخال، قائمة **`+`** (`رفع ملف`، `لصق نص`، `Explore`، `Skills`، `Artifacts`، `Connectors`)، والإكمال التلقائي للأوامر **`/`**.
- **`src/frontend/components/model-picker.js`**: بطاقة وقائمة اختيار الموديل (`Cortex` / `Nephron` / `Shiro`) ومستوى الجهد (`Low` / `Medium` / `High`).
- **`src/frontend/components/artifact-panel.js`**: اللوحة الجانبية للـ Artifacts (`Split-Pane`) + عارض الكود المرقّم والملوّن (`Preview | Code`) وزر النسخ وملء الشاشة.
- **`src/frontend/components/qbank-card.js`**: موصل بنوك الأسئلة داخل الدردشة (`🔌 بنوك الأسئلة`) وبطاقة جلسة الأسئلة التفاعلية سؤالاً بسؤال مع الشرح والنتيجة.
- **`src/frontend/pages/hub-page.js`**: صفحات **`مكتبتك`** و **`Explore`** (`All | Connectors | Skills | Artifacts`)، صفحة تفاصيل المهارة (`Overview | Files`)، ونوافذ إنشاء `Skill` وإضافة `Connector / MCP`.

---

## 2. الخادم والمنطق الخلفي (`src/backend/` + `src/server/`)
- **`src/backend/thinking.js`**: وحدة التفكير المنظم وتنسيق المهارات والموصلات واختيار الموديل (`Shiro` / `Nephron` / `Cortex`) ومستوى الجهد (`Low` / `Medium` / `High`).
- **`src/backend/qbank-connector.js`**: منطق موصل بنوك الأسئلة (البحث في قاعدة بيانات `all_questions` وتوليد جلسات QCM مفسّرة).
- **`src/server/index.js`**: الموجه الرئيسي لطلبات الويب (`/api/*`) وبوت تلجرام.
- **`src/server/api/`**: نقاط النهاية المنفصلة (`/api/skills`, `/api/plg`, `/api/qb`, `/api/ws`, ...).
- **`src/server/pages/site-page.js`**: القالب الرئيسي الذي يجمع واجهة `src/frontend/` مع الإعدادات والاشتراك.

---

## 3. قاعدة البيانات D1 (`src/db/`)
- **`src/db/schema.sql`**: مخطط جداول قاعدة البيانات الكامل في Cloudflare D1 (`skills`, `plugins`, `plugin_revs`, `kv`, إلخ).
- **`src/db/skills.js`**: كل استعلامات جدول `skills` (تخزين المهارات المدمجة `uid = 0`، جلب مهارات المستخدم، الحفظ، والحذف).
