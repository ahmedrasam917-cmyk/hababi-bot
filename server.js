const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8080;
const INSTANCE_ID = process.env.ULTRAMSG_INSTANCE_ID || "instance197753";
const TOKEN = process.env.ULTRAMSG_TOKEN || "";

// ==========================================
// قاعدة بيانات أصناف الحبابي الكاملة (107 أصناف)
// ==========================================
const CATALOG = [
  // --- 1. البقوليات والحبوب ---
  { id: "red_lentils", name: "عدس أحمر", unitLabel: "كيلو", price: 900, keywords: ["عدس احمر", "عدس أحمر", "عدس"] },
  { id: "black_lentils_local", name: "بلسن أسود بلدي", unitLabel: "كيلو", price: 1200, keywords: ["بلسن اسود بلدي", "بلسن أسود بلدي", "بلسن بلدي"] },
  { id: "black_lentils", name: "بلسن أسود", unitLabel: "كيلو", price: 800, keywords: ["بلسن اسود", "بلسن أسود"] },
  { id: "chickpeas", name: "حمص", unitLabel: "كيلو", price: 1000, keywords: ["حمص"] },
  { id: "local_peas", name: "عتر بلدي", unitLabel: "كيلو", price: 1800, keywords: ["عتر بلدي"] },
  { id: "imported_peas", name: "عتر خارجي", unitLabel: "كيلو", price: 800, keywords: ["عتر خارجي", "عتر"] },
  { id: "barley_grains", name: "شعير حب", unitLabel: "كيلو", price: 600, keywords: ["شعير حب", "شعير"] },
  { id: "green_beans", name: "فاصوليا خضراء", unitLabel: "كيلو", price: 800, keywords: ["فاصوليا خضراء", "فاصوليا خضرا"] },
  { id: "white_beans", name: "فاصوليا بيضاء", unitLabel: "كيلو", price: 900, keywords: ["فاصوليا بيضاء", "فاصوليا بيضا"] },
  { id: "red_beans_raksha", name: "فاصوليا حمراء ركشة صيني رقم واحد", unitLabel: "كيلو", price: 1100, keywords: ["فاصوليا حمراء ركشة صيني رقم واحد", "فاصوليا حمراء", "فاصوليا ركشة", "فاصوليا صيني"] },
  { id: "egyptian_beans", name: "فاصوليا مصري", unitLabel: "كيلو", price: 1200, keywords: ["فاصوليا مصري"] },
  { id: "regular_beans", name: "فاصوليا", unitLabel: "كيلو", price: 800, keywords: ["فاصوليا"] },
  { id: "imported_fava", name: "فول خارجي", unitLabel: "كيلو", price: 900, keywords: ["فول خارجي"] },
  { id: "crushed_fava", name: "فول مجروش", unitLabel: "كيلو", price: 800, keywords: ["فول مجروش"] },
  { id: "local_fava", name: "فول بلدي", unitLabel: "كيلو", price: 900, keywords: ["فول بلدي", "فول"] },
  { id: "dal", name: "دال", unitLabel: "كيلو", price: 600, keywords: ["دال"] },
  { id: "local_dajra", name: "دجرة بلدي", unitLabel: "كيلو", price: 1000, keywords: ["دجرة بلدي", "دجرة"] },
  { id: "millet_grains", name: "دخن حبوب", unitLabel: "كيلو", price: 600, keywords: ["دخن حبوب", "دخن حب"] },
  { id: "white_corn_grains", name: "ذرة بيضاء حبوب", unitLabel: "كيلو", price: 600, keywords: ["ذرة بيضاء حبوب", "ذرة بيضاء", "ذرة حبوب"] },

  // --- 2. المشمعات والأكياس والأقلاص ومستلزمات التغليف ---
  { id: "bags_kawat", name: "مشمعات كوات", unitLabel: "ربطة", price: 1200, keywords: ["مشمعات كوات", "مشمع كوات"] },
  { id: "trash_bags", name: "مشمعات قمامة", unitLabel: "ربطة", price: 300, keywords: ["مشمعات قمامة", "مشمع قمامة", "اكياس قمامة"] },
  { id: "thermal_bags_8", name: "مشمعات رقم 8 حراري", unitLabel: "ربطة", price: 300, keywords: ["مشمعات رقم 8 حراري", "مشمعات 8 حراري", "مشمع رقم 8"] },
  { id: "thermal_bags_6", name: "مشمع حراري رقم 6", unitLabel: "ربطة", price: 300, keywords: ["مشمع حراري رقم 6", "مشمعات رقم 6", "مشمع 6"] },
  { id: "thermal_bags_5", name: "مشمع حراري رقم 5", unitLabel: "ربطة", price: 300, keywords: ["مشمع حراري رقم 5", "مشمعات رقم 5", "مشمع 5"] },
  { id: "carrier_bag_8", name: "علاقي رقم 8", unitLabel: "ربطة", price: 300, keywords: ["علاقي رقم 8", "علاقي 8"] },
  { id: "carrier_bag_9", name: "علاقي رقم 9", unitLabel: "ربطة", price: 400, keywords: ["علاقي رقم 9", "علاقي 9"] },
  { id: "carrier_bag_10_5", name: "علاقي رقم 10.5", unitLabel: "ربطة", price: 500, keywords: ["علاقي رقم 10.5", "علاقي 10.5"] },
  { id: "carrier_bag_11", name: "علاقي رقم 11", unitLabel: "ربطة", price: 500, keywords: ["علاقي رقم 11", "علاقي 11"] },
  { id: "paper_cups_7", name: "أقلاص كرتوني رقم 7", unitLabel: "ربطة", price: 500, keywords: ["أقلاص كرتوني رقم 7", "اقلاص كرتوني رقم 7", "اقلاص 7"] },
  { id: "paper_cups_5", name: "أقلاص كرتوني رقم 5", unitLabel: "ربطة", price: 400, keywords: ["أقلاص كرتوني رقم 5", "اقلاص كرتوني رقم 5", "اقلاص 5"] },
  { id: "foil_falcon", name: "قصدير فالكون", unitLabel: "حبة", price: 2000, keywords: ["قصدير فالكون"] },
  { id: "foil_target_250", name: "قصدير تارجت 250 متر", unitLabel: "حبة", price: 9500, keywords: ["قصدير تارجت 250 متر", "قصدير تارجت 250"] },
  { id: "foil_target_150", name: "قصدير تارجت 150 متر", unitLabel: "حبة", price: 6500, keywords: ["قصدير تارجت 150 متر", "قصدير تارجت 150"] },
  { id: "foil_target_small", name: "قصدير تارجت الصغير", unitLabel: "حبة", price: 700, keywords: ["قصدير تارجت الصغير", "قصدير تارجت صغير"] },
  { id: "cling_film_large", name: "رول شفاف كبير", unitLabel: "حبة", price: 2000, keywords: ["رول شفاف كبير", "رول شفاف"] },
  { id: "butter_paper", name: "ورق الزبدة", unitLabel: "حبة", price: 1000, keywords: ["ورق الزبدة", "ورق زبدة"] },

  // --- 3. المنظفات ومواد التنظيف والعناية ---
  { id: "soap_jif", name: "صابون جيف درزن في 6 حبات", unitLabel: "درزن", price: 900, keywords: ["صابون جيف درزن في 6 حبات", "صابون جيف"] },
  { id: "soap_naseem", name: "صابون نسيم درزن في 6 حبات", unitLabel: "درزن", price: 900, keywords: ["صابون نسيم درزن في 6 حبات", "صابون نسيم"] },
  { id: "clorox", name: "كلوركس", unitLabel: "حبة", price: 400, keywords: ["كلوركس"] },
  { id: "flash_small", name: "فلاش صغير", unitLabel: "حبة", price: 1000, keywords: ["فلاش صغير"] },
  { id: "flash_large", name: "فلاش كبير", unitLabel: "حبة", price: 1500, keywords: ["فلاش كبير"] },
  { id: "flash_blue", name: "فلاش أزرق", unitLabel: "حبة", price: 1200, keywords: ["فلاش أزرق", "فلاش ازرق"] },
  { id: "cleaner_clean", name: "منظف كلين", unitLabel: "حبة", price: 1200, keywords: ["منظف كلين", "كلين"] },
  { id: "hair_cream_chinese", name: "كريم الشعر الصيني درجة أولى", unitLabel: "حبة", price: 1000, keywords: ["كريم الشعر الصيني درجة أولى", "كريم الشعر الصيني", "كريم الشعر"] },

  // --- 4. المكرونات والصوصات والزيوت والمعلبات ---
  { id: "pasta_alaila_200", name: "مكرونة العائلة 200 جرام مقطعة", unitLabel: "حبة", price: 200, keywords: ["مكرونة العائلة 200 جرام مقطعة", "مكرونة العائلة"] },
  { id: "pasta_ligador_400", name: "مكرونة ليجادور مقطعة 400 جرام", unitLabel: "حبة", price: 400, keywords: ["مكرونة ليجادور مقطعة 400 جرام", "مكرونة ليجادور"] },
  { id: "pasta_7_spikes", name: "مكرونة السبع سنبلات مقطعة", unitLabel: "حبة", price: 300, keywords: ["مكرونة السبع سنبلات مقطعة", "مكرونة السبع سنبلات"] },
  { id: "hot_sauce_gloria", name: "شطة دبات جلوريا", unitLabel: "دبة", price: 3500, keywords: ["شطة دبات جلوريا", "شطة جلوريا"] },
  { id: "ketchup_gloria", name: "كاتشب دبات جلوريا", unitLabel: "دبة", price: 3500, keywords: ["كاتشب دبات جلوريا", "كاتشب جلوريا"] },
  { id: "ketchup_hot_alwafa", name: "كاتشب شطة الوفاء دبات", unitLabel: "دبة", price: 2700, keywords: ["كاتشب شطة الوفاء دبات", "كاتشب شطة الوفاء"] },
  { id: "ketchup_alwafa", name: "كاتشب الوفاء دبات", unitLabel: "دبة", price: 2700, keywords: ["كاتشب الوفاء دبات", "كاتشب الوفاء"] },
  { id: "mayo_hayat_gallon", name: "مايونيز حياة جالون", unitLabel: "جالون", price: 3800, keywords: ["مايونيز حياة جالون", "مايونيز جالون"] },
  { id: "mayo_small", name: "مايونيز صغير", unitLabel: "حبة", price: 500, keywords: ["مايونيز صغير"] },
  { id: "mayo_medium", name: "مايونيز وسط", unitLabel: "حبة", price: 1500, keywords: ["مايونيز وسط"] },
  { id: "mango_pulp_large", name: "لب المانجو علب عبوة كبير", unitLabel: "علبة", price: 2300, keywords: ["لب المانجو علب عبوة كبير", "لب المانجو علب", "لب المانجو"] },
  { id: "corn_can_large", name: "ذرة علب الحجم الكبير", unitLabel: "علبة", price: 600, keywords: ["ذرة علب الحجم الكبير", "ذرة علب كبير"] },
  { id: "corn_can_small", name: "ذرة علب الحجم الصغير", unitLabel: "علبة", price: 400, keywords: ["ذرة علب الحجم الصغير", "ذرة علب صغير"] },
  { id: "olive_oil_rs_1l", name: "زيت زيتون آر إس أبو لتر (سعر العرض)", unitLabel: "عبوة", price: 7000, keywords: ["زيت زيتون آر إس أبو لتر", "زيت زيتون ار اس لتر", "زيت زيتون آر إس لتر"] },
  { id: "olive_oil_rs_250", name: "زيت زيتون آر إس 250 مل", unitLabel: "عبوة", price: 2300, keywords: ["زيت زيتون آر إس 250 مل", "زيت زيتون ار اس 250", "زيت زيتون آر إس 250"] },
  { id: "olive_oil_qahraman_250", name: "زيت زيتون قهرمان 250 مل", unitLabel: "عبوة", price: 2200, keywords: ["زيت زيتون قهرمان 250 مل", "زيت زيتون قهرمان 250", "زيت زيتون قهرمان"] },
  { id: "yeast_angel_large", name: "خميرة الملاك كبير", unitLabel: "حبة", price: 900, keywords: ["خميرة الملاك كبير", "خميرة الملاك"] },
  { id: "yeast_tulip", name: "خميرة توليب", unitLabel: "حبة", price: 1300, keywords: ["خميرة توليب"] },
  { id: "moto_large", name: "موتو كبير", unitLabel: "حبة", price: 1300, keywords: ["موتو كبير", "موتو"] },

  // --- 5. الألبان والأجبان والقشطة ---
  { id: "milk_kilo", name: "كيلو حليب", unitLabel: "كيلو", price: 2000, keywords: ["كيلو حليب", "حليب بالكيلو", "حليب كيلو"] },
  { id: "milk_anchor_900", name: "حليب أنكور 900 جرام", unitLabel: "عبوة", price: 4000, keywords: ["حليب أنكور 900 جرام", "حليب انكور 900", "حليب أنكور"] },
  { id: "milk_nono_900", name: "حليب نونو 900 جرام", unitLabel: "عبوة", price: 4200, keywords: ["حليب نونو 900 جرام", "حليب نونو 900"] },
  { id: "milk_nono_230", name: "حليب نونو 230 جرام", unitLabel: "عبوة", price: 1100, keywords: ["حليب نونو 230 جرام", "حليب نونو 230"] },
  { id: "milk_condensed", name: "حليب مكثف", unitLabel: "علبة", price: 700, keywords: ["حليب مكثف"] },
  { id: "milk_mumtaz_large", name: "حليب ممتاز كبير", unitLabel: "علبة", price: 500, keywords: ["حليب ممتاز كبير"] },
  { id: "milk_mumtaz_small", name: "حليب ممتاز صغير", unitLabel: "علبة", price: 250, keywords: ["حليب ممتاز صغير"] },
  { id: "qishta_almithali", name: "قشطة المثالي", unitLabel: "علبة", price: 300, keywords: ["قشطة المثالي", "قشطة مثالي"] },
  { id: "cheese_salem_cheddar", name: "جبنة سالم شيدر", unitLabel: "علبة", price: 850, keywords: ["جبنة سالم شيدر", "جبن سالم شيدر"] },
  { id: "cheese_salem", name: "جبنة سالم", unitLabel: "علبة", price: 1100, keywords: ["جبنة سالم", "جبن سالم"] },
  { id: "cheese_pride", name: "جبنة برايد", unitLabel: "علبة", price: 800, keywords: ["جبنة برايد", "جبن برايد"] },
  { id: "cheese_labanita", name: "جبنة لبنيتا", unitLabel: "علبة", price: 1200, keywords: ["جبنة لبنيتا", "جبن لبنيتا"] },

  // --- 6. البهارات والتوابل والمطحونات ---
  { id: "coriander_ground", name: "كزبرة مطحون", unitLabel: "كيلو", price: 3000, keywords: ["كزبرة مطحون", "كزبرة مطحونة"] },
  { id: "coriander_grains", name: "كزبرة حبوب", unitLabel: "كيلو", price: 3000, keywords: ["كزبرة حبوب", "كزبرة حب"] },
  { id: "pepper_ground", name: "فلفل مطحون", unitLabel: "كيلو", price: 5000, keywords: ["فلفل مطحون", "فلفل اسود مطحون"] },
  { id: "pepper_grains", name: "فلفل حبوب", unitLabel: "كيلو", price: 5000, keywords: ["فلفل حبوب", "فلفل حب", "فلفل اسود حب"] },
  { id: "cumin_ground", name: "كمون مطحون", unitLabel: "كيلو", price: 4000, keywords: ["كمون مطحون"] },
  { id: "cumin_grains", name: "كمون حبوب", unitLabel: "كيلو", price: 4000, keywords: ["كمون حبوب", "كمون حب"] },
  { id: "kabsa_spices", name: "بهارات كبسة", unitLabel: "كيلو", price: 4000, keywords: ["بهارات كبسة", "بهارات الكبسة"] },
  { id: "mixed_cooking_spices", name: "بهارات مجموع دبيخ", unitLabel: "كيلو", price: 3000, keywords: ["بهارات مجموع دبيخ", "مجموع دبيخ", "بهارات طبيخ"] },
  { id: "sanaani_meat_spices", name: "بهارات لحم الصنعاني من حق الحبابي", unitLabel: "كيلو", price: 5000, keywords: ["بهارات لحم الصنعاني من حق الحبابي", "بهارات لحم الصنعاني", "بهارات لحم الحبابي", "بهارات لحم"] },
  { id: "adeni_chili", name: "بسباس عدني سلم", unitLabel: "كيلو", price: 3000, keywords: ["بسباس عدني سلم", "بسباس عدني", "بسباس سلم"] },
  { id: "fenugreek", name: "حلبة", unitLabel: "كيلو", price: 1200, keywords: ["حلبة"] },
  { id: "hibiscus", name: "كركديه", unitLabel: "كيلو", price: 5000, keywords: ["كركديه"] },
  { id: "oats", name: "شوفان", unitLabel: "كيلو", price: 2000, keywords: ["شوفان"] },
  { id: "sesame_black", name: "سمسم أسود", unitLabel: "كيلو", price: 2005, keywords: ["سمسم أسود", "سمسم اسود"] },
  { id: "sesame_roasted", name: "سمسم محمص", unitLabel: "كيلو", price: 2005, keywords: ["سمسم محمص"] },
  { id: "sesame_white", name: "سمسم أبيض", unitLabel: "كيلو", price: 2005, keywords: ["سمسم أبيض", "سمسم ابيض"] },
  { id: "coconut_oily", name: "جوز الهند مزيت", unitLabel: "كيلو", price: 2005, keywords: ["جوز الهند مزيت", "جوز هند مزيت"] },
  { id: "coconut_dry", name: "جوز الهند ناشف", unitLabel: "كيلو", price: 2000, keywords: ["جوز الهند ناشف", "جوز هند ناشف"] },
  { id: "paprika", name: "بابريكا", unitLabel: "كيلو", price: 3000, keywords: ["بابريكا"] },
  { id: "thyme_ground", name: "صعتر مطحون", unitLabel: "كيلو", price: 4000, keywords: ["صعتر مطحون", "زعتر مطحون", "صعتر", "زعتر"] },
  { id: "ginger", name: "زنجبيل مطحون وحبوب", unitLabel: "كيلو", price: 4000, keywords: ["زنجبيل مطحون وحبوب", "زنجبيل مطحون", "زنجبيل حبوب", "زنجبيل"] },
  { id: "cinnamon", name: "قرفة عيدان والمطحون", unitLabel: "كيلو", price: 4000, keywords: ["قرفة عيدان والمطحون", "قرفة عيدان", "قرفة مطحون", "قرفة"] },
  { id: "qahata", name: "القحطة", unitLabel: "كيلو", price: 3000, keywords: ["القحطة", "قحطة"] },
  { id: "turmeric_1", name: "كركم ذكر رقم واحد", unitLabel: "كيلو", price: 3000, keywords: ["كركم ذكر رقم واحد", "كركم ذكر", "كركم"] },
  { id: "starch", name: "نشا", unitLabel: "كيلو", price: 600, keywords: ["نشا"] },
  { id: "lentils_ground", name: "بلسن مطحون", unitLabel: "كيلو", price: 1000, keywords: ["بلسن مطحون"] },
  { id: "corn_ground", name: "رومي مطحون", unitLabel: "كيلو", price: 600, keywords: ["رومي مطحون", "ذرة رومي مطحون"] },
  { id: "millet_ground", name: "دخن مطحون", unitLabel: "كيلو", price: 700, keywords: ["دخن مطحون"] },
  { id: "chicken_stock_muna", name: "مونة علب بهارات مرقة الدجاج", unitLabel: "علبة", price: 1400, keywords: ["مونة علب بهارات مرقة الدجاج", "بهارات مرقة الدجاج", "مرقة الدجاج مونة", "مونة مرقة الدجاج"] },

  // --- 7. الشاي ---
  { id: "tea_alkabous_quarter", name: "شاهي الكبوس ربع كيلو", unitLabel: "عبوة", price: 800, keywords: ["شاهي الكبوس ربع كيلو", "شاي الكبوس ربع كيلو", "الكبوس ربع كيلو", "شاهي الكبوس ربع"] },
  { id: "tea_alkabous_half", name: "شاهي الكبوس نصف كيلو", unitLabel: "عبوة", price: 1600, keywords: ["شاهي الكبوس نصف كيلو", "شاي الكبوس نصف كيلو", "الكبوس نصف كيلو", "شاهي الكبوس نص"] },
  { id: "tea_amazon_quarter", name: "شاهي أمازون ربع كيلو", unitLabel: "عبوة", price: 800, keywords: ["شاهي أمازون ربع كيلو", "شاي امازون ربع كيلو", "شاهي أمازون", "شاي أمازون"] },
];

