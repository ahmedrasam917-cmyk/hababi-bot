const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8080;
const ULTRAMSG_INSTANCE_ID = process.env.ULTRAMSG_INSTANCE_ID || '';
const ULTRAMSG_TOKEN = process.env.ULTRAMSG_TOKEN || '';

// كتالوج الأصناف والأسعار والمرادفات
const CATALOG = [
  // === البهارات ===
  {
    name: 'كبزرة مطحونة',
    price: 3000,
    unit: 'كيلو',
    keywords: ['كبزره مطحونه', 'كزبره مطحونه', 'كزبرات مطحونه', 'كبزرات مطحونه']
  },
  {
    name: 'كبزرة حبوب',
    price: 3000,
    unit: 'كيلو',
    keywords: ['كبزره حبوب', 'كزبره حبوب', 'كبزره حب', 'كزبره حب', 'كبزره', 'كزبره', 'كبزرات', 'كزبر']
  },
  {
    name: 'فلفل مطحون',
    price: 5000,
    unit: 'كيلو',
    keywords: ['فلفل مطحون', 'فلفل اسود مطحون', 'فلفل ناعم']
  },
  {
    name: 'فلفل حبوب',
    price: 5000,
    unit: 'كيلو',
    keywords: ['فلفل حبوب', 'فلفل حب', 'فلفل اسود حب', 'فلفل']
  },
  {
    name: 'كمون مطحون',
    price: 4000,
    unit: 'كيلو',
    keywords: ['كمون مطحون', 'كمون ناعم', 'كمون']
  },
  {
    name: 'بهارات الكبسة',
    price: 4000,
    unit: 'كيلو',
    keywords: ['بهارات الكبسه', 'بهار الكبسه', 'كبسه', 'بهارات كبسه']
  },
  {
    name: 'بهارات الطبيخ المشكلة',
    price: 3000,
    unit: 'كيلو',
    keywords: ['بهارات الطبيخ المشكله', 'بهارات طبيخ مشكله', 'طبيخ مشكله', 'بهارات مشكله', 'مشكله', 'بهار مشكل']
  },
  {
    name: 'بهارات المرق الصنعانية (الحبابي)',
    price: 5000,
    unit: 'كيلو',
    keywords: ['بهارات المرق الصنعانيه', 'بهار المرق الصنعاني', 'مرق صنعانيه', 'بهارات المرق', 'مرق الحبابي']
  },
  {
    name: 'كاري',
    price: 3000,
    unit: 'كيلو',
    keywords: ['كاري', 'بهارات كاري', 'بهار كاري']
  },
  {
    name: 'كركم ذكر رقم واحد',
    price: 3000,
    unit: 'كيلو',
    keywords: ['كركم ذكر رقم واحد', 'كركم ذكر', 'كركم رقم واحد', 'كركم']
  },
  {
    name: 'بسباس عدني قرون رقم واحد',
    price: 3000,
    unit: 'كيلو',
    keywords: ['بسباس عدني قرون رقم واحد', 'بسباس عدني قرون', 'بسباس عدني', 'بسباس قرون']
  },
  {
    name: 'قرفة رقم واحد',
    price: 4000,
    unit: 'كيلو',
    keywords: ['قرفه رقم واحد', 'دارسين رقم واحد']
  },
  {
    name: 'قرفة سيلاني',
    price: 4000,
    unit: 'كيلو',
    keywords: ['قرفه سيلاني', 'قرفه سيلانيه', 'سيلاني', 'دارسين سيلاني']
  },
  {
    name: 'زنجبيل حبوب هندي رقم واحد',
    price: 4000,
    unit: 'كيلو',
    keywords: ['زنجبيل حبوب هندي رقم واحد', 'زنجبيل حبوب هندي', 'زنجبيل حب هندي', 'زنجبيل هندي', 'زنجبيل حبوب']
  },
  {
    name: 'زنجبيل مطحون',
    price: 4000,
    unit: 'كيلو',
    keywords: ['زنجبيل مطحون', 'زنجبيل ناعم', 'زنجبيل']
  },
  {
    name: 'قرفة مطحونة',
    price: 4000,
    unit: 'كيلو',
    keywords: ['قرفه مطحونه', 'قرفه ناعمه', 'قرفه', 'دارسين']
  },
  {
    name: 'زعتر مطحون / ورق',
    price: 4000,
    unit: 'كيلو',
    keywords: ['زعتر مطحون', 'زعتر ورق', 'زعتر بري', 'زعتر']
  },
  {
    name: 'ثومة مطحونة',
    price: 3000,
    unit: 'كيلو',
    keywords: ['ثومه مطحونه', 'ثوم مطحون', 'ثومه بودره', 'ثوم بودره', 'ثومه', 'ثوم']
  },
  {
    name: 'بابريكا',
    price: 3000,
    unit: 'كيلو',
    keywords: ['بابريكا', 'فلفل احمر حلو', 'بابريكا مطحونه']
  },
  {
    name: 'بسباس حبشي (بهارات الزقني)',
    price: 4000,
    unit: 'كيلو',
    keywords: ['بسباس حبشي', 'بهارات الزقني', 'بهار الزقني', 'الزقني', 'زقني']
  },
  {
    name: 'بسباس مكسيكي رقم اثنين',
    price: 4000,
    unit: 'كيلو',
    keywords: ['بسباس مكسيكي رقم اثنين', 'بسباس مكسيكي رقم 2', 'مكسيكي رقم اثنين', 'مكسيكي رقم 2', 'مكسيكي 2']
  },
  {
    name: 'بسباس مكسيكي',
    price: 5000,
    unit: 'كيلو',
    keywords: ['بسباس مكسيكي', 'مكسيكي']
  },

  // === البقوليات والحبوب ===
  {
    name: 'عتر بلدي',
    price: 1800,
    unit: 'كيلو',
    keywords: ['عتر بلدي']
  },
  {
    name: 'عتر',
    price: 800,
    unit: 'كيلو',
    keywords: ['عتر']
  },
  {
    name: 'بازاليا مجروشة خضراء',
    price: 800,
    unit: 'كيلو',
    keywords: ['بازاليا مجروشه خضراء', 'بازاليا مجروشه', 'بازلاء مجروشه']
  },
  {
    name: 'بازاليا',
    price: 800,
    unit: 'كيلو',
    keywords: ['بازاليا', 'بازلاء', 'بسله']
  },
  {
    name: 'حمص',
    price: 1000,
    unit: 'كيلو',
    keywords: ['حمص حب', 'حمص']
  },
  {
    name: 'عدس أحمر',
    price: 900,
    unit: 'كيلو',
    keywords: ['عدس احمر', 'عدس اصفر', 'عدس مجروش']
  },
  {
    name: 'عدس أسود',
    price: 800,
    unit: 'كيلو',
    keywords: ['عدس اسود', 'عدس حب', 'عدس']
  },
  {
    name: 'شعير حبوب',
    price: 600,
    unit: 'كيلو',
    keywords: ['شعير حبوب', 'شعير حب', 'شعير']
  },
  {
    name: 'فول خارجي',
    price: 900,
    unit: 'كيلو',
    keywords: ['فول خارجي', 'فول مستورد']
  },
  {
    name: 'فول مجروش',
    price: 800,
    unit: 'كيلو',
    keywords: ['فول مجروش']
  },
  {
    name: 'فول بلدي',
    price: 900,
    unit: 'كيلو',
    keywords: ['فول بلدي', 'فول']
  },
  {
    name: 'ذرة',
    price: 600,
    unit: 'كيلو',
    keywords: ['ذره', 'ذره بيضاء', 'ذره صفراء', 'ذره حب']
  },
  {
    name: 'بلسن مطحون',
    price: 1000,
    unit: 'كيلو',
    keywords: ['بلسن مطحون', 'دقيق بلسن']
  },
  {
    name: 'بلسن بلدي',
    price: 1200,
    unit: 'كيلو',
    keywords: ['بلسن بلدي', 'بلسن']
  },
  {
    name: 'فاصوليا بيضاء مصري',
    price: 1200,
    unit: 'كيلو',
    keywords: ['فاصوليا بيضاء مصري', 'فاصوليا بيضاء مصريه', 'فاصوليا مصري']
  },
  {
    name: 'فاصوليا بيضاء',
    price: 900,
    unit: 'كيلو',
    keywords: ['فاصوليا بيضاء', 'فاصوليا بيضا', 'فاصوليا']
  },
  {
    name: 'فاصوليا حمراء',
    price: 1100,
    unit: 'كيلو',
    keywords: ['فاصوليا حمراء', 'فاصوليا حمرا']
  },
  {
    name: 'دجر بلدي',
    price: 1000,
    unit: 'كيلو',
    keywords: ['دجر بلدي', 'دجر', 'لوبيا']
  },

  // === المطحونات والمواد الغذائية ===
  {
    name: 'تونفاش',
    price: 1000,
    unit: 'كيلو',
    keywords: ['تونفاش']
  },
  {
    name: 'سميد',
    price: 1000,
    unit: 'كيلو',
    keywords: ['سميد ناعم', 'سميد خشن', 'سميد']
  },
  {
    name: 'سكر مطحون',
    price: 700,
    unit: 'كيلو',
    keywords: ['سكر مطحون', 'سكر ناعم', 'سكر بودره']
  },
  {
    name: 'نشاء',
    price: 600,
    unit: 'كيلو',
    keywords: ['نشاء', 'نشا ذره', 'نشا']
  },
  {
    name: 'دخن',
    price: 700,
    unit: 'كيلو',
    keywords: ['دخن']
  },
  {
    name: 'رومي',
    price: 600,
    unit: 'كيلو',
    keywords: ['رومي']
  },

  // === الخل والشاهي والحليب والشعيرية والتونة ===
  {
    name: 'خل لتر',
    price: 500,
    unit: 'لتر',
    keywords: ['خل لتر', 'لتر خل', 'خل ابيض لتر', 'خل اسود لتر']
  },
  {
    name: 'خل حبة',
    price: 300,
    unit: 'حبة',
    keywords: ['خل ابيض', 'خل اسود', 'خل فلورا', 'فلورا', 'خل']
  },
  {
    name: 'شاهي أخضر ليبتون (100 حبة)',
    price: 1500,
    unit: 'عبوة',
    keywords: ['شاهي اخضر ليبتون', 'شاي اخضر ليبتون', 'اخضر ليبتون', 'ليبتون اخضر']
  },
  {
    name: 'شاهي أسود ليبتون (100 حبة)',
    price: 1500,
    unit: 'عبوة',
    keywords: ['شاهي اسود ليبتون', 'شاي اسود ليبتون', 'ليبتون']
  },
  {
    name: 'شاهي أخضر بالكيلو',
    price: 5000,
    unit: 'كيلو',
    keywords: ['شاهي اخضر بالكيلو', 'شاي اخضر بالكيلو', 'شاهي اخضر', 'شاي اخضر']
  },
  {
    name: 'شاهي الكبوس نص كيلو',
    price: 1600,
    unit: 'عبوة',
    keywords: ['شاهي الكبوس نص كيلو', 'شاي الكبوس نص كيلو', 'الكبوس نص كيلو', 'نص كيلو كبوس', 'كبوس نص']
  },
  {
    name: 'شاهي الكبوس ربع كيلو',
    price: 800,
    unit: 'عبوة',
    keywords: ['شاهي الكبوس ربع كيلو', 'شاي الكبوس ربع كيلو', 'الكبوس ربع كيلو', 'ربع كيلو كبوس', 'الكبوس', 'كبوس', 'شاي كبوس', 'شاهي كبوس']
  },
  {
    name: 'حليب بيبي 500 جرام',
    price: 500,
    unit: 'عبوة',
    keywords: ['حليب بيبي 500', 'حليب بيبي ابو 500', 'حليب 500 جرام', 'حليب 500']
  },
  {
    name: 'حليب بيبي 260 جرام',
    price: 300,
    unit: 'عبوة',
    keywords: ['حليب بيبي 260', 'حليب بيبي ابو 260', 'حليب 260 جرام', 'حليب 260', 'حليب بيبي', 'حليب']
  },
  {
    name: 'شعيرية المائدة',
    price: 200,
    unit: 'عبوة',
    keywords: ['شعيريه المائده', 'شعريه المائده', 'المائده']
  },
  {
    name: 'شعيرية العائلة',
    price: 200,
    unit: 'عبوة',
    keywords: ['شعيريه العائله', 'شعريه العائله', 'العائله']
  },
  {
    name: 'شعيرية الحقوق كبيرة',
    price: 300,
    unit: 'عبوة',
    keywords: ['شعيريه الحقوق كبيره', 'شعريه الحقوق كبيره', 'الحقوق كبيره']
  },
  {
    name: 'شعيرية الحقوق صغيرة',
    price: 200,
    unit: 'عبوة',
    keywords: ['شعيريه الحقوق صغيره', 'شعريه الحقوق صغيره', 'الحقوق صغيره', 'شعيريه الحقوق', 'شعريه الحقوق']
  },
  {
    name: 'شعيرية السبع سنبلات',
    price: 300,
    unit: 'عبوة',
    keywords: ['شعيريه السبع سنبلات', 'شعريه السبع سنبلات', 'السبع سنبلات', 'سبع سنبلات', 'سنبلات', 'شعيريه', 'شعريه']
  },
  {
    name: 'تونة حضوة',
    price: 700,
    unit: 'حبة',
    keywords: ['تونه حضوه', 'حضوه']
  },
  {
    name: 'تونة الأمراء كبير',
    price: 800,
    unit: 'حبة',
    keywords: ['تونه الامراء كبير', 'الامراء كبير']
  },
  {
    name: 'تونة الأمراء صغير',
    price: 450,
    unit: 'حبة',
    keywords: ['تونه الامراء صغير', 'الامراء صغير', 'تونه الامراء', 'الامراء']
  },
  {
    name: 'تونة التاكون',
    price: 350,
    unit: 'حبة',
    keywords: ['تونه التاكون', 'التاكون', 'تاكون']
  },
  {
    name: 'تونة خليج عدن',
    price: 300,
    unit: 'حبة',
    keywords: ['تونه خليج عدن', 'خليج عدن']
  },
  {
    name: 'تونة الراقي',
    price: 500,
    unit: 'حبة',
    keywords: ['تونه الراقي', 'الراقي', 'راقي']
  },
  {
    name: 'تونة الغويزي كبير',
    price: 1000,
    unit: 'حبة',
    keywords: ['تونه الغويزي كبير', 'تونه الغويزي', 'الغويزي كبير', 'الغويزي']
  },

  // === أصناف بانتظار تحديد السعر ===
  { name: 'الزر', price: 0, unit: 'كيلو', keywords: ['الزر', 'زر'] },
  { name: 'الهيل', price: 0, unit: 'كيلو', keywords: ['الهيل', 'هيل'] },
  { name: 'الشوفان', price: 0, unit: 'كيلو', keywords: ['الشوفان', 'شوفان'] },
  { name: 'الكركديه', price: 0, unit: 'كيلو', keywords: ['الكركديه', 'كركديه', 'كركديه'] },
  { name: 'جوز الهند', price: 0, unit: 'كيلو', keywords: ['جوز الهند', 'نارجيل'] },
  { name: 'سمسم أسود', price: 0, unit: 'كيلو', keywords: ['سمسم اسود'] },
  { name: 'سمسم أبيض', price: 0, unit: 'كيلو', keywords: ['سمسم ابيض'] },
  { name: 'سمسم محمص', price: 0, unit: 'كيلو', keywords: ['سمسم محمص', 'سمسم'] }
];

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

