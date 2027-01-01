
const { useState, useMemo, useEffect, useRef, Component } = React;

const FB_CONFIG = {
  apiKey: "AIzaSyDdICo-EAFaCJ9mvd7gT7wjKkyXCR4S2f4",
  authDomain: "sillia-aa319.firebaseapp.com",
  projectId: "sillia-aa319",
  storageBucket: "sillia-aa319.firebasestorage.app",
  messagingSenderId: "646622417573",
  appId: "1:646622417573:web:2937ded7d2d22bdd7bf34c"
};

let FDB = null;
try {
  if (typeof firebase !== "undefined") {
    const app = firebase.apps && firebase.apps.length ? firebase.app() : firebase.initializeApp(FB_CONFIG);
    FDB = app.firestore();
  }
} catch (err) {
  console.error("Firebase failed to load:", err);
}

const splitNoteText = (s) => String(s || "").split(/[•·,،]/).map((x) => x.trim()).filter(Boolean);

function normalizeGender(raw) {
  const v = String(raw || "").trim().toLowerCase().replace(/[\u064B-\u065F]/g, "");
  if (["للجنسين", "مشترك", "جنسين", "unisex", "uni-sex", "both", "all"].includes(v)) {
    return "للجنسين";
  }
  if (["رجالي", "رجال", "ذكر", "men", "man", "male", "mens"].includes(v)) {
    return "رجالي";
  }
  if (["نسائي", "نساء", "انثى", "أنثى", "women", "woman", "female", "womens", "ladies"].includes(v)) {
    return "نسائي";
  }
  return String(raw || "").trim() || "للجنسين";
}

function mapPerfume(d) {
  const x = d.data() || {};
  const groups = [x.topNote, x.heartNote, x.baseNote].map((v) => splitNoteText(v).join(" • "));
  const legacy = Array.isArray(x.notes) ? x.notes : (x.notes ? String(x.notes).split("·").map((s) => s.trim()).filter(Boolean) : []);
  return {
    id: d.id,
    created: x.createdAt?.toMillis?.() || Date.parse(x.createdAt) || 0,
    name: x.name || "",
    house: x.house || "Sillia",
    size: x.size || "100 مل",
    gender: normalizeGender(x.gender || x.category),
    price: Number(x.price) || 0,
    tone: x.tone || "#b08a4f",
    image: String(x.image || x.imageUrl || "").trim(),
    description: String(x.description || x.story || "").trim(),
    notes: groups.some(Boolean) ? groups : legacy,
    featured: x.featured === true,
    inStock: x.inStock !== false,
  };
}

const WA = "218935080063";
// البحيرات السبع – تعرفة الشحن المحلي من البيضاء، 29 ديسمبر 2026
const BOHRAT_FEES = {
  "11 يونيو": 40,
  "أبوقرين": 40,
  "أجخرة": 40,
  "أجدابيا": 25,
  "اشقيقة": 40,
  "الأبرق": 15,
  "الأبيار": 30,
  "الأصابعة": 50,
  "البردي": 35,
  "البريقة": 30,
  "البيضاء": 10,
  "البيفي": 40,
  "الترسانة": 40,
  "التميمي": 30,
  "الجرابة": 40,
  "الجفرة": 40,
  "الجميل": 55,
  "الخمس": 35,
  "الدريبي": 40,
  "الدعوة الإسلامية": 40,
  "الرجبان": 50,
  "الرحيبات": 45,
  "الرشيد": 40,
  "الريانية": 50,
  "الزاوية": 45,
  "الزنتان": 50,
  "الزهراء": 40,
  "السبعة": 40,
  "السراج": 40,
  "السواني": 40,
  "السياحية": 40,
  "الشويرف": 45,
  "الظهرة": 40,
  "العجيلات": 50,
  "العربان": 60,
  "العزيزية": 40,
  "العقيلة": 25,
  "الغريفة": 50,
  "الفرناج": 40,
  "الفلاح": 40,
  "القبة": 20,
  "القرابولي": 45,
  "القطرون": 50,
  "القويعة": 50,
  "الكريمية": 40,
  "الكفرة": 45,
  "الماية": 50,
  "المخيلي": 30,
  "المدينة الرياضية": 40,
  "المدينة القديمة": 40,
  "المرج": 20,
  "المقرون": 40,
  "المنصورة": 40,
  "النوفليين": 40,
  "الهاني": 25,
  "الهضبة البدري": 40,
  "الهضبة الشرقية": 40,
  "الهضبة القاسي": 40,
  "الهيشة": 40,
  "الواحات": 50,
  "الوشكة": 35,
  "أم الأرانب": 50,
  "أم الرزم": 25,
  "امساعد": 30,
  "انجيلة": 40,
  "أوباري": 50,
  "أوجلة": 40,
  "أول سبتمبر": 40,
  "باب العزيزية": 40,
  "باب بن غشير": 40,
  "براك الشاطئ": 50,
  "برقن الشاطئ": 50,
  "بشر": 25,
  "بن جواد": 25,
  "بنغازي": 20,
  "بني وليد": 40,
  "بوسليم": 40,
  "تاجوراء": 40,
  "تازربو": 45,
  "تاورغاء": 40,
  "تراغن": 50,
  "ترهونة": 40,
  "توكرة": 20,
  "جادو": 60,
  "جالو": 40,
  "جامع الصقع": 40,
  "جنزور": 40,
  "حي الإسلامي": 40,
  "حي الأندلس": 40,
  "حي الزهور": 40,
  "حي دمشق": 40,
  "درنة": 20,
  "دريانة": 25,
  "رأس الهلال": 20,
  "رأس حسن": 40,
  "رأس لانوف": 30,
  "رقدالين": 55,
  "زاوية الدهماني": 40,
  "زلة": 60,
  "زلطن": 45,
  "زليتن": 30,
  "زناتة": 40,
  "زوارة": 50,
  "سبها": 40,
  "سرت": 35,
  "سلوق": 30,
  "سمنو": 50,
  "سوسة": 20,
  "سوق الأحد": 40,
  "سوق الثلاثاء": 40,
  "سوق الجمعة": 40,
  "سوق الخميس الخمس": 40,
  "سوق الخميس امسيحل": 40,
  "سوكنة": 40,
  "سيدي خليفة": 20,
  "شارع الجماهيرية": 40,
  "شارع الزاوية": 40,
  "شارع الصريم": 40,
  "شارع المدار": 40,
  "شارع جمال": 40,
  "شارع ميزران": 40,
  "شارع ولي العهد": 40,
  "شحات": 15,
  "صبراتة": 45,
  "صرمان": 50,
  "صلاح الدين": 40,
  "طبرق": 25,
  "طرابلس": 40,
  "طريق السور": 40,
  "طريق الشوك": 40,
  "طريق المطار": 40,
  "عرادة": 40,
  "عمر المختار": 40,
  "عين زارة": 40,
  "عين مارة": 20,
  "غات": 60,
  "غدامس": 50,
  "غريان": 50,
  "غنيمة": 50,
  "غوط الشعال": 40,
  "فشلوم": 40,
  "قرجي": 40,
  "قرقارش": 40,
  "قرية صالح": 40,
  "قصر بن غشير": 40,
  "قصر خيار": 40,
  "قماطة": 50,
  "قمينس": 25,
  "كشلاف": 40,
  "ككلة": 60,
  "مرتوبة": 20,
  "مرزق": 50,
  "مزدة": 45,
  "مسلاتة": 40,
  "مسه": 15,
  "مشروع الهضبة": 40,
  "مصراتة": 35,
  "نادي الاتحاد": 40,
  "نالوت": 70,
  "هراوة": 35,
  "هون": 40,
  "وادي الربيع": 40,
  "وادي حمر": 35,
  "وادي عتبة": 50,
  "وازن": 60,
  "ودان": 40,
  "ورشفانة": 50,
  "يفرن": 50
};
const BOHRAT_VERSION = "bohrat-bayda-20261229";

const ORDER_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyJ4LNlFdmmwzDRffH9UQAEDhMdCOOIJMBKWeeVLShD_B-VeAyfZJBZNbiaUEB0H-xr8w/exec";
const PAY_CASH = "كاش عند الاستلام";
const PAY_BANK = "تحويل مصرفي — مصرف الوحدة";

const STATUS_MAP = {
  new: { label: "جديد / قيد المراجعة", step: 0 },
  confirmed: { label: "تم تأكيد الطلب", step: 1 },
  preparing: { label: "قيد التجهيز والشحن", step: 2 },
  shipped: { label: "خرج للتوصيل", step: 2 },
  delivered: { label: "تم التسليم", step: 3 },
  returned:{label:"مرتجع",step:-1},deferred:{label:"مؤجل",step:-1},
  cancelled: { label: "ملغي", step: -1 },
};
const TRACK_STEPS = ["مستلم", "مؤكد", "قيد التوصيل", "مُسلّم"];