// ==========================================
// دوال تنظيف النص العربي واستخراج الكمية والمطابقة
// ==========================================
function normalizeArabic(text = "") {
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
  let out = String(text).replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)));
  out = out
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // إزالة التشكيل
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\u0600-\u06FFa-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return out;
}

function extractQuantity(lineNormalized) {
  // تجاهل الأرقام التي تمثل أحجام أو أوزان معروفة داخل اسم المنتج مثل 250 مل أو 900 جرام أو رقم 8
  let cleaned = lineNormalized
    .replace(/(?:رقم|مقاس)\s*\d+(?:\.\d+)?/g, " ")
    .replace(/\d+(?:\.\d+)?\s*(?:جرام|جم|مل|متر|حبات)/g, " ")
    .trim();

  // التعامل مع الكسور اللفظية في بداية السطر إن وُجدت
  if (/^(?:نصف|نص)\b/.test(cleaned)) return 0.5;
  if (/^ربع\b/.test(cleaned)) return 0.25;

  const match = cleaned.match(/^(\d+(?:\.\d+)?)/) || cleaned.match(/\b(\d+(?:\.\d+)?)\b/);
  if (!match) return 1;

  const qty = parseFloat(match[1]);
  return Number.isFinite(qty) && qty > 0 ? qty : 1;
}