const WORD_NUMBERS = [
  { regex: /\b(?:ثلاثه\s*ارباع|تلات\s*ارباع|ثلاث\s*ارباع|تلاته\s*ارباع)\b/g, val: '0.75' },
  { regex: /\b(?:نص|نصف|نصفي)\b/g, val: '0.5' },
  { regex: /\b(?:ربع)\b/g, val: '0.25' },
  { regex: /\b(?:واحد|واحده|حبه\s*واحده|كيلو\s*واحد)\b/g, val: '1' },
  { regex: /\b(?:اثنين|اثنتين|اتنين|تنين|زوج)\b/g, val: '2' },
  { regex: /\b(?:ثلاثه|تلاثه|ثلاث|تلات)\b/g, val: '3' },
  { regex: /\b(?:اربعه|اربع)\b/g, val: '4' },
  { regex: /\b(?:خمسه|خمس)\b/g, val: '5' },
  { regex: /\b(?:سته|ست)\b/g, val: '6' },
  { regex: /\b(?:سبعه|سبع)\b/g, val: '7' },
  { regex: /\b(?:ثمانيه|تمنيه|ثمان|تمان)\b/g, val: '8' },
  { regex: /\b(?:تسعه|تسع)\b/g, val: '9' },
  { regex: /\b(?:عشره|عشر)\b/g, val: '10' }
];