const noteParts = (p) => (p.notes || []).flatMap((g) => String(g || "").split(/[•،]/).map((s) => s.trim()).filter(Boolean));
const fmt = (n) => new Intl.NumberFormat("ar-LY").format(Number(n) || 0);
const imgOf = (p) => (window.IMAGES && window.IMAGES[p.image]) || p.image;
const slug = (name) => String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const norm = (x) => String(x || "").toLowerCase().replace(/[\u064B-\u065F]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err, info) {
    console.error("App ErrorBoundary:", err, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="boot-fallback">
          <b>حدث خطأ غير متوقع في عرض الصفحة</b>
          <p>يمكنك إعادة تحميل الصفحة لاستئناف التصفح.</p>
          <button type="button" className="button" onClick={() => location.reload()}>
            إعادة تحميل الصفحة
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function tossPerfumeToCart(sourceEl, imgSrc, onLand) {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (onLand) onLand();
    return;
  }
  const targets = [...document.querySelectorAll("[data-cart-target]")].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
  });
  const targetEl = targets[targets.length - 1];
  if (!sourceEl || !targetEl || !imgSrc) {
    if (onLand) onLand();
    return;
  }
  const startRect = sourceEl.getBoundingClientRect();
  const endRect = targetEl.getBoundingClientRect();
  const startW = Math.min(Math.max(startRect.width || 90, 56), 150);
  const startH = Math.min(Math.max(startRect.height || 90, 56), 150);
  const startX = startRect.left + (startRect.width - startW) / 2;
  const startY = startRect.top + (startRect.height - startH) / 2;
  const endX = endRect.left + endRect.width / 2 - 16;
  const endY = endRect.top + endRect.height / 2 - 16;

  const wrap = document.createElement("div");
  wrap.className = "fly-wrap";
  wrap.style.width = `${startW}px`;
  wrap.style.height = `${startH}px`;
  wrap.style.left = `${startX}px`;
  wrap.style.top = `${startY}px`;

  const sheet = document.createElement("div");
  sheet.className = "fly-sheet";
  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = "";
  sheet.appendChild(img);
  wrap.appendChild(sheet);
  document.body.appendChild(wrap);

  const duration = 560;
  const t0 = performance.now();

  function frame(now) {
    const raw = Math.min(1, (now - t0) / duration);
    const ease = 1 - Math.pow(1 - raw, 3);
    const arcLift = Math.sin(raw * Math.PI) * -58;
    const x = startX + (endX - startX) * ease;
    const y = startY + (endY - startY) * ease + arcLift;
    const scale = 1 - raw * 0.76;
    const foldSkew = Math.sin(raw * Math.PI) * -14;
    const spin = raw * 22;
    const radius = 20 + raw * 36;
    const opacity = raw < 0.8 ? 1 : Math.max(0, 1 - (raw - 0.8) / 0.2);

    wrap.style.left = `${x}px`;
    wrap.style.top = `${y}px`;
    wrap.style.transform = `scale(${scale.toFixed(3)}) rotate(${spin.toFixed(1)}deg)`;
    wrap.style.opacity = opacity.toFixed(2);
    sheet.style.transform = `skewX(${foldSkew.toFixed(1)}deg) scaleY(${(1 - Math.sin(raw * Math.PI) * 0.14).toFixed(3)})`;
    sheet.style.borderRadius = `${radius.toFixed(0)}px`;

    if (raw < 1) {
      requestAnimationFrame(frame);
    } else {
      wrap.remove();
      if (onLand) onLand();
    }
  }
  requestAnimationFrame(frame);
}

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";
function WaIcon({ size = 20 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  );
}

const ICON_PATHS = {
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  bag: <><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>,
  perfume: <><rect x="6" y="10" width="12" height="11" rx="3" /><path d="M9.5 10V7h5v3" /><rect x="10" y="3.5" width="4" height="3.5" rx="1" /></>,
  track: <><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h11" /><path d="M4 17h16" /></>,
  x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
  arrowLeft: <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>,
  arrowUp: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></>,
  arrowRight: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  plus: <><path d="M5 12h14" /><path d="M12 5v14" /></>,
  minus: <><path d="M5 12h14" /></>,
  sparkles: <><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /></>,
  truck: <><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></>,
  house: <><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z" /></>,
  check: <><path d="M20 6 9 17l-5-5" /></>,
};
function Icon({ name, size = 18, stroke = 1.6 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  );
}

const accords = {
 citrus:/برغموت|ليمون|يوسفي|ماندرين|حمضيات|جريب فروت|بوملي|أترج|نيرولي|^(ال)?برتقال/,
 green:/نعناع|خزام|شاي|مريمي|ريحان|خضراء|أخضر|بحر|مائي|عرعر|إكليل الجبل|لافندر/,
 fruit:/تفاح|خوخ|جوافة|كمثر|كشمش|توت|أناناس|مانجو|برقوق|شمام|فراولة|كرز|مشمش|تين |رمان|بطيخ|ليتشي/,
 spice:/هيل|حبهان|زنجبيل|فلفل|قرف|زعفران|توابل|بهارات|قرنفل|جوز[هة] الطيب|كمون/,
 flowers:/الورد(?!ي)|^ورد|ياسمين|زهر|زهور|أزهار|مسك الروم|فل |زنبق|زنابق|غاردينيا|فاوانيا|ماغنوليا|إيلنغ/,
 powder:/سوسن|بنفسج|بودر|ميموزا|هليوتروب/,
 woods:/خشب|أخشاب|اخشاب|صندل|نجيل الهند|باتشول|طحلب|طحالب|أرز|فيتيفر|أكيغالا/,
 musk:/مسك(?! الروم)|أمبروكسان|امبروكسان|أمبروكسيد|أمبرغريس|آمبرغريس|عنبر رمادي/,
 amber:/عنبر|لابدانوم|بنزوين|جاوي|تونكا|بلسم|راتنج/,
 smoke:/بخور(?! مريم)|لبان|دخان|دخاني|مدخن/,
 oud:/عود|أغار|^أود$/,
 leather:/جلد|جلود|سويد|تبغ|توباكو/,
 vanilla:/فاني|تونكا/,
 sugar:/كراميل|كاراميل|عسل|سكر|غورماند|حلوي|مارشميل|شوكول|كاكاو|برالين|حلوى|توفي|تمر|بسكويت/
};
const scentQuiz=[
 {label:"الفئة",title:"أي فئة تريد استكشافها؟",options:[
 ["رجالي","يشمل أيضاً العطور المشتركة","رجالي"],["نسائي","يشمل أيضاً العطور المشتركة","نسائي"],["للجنسين فقط","","للجنسين"],["كل الفئات","أختار على أساس الرائحة","all"]]},
 {label:"المناسبة",title:"متى تنوي استخدام هذا العطر غالباً؟",options:[
 ["في العمل أو الدراسة","أميل إلى المسك النظيف والأعشاب","musk green"],
 ["في طلعات النهار","أحب انتعاش الحمضيات والفواكه","citrus green fruit"],
 ["في لقاءات المساء","أفضل دفء العنبر ونعومة الزهور","amber flowers vanilla"],
 ["في المناسبات الخاصة","أبحث عن عمق العود والجلد والتوابل","oud leather spice smoke"],
 ["في أوقات مختلفة","لا أريد ربطه بمناسبة محددة",""]]},
 {label:"المقدمة",title:"ما الذي يلفت انتباهك من أول رشّة؟",options:[
 ["قشرة ليمون طازجة","حموضة البرغموت والجريب فروت","citrus"],
 ["نسمة باردة","نعناع وأوراق خضراء ولمسة بحرية","green"],
 ["فاكهة ناضجة","تفاح أو كمثرى أو توت","fruit"],
 ["وخزة توابل","زنجبيل وفلفل وردي وهيل","spice"],
 ["لا أفضل بداية محددة","",""]]},
 {label:"قلب العطر",title:"بعد هدوء الرشّة الأولى، أي رائحة تودّ أن تبرز؟",options:[
 ["باقة زهور","ورد وياسمين وزهر البرتقال","flowers"],
 ["نعومة بودرية","سوسن وبنفسج","powder"],
 ["أعشاب عطرية","خزامى ومريمية وشاي","green"],
 ["أخشاب جافة","خشب الأرز ونجيل الهند والباتشولي","woods"],
 ["توابل دافئة","قرفة وهيل وزعفران","spice"],
 ["أتركها للمفاجأة","",""]]},
 {label:"القاعدة",title:"أي أثر تحب أن يبقى على بشرتك؟",options:[
 ["نظافة هادئة","مسك أبيض ولمسة عنبر رمادي","musk"],
 ["خشب مصقول","صندل وأرز ونجيل الهند","woods"],
 ["دفء ناعم","عنبر وفانيليا وتونكا","amber vanilla"],
 ["طابع بخوري","عود ولبان وبخور","oud smoke"],
 ["عمق جلدي","جلد وتبغ","leather"],
 ["لا تفضيل محدد","",""]]},
 {label:"الحلاوة",title:"كيف تحب الحلاوة في العطر؟",options:[
 ["أفضّله جافاً","أميل إلى روائح بعيدة عن السكريات","dry"],
 ["لمسة خفيفة","حلاوة فاكهة طازجة","fruit"],
 ["حلاوة كريمية","دفء الفانيليا وحبوب التونكا","vanilla"],
 ["حلاوة تشبه الحلوى","كراميل وعسل وشوكولاتة","sugar"],
 ["لا تهمّني درجة الحلاوة","",""]]},
 {label:"الاستبعاد",title:"أي نفحات تفضّل تجنّبها؟",hint:"يمكنك اختيار أكثر من مجموعة. نعتمد على النفحات المذكورة في بطاقة كل عطر.",options:[
 ["العود","","oud"],["البخور والدخان","","smoke"],["الجلد والتبغ","","leather"],["الفانيليا والتونكا","","vanilla"],["الحلويات والعسل","","sugar"],["المسك","","musk"],["الزهور","","flowers"],["التوابل","","spice"],["الحمضيات","","citrus"],["الفواكه","","fruit"]]},
 {label:"الميزانية",title:"ما الحدّ الأعلى لسعر العطر؟",hint:"سعر الزجاجة بالدينار الليبي قبل التوصيل.",options:[200,300,400,500].map(v=>["حتى "+v+" د.ل","",v]).concat([["بدون حدّ محدد","",Infinity]])}
];
function matchScents(products,[gender,occasion,top,heart,base,sweet,avoid,limit]){
 const matches=(n,keys)=>keys && keys.split(" ").some(k=>accords[k].test(n));
 const ranked=[];
 for(const p of products){
   if(!p.inStock || !(p.price>0 && p.price<=limit) || (gender!=="all" && p.gender!==gender && p.gender!=="للجنسين")) continue;
   const notes=noteParts(p);
   if(!notes.length || notes.some(n=>avoid.some(k=>matches(n,k))))continue;
   const reasons=[];
   let score=0;
   const used=new Set();
   function credit(n,label,points){
     score+=points;
     if(!used.has(n)){used.add(n);reasons.push({text:label+" "+n,points})}
   }
   [base,heart,top].forEach((key,i)=>{
     if(!key)return;
     const layer=2-i;
     const exact=noteParts({notes:[p.notes[layer]]}).find(n=>matches(n,key));
     const alt=exact || notes.find(n=>matches(n,key));
     if(alt)credit(alt,exact?["في المقدمة","في القلب","في القاعدة"][layer]:"من نفحاته",exact?[7,6,5][i]:2);
   });
   const pairing=notes.find(n=>matches(n,occasion));
   if(sweet==="dry"){
     if(!notes.some(n=>matches(n,"sugar vanilla"))){score+=4;reasons.push({text:"لا ترد الفانيليا أو الحلوى ضمن النفحات",points:4})}
     else score-=4;
   }else if(sweet){
     const n=notes.find(n=>matches(n,sweet));
     if(n)credit(n,"لمسة من",4);
     if(sweet==="fruit" && notes.some(n=>matches(n,"sugar")))score-=2;
   }
   if(pairing)credit(pairing,"من نفحاته",3);
   if(!reasons.length && (top||heart||base||occasion||sweet))continue;
   if(!reasons.length)reasons.push({text:"من نفحاته "+notes.slice(0,2).join(" و"),points:0});
   ranked.push({p,score,reasons:reasons.sort((a,b)=>b.points-a.points).slice(0,2).map(r=>r.text)});
 }
 const seen=new Set();
 return ranked.sort((a,b)=>b.score-a.score || a.p.price-b.p.price).filter(({p})=>{
   const key=norm(p.name);if(seen.has(key))return false;seen.add(key);return true;
 }).slice(0,3);
}
function ScentQuiz({products,hide,open,paused}){
 const dialog=useRef(null),heading=useRef(null);
 const [step,go]=useState(0),[answers,setAnswers]=useState([]),[avoid,setAvoid]=useState([]),[amount,setAmount]=useState("");
 const question=scentQuiz[step];
 const results=question?[]:matchScents(products,answers);
 const advance=value=>{setAnswers([...answers.slice(0,step),value]);go(step+1)};
 const reset=()=>{go(0);setAnswers([]);setAvoid([]);setAmount("")};
 useEffect(()=>{
   if(paused)return;
   const el=dialog.current, previous=document.body.style.overflow;
   document.body.style.overflow="hidden";el.showModal();
   return ()=>{el.close();document.body.style.overflow=previous};
 },[paused]);
 useEffect(()=>{if(!paused){dialog.current.scrollTop=0;heading.current.focus({preventScroll:true})}},[step,paused]);
 return <dialog ref={dialog} className="scent-quiz" aria-labelledby="quiz-title" onCancel={e=>{e.preventDefault();hide()}} onClick={e=>{if(e.target===dialog.current)hide()}}>
  <div className="quiz-inner">
   <div className="quiz-top"><b>{question?question.label+" · "+(step+1)+" من "+scentQuiz.length:"ترشيحات سيليا"}</b>
   <button aria-label="إغلاق الاختبار" onClick={hide}><Icon name="x" size={18}/></button></div>
   <div className="quiz-meter" aria-hidden="true">{scentQuiz.map((_,i)=><i key={i} className={step>=i?"lit":""}/>)}</div>
   <h2 id="quiz-title" ref={heading} tabIndex={-1}>{question?question.title:results.length?"الأقرب إلى ذوقك":products.length?"لا توجد نتيجة بهذه الخيارات":"التشكيلة غير متاحة حالياً"}</h2>
   {question?.hint && <p className="quiz-help">{question.hint}</p>}
   {step===6?<><div className="quiz-chips">{question.options.map(([label,,key])=>
     <button key={key} aria-pressed={avoid.includes(key)} onClick={()=>setAvoid(prev=>prev.includes(key)?prev.filter(x=>x!==key):[...prev,key])}>{label}</button>)}</div>
     <button className="button quiz-next" onClick={()=>advance(avoid)}>{avoid.length?"متابعة":"لا أستبعد أي نفحة"}</button></>:
   question?<div className="quiz-list" key={step}>{question.options.map(([label,desc,value],i)=>
     <button key={i} onClick={()=>advance(value)}><span>{label}{desc && <small>{desc}</small>}</span><span aria-hidden="true">←</span></button>)}
     {step===7 && <form className="quiz-price" onSubmit={e=>{e.preventDefault();if(Number(amount)>0)advance(Number(amount))}}>
       <input type="number" min="1" step="1" required inputMode="numeric" value={amount} onChange={e=>setAmount(e.target.value)} aria-label="ميزانية أخرى بالدينار" placeholder="مبلغ آخر بالدينار"/>
       <button type="submit">اعرض النتائج</button></form>}
   </div>:<>
    <p className="quiz-help">{results.length?"رتّبنا العطور حسب توافق نفحاتها مع إجاباتك. اضغط على العطر لتفاصيله.":products.length?"جرّب تعديل النفحات المستبعدة أو الميزانية.":"أعد المحاولة بعد تحميل العطور."}</p>
    <div className="quiz-list">{results.map(({p,reasons})=>
      <button key={p.id} onClick={()=>open(p)}>
        <PerfumePhoto key={p.id+":"+p.image.length+":"+p.image.slice(-50)} p={p}/><span><b dir="auto">{p.name}</b><small>{reasons.join(" · ")}</small><strong>{fmt(p.price)} د.ل</strong></span><span aria-hidden="true">←</span>
      </button>)}</div>
    <button className="quiz-review" onClick={()=>go(6)}>تعديل النفحات المستبعدة</button>
   </>}
   <div className="quiz-foot">{step>0 && <button onClick={()=>go(step-1)}>{question?"السابق":"تعديل الميزانية"}</button>}
     {!question && <button onClick={reset}>إعادة الاختبار</button>}</div>
  </div>
 </dialog>;
}