function matchProduct(rawLine) {
  const normLine = normalizeArabic(rawLine);
  if (!normLine) return null;

  // إزالة الكمية من بداية السطر لتجنب تداخل رقم الكمية مع أرقام الأصناف
  const lineWithoutLeadingQty = normLine
    .replace(/^(?:\d+(?:\.\d+)?|نصف|نص|ربع)\s*(?:كيلو|علب|علبه|حبه|حبات|عبوه|ربطه|درزن|دبه|دبات|جالون)?\s*/g, "")
    .trim();

  const searchTarget = lineWithoutLeadingQty || normLine;

  let bestProduct = null;
  let bestScore = 0;

  for (const item of CATALOG) {
    for (const kw of item.keywords) {
      const normKw = normalizeArabic(kw);
      if (!normKw) continue;

      if (searchTarget.includes(normKw) || normLine.includes(normKw)) {
        // نعطي أولوية للتطابق الأطول والأدق لمنع تداخل الأسماء المتشابهة
        let score = normKw.length;
        if (searchTarget === normKw) score += 20;
        if (score > bestScore) {
          bestScore = score;
          bestProduct = item;
        }
      }
    }
  }

  return bestProduct;
}

function formatNumber(num) {
  return Number(num).toLocaleString("en-US");
}

// ==========================================
// صياغة رسالة الرد الاحترافية للزبون
// ==========================================
function processOrderMessage(messageText) {
  const rawLines = String(messageText)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.toUpperCase().startsWith("[HBB-REQ]"));

  const matchedLines = [];
  const unknownLines = [];
  let knownTotal = 0;

  for (const line of rawLines) {
    // تجاهل أسطر العناوين أو الفواصل إن وجدت
    if (/^[-=*_]{3,}$/.test(line)) continue;

    const normLine = normalizeArabic(line);
    const qty = extractQuantity(normLine);
    const product = matchProduct(line);

    if (product) {
      const subtotal = Math.round(qty * product.price);
      knownTotal += subtotal;
      matchedLines.push(
        `✅ *${product.name}*\n   └ الكمية: ${qty} ${product.unitLabel} × ${formatNumber(product.price)} = *${formatNumber(subtotal)} ريال*`
      );
    } else {
      unknownLines.push(`🔸 ${line}`);
    }
  }

  const header =
    `✨ *أهلاً بك في الحبابي للبهارات والمواد الغذائية* ✨\n` +
    `تم استلام طلبك بنجاح، وإليك تفاصيل الفاتورة:\n` +
    `━━━━━━━━━━━━━━━━━━━━\n`;

  const footer =
    `\n━━━━━━━━━━━━━━━━━━━━\n` +
    `🙏 شكراً لثقتكم بـ *الحبابي*.. نسعد بخدمتكم دائماً!`;

  // الحالة 1: وجود أصناف مسجلة وأصناف غير مسجلة معاً
  if (matchedLines.length > 0 && unknownLines.length > 0) {
    return (
      header +
      `🛒 *الأصناف المتوفرة والمُسعّرة:*\n\n` +
      matchedLines.join("\n\n") +
      `\n\n💰 *إجمالي الأصناف المتوفرة:* *${formatNumber(knownTotal)} ريال*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `⏳ *أصناف إضافية قيد التسعير:*\n` +
      unknownLines.join("\n") +
      `\n\n💬 _ملاحظة: هذه الأصناف غير مدرجة حالياً في القائمة الآلية، وسيتم الرد عليك بأسعارها وتأكيد توفرها فور اتصالنا بالإنترنت بإذن الله._` +
      footer
    );
  }

  // الحالة 2: جميع الأصناف المطلوبة مسجلة ومعروفة
  if (matchedLines.length > 0) {
    return (
      header +
      `🛒 *تفاصيل الطلب:*\n\n` +
      matchedLines.join("\n\n") +
      `\n\n💰 *المجموع الإجمالي:* *${formatNumber(knownTotal)} ريال*` +
      footer
    );
  }

  // الحالة 3: جميع الأصناف المطلوبة غير موجودة في القائمة الآلية
  if (unknownLines.length > 0) {
    return (
      header +
      `⏳ *الأصناف المطلوبة قيد المراجعة والتسعير:*\n` +
      unknownLines.join("\n") +
      `\n\n💬 _هذه الأصناف غير مدرجة حالياً في القائمة الآلية، وسيتم الرد عليك بأسعارها وتفاصيلها فور اتصالنا بالإنترنت بإذن الله._` +
      footer
    );
  }

  // الحالة 4: رسالة فارغة بعد الوسم
  return (
    `✨ *أهلاً بك في الحبابي للبهارات والمواد الغذائية* ✨\n` +
    `يرجى كتابة الأصناف والكميات المطلوبة أسفل رمز الطلب وسنقوم بخدمتك فوراً.`
  );
}

// ==========================================
// استقبال وإرسال رسائل UltraMsg Webhook
// ==========================================
function extractIncomingPayload(reqBody) {
  const data = reqBody?.data || reqBody || {};
  const body =
    data.body ??
    data.text ??
    data.message ??
    reqBody?.body ??
    reqBody?.text ??
    "";
  const from =
    data.from ??
    data.chatId ??
    data.sender ??
    reqBody?.from ??
    reqBody?.chatId ??
    "";
  const fromMe = Boolean(data.fromMe ?? reqBody?.fromMe ?? false);

  return { body: String(body), from: String(from), fromMe };
}

async function sendWhatsAppMessage(to, message) {
  if (!TOKEN) {
    console.error("Missing ULTRAMSG_TOKEN environment variable");
    return;
  }

  const cleanTo = String(to).trim();
  if (!cleanTo) {
    console.error("Missing recipient phone/chatId");
    return;
  }

  const url = `https://api.ultramsg.com/${INSTANCE_ID}/messages/chat`;
  const params = new URLSearchParams({
    token: TOKEN,
    to: cleanTo,
    body: message,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });

  const resultText = await response.text();
  if (!response.ok) {
    console.error("UltraMsg API error:", response.status, resultText);
  } else {
    console.log("UltraMsg reply sent:", resultText);
  }
}

app.get("/", (_req, res) => {
  res.status(200).send("hababi-bot is running with 107 catalog items");
});

app.post("/webhook", async (req, res) => {
  try {
    const { body, from, fromMe } = extractIncomingPayload(req.body);
    console.log("Incoming webhook:", { from, fromMe, body });

    if (fromMe) {
      return res.status(200).send("Ignored outgoing message");
    }

    if (!body.includes("[HBB-REQ]")) {
      return res.status(200).send("Ignored non-order message");
    }

    const replyText = processOrderMessage(body);
    await sendWhatsAppMessage(from, replyText);

    return res.status(200).send("OK");
  } catch (err) {
    console.error("Webhook handler error:", err);
    return res.status(500).send("Internal Server Error");
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
