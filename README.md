# Kareem Mustafa – Portfolio

Personal portfolio styled as a code editor, in English and Arabic. Static HTML, CSS and JavaScript, no build step.

Live: https://kareemkm2001.github.io/my-portfolio/ ([Arabic](https://kareemkm2001.github.io/my-portfolio/ar.html))

<div dir="rtl">

## الملفات

| الملف | فيه إيه |
|---|---|
| `index.html` | النسخة الإنجليزي |
| `ar.html` | النسخة العربي |
| `style.css` | الشكل والألوان |
| `script.js` | الحركة والطرفية ونافذة المشروع |
| `images/` | الصور |
| `files/cv.pdf` | السيرة الذاتية |

أي تعديل في الكلام لازم يتعمل في `index.html` و`ar.html` مع بعض.

## آخر تعديل: مواقع الشروق (31 ديسمبر 2026)

اتضافت ثلاثة مشاريع في أول قسم المشاريع، في جزء عرض خاص بيها:

1. موقع الشروق الرئيسي: https://al-shroq.sa/
2. الشروق للمقاولات: https://con.al-shroq.sa/
3. الشروق التقنية: https://tech.al-shroq.sa/

اللي اتغير:

- `index.html` و`ar.html`: كروت المواقع، وعنوان لكل مجموعة، وزر «زيارة الموقع»، وعدد المشاريع بقى 11.
- `style.css`: شكل الجزء الجديد (الأسماء اللي بتبدأ بـ `.site` و`.project-group` و`.peek-link`).
- `script.js`: تشغيل زر «زيارة الموقع»، وعدد المشاريع في شاشة البداية.
- `images/`: ثلاث صور بتبدأ بـ `alshroq-`.

## إزاي أرجع للشكل القديم

التعديل كله في commit واحد رقمه `3059f9f`، والنسخة اللي قبله رقمها `4914716`.

**إلغاء التعديل:** الأوامر دي بترجّع الموقع زي ما كان، وتاريخ الشغل بيفضل محفوظ:

</div>

```
git pull
git revert --no-edit 3059f9f
git push
```

<div dir="rtl">

**لو غيرت رأيك بعدها:** اعمل `git revert` لرقم الـ commit الجديد اللي طلع من الإلغاء، والمواقع ترجع تاني.

**تتفرج على النسخة القديمة من غير ما تغير حاجة:** https://github.com/kareemkm2001/my-portfolio/tree/4914716

الموقع المنشور بيتحدث بعد الرفع بدقيقة أو اتنين. لو لسه شايف القديم، اعمل Ctrl+F5.

بلاش `git push --force`، لأنه ممكن يمسح نسخ قديمة من على GitHub.

</div>