const ScentBanner = React.memo(function ScentBanner({start}) {
  return <section className="scent-banner" id="top">
    <svg viewBox="0 0 215 150" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ribbonGold">
          <stop stopColor="#995b13"/><stop offset=".35" stopColor="#e4b85e"/>
          <stop offset=".55" stopColor="#b9822d"/><stop offset=".75" stopColor="#f0d18a"/>
          <stop offset="1" stopColor="#c48b37" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ribbonGold)" opacity=".65">
        {Array.from({length:40},(_,j)=>{
          const t=j/39;
          return <path key={j} strokeWidth={j%9===0?1.1:.55}
            d={`M-10 ${72+74*t} C44 ${140-63*t} 68 ${-45+100*t} 137 ${26+63*t} S79 ${222-65*t} 46 ${96-45*t} S136 ${159*t} 232 ${186-20*t}`}/>;
        })}
      </g>
    </svg>
    <div>
      <small>ثمانية أسئلة لاختيار عطرك</small>
      <h1>أيّ عطر يشبهك؟</h1>
      <button onClick={start} aria-haspopup="dialog">ابدأ الاختبار <span aria-hidden="true">←</span></button>
    </div>
  </section>;
});

const NOTE_COLORS = ["#e9c98f", "#c97a45", "#5e2f2c"];
const NOTE_LABELS = ["المقدمة", "القلب", "القاعدة"];
const NET_W = 400, NET_H = 300, NET_SCALE = 92;
const LAYER_Y = [0.95, 0, -0.95];
const LAYER_R = [0.5, 0.8, 1.1];
const clampV = (v, a, b) => Math.min(b, Math.max(a, v));

function projectPoint(p, rotY, rotX) {
  const cy = Math.cos(rotY), sy = Math.sin(rotY);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const cx = Math.cos(rotX), sx = Math.sin(rotX);
  const y1 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;
  const s = 4.2 / (4.2 - z2);
  return { x: NET_W / 2 + x1 * s * NET_SCALE, y: NET_H / 2 - y1 * s * NET_SCALE, s, z: z2 };
}

