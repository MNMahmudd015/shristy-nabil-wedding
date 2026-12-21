# Royal Digital Wedding Card — Setup & Publishing Guide

এই গাইডটি অনুসরণ করে মাত্র ৫ মিনিটেই আপনার **প্রাইভেট RSVP (Google Sheet)** কানেক্ট করতে এবং **ফ্রি ইউনিক লিংকে (GitHub Pages)** কার্ডটি লাইভ করতে পারবেন।

---

## ধাপ ১: আপনার প্রাইভেট Google Sheet সেটআপ (২ মিনিট)

1. আপনার Google অ্যাকাউন্ট দিয়ে [sheets.google.com](https://sheets.google.com)-এ যান এবং একটি নতুন Blank Spreadsheet তৈরি করুন।
2. স্প্রেডশিটটির নাম দিন: `Shristy & Nabil Wedding RSVP` (এটি শুধু আপনার প্রাইভেট ড্রাইভে থাকবে, কেউ দেখতে পারবে না)।
3. উপরের মেনু থেকে **Extensions → Apps Script** ক্লিক করুন।
4. এডিটরে আগে থেকে যা লেখা আছে তা মুছে ফেলুন এবং এই ফোল্ডারের `google-apps-script.js` ফাইলের পুরো কোডটি কপি করে পেস্ট করুন।
5. উপরের **Save** আইকনে (Ctrl + S) ক্লিক করুন।
6. ডানপাশে উপরে **Deploy → New deployment** ক্লিক করুন:
   - **Select type (গিয়ার আইকন):** `Web app` সিলেক্ট করুন।
   - **Description:** `Wedding RSVP`
   - **Execute as:** `Me (your email)`
   - **Who has access:** `Anyone` *(এটি শুধু অতিথিরা যাতে ফর্ম সাবমিট করতে পারে সেজন্য — কেউ আপনার শিট বা তালিকা দেখতে পারবে না!)*
7. **Deploy** বাটনে ক্লিক করুন → Google পারমিশন চাইলে **Authorize access** → আপনার অ্যাকাউন্ট → **Advanced → Go to ... (unsafe) → Allow** দিন।
8. শেষে একটি **Web app URL** পাবেন (`https://script.google.com/macros/s/....../exec`)। সেটি কপি করুন।
9. এই ফোল্ডারের `config.js` ফাইলটি ওপেন করে `GOOGLE_SCRIPT_URL: ""`-এর কোটেশনের ভেতরে URL-টি পেস্ট করে সেভ করুন।

> **হয়ে গেল!** এখন কেউ কার্ড থেকে RSVP সাবমিট করলেই রিয়েল-টাইমে আপনার প্রাইভেট Google Sheet-এ তার নাম, আসছেন কিনা, মোট কতজন আসবেন এবং তার দোয়া/শুভেচ্ছা জমা হবে — এবং শিটের উপরের সারিতেই অটোমেটিক **TOTAL CONFIRMED GUESTS** হিসাব হতে থাকবে!

---

## ধাপ ২: ফ্রি ইউনিক ওয়েব অ্যাড্রেসে লাইভ করা (GitHub Pages — ৩ মিনিট)

1. আপনার GitHub অ্যাকাউন্টে লগইন করে একটি নতুন **Public** রিপোজিটরি তৈরি করুন (যেমন নাম দিন: `shristy-nabil-wedding`)।
2. এই ফোল্ডারের সব ফাইল (`index.html`, `styles.css`, `app.js`, `audio.js`, `config.js`, এবং `assets` ফোল্ডার) ওই রিপোজিটরিতে আপলোড/পুশ করুন।
3. রিপোজিটরির **Settings → Pages** মেনুতে যান।
4. **Source**-এ `Deploy from a branch` সিলেক্ট করুন, **Branch**-এ `main` ও `/ (root)` সিলেক্ট করে **Save** দিন।
5. ১–২ মিনিট পর উপরেই আপনার ফ্রি ইউনিক ওয়েব লিংকটি দেখতে পাবেন, যেমন:
   `https://<your-github-username>.github.io/shristy-nabil-wedding/`

---

## বোনাস টিপস: ব্যক্তিগত নামে কার্ড পাঠানো!

আপনি চাইলে কাউকে একদম তার নাম ধরে গ্রিটিংস দেখাতে পারবেন! শুধু লিংকের শেষে `?to=নাম` যোগ করে দিন:
- যেমন: `https://your-link.github.io/shristy-nabil-wedding/?to=Tanvir+Bhai`
- অথবা: `https://your-link.github.io/shristy-nabil-wedding/?to=Dr.+Rahman+%26+Family`

কার্ড খোলার আগেই খামের উপরেই সুন্দর করে লেখা থাকবে: **"Dear Tanvir Bhai,"**!