function normalizeText(text = '') {
  let out = text
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ـ/g, '')
    .toLowerCase();

  for (const w of WORD_NUMBERS) {
    out = out.replace(w.regex, ` ${w.val} `);
  }

  return out;
}

function splitIntoChunks(rawText) {
  // إزالة وسم البداية مع الحفاظ على بقية النص
  const cleaned = rawText.replace(/\[hbb-req\]/gi, '\n');

  // تقسيم حسب الأسطر والفواصل والشرطات والرموز
  return cleaned
    .split(/\r?\n|,|،|;|\||•|▪|▸|►|\s+-\s+|\s+—\s+|\s+\+\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function extractQuantity(chunkNorm) {
  // أوزان خاصة مباشرة
  if (/(?:نص|نصف)\s*(?:كيلو|كجم|kg)/.test(chunkNorm)) return 0.5;
  if (/ربع\s*(?:كيلو|كجم|kg)/.test(chunkNorm)) return 0.25;

  // حساب الجرامات وتحويلها إلى كيلو
  const gramMatch = chunkNorm.match(/(\d+(?:\.\d+)?)\s*(?:جرام|غرام|جم|gr|g)\b/);
  if (gramMatch) {
    return parseFloat(gramMatch[1]) / 1000;
  }

  // استخراج أي رقم (عشري أو صحيح) في المقطع
  const numMatches = [...chunkNorm.matchAll(/(\d+(?:\.\d+)?)/g)];
  if (numMatches.length > 0) {
    // إذا كان هناك أكثر من رقم، نختار الرقم الأقرب للكمية أو الأول الواضح
    const val = parseFloat(numMatches[0][1]);
    if (!Number.isNaN(val) && val > 0) return val;
  }

  return 1;
}

function findBestProduct(chunkNorm) {
  let bestProduct = null;
  let bestScore = 0;

  for (const product of CATALOG) {
    for (const kw of product.keywords) {
      const kwNorm = normalizeText(kw).trim();
      if (!kwNorm) continue;

      if (chunkNorm.includes(kwNorm)) {
        // نعطي أفضلية للكلمات الأطول والأكثر تحديداً
        const score = kwNorm.length * 10;
        if (score > bestScore) {
          bestScore = score;
          bestProduct = product;
        }
      }
    }
  }

  return bestProduct;
}

function parseOrderMessage(rawText) {
  const chunks = splitIntoChunks(rawText);
  const matched = [];
  const unmatched = [];
  let total = 0;

  for (const chunk of chunks) {
    const norm = normalizeText(chunk);
    // تجاهل العبارات الترحيبية أو الفارغة أو التي تحتوي أرقاماً فقط بلا اسم صنف
    const lettersOnly = norm.replace(/[^a-z\u0621-\u064a\s]/g, '').trim();
    if (!lettersOnly || /^(طلب|طلبيه|الطلب|السلام|مرحبا|هلا|مجموع|الاجمالي|اجمالي)$/.test(lettersOnly)) {
      continue;
    }

    const product = findBestProduct(norm);
    if (product) {
      const qty = extractQuantity(norm);
      const lineTotal = Math.round(product.price * qty);
      total += lineTotal;

      matched.push({
        name: product.name,
        qty,
        unit: product.unit,
        unitPrice: product.price,
        lineTotal,
        unpriced: product.price === 0
      });
    } else {
      unmatched.push(chunk);
    }
  }

  return { matched, unmatched, total };
}

async function sendUltraMsgReply(to, body) {
  if (!ULTRAMSG_INSTANCE_ID || !ULTRAMSG_TOKEN || !to) {
    console.warn('Missing ULTRAMSG_INSTANCE_ID, ULTRAMSG_TOKEN, or sender.');
    return;
  }

  const url = `https://api.ultramsg.com/${ULTRAMSG_INSTANCE_ID}/messages/chat`;
  const params = new URLSearchParams({
    token: ULTRAMSG_TOKEN,
    to,
    body
  });

  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString()
  });

  if (!resp.ok) {
    const errText = await resp.text();
    console.error('UltraMsg send error:', errText);
  }
}

