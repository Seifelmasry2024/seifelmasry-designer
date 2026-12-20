# معرض أعمال مصمم جرافيك

موقع ثابت (HTML / CSS / JS) من غير أي أدوات بناء، جاهز للرفع على GitHub Pages.

## المحتوى

| القسم | عدد التصميمات | المجلد |
|---|---|---|
| بانرات | 4 | `assets/banners` |
| كروت بيزنس | 4 | `assets/cards` |
| فواحات عطور | 4 | `assets/diffusers` |

كل التصميمات ملفات SVG فيكتور بأسماء براندات خيالية.

## 1) عدّل بياناتك

افتح `script.js` وغيّر الكائن `CONFIG` في أول الملف (الاسم، الإيميل، رقم واتساب، روابط Behance وInstagram). كل الصفحة بتتحدث تلقائيًا، وأي قيمة فاضية `""` بيتخفي الزر الخاص بيها.

رقم واتساب بصيغة دولية من غير `+` (مثال لمصر: `201012345678`).

## 2) غيّر التصميمات بشغلك الحقيقي

1. حط صورك (SVG / PNG / JPG / WebP) في مجلد `assets/...` المناسب.
2. افتح `index.html` وعدّل عنصر `<li class="work ...">` الخاص بالتصميم: المسار في `src` والنص البديل `alt`، وبيانات `data-title` و`data-desc` و`data-note` و`data-dim`.
3. القسم يتحدد بـ `data-cat` (`banners` أو `cards` أو `diffusers`).

## 3) الرفع على GitHub Pages

**من الموقع (أسهل طريقة):**

1. أنشئ Repository جديد على GitHub (مثلًا `portfolio`، أو `USERNAME.github.io` لو عايز الرابط الرئيسي).
2. اضغط **Add file → Upload files** واسحب محتوى المجلد كله (بما فيه `assets` وملف `.nojekyll`) ثم **Commit changes**.
3. من **Settings → Pages**: اختر **Deploy from a branch**، الفرع `main`، المجلد `/ (root)`، ثم **Save**.
4. بعد دقيقة أو اتنين الموقع يظهر على:
   - `https://USERNAME.github.io/` لو اسم الـ repo هو `USERNAME.github.io`
   - `https://USERNAME.github.io/portfolio/` لو اسمه `portfolio`

**من الـ terminal:**

```bash
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

كل المسارات نسبية، فالموقع بيشتغل سواء على الدومين الرئيسي أو على مسار فرعي.

## ملاحظات

- الخط Cairo بيتحمل من Google Fonts، ولو مش متاح بيرجع لخطوط النظام.
- الموقع بيدعم الموبايل ولوحة المفاتيح (الأسهم و`Esc` في العرض المكبّر).
