# ScorchQuest / Last Days of Heat — v1.1 Improvements

## ما تم إضافته

### 1) نظام يومي (Daily Streak + Challenge) 🔥
- ملفات جديدة:
  - `src/lib/daily.js`
  - `src/components/DailyPanel.jsx`
- زر **يومي** في قائمة الـ menu
- مكافأة يومية تتزايد مع الـ streak
- كل 7 أيام متتالية → صندوق هدية 🎁
- تحدي يومي يتغير كل يوم (scavenge / day2 / craft / drops / oasis / storm / zones)
- التقدم يتحسب تلقائيًا عند انتهاء الجولة

### 2) وصفات جديدة (Crafting)
- **Flare Shot** 🎆 — يكشف الصناديق ويفزع النسور 12 ثانية
- **Sand Filter** 🧪 — +18 hydration بدون زجاجة ماء
- **Night Torch** 🔦 — يقلل عدوان الأعداء ليلًا
- **Clay Cooler** 🏺 — تبريد سلبي وأنت واقف

### 3) Juice / Feel
- Heatwave أقوى (flash + shake + particles)
- Flare effects سينمائية

### 4) Death screen
- زر **Share** لمشاركة النتيجة (Web Share API أو clipboard)

## كيف تنشر التعديلات

### الطريقة الأسهل (استبدال مجلد اللعبة)
1. انسخ محتوى مجلد `scorchquest-improved` إلى `the game` في الريبو
2. من داخل `the game`:
   ```bash
   npm install
   npm run build
   ```
3. ارفع على Vercel (أو push على GitHub لو مربوط auto-deploy)

### أو ادمج يدويًا الملفات المتغيرة فقط
- `src/lib/daily.js` *(جديد)*
- `src/components/DailyPanel.jsx` *(جديد)*
- `src/App.jsx`
- `src/game/data/config.js`
- `src/game/scenes/PlayScene.js`
- `src/game/systems/survival.js`
- `src/components/DeathPanel.jsx`

## خطوات تالية مقترحة (v1.2)
1. Tutorial تفاعلي لأول جولة (3 خطوات)
2. Onboarding cards
3. Better minimap icons
4. Global leaderboard (Supabase / Firebase)
5. More enemy variety + boss dust devil
6. Arabic full UI pass
7. Seasonal events calendar
8. Accessibility (colorblind, larger HUD)

## ملاحظات تقنية
- `addEP` (مش addEp) في economy
- Phaser 3.90 + React 18 + Vite 5
- PWA offline كما هو

## Tower test day (2026-12-15)
- `src/game/data/events.js`: `TEST_OPEN_DATES = ['2026-12-15']` forces windowed events open today only.
- After that date, schedule is Thu+Fri again automatically.
- To add more test days: append 'YYYY-MM-DD' to TEST_OPEN_DATES.
- To disable: set `TEST_OPEN_DATES = []`.