app.get('/', (req, res) => {
  res.send('Hababi Bot is running on Railway');
});

app.post('/webhook', async (req, res) => {
  const data = req.body?.data || req.body || {};
  const bodyText = (data.body || req.body?.body || '').trim();
  const fromMe = data.fromMe === true || req.body?.fromMe === true;
  const sender = data.from || req.body?.from || '';

  if (!bodyText || fromMe) {
    return res.status(200).json({ ok: true, ignored: true });
  }

  if (bodyText.startsWith('[HBB-REQ]')) {
    const { matched, unmatched, total } = parseOrderMessage(bodyText);

    if (matched.length === 0) {
      const fallbackReply =
        'وصل طلبك إلى الحبابي للبهارات، لكن لم أتمكن من مطابقة الأصناف تلقائياً. يرجى مراجعة أسماء الأصناف والكميات.';
      await sendUltraMsgReply(sender, fallbackReply);
      return res.status(200).json({ ok: true, reply: fallbackReply });
    }

    const lines = matched.map((item) => {
      if (item.unpriced) {
        return `• ${item.name} (${item.qty} ${item.unit}): بانتظار تحديد السعر`;
      }
      return `• ${item.name} (${item.qty} ${item.unit}): ${item.lineTotal}`;
    });

    if (unmatched.length > 0) {
      lines.push('');
      lines.push('أصناف/ملاحظات تحتاج مراجعة:');
      for (const u of unmatched) {
        lines.push(`- ${u}`);
      }
    }

    lines.push('');
    lines.push(`المجموع الإجمالي: ${total}`);

    const replyMessage = lines.join('\n');
    await sendUltraMsgReply(sender, replyMessage);

    return res.status(200).json({
      ok: true,
      total,
      matchedCount: matched.length,
      unmatchedCount: unmatched.length,
      reply: replyMessage
    });
  }

  return res.status(200).json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
