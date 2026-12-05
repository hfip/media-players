# مشغلات — دليل مشغلات الميديا

دليل عربي بسيط وسريع لأفضل مشغلات الوسائط على:

- iPhone
- iPad
- Android
- Android TV
- Apple TV

يعرض كل مشغّل مع أيقونته، المنصات المدعومة، أبرز المميزات، المواصفات، التقييم، وروابط التحميل الرسمية من App Store وGoogle Play.

**الموقع:** https://hfip.github.io/media-players/

---

## المميزات

- واجهة عربية RTL متجاوبة مع الجوال والتابلت وسطح المكتب.
- وضع ليلي/نهاري محفوظ تلقائيًا.
- فلاتر تفاعلية للمنصة والنوع والسعر مع انتقالات سلسة.
- بحث فوري بالاسم أو الميزة أو المنصة.
- ترتيب حسب المختار، التقييم، الأحدث، أو أبجديًا.
- نافذة تفاصيل لكل مشغّل: المنصات، المميزات، المواصفات، وروابط المتاجر.
- بيانات في ملف واحد سهل التعديل (`assets/js/data.js`) بدون build أو قاعدة بيانات.
- نشر تلقائي عبر GitHub Pages.

---

## إضافة مشغل جديد

كل ما تحتاجه هو تعديل ملف واحد:

```
assets/js/data.js
```

### 1) أضف الأيقونة

ضع أيقونة المشغل داخل:

```
assets/icons/
```

يفضّل صورة مربعة بدقة `512×512` بصيغة `.png` أو `.jpg`. استخدم اسمًا قصيرًا مثل `my-player.png`.

### 2) انسخ عنصرًا من المصفوفة

افتح `assets/js/data.js`، انسخ أي عنصر داخل `PLAYERS`، والصقه في نهاية المصفوفة، ثم عدّل الحقول:

```js
{
  id: "my-player",                    // معرف فريد بالإنجليزية
  name: "My Player",                  // الاسم الظاهر
  developer: "المطوّر",
  tagline: "وصف قصير في سطر واحد",
  description: "وصف أطول يظهر في نافذة التفاصيل.",
  icon: "assets/icons/my-player.png",
  accent: "#0ea5e9",                  // لون التمييز (اختياري)
  platforms: ["iphone", "ipad", "android"], // المنصات المدعومة
  category: "general",                // general | library | iptv
  priceType: "free",                  // free | freemium | paid
  priceLabel: "مجاني",                // النص الظاهر
  ratings: [
    { store: "appstore", score: 4.7, count: 12000 }
  ],
  features: ["4K HDR", "ترجمات", "SMB"],
  specs: {
    version: "1.0.0",
    size: "80 MB",
    minOS: "iOS 15+",
    age: "4+",
    updated: "5 ديسمبر 2026"
  },
  links: {
    appstore: "https://apps.apple.com/app/id000000000",
    googleplay: "https://play.google.com/store/apps/details?id=com.example.player"
  },
  note: "ملاحظة اختيارية تظهر في نافذة التفاصيل.",
  rank: 22
}
```

### 3) الحقول المهمة

| الحقل | القيم المتاحة |
|---|---|
| `platforms` | `iphone`, `ipad`, `android`, `androidtv`, `appletv` |
| `category` | `general` (مشغّل عام)، `library` (مكتبة وسائط)، `iptv` |
| `priceType` | `free` (مجاني)، `freemium` (مجاني + شراء داخلي)، `paid` (مدفوع) |
| `ratings.store` | `appstore`, `googleplay` |
| `links` | `appstore`, `googleplay` (أضف ما هو متاح فقط) |

`rank` يحدد ترتيب الظهور الافتراضي (الأصغر أولًا). أضف المشغل الجديد برقم أكبر من آخر عنصر.

### 4) احفظ وارفع

```bash
git add .
git commit -m "إضافة مشغل جديد: My Player"
git push
```

سيتم تحديث GitHub Pages تلقائيًا خلال دقيقة تقريبًا.

---

## المعاينة محليًا

لا يحتاج الموقع إلى build. شغّل أي خادم ملفات ثابتة:

```bash
python3 -m http.server 8099
```

ثم افتح:

```
http://localhost:8099
```

---

## النشر على GitHub Pages

المستودع معدّ للنشر من فرع `main` ومن الجذر `/`.

إن احتجت إعادة التفعيل:

```bash
gh api repos/hfip/media-players/pages \
  -X POST \
  -f "source[branch]=main" \
  -f "source[path]=/"
```

أو من إعدادات المستودع: **Settings → Pages → Source: Deploy from a branch → main / (root)**.

---

## إضافة مشغل عبر GitHub Issues

يمكنك فتح Issue جديد من زر **أرسل مشغّلًا** في الموقع، أو من:

https://github.com/hfip/media-players/issues/new?template=player-request.yml

أرسل اسم المشغل ورابط المتجر (App Store و/أو Google Play) والمنصات المدعومة، وسيتم مراجعته وإضافته.

---

## ملاحظات

- جميع الروابط تؤدي إلى المتاجر الرسمية.
- الأسعار والتقييمات مأخوذة من المتاجر وقد تتغير حسب الدولة والوقت.
- أسماء المشغلات وشعاراتها وعلاماتها التجارية ملك لأصحابها.
- الموقع دليل مستقل وغير تابع لأي من المشغلات المذكورة.
