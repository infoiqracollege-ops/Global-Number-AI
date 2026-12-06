GLOBAL NUMBER AI — ابتدائی پروجیکٹ

یہ ایک iPhone-friendly PWA prototype ہے۔
اس مرحلے میں:
- اپنا مجاز فون نمبر فہرست میں شامل/حذف کر سکتے ہیں۔
- نمبر اسی ڈیوائس کے browser میں محفوظ رہتے ہیں۔
- Inbox اور provider connection ابھی demo حالت میں ہیں۔

اہم:
یہ ایپ خود سے حقیقی فون نمبر یا OTP پیدا نہیں کرتی۔
حقیقی SMS وصول کرنے کے لیے قانونی نمبر فراہم کرنے والی کمپنی یا آپ کے اپنے SIM کے لیے
مجاز SMS gateway درکار ہوگا۔ اس کے لیے backend server، provider webhook اور محفوظ API
credentials درکار ہیں۔ API secret کبھی index.html یا app.js میں نہ رکھیں۔

iPhone پر چلانے کے لیے:
1) اس ZIP کو کسی hosting سروس پر HTTPS کے ساتھ publish کریں۔
2) Safari میں اپنی ویب ایپ کا URL کھولیں۔
3) Share بٹن دبائیں، پھر Add to Home Screen منتخب کریں۔

اگلا مرحلہ:
آپ کے منتخب کردہ provider اور ملکوں کے مطابق backend/API integration بنانا ہوگا۔
Provider account/API credentials حاصل کرنے سے پہلے کسی حقیقی نمبر یا OTP کا وعدہ نہیں کیا جا سکتا۔