function NoteNetwork({ notes }) {
  const svgRef = useRef(null);
  const drag = useRef(null);
  const view = useRef({ spin: 0.6, tilt: -0.42 });
  const lineEls = useRef([]);
  const nodeEls = useRef([]);
  const textEls = useRef([]);

  const layers = useMemo(
    () => (notes || []).slice(0, 3).map((g) => String(g || "").split(/[•،]/).map((s) => s.trim()).filter(Boolean)),
    [notes]
  );

  const { nodes, edges } = useMemo(() => {
    const builtNodes = [];
    const builtEdges = [];
    const layerIdx = [];
    const layerCore = [];
    layers.forEach((names, li) => {
      const n = Math.max(names.length, 1);
      layerIdx[li] = [];
      names.forEach((name, j) => {
        const a = (Math.PI * 2 * j) / n + li * 0.5;
        builtNodes.push({ li, name, core: false, x: Math.cos(a) * LAYER_R[li], y: LAYER_Y[li], z: Math.sin(a) * LAYER_R[li] });
        layerIdx[li].push(builtNodes.length - 1);
      });
      builtNodes.push({ li, name: "", core: true, x: 0, y: LAYER_Y[li], z: 0 });
      const core = builtNodes.length - 1;
      layerCore[li] = core;
      layerIdx[li].forEach((ni) => builtEdges.push([core, ni, li]));
      if (layerIdx[li].length > 1) {
        layerIdx[li].forEach((ni, k, arr) => builtEdges.push([ni, arr[(k + 1) % arr.length], li]));
      }
    });
    for (let li = 0; li < layers.length - 1; li++) {
      const from = layerIdx[li] || [];
      const to = layerIdx[li + 1] || [];
      from.forEach((a) => to.forEach((b) => builtEdges.push([a, b, li])));
      if (layerCore[li] !== undefined && layerCore[li + 1] !== undefined) builtEdges.push([layerCore[li], layerCore[li + 1], li]);
    }
    return { nodes: builtNodes, edges: builtEdges };
  }, [layers]);

  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      const v = view.current;
      if (!drag.current && !reduced) v.spin += dt * 0.22;
      const pts = nodes.map((n) => projectPoint(n, v.spin, v.tilt));
      edges.forEach(([a, b], i) => {
        const el = lineEls.current[i];
        if (!el) return;
        const pa = pts[a], pb = pts[b];
        if (!pa || !pb) return;
        el.setAttribute("x1", pa.x.toFixed(1));
        el.setAttribute("y1", pa.y.toFixed(1));
        el.setAttribute("x2", pb.x.toFixed(1));
        el.setAttribute("y2", pb.y.toFixed(1));
        el.setAttribute("opacity", clampV(0.3 + ((pa.z + pb.z) / 2 + 1.2) * 0.25, 0.15, 1).toFixed(2));
      });
      nodes.forEach((n, i) => {
        const p = pts[i];
        if (!p) return;
        const c = nodeEls.current[i];
        if (c) {
          c.setAttribute("cx", p.x.toFixed(1));
          c.setAttribute("cy", p.y.toFixed(1));
          c.setAttribute("r", ((n.core ? 3.5 : 8) * p.s).toFixed(1));
          c.setAttribute("opacity", clampV(0.55 + (p.z + 1.2) * 0.25, 0.3, 1).toFixed(2));
        }
        const tx = textEls.current[i];
        if (tx) {
          tx.setAttribute("x", p.x.toFixed(1));
          tx.setAttribute("y", (p.y - 13 * p.s).toFixed(1));
          tx.setAttribute("font-size", String(Math.round(11 * p.s)));
          tx.setAttribute("opacity", clampV(0.55 + (p.z + 1.2) * 0.3, 0.35, 1).toFixed(2));
        }
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [nodes, edges]);

  const onDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY };
    try { svgRef.current.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const v = view.current;
    v.spin += (e.clientX - drag.current.x) * 0.01;
    v.tilt = clampV(v.tilt + (e.clientY - drag.current.y) * 0.005, -0.7, 0.7);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => { drag.current = null; };

  return (
    <div className="note-net">
      <div className="note-legend">
        {layers.map((_, li) => (
          <span key={`lg${li}`}><i style={{ background: NOTE_COLORS[li] }} />{NOTE_LABELS[li]}</span>
        ))}
      </div>
      <svg
        ref={svgRef}
        className="note-net-svg"
        viewBox={`0 0 ${NET_W} ${NET_H}`}
        role="img"
        aria-label="شبكة النفحات الثلاث: المقدمة والقلب والقاعدة، اسحب لتدويرها"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
      >
        {edges.map(([a, b, li], i) => (
          <line key={`e${i}`} ref={(el) => (lineEls.current[i] = el)} stroke={NOTE_COLORS[li]} strokeWidth="1.2" />
        ))}
        {nodes.map((n, i) => (
          <g key={`n${i}`}>
            <circle
              ref={(el) => (nodeEls.current[i] = el)}
              fill={n.core ? "#fff8ee" : NOTE_COLORS[n.li]}
              stroke={n.core ? NOTE_COLORS[n.li] : "#fffaf3"}
              strokeWidth="1.5"
            />
            {!n.core && (
              <text ref={(el) => (textEls.current[i] = el)} textAnchor="middle" fill="#3b2a2c" fontFamily="Tajawal, sans-serif">{n.name}</text>
            )}
          </g>
        ))}
      </svg>
      <span className="note-net-hint">اسحب لتدوير الشبكة</span>
    </div>
  );
}

const cleanSearch = text => norm(text).normalize("NFD").replace(/[\u0300-\u036f\u0640\u0653-\u0655'’]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^a-z0-9\u0621-\u064a]+/g," ").trim();
const namesAr = {
"rasasi":"رصاصي الرصاصي","assaf":"عساف","lattafa":"لطافة لطافه","french avenue":"فرنش افينيو فرينش افنيو","afnan":"افنان","ibraq":"ابراهيم القرشي ابراق","al haramain":"الحرمين","armaf":"ارماف","alezz oud":"العز عود للعود","laverne":"لافيرن لافرن","zimaya":"زمايا زيمايا","louis vuitton":"لويس فيتون لوي فويتون","xerjoff":"زيرجوف زرجوف","vertus":"فيرتوس","samam":"صمام سمام","dkhoon emirates":"دخون الاماراتية","perfumes capital":"بيرفيومز كابيتال برفيومز","shauran paris":"شوران باريس",
"hawas":"هوس هواس حواس","boa":"بوا","sapphire":"سافاير سفير سفاير سافير","black":"بلاك اسود","ice":"ايس آيس","kobra":"كوبرا","imperial touch":"امبريال تاتش امبيريال تتش","istanbul":"اسطنبول استانبول","vibrant cafe":"فايبرانت كافيه كافي","petra floral":"بترا بيترا البتراء فلورال","rome fresh basil":"روما روم فريش بيزل بازل باسيل",
"arrogate":"اروجيت اروغيت اروقيت","pink":"بينك","diva":"ديفا","queen":"كوين","charisma":"كاريزما","veneno":"فينينو فيننو فينونو","bianco":"بيانكو","club de nuit":"كلوب دي نوي نويت نايت","intense":"انتنس انتينس","khamrah":"خمرة خمره","qahwa":"قهوة قهوه","dukhan":"دخان","atlas":"اطلس","alexandria":"الكسندريا اسكندرية","sondos":"سندس","raspberry":"رازبيري راسبيري","musk":"مسك ماسك","addict":"اديكت","blue":"بلو ازرق","sole patchouli":"سول باتشولي","ana":"انا","abiyedh":"ابيض","abyedh":"ابيض","scarlet":"سكارلت","fearless":"فيرلس فيرليس","vulcan":"فولكان","feu":"فيو فو","asad":"اسد","zanzibar":"زنجبار","torino":"تورينو","megara":"ميجارا ميغارا","azzure":"ازور ازيور","aoud":"عود","imagination":"اماجينيشن ايماجينيشن","cocoa morado":"كاكاو كوكوا مورادو","frankel":"فرانكل فرانكيل","out":"اوت","suker":"سكر","boom":"بوم","tharwah":"ثروة","silver":"سيلفر فضي","aura":"اورا","9pm":"ناين بي ام 9 بي ام","tobacco":"توباكو تبغ","jam":"جام","ruman":"رمان","amber":"امبر عنبر","oud":"عود","dubai":"دبي","night":"نايت","error":"ايرور","her":"هير هر","confession":"كونفيشن كونفشن","maahir":"ماهر","elxier":"اكسير اليكسير الكسير elixir","elixer":"اكسير اليكسير الكسير elixir","elixir":"اكسير اليكسير الكسير","hersh":"هرش هيرش","laheb":"لهب","first":"فيرست","private":"برايفت","edition":"ايديشن","qaed al fursan":"قائد الفرسان","bakhur":"بخور","collection":"كولكشن","miss gris":"ميس جريس مس غريس قريس","supremacy":"سوبريماسي سوبرماسي","collectors":"كولكترز كوليكتورز","jumarmar":"جمرمر جومارمار","mehwar":"محور","glitch":"غليتش جليتش","lador":"لادور","serenade":"سيريناد","white":"وايت ابيض","overdose":"اوفر دوز اوفردوز","diamond":"دايموند","rebel":"ريبل","nouveau monde":"نوفو موند","gold":"جولد غولد ذهبي","jalabeya":"جلابية الجلابية","vintage radio":"فينتج فينتاج راديو","sable":"سابل","chaos":"كاوس كايوس","ultra violet":"الترا فيوليت","hook":"هوك","shaheen":"شاهين","bleu":"بلو","his":"هيز هز","leader":"ليدر","empire":"امباير","spanish":"سبانيش","capella":"كابيلا","sherlock":"شيرلوك شرلوك","afternoon swim":"افتر نون سويم","historic sahara":"هيستوريك هستوريك صحارى صحراء ساهارا","ombre nomade":"اومبر نوماد","rouge":"روج","wild colt":"وايلد كولت","ruby":"روبي","sport":"سبورت","odyssey mandarin sky":"اوديسي ماندرين سكاي","caramelore":"كراميلور كاراميلور","boss":"بوس"
};
function searchText(p){
  const name = " "+cleanSearch(p.name+" "+p.house)+" ";
  const aliases = Object.entries(namesAr).filter(([key])=>name.includes(" "+key+" ")).map(([,v])=>v);
  return cleanSearch([name,p.gender,...aliases,...noteParts(p)].join(" "));
}
function wearHint(p){
  const notes=noteParts(p);
  const fresh=notes.filter(n=>/ليمون|برغموت|حمضي|يوسفي|نعناع|بحر|جريب|بوملي|تفاح|جوافة|بطيخ|مائي|شاي|أناناس/.test(n)).length;
  const warm=notes.filter(n=>/عود|بخور|جلد|قرفة|تبغ|كراميل|فانيليا|توابل|زعفران|تونكا|كاكاو|قهوة/.test(n)).length;
  if(warm>=2 && warm>=fresh)return "الخريف والشتاء · المساء";
  if(fresh>=2 && fresh>warm)return "الربيع والصيف · النهار";
  if(notes.some(n=>/ورد|زهرة|ياسمين|بنفسج/.test(n)) && warm<2)return "الربيع · النهار";
  return warm>fresh?"الأجواء المعتدلة والباردة · المساء":"الأجواء المعتدلة · النهار والمساء";
}
function relatedPerfumes(p,list){
  const keys=new Set(noteParts(p).map(norm));
  return list.filter(x=>x.id!==p.id && x.name!==p.name && (p.gender===x.gender || [x.gender,p.gender].includes("للجنسين")))
    .map(x=>({x,score:noteParts(x).filter(n=>keys.has(norm(n))).length}))
    .filter(t=>t.score).sort((a,b)=>b.score-a.score).slice(0,3).map(t=>t.x);
}
function MiniPerfumes({items,open,label}){
  return <div className="mini-perfumes" role="group" aria-label={label}>{items.map(p=>
    <button type="button" key={p.id} onClick={()=>open(p)}>
      <PerfumePhoto key={p.id+":"+p.image.length+":"+p.image.slice(-50)} p={p}/><b dir="auto" title={p.name}>{p.name.replace("IMPERIAL TOUCH ","")}</b><span>{fmt(p.price)} د.ل</span>
    </button>)}</div>;
}
const selectionSeed=Math.random().toString(36);
function Highlights({products,open}){
  const [latest,setLatest]=useState(false);
  const rail=useRef(null);
  const seed=selectionSeed;
  const choices=useMemo(()=>{
    const rank=p=>Array.from(seed+p.id).reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);
    return [...products].sort((a,b)=>latest?b.created-a.created:rank(a)-rank(b)).slice(0,latest?5:8);
  },[products,latest,seed]);
  return <section className="highlights" ref={rail} aria-label="اكتشف العطور">
    <div className="pick-tabs">{["مختارات سيليا","أحدث الإضافات"].map((t,i)=>
      <button type="button" key={t} aria-pressed={latest===!!i} onClick={()=>setLatest(!!i)}>{t}</button>)}
      <div>{[-1,1].map(d=><button type="button" key={d} aria-label={d<0?"مختارات سابقة":"مختارات تالية"} onClick={()=>{
        const row=rail.current.querySelector(".mini-perfumes");
        row.scrollBy({left:-d*(row.clientWidth+parseFloat(getComputedStyle(row).columnGap)),behavior:"smooth"});
      }}><Icon name={d<0?"arrowRight":"arrowLeft"} size={15}/></button>)}</div>
    </div>
    <MiniPerfumes key={String(latest)} items={choices} open={open} label={latest?"أحدث الإضافات":"مختارات سيليا"}/>
  </section>;
}

const originals=new Map();
function PerfumePhoto({p,alt="",full=false,eager=false}){
  const [override,change]=useState("");
  const src=override||imgOf(p);
  const [failed,retry]=useState(false);
  useEffect(()=>{
    if(!full && !failed)return;
    if(!FDB || src.startsWith("data:"))return;
    let active=true;
    if(!originals.has(p.id)){
      originals.set(p.id,FDB.collection("perfumes").doc(p.id).get()
        .then(doc=>imgOf(mapPerfume(doc))).finally(()=>originals.delete(p.id)));
    }
    originals.get(p.id).then(url=>{if(active&&url)change(url)}).catch(()=>{});
    return ()=>{active=false};
  },[p.id,full,failed,src]);
  return <img alt={alt} loading={full||eager?"eager":"lazy"} decoding="async" src={src||undefined} onError={()=>retry(true)}/>;
}

function App() {
  const [products, setProducts] = useState([]);
  const [offers,setOffers]=useState([]);
  const [promo,setPromo]=useState("");
  const [clock,setClock]=useState(Date.now());
  useEffect(()=>{const timer=setInterval(()=>setClock(Date.now()),60000);return ()=>clearInterval(timer)},[]);
  const [deliveryFees, setDeliveryFees] = useState(BOHRAT_FEES);
  const [cities, setCities] = useState(Object.keys(BOHRAT_FEES));
  const [saving, setSaving] = useState(false);
  const [orderDone, setOrderDone] = useState(null);
  const [house,setHouse]=useState("");
  const houses=useMemo(()=>[...new Set(products.map(p=>p.house))].sort((a,b)=>a.localeCompare(b)),[products]);
  const indexById=useMemo(()=>new Map(products.map(p=>[p.id,searchText(p)])),[products]);
  const [query, setQuery] = useState("");
  const [gender, setGender] = useState("الكل");
  const [noteSel, setNoteSel] = useState([]);
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sillia-cart") || "{}"); } catch (_) { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem("sillia-cart", JSON.stringify(cart)); } catch (_) {}
  }, [cart]);

  useEffect(() => {
    if (!FDB) return;
    try {
      if (!sessionStorage.getItem("sillia_visit_counted")) {
        const origin=(new URLSearchParams(location.search).get("utm_source")||document.referrer||"").toLowerCase();
        const channel=/instagram|^ig$/.test(origin)?"instagram":/facebook|^fb$/.test(origin)?"facebook":/tiktok|^tt$/.test(origin)?"tiktok":"other";
        FDB.collection("analytics").doc("site_stats").set({["from_"+channel]:firebase.firestore.FieldValue.increment(1)},{merge:true}).catch(()=>{});
        FDB.collection("analytics")
          .doc("site_stats")
          .set(
            {
              totalVisits: firebase.firestore.FieldValue.increment(1)
            },
            { merge: true }
          )
          .then(() => {
            try { sessionStorage.setItem("sillia_visit_counted", "1"); } catch (_) {}
          })
          .catch((err) => console.warn("visit counter:", err));
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    if (!FDB) return;
    let stopped=false,live=false,received=false,timer;
    let unsubPerfumes = null;
    let unsubDelivery = null;
    const listen=()=>{
      if(stopped || live)return;
      live=true;
      try {
      let db=FDB;
      try{
        const cacheApp=firebase.apps.find(a=>a.name==="public-catalog")||firebase.initializeApp(FB_CONFIG,"public-catalog");
        db=cacheApp.firestore();
        db.enablePersistence({synchronizeTabs:true}).catch(()=>{});
      }catch(_){}
      unsubPerfumes = db.collection("perfumes").onSnapshot({includeMetadataChanges:true},
        (snap) => {
          if(snap.metadata.fromCache || (received && !snap.docChanges().length))return;
          received=true;
          const list = snap.docs.map(mapPerfume).filter((p) => p.inStock);
          setProducts(list);
        },
        (err) => console.warn("perfumes:", err)
      );
    } catch (err) {
      console.warn("perfumes subscribe:", err);
    }
    };
    timer=setTimeout(listen,2200);
    silliaPreview.then(rows=>{
      if(stopped||live)return;
      clearTimeout(timer);
      if(!rows?.length){listen();return;}
      const items=rows.map(mapPerfume);
      setProducts(items);
      timer=setTimeout(listen,items.some(x=>!x.image)?0:3500);
    }).catch(listen);
    try {
      unsubDelivery = FDB.collection("settings").doc("delivery").onSnapshot(
        (s) => {
          const data = s.exists ? s.data() : {};
          const custom = data.tariffVersion === BOHRAT_VERSION && Array.isArray(data.cities);
          setOffers(Array.isArray(data.offers)?data.offers:[]);
          setDeliveryFees(custom ? data.fees || {} : BOHRAT_FEES);
          setCities(custom ? data.cities : Object.keys(BOHRAT_FEES));
        },
        () => {}
      );
    } catch (_) {}
    return () => {
      stopped=true;clearTimeout(timer);
      if (typeof unsubPerfumes === "function") unsubPerfumes();
      if (typeof unsubDelivery === "function") unsubDelivery();
    };
  }, []);

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [trackCode, setTrackCode] = useState("");
  const [trackBusy, setTrackBusy] = useState(false);
  const [trackErr, setTrackErr] = useState("");
  const [trackOrder, setTrackOrder] = useState(null);
  const [quiz,setQuiz]=useState(false);
  const startQuiz=React.useCallback(()=>setQuiz(true),[]);
  const [details, setDetails] = useState(null);
  const detailSheetRef = useRef(null);
  const trackedViewsRef = useRef(new Set());
  const [menuOpen, setMenuOpen] = useState(false);
  const [payment, setPayment] = useState(PAY_CASH);
  const [copied, setCopied] = useState("");
  const [formError, setFormError] = useState("");
  const [closing, setClosing] = useState({ cart: false, checkout: false, detail: false, track: false });
  const [toast, setToast] = useState("");
  const [added, setAdded] = useState(false);
  const [dock, setDock] = useState("home");
  const [cityPick, setCityPick] = useState("");
  const [geo, setGeo] = useState(null);
  const [geoErr, setGeoErr] = useState("");
  const [geoBusy, setGeoBusy] = useState(false);

  const timersRef = useRef([]);
  const hashCheckedRef = useRef(false);

  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    if (!FDB || !details || !details.id) return;
    const key = `sillia_perfume_viewed_${details.id}`;
    if (trackedViewsRef.current.has(details.id)) return;
    try {
      if (sessionStorage.getItem(key) === "1") {
        trackedViewsRef.current.add(details.id);
        return;
      }
    } catch (_) {}
    trackedViewsRef.current.add(details.id);
    try { sessionStorage.setItem(key, "1"); } catch (_) {}
    FDB.collection("perfumes")
      .doc(details.id)
      .set(
        { viewsCount: firebase.firestore.FieldValue.increment(1) },
        { merge: true }
      )
      .catch((err) => console.warn("perfume view counter:", err));
  }, [details]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const locate = () => {
    setGeoErr("");
    if (!navigator.geolocation) { setGeoErr("المتصفح لا يدعم تحديد الموقع، أدخل العنوان يدوياً."); return; }
    setGeoBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({ lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) });
        setGeoBusy(false);
      },
      () => { setGeoErr("لم نتمكن من تحديد موقعك. اسمح بالوصول للموقع أو أدخل العنوان يدوياً."); setGeoBusy(false); },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };
  const mapsLink = geo ? `https://www.google.com/maps?q=${geo.lat},${geo.lng}` : "";
  const goTo = (id, key) => {
    setDock(key);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openTracking = () => {
    setDock("order");
    setTrackErr("");
    setTrackOpen(true);
  };
  const shut = (key, setter) => {
    setClosing((c) => ({ ...c, [key]: true }));
    schedule(() => {
      setter(key === "detail" ? null : false);
      setClosing((c) => ({ ...c, [key]: false }));
    }, 260);
  };
  const closeCart = () => shut("cart", setCartOpen);
  const closeCheckout = () => shut("checkout", setCheckoutOpen);
  const closeTrack = () => shut("track", setTrackOpen);
  const closeDetails = () => shut("detail", setDetails);
  const flash = (m) => { setToast(m); schedule(() => setToast(""), 1800); };

  async function lookupOrder(e) {
    e.preventDefault();
    setTrackErr("");
    setTrackOrder(null);
    const code = String(trackCode || "").trim().toUpperCase();
    if (!code) {
      setTrackErr("أدخل كود الطلب أولاً (مثال: SIL-ABC123).");
      return;
    }
    if (!FDB) {
      setTrackErr("تعذر الاتصال بقاعدة البيانات حالياً.");
      return;
    }
    setTrackBusy(true);
    try {
      const ordersCol = FDB.collection("orders");
      const directDoc = await ordersCol.doc(code).get();
      if (directDoc.exists) {
        setTrackOrder(directDoc.data());
        return;
      }
      const snap = await ordersCol.where("ref", "==", code).limit(1).get();
      if (snap.empty) {
        setTrackErr("لم يتم العثور على طلب بهذا الكود. تأكد من كتابته بشكل صحيح.");
      } else {
        setTrackOrder(snap.docs[0].data());
      }
    } catch (err) {
      console.error("track order:", err);
      if (err && err.code === "permission-denied") {
        setTrackErr("قراءة الطلبات مقيدة حالياً في قاعدة البيانات؛ تأكد من صلاحية الوصول لمتابعة الطلب.");
      } else {
        setTrackErr("تعذر جلب بيانات الطلب، تحقق من الاتصال وحاول مرة أخرى.");
      }
    } finally {
      setTrackBusy(false);
    }
  }

  const copyLink = async (p) => {
    const url = `${location.href.split("#")[0]}#${slug(p.name)}`;
    try { await navigator.clipboard.writeText(url); flash("تم نسخ رابط العطر"); }
    catch (_) { flash("تعذر النسخ، انسخ الرابط من شريط المتصفح"); }
  };

  useEffect(() => {
    if (hashCheckedRef.current || !products.length) return;
    const h = decodeURIComponent((location.hash || "").slice(1));
    if (!h) {
      hashCheckedRef.current = true;
      return;
    }
    const hit = products.find((x) => slug(x.name) === h);
    if (hit) {
      hashCheckedRef.current = true;
      setDetails(hit);
    }
  }, [products]);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const popularNotes = useMemo(() => {
    const counts = new Map();
    products.forEach((p) => noteParts(p).forEach((n) => counts.set(n, (counts.get(n) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7).map(([n]) => n);
  }, [products]);

  const words=useMemo(()=>cleanSearch(query).split(/ +/).filter(Boolean),[query]);
  const filtered = useMemo(() => products.filter((p) => {
    if(house && p.house!==house)return false;
    const text=indexById.get(p.id);
    const okQ=words.every(w=>text.includes(w) || (w.startsWith("ال") && w.length>4 && text.includes(w.slice(2))));
    const pg = normalizeGender(p.gender);
    const okG = gender === "الكل" || pg === gender || pg === "للجنسين";
    const okN = noteSel.every((n) => noteParts(p).includes(n));
    return okQ && okG && okN;
  }), [products, words, gender, noteSel, house, indexById]);

  const listSig = `${house}|${query}|${gender}|${noteSel.join(",")}|${sort}`;
  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === "asc") arr.sort((a, b) => a.price - b.price);
    else if (sort === "desc") arr.sort((a, b) => b.price - a.price);
    else if (sort === "name") arr.sort((a, b) => a.name.localeCompare(b.name));
    return arr;
  }, [filtered, sort]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [products.length, filtered.length]);

  const deliveryFee = cityPick ? deliveryFees[cityPick] : undefined;
  const hasFee = typeof deliveryFee === "number";
  const cartProducts = useMemo(() => products.filter((p) => cart[p.id]), [products, cart]);
  const cartCount = useMemo(() => Object.values(cart).reduce((s, n) => s + n, 0), [cart]);
  const cartTotal = useMemo(() => cartProducts.reduce((s, p) => s + p.price * cart[p.id], 0), [cartProducts, cart]);
  const checkDeal=now=>{
    const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Africa/Tripoli"}).format(new Date(now));
    const active=offers.filter(a=>a&&a.start<=day&&a.end>=day&&Number.isInteger(a.percent)&&a.percent>0&&a.percent<=100);
    const code=promo.trim().toUpperCase();
    const best=active.filter(a=>!a.code||a.code===code).sort((a,b)=>b.percent-a.percent)[0];
    const discount=Math.round(cartTotal*(best?.percent||0)*10)/1000;
    return {discount,valid:!code||active.some(a=>a.code===code),best}
  };
  const deal=checkDeal(clock);
  const discounted=Math.round((cartTotal-deal.discount)*1000)/1000;
  const receiptLink = `https://wa.me/${WA}?text=${encodeURIComponent(`مرحباً، هذا إيصال تحويل لطلبي بقيمة ${fmt(discounted + (hasFee ? deliveryFee : 0))} د.ل`)}`;

  const addToCart = (id, sourceEl, perfObj) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    const item = perfObj || products.find((x) => x.id === id);
    const src = sourceEl || (detailSheetRef.current && detailSheetRef.current.querySelector(".detail-image img")) || null;
    tossPerfumeToCart(src, item ? imgOf(item) : "", () => {
      document.querySelectorAll("[data-cart-target] b").forEach((b) => {
        b.classList.remove("bump");
        void b.offsetWidth;
        b.classList.add("bump");
      });
    });
  };
  const changeQty = (id, amt) => setCart((c) => {
    const next = { ...c, [id]: (c[id] || 0) + amt };
    if (next[id] <= 0) delete next[id];
    return next;
  });
  const resetFilters = () => { setHouse(""); setSort("default"); setQuery(""); setGender("الكل"); setNoteSel([]); };

  async function startOrder(e) {
    e.preventDefault();
    setFormError("");
    if (saving) return;
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const city = String(f.get("city") || "").trim();
    const address = String(f.get("address") || "").trim();
    if (!name || !phone || !city || !address) {
      setFormError("أكمل الاسم ورقم الهاتف والمدينة والعنوان.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      setFormError("يرجى إدخال رقم هاتف صحيح مكون من 9 أرقام على الأقل.");
      return;
    }
    if (!cartProducts.length) {
      setFormError("السلة فارغة، أضف عطراً قبل إتمام الطلب.");
      return;
    }
    const fee = hasFee ? deliveryFee : null;
    const current=checkDeal(Date.now());
    if(!current.valid||current.discount!==deal.discount){setClock(Date.now());setFormError("راجع كود الخصم والإجمالي قبل التأكيد.");return}
    const total = Math.round((discounted + (fee || 0))*1000)/1000;
    const ref = "SIL-" + Date.now().toString(36).toUpperCase().slice(-6);
    const mapUrl = geo ? `https://www.google.com/maps?q=${geo.lat},${geo.lng}` : "";
    const orderItems = cartProducts.map((p) => ({ id: p.id, name: p.name, qty: cart[p.id], price: p.price }));

    const order = {
      ref,
      status: "new",
      payment: payment === PAY_BANK ? "bank" : "cash",
      count: orderItems.reduce((s, it) => s + (it.qty || 0), 0),
      subtotal: discounted,
      ...(deal.discount?{discount:deal.discount,coupon:deal.best.code||"عرض تلقائي"}:{}),
      deliveryFee: fee,
      total,
      items: orderItems,
      customer: { name, phone, city, address, mapUrl },
      location: geo ? { lat: Number(geo.lat), lng: Number(geo.lng) } : null,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    };

    setSaving(true);
    try {
      if (!FDB) throw new Error("Firebase not loaded");
      await FDB.collection("orders").doc(ref).set(order);
      // A delivery failure must never affect the saved order.
      const notify = async () => {
        for (let attempt=0; attempt<2; attempt++) {
          try {
            const response = await fetch("https://egdvcaobernakxooylsm.supabase.co/functions/v1/sillia-push", {
              method:"POST", headers:{"Content-Type":"text/plain"},
              body:JSON.stringify({action:"order",id:ref}), keepalive:true
            });
            if (response.ok || (response.status<500 && response.status!==404)) return;
          } catch {}
          if (!attempt) await new Promise(resolve=>setTimeout(resolve,1500));
        }
      };
      void notify();
    } catch (err) {
      console.error("order save:", err);
      setSaving(false);
      setFormError("تعذر تسجيل الطلب، تحقق من اتصال الإنترنت وحاول مرة أخرى.");
      return;
    }

    if (ORDER_WEBHOOK_URL) {
      const alertBody = JSON.stringify({ ref, customerName: name, total, city, payment });
      fetch(ORDER_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: alertBody,
      }).catch(() => {});
    }

    const lines = [
      `مرحباً متجر Sillia، أرغب بتأكيد طلبي:`,
      `رقم الطلب: ${ref}`,
      `الاسم: ${name}`,
      `الهاتف: ${phone}`,
      `المدينة: ${city}`,
      `العنوان: ${address}`,
      ...(mapUrl ? [`الموقع: ${mapUrl}`] : []),
      `الدفع: ${payment}`,
      "",
      "تفاصيل الطلب:",
      ...orderItems.map((it) => `- ${it.name} × ${it.qty} (${fmt(it.price * it.qty)} د.ل)`),
      "",
      ...(deal.discount?[`الخصم: ${fmt(deal.discount)} د.ل`]:[]),
      `المجموع: ${fmt(discounted)} د.ل`,
      `التوصيل: ${fee === null ? "يُحدد لاحقاً" : fmt(fee) + " د.ل"}`,
      `الإجمالي: ${fmt(total)} د.ل`,
    ];
    const waUrl = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`;
    const receiptUrl = `https://wa.me/${WA}?text=${encodeURIComponent(`مرحباً، هذا إيصال تحويل لطلبي رقم ${ref} بقيمة ${fmt(total)} د.ل`)}`;

    setSaving(false);
    setPromo("");setCart({});
    setTrackCode(ref);
    setOrderDone({ ref, total, payment, waUrl, receiptUrl });
  }

  async function copyValue(v) {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(v);
      schedule(() => setCopied(""), 1600);
    } catch (_) { setCopied(""); }
  }

  const closeMenu = () => setMenuOpen(false);
  const waHref = `https://wa.me/${WA}`;
  const stInfo = trackOrder ? (STATUS_MAP[trackOrder.status] || { label: trackOrder.status || "قيد المتابعة", step: 0 }) : null;

  const related=useMemo(()=>details?relatedPerfumes(details,products):[],[details,products]);
  useEffect(()=>{if(detailSheetRef.current)detailSheetRef.current.scrollTop=0;setAdded(false)},[details?.id]);
  const currentDetailIndex = details ? products.findIndex((x) => x.id === details.id) : -1;
  const openRelativeDetail = (offset) => {
    if (!products.length) return;
    if (currentDetailIndex === -1) {
      setDetails(products[0]);
      return;
    }
    const nextIdx = (currentDetailIndex + offset + products.length) % products.length;
    setDetails(products[nextIdx]);
  };

  return (
    <div className="site-shell" dir="rtl">
      <a className="skip-link" href="#main">تجاوز إلى المحتوى</a>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Sillia — الرئيسية">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-word">Sillia</span><span className="brand-ar">أثر</span>
          </a>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="التنقل الرئيسي">
            <a href="#collection" onClick={closeMenu}>العطور</a>
            <a href="#notes" onClick={closeMenu}>النفحات</a>
          </nav>
          <div className="header-actions">
            <a className="header-contact" href={waHref} target="_blank" rel="noreferrer">تواصل عبر واتساب <Icon name="arrowUp" size={15} /></a>
            <a className="wa-icon" href={waHref} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب"><WaIcon size={20} /></a>
            <button className="bag-button" data-cart-target="header" onClick={() => setCartOpen(true)} aria-label={`السلة، ${cartCount} منتجات`}>
              <Icon name="bag" size={19} /><b key={cartCount} className={cartCount ? "bump" : ""}>{cartCount}</b>
            </button>
            <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen}>
              <Icon name={menuOpen ? "x" : "menu"} size={21} />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <ScentBanner start={startQuiz}/>
        {quiz && <ScentQuiz products={products} hide={()=>setQuiz(false)} open={setDetails} paused={!!details}/>}
        <section className="collection-section" id="collection" aria-label="تشكيلة العطور">
          <div className="collection-toolbar reveal">
            <label className="search-field">
              <Icon name="search" size={18} />
              <span className="sr-only">ابحث باسم العطر أو نفحاته</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="عطر، دار أو نفحة" type="search" />
            </label>
            <select className="house-select" aria-label="دار العطر" value={house} onChange={e=>setHouse(e.target.value)}>
              <option value="">كل الدور</option>
              {houses.map(h=><option key={h} value={h}>{h}</option>)}
            </select>
            <div className="gender-filters" role="group" aria-label="تصفية حسب النوع">
              {["الكل", "رجالي", "نسائي", "للجنسين"].map((item) => (
                <button key={item} aria-pressed={gender === item} className={gender === item ? "filter-active" : ""} onClick={() => setGender(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="note-filter reveal" id="notes">
            <span>صفِّ حسب النفحة</span>
            <div className="note-options" role="group" aria-label="خيارات النفحات">
              {popularNotes.map((n) => (
                <button key={n} aria-pressed={noteSel.includes(n)} className={noteSel.includes(n) ? "note-active" : ""} onClick={() => setNoteSel((cur) => cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n])}>{n}</button>
              ))}
            </div>
          </div>
          {!!products.length && !words.length && !house && gender==="الكل" && !noteSel.length && sort==="default" &&
            <Highlights products={products} open={setDetails}/>}
          <div className="catalog-meta">
            <span>{filtered.length} عطر</span>
            <div className="catalog-meta-actions">
              <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتيب العطور">
                <option value="default">الترتيب الافتراضي</option>
                <option value="asc">السعر: من الأقل</option>
                <option value="desc">السعر: من الأعلى</option>
                <option value="name">الاسم</option>
              </select>
              <button type="button" onClick={resetFilters}>مسح التصفية <Icon name="x" size={14} /></button>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="product-grid" key={listSig}>
              {sorted.map((p, index) => (
                <article className="product-card" key={p.id} style={{ "--delay": `${Math.min(index % 8, 5) * 45}ms` }}>
                  <button type="button" className="product-image" onClick={() => setDetails(p)} aria-label={`عرض تفاصيل ${p.name}`}>
                    <PerfumePhoto key={p.id+":"+p.image.length+":"+p.image.slice(-50)} p={p} alt={p.name} eager={index<2}/>
                    {p.featured && <span className="product-tag">اختيار المتجر</span>}
                    <span className="quick-view">عرض التفاصيل <Icon name="arrowUp" size={15} /></span>
                  </button>
                  <div className="product-info">
                    <div className="product-line">
                      <button type="button" className="product-name" onClick={() => setDetails(p)}>{p.name}</button>
                      <span className="product-gender">{p.gender}</span>
                    </div>
                    <p className="product-notes">{(p.notes || []).join(" · ")}</p>
                    <div className="product-buy">
                      <strong>{fmt(p.price)} <small>د.ل</small></strong>
                      <button type="button" className="add-button" onClick={(e) => addToCart(p.id, e.currentTarget.closest(".product-card")?.querySelector(".product-image img"), p)} aria-label={`أضف ${p.name} إلى السلة`}><Icon name="plus" size={15} /><span>أضف للسلة</span></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Icon name="sparkles" size={26} />
              <h3>لا توجد عطور مطابقة</h3>
              <p>جرّب اسماً أو نفحة أخرى من التشكيلة.</p>
              <button type="button" className="text-button" onClick={resetFilters}>اعرض كل العطور <Icon name="arrowLeft" size={16} /></button>
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main reveal">
          <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span className="brand-word">Sillia</span><span className="brand-ar">أثر</span></a>
          <p>متجر عطور من دور متعددة.<br />اختر عطراً يليق بك.</p>
          <a className="footer-whatsapp" href={waHref} target="_blank" rel="noreferrer">تواصل عبر واتساب <Icon name="arrowUp" size={16} /></a>
        </div>
        <div className="footer-bottom"><span>© Sillia</span><span>عطرك في كل أثر</span><a href="#collection">العطور <Icon name="arrowUp" size={13} /></a></div>
      </footer>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
      {!cartOpen && !checkoutOpen && !details && !trackOpen && (
        <nav className="mobile-dock" aria-label="تنقل الهاتف">
          <button type="button" className={dock === "home" ? "is-active" : ""} onClick={() => goTo("top", "home")} aria-label="الرئيسية">
            <Icon name="house" size={22} /><span className="dock-label">الرئيسية</span>
          </button>
          <button type="button" className={dock === "catalog" ? "is-active" : ""} onClick={() => goTo("collection", "catalog")} aria-label="العطور">
            <Icon name="perfume" size={22} /><span className="dock-label">العطور</span>
          </button>
          <button type="button" className={dock === "cart" ? "is-active" : ""} data-cart-target="dock" onClick={() => { setDock("cart"); setCartOpen(true); }} aria-label={`السلة، ${cartCount} منتجات`}>
            <span className="dock-icon"><Icon name="bag" size={22} />{cartCount > 0 && <b key={cartCount} className="bump">{cartCount}</b>}</span><span className="dock-label">السلة</span>
          </button>
          <button type="button" className={dock === "order" ? "is-active" : ""} onClick={openTracking} aria-label="متابعة الطلب">
            <Icon name="track" size={22} /><span className="dock-label">متابعة الطلب</span>
          </button>
        </nav>
      )}

      {trackOpen && (
        <div className={`overlay${closing.track ? " is-closing" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && closeTrack()}>
          <aside className="side-sheet" role="dialog" aria-modal="true" aria-labelledby="track-title">
            <div className="sheet-head">
              <div><p className="eyebrow eyebrow-dark">SILLIA / TRACK</p><h2 id="track-title">متابعة الطلب</h2></div>
              <button type="button" className="icon-close" onClick={() => closeTrack()} aria-label="إغلاق متابعة الطلب"><Icon name="x" size={19} /></button>
            </div>
            <form className="track-form" onSubmit={lookupOrder}>
              <input
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value)}
                placeholder="SIL-XXXXXX"
                aria-label="كود الطلب"
              />
              <button className="button" type="submit" disabled={trackBusy}>
                {trackBusy ? "جارٍ البحث…" : "عرض الطلب"}
              </button>
            </form>
            {trackErr && <p className="form-error" role="alert">{trackErr}</p>}
            {trackOrder && (
              <div className="track-card">
                <div className="track-top">
                  <b>#{trackOrder.ref}</b>
                  <span className="track-badge">{stInfo.label}</span>
                </div>
                {stInfo.step >= 0 && (
                  <div className="track-stages">
                    {TRACK_STEPS.map((label, idx) => (
                      <div
                        key={label}
                        className={`track-stage${idx < stInfo.step ? " is-done" : ""}${idx === stInfo.step ? " is-now" : ""}`}
                      >
                        <span>{idx + 1}</span>
                        <small>{label}</small>
                      </div>
                    ))}
                  </div>
                )}
                {trackOrder.customer && (
                  <div className="track-item-row">
                    <span>المدينة: {trackOrder.customer.city || "-"}</span>
                    <span>العميل: {trackOrder.customer.name || "-"}</span>
                  </div>
                )}
                {Array.isArray(trackOrder.items) && trackOrder.items.length > 0 && (
                  <div className="track-items">
                    {trackOrder.items.map((it, idx) => (
                      <div className="track-item-row" key={idx}>
                        <span>{it.name} × {it.qty}</span>
                        <strong>{fmt((Number(it.price) || 0) * (Number(it.qty) || 1))} د.ل</strong>
                      </div>
                    ))}
                  </div>
                )}
                <div className="track-meta">
                  <span>الإجمالي</span>
                  <strong>{fmt(Number(trackOrder.total) || 0)} د.ل</strong>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {cartOpen && (
        <div className={`overlay${closing.cart ? " is-closing" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && closeCart()}>
          <aside className="side-sheet" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="sheet-head">
              <div><p className="eyebrow eyebrow-dark">SILLIA / BAG</p><h2 id="cart-title">سلة العطور <span>({cartCount})</span></h2></div>
              <button type="button" className="icon-close" onClick={() => closeCart()} aria-label="إغلاق السلة"><Icon name="x" size={19} /></button>
            </div>
            {cartProducts.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-bag"><Icon name="bag" size={26} /></div>
                <h3>سلتك فارغة</h3>
                <p>أضف عطراً من التشكيلة ليظهر هنا.</p>
                <button type="button" className="button" onClick={() => { closeCart(); document.getElementById("collection")?.scrollIntoView(); }}>شاهد العطور <Icon name="arrowLeft" size={16} /></button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartProducts.map((p) => (
                    <div className="cart-item" key={p.id}>
                      <PerfumePhoto key={p.id+":"+p.image.length+":"+p.image.slice(-50)} p={p}/>
                      <div className="cart-item-info">
                        <b>{p.name}</b><span>{fmt(p.price)} د.ل</span>
                        <div className="quantity-control">
                          <button type="button" onClick={() => changeQty(p.id, -1)} aria-label={`إنقاص كمية ${p.name}`}><Icon name="minus" size={14} /></button>
                          <span>{cart[p.id]}</span>
                          <button type="button" onClick={() => changeQty(p.id, 1)} aria-label={`زيادة كمية ${p.name}`}><Icon name="plus" size={14} /></button>
                        </div>
                      </div>
                      <strong>{fmt(p.price * cart[p.id])} <small>د.ل</small></strong>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="total-line"><span>مجموع المنتجات</span><strong>{fmt(cartTotal)} <small>د.ل</small></strong></div>
                  <p>هذا مجموع أسعار العطور المختارة.</p>
                  <button type="button" className="button button-wide" onClick={() => { closeCart(); setCheckoutOpen(true); }}>متابعة الطلب <Icon name="arrowLeft" size={17} /></button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className={`overlay${closing.checkout ? " is-closing" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && closeCheckout()}>
          <section className="checkout-sheet" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <div className="sheet-head">
              <div><p className="eyebrow eyebrow-dark">الخطوة الأخيرة</p><h2 id="checkout-title">تفاصيل الطلب</h2></div>
              <button type="button" className="icon-close" onClick={() => closeCheckout()} aria-label="إغلاق الطلب"><Icon name="x" size={19} /></button>
            </div>
            {orderDone && (
              <div className="order-done">
                <div className="order-done-ico"><Icon name="check" size={26} /></div>
                <h3>تم تسجيل طلبك</h3>
                <p>رقم الطلب: <b>{orderDone.ref}</b></p>
                <p>الإجمالي: <b>{fmt(orderDone.total)} د.ل</b></p>
                {orderDone.payment === PAY_BANK && (
                  <>
                    <p className="order-done-note">حوّل المبلغ إلى الحساب، ثم أرسل صورة الإيصال عبر واتساب.</p>
                    <a className="button button-wide" href={orderDone.receiptUrl} target="_blank" rel="noopener noreferrer">أرسل الإيصال عبر واتساب</a>
                  </>
                )}
                <a className="button button-line button-wide" href={orderDone.waUrl} target="_blank" rel="noopener noreferrer">إرسال تفاصيل الطلب عبر واتساب</a>
                <button className="button button-line button-wide" type="button" onClick={() => { setOrderDone(null); closeCheckout(); }}>العودة للتسوق</button>
              </div>
            )}
            <form className="checkout-form" onSubmit={startOrder} hidden={!!orderDone}>
              <div className="form-grid">
                <label>الاسم الكامل<input name="name" autoComplete="name" required /></label>
                <label>رقم الهاتف<input name="phone" type="tel" autoComplete="tel" required /></label>
                <label>المدينة<select name="city" required value={cityPick} onChange={(e) => setCityPick(e.target.value)}>
                  <option value="" disabled>اختر المدينة</option>
                  {cities.map((c) => <option key={c}>{c}</option>)}
                </select></label>
                <label>العنوان التفصيلي<input name="address" autoComplete="street-address" required /></label>
              </div>
              <div className="locate-row">
                <button type="button" className={`locate-btn${geo ? " is-done" : ""}`} onClick={locate} disabled={geoBusy}>
                  {geoBusy ? "جارٍ تحديد الموقع…" : geo ? "تم تحديد موقعك ✓" : "حدّد موقعي عبر Google"}
                </button>
                {geo && <a className="locate-link" href={mapsLink} target="_blank" rel="noreferrer">عرض الموقع على خرائط Google</a>}
                {geoErr && <p className="form-error" role="alert">{geoErr}</p>}
              </div>
              <fieldset className="payment-options">
                <legend>طريقة الدفع</legend>
                <label className={payment === PAY_CASH ? "payment-selected" : ""}>
                  <input type="radio" name="payment" checked={payment === PAY_CASH} onChange={() => setPayment(PAY_CASH)} /> كاش عند الاستلام
                </label>
                <label className={payment === PAY_BANK ? "payment-selected" : ""}>
                  <input type="radio" name="payment" checked={payment === PAY_BANK} onChange={() => setPayment(PAY_BANK)} /> تحويل مصرفي
                </label>
              </fieldset>
              {payment === PAY_BANK && (
                <div className="bank-details">
                  <b>مصرف الوحدة</b>
                  <span className="bank-holder">اسم الحساب: عبدالوهاب طاهر</span>
                  <p>بيانات الحساب لإتمام التحويل</p>
                  <button type="button" onClick={() => copyValue("082022656800014")}>رقم الحساب <strong>082022656800014</strong>{copied === "082022656800014" ? <Icon name="check" size={15} /> : <span>نسخ</span>}</button>
                  <button type="button" onClick={() => copyValue("LY13005082082022656800014")}>IBAN <strong>LY13005082082022656800014</strong>{copied === "LY13005082082022656800014" ? <Icon name="check" size={15} /> : <span>نسخ</span>}</button>
                  <p className="receipt-note">بعد التحويل، أرسل صورة الإيصال إلى واتساب لتأكيد طلبك.</p>
                  <a className="receipt-btn" href={receiptLink} target="_blank" rel="noreferrer">أرسل الإيصال عبر واتساب</a>
                </div>
              )}
              <div className="checkout-total"><span>مجموع المنتجات</span><strong>{fmt(cartTotal)} د.ل</strong></div>
              {(offers.some(a=>a?.code)||promo)&&<label>كود الخصم (اختياري)<input maxLength={24} value={promo} onChange={e=>setPromo(e.target.value)} placeholder="أدخل الكود هنا"/></label>}
              {!deal.valid&&<small role="alert">الكود غير ساري، صحّحه أو امسحه للمتابعة.</small>}
              {deal.discount>0&&<div className="checkout-total"><span>خصم {deal.best.percent}% {deal.best.code||"تلقائي"}</span><strong>−{fmt(deal.discount)} د.ل</strong></div>}
              <div className="checkout-total"><span>سعر التوصيل</span><strong>{!cityPick ? "اختر المدينة أولاً" : hasFee ? `${fmt(deliveryFee)} د.ل` : "سيُحدد لاحقاً"}</strong></div>
              <div className="checkout-total checkout-grand"><span>الإجمالي</span><strong>{fmt(discounted + (hasFee ? deliveryFee : 0))} د.ل</strong></div>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <p className="preview-note">عند التأكيد يُسجَّل طلبك لدى المتجر ويظهر في لوحة التحكم.</p>
              <button className="button button-wide" type="submit" disabled={saving}>{saving ? "جارٍ تسجيل الطلب…" : "تأكيد الطلب"} <Icon name="arrowUp" size={17} /></button>
            </form>
          </section>
        </div>
      )}

      {details && (
        <div className={`overlay${closing.detail ? " is-closing" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && closeDetails()}>
          <section className="detail-sheet" ref={detailSheetRef} role="dialog" aria-modal="true" aria-labelledby="detail-title">
            <button type="button" className="icon-close detail-close" onClick={() => closeDetails()} aria-label="إغلاق التفاصيل"><Icon name="x" size={19} /></button>
            <div className="detail-nav">
              <button type="button" onClick={() => openRelativeDetail(-1)} aria-label="العطر السابق"><Icon name="arrowRight" size={17} /></button>
              <button type="button" onClick={() => openRelativeDetail(1)} aria-label="العطر التالي"><Icon name="arrowLeft" size={17} /></button>
            </div>
            <div className="detail-image"><PerfumePhoto key={details.id} p={details} full alt={details.name}/></div>
            <div className="detail-copy">
              <div className="detail-facts"><b dir="auto">{details.house}</b> · <span>{details.size}</span> · <span>{details.gender}</span></div>
              <h2 id="detail-title">{details.name}</h2>
              <strong className="detail-price">{fmt(details.price)} <small>د.ل</small></strong>
              {details.description && <p className="detail-story">{details.description}</p>}
              {!!noteParts(details).length && <p className="wear"><small>ترشيح سيليا حسب النفحات</small>{wearHint(details)}</p>}
              <NoteNetwork key={details.id} notes={details.notes} />
              <div className="detail-notes">
                <h3>نفحات العطر</h3>
                {(details.notes || []).map((n, i) => <p key={i}><span><i className="n-dot" style={{ background: NOTE_COLORS[i] || "#b99567" }} />{NOTE_LABELS[i] || "النفحات"}</span>{n}</p>)}
              </div>
              <button type="button" className="button button-wide detail-add-button" onClick={(e) => { addToCart(details.id, detailSheetRef.current?.querySelector(".detail-image img") || e.currentTarget, details); setAdded(true); schedule(() => setAdded(false), 1500); }}>{added ? <>تمت الإضافة <Icon name="check" size={17} /></> : <>أضف للسلة <Icon name="plus" size={17} /></>}</button>
              <button type="button" className="copy-link" onClick={() => copyLink(details)}>نسخ رابط العطر <Icon name="link" size={16} /></button>
              {!!related.length && <section className="related"><h3>عطور تشترك في النفحات</h3><MiniPerfumes items={related} open={setDetails} label="عطور مشابهة"/></section>}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  rootEl.dataset.mounted = "1";
  ReactDOM.createRoot(rootEl).render(
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
