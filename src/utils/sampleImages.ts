/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SampleImage {
  id: string;
  titleFa: string;
  titleEn: string;
  descriptionFa: string;
  descriptionEn: string;
  recommendedPreset: 'document' | 'handwritten' | 'dark_slide' | 'receipt' | 'photo_dither';
  generator: () => string; // returns data URL
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'handwritten-shadow',
    titleFa: 'جزوه دست‌نویس با سایه تند موبایل',
    titleEn: 'Handwritten Notes with Phone Shadow',
    descriptionFa: 'کاغذ مایل به کرم/زرد به همراه سایه مورب گوشی و دست هنگام عکس‌برداری',
    descriptionEn: 'Yellow-tinted notebook page with harsh diagonal shadow from phone camera',
    recommendedPreset: 'handwritten',
    generator: createHandwrittenShadowSample,
  },
  {
    id: 'dark-slide',
    titleFa: 'اسلاید تیره پرزنتیشن (نابودکننده کارتریج)',
    titleEn: 'Dark Presentation Slide (Toner Killer)',
    descriptionFa: 'پس‌زمینه مشکی با نمودار و متن که بدون این ابزار کل پودر کارتریج را خالی می‌کند',
    descriptionEn: 'Black background slide with charts and text that empties toner cartridges',
    recommendedPreset: 'dark_slide',
    generator: createDarkSlideSample,
  },
  {
    id: 'book-gutter-shadow',
    titleFa: 'صفحه کتاب با سایه عمیق عطف و تای ورق',
    titleEn: 'Book Scan with Binding Gutter Shadow',
    descriptionFa: 'متن چاپی با تیرگی شدید در لبه وسط کتاب و گرد و غبار اسکنر',
    descriptionEn: 'Book page with curved binding gutter darkness and scanner dust',
    recommendedPreset: 'document',
    generator: createBookGutterSample,
  },
  {
    id: 'faded-receipt',
    titleFa: 'فاکتور حرارتی کم‌رنگ و چروکیده',
    titleEn: 'Faded & Creased Store Receipt',
    descriptionFa: 'کاغذ مچاله با خطوط تیره تاخوردگی و فونت‌های مات حرارتی',
    descriptionEn: 'Crinkled store receipt with paper creases and faint thermal ink',
    recommendedPreset: 'receipt',
    generator: createReceiptSample,
  },
];

function createHandwrittenShadowSample(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1600;
  const ctx = canvas.getContext('2d')!;

  // 1. Off-white/yellow notebook paper background
  ctx.fillStyle = '#f4eedb';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Faint notebook blue ruling lines
  ctx.strokeStyle = '#c5d5e5';
  ctx.lineWidth = 1.5;
  for (let y = 140; y < canvas.height - 100; y += 48) {
    ctx.beginPath();
    ctx.moveTo(80, y);
    ctx.lineTo(canvas.width - 80, y);
    ctx.stroke();
  }

  // Red margin line
  ctx.strokeStyle = '#f3a4a4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(canvas.width - 160, 80);
  ctx.lineTo(canvas.width - 160, canvas.height - 80);
  ctx.stroke();

  // 3. Handwritten notes (Persian & English formulas)
  ctx.fillStyle = '#1c2833';
  ctx.font = 'bold 36px Vazirmatn, Tahoma, sans-serif';
  ctx.direction = 'rtl';
  ctx.fillText('خلاصه مبحث بهینه‌سازی پرینتر و کاهش استهلاک', canvas.width - 200, 190);

  ctx.font = '28px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText('۱. درام پرینتر با چاپ پس‌زمینه‌های خاکستری سریعاً فرسوده می‌شود.', canvas.width - 200, 286);
  ctx.fillText('۲. تبدیل پس‌زمینه به سفید ۱۰۰٪ مصرف پودر تونر را تا ۸۵٪ کاهش می‌دهد.', canvas.width - 200, 382);
  ctx.fillText('۳. الگوریتم ساوولا با پنجره متحرک اثر سایه دست و گوشی را محو می‌کند.', canvas.width - 200, 478);
  ctx.fillText('۴. نکات مهم آزمون: شارژ کارتریج اصل، تمیز نگه داشتن مگنت و فوم رول.', canvas.width - 200, 574);

  // Handwritten English formulas
  ctx.direction = 'ltr';
  ctx.font = 'italic 32px Georgia, serif';
  ctx.fillText('T(x,y) = m(x,y) * [ 1 + k * (s(x,y) / R - 1) ]', 140, 718);
  ctx.fillText('Total Toner Saved = Σ (1 - I_processed) / Σ (1 - I_raw) > 75%', 140, 814);
  ctx.fillText('Cartridge Lifespan: L_new = L_std * (1 / (1 - TonerSaved%))', 140, 910);

  // Small sketched diagram
  ctx.strokeStyle = '#2c3e50';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(200, 1020, 360, 220);
  ctx.stroke();
  ctx.font = 'bold 22px Vazirmatn, sans-serif';
  ctx.fillText('نمودار کاهش مصرف پودر', 260, 1060);
  ctx.beginPath();
  ctx.moveTo(230, 1200);
  ctx.lineTo(330, 1140);
  ctx.lineTo(430, 1170);
  ctx.lineTo(520, 1090);
  ctx.stroke();

  // 4. Heavy camera / hand diagonal shadow (simulating phone taking photo in desk light)
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.05)');
  grad.addColorStop(0.35, 'rgba(30, 20, 10, 0.45)');
  grad.addColorStop(0.7, 'rgba(15, 10, 5, 0.65)');
  grad.addColorStop(1, 'rgba(5, 5, 5, 0.75)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return canvas.toDataURL('image/jpeg', 0.92);
}

function createDarkSlideSample(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 900;
  const ctx = canvas.getContext('2d')!;

  // 1. Solid pitch dark presentation background (#0f172a navy black)
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle dark gradient
  const grad = ctx.createRadialGradient(800, 450, 100, 800, 450, 900);
  grad.addColorStop(0, '#151f32');
  grad.addColorStop(1, '#080c14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Slide header
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 44px Vazirmatn, Tahoma, sans-serif';
  ctx.direction = 'rtl';
  ctx.fillText('معماری سیستم‌های چاپ دیجیتال و بهینه‌سازی حرارتی فیوزر', canvas.width - 100, 120);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '26px Vazirmatn, Tahoma, sans-serif';
  ctx.fillText('بررسی اثرات رسوب پودر کربن روی قطعات مکانیکی پرینتر لیزری', canvas.width - 100, 180);

  // Slide content cards (which would waste solid black ink)
  const cardData = [
    { title: 'درام کارتریج (OPC Drum)', desc: 'لایه حساس به نور که با زمینه سیاه دچار سایش شدید می‌شود.' },
    { title: 'غلتک پرس و فیوزر', desc: 'حرارت ۲۰۰ درجه سلسیوس برای ذوب پودر؛ زمینه سیاه مصرف برق را دوبرابر می‌کند.' },
    { title: 'مخزن ضایعات (Waste Box)', desc: 'پر شدن سریع کارتریج از پودر سوخته به دلیل چاپ سطوح بزرگ تیره.' },
  ];

  cardData.forEach((c, idx) => {
    const y = 260 + idx * 170;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(100, y, canvas.width - 200, 140);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(100, y, canvas.width - 200, 140);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px Vazirmatn, sans-serif';
    ctx.fillText(c.title, canvas.width - 140, y + 55);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '22px Vazirmatn, sans-serif';
    ctx.fillText(c.desc, canvas.width - 140, y + 105);
  });

  return canvas.toDataURL('image/jpeg', 0.92);
}

function createBookGutterSample(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1700;
  const ctx = canvas.getContext('2d')!;

  // 1. Aged paper texture
  ctx.fillStyle = '#eae5d8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Book text lines
  ctx.fillStyle = '#222222';
  ctx.font = 'bold 36px Vazirmatn, Tahoma, serif';
  ctx.direction = 'rtl';
  ctx.fillText('فصل چهارم: اصول حفاظت از سخت‌افزار چاپ و اسکن', canvas.width - 140, 150);

  ctx.font = '22px Vazirmatn, Tahoma, serif';
  const paragraphs = [
    'در صنعت چاپ اداری و نشر رومیزی، بخش عمده‌ای از هزینه‌های نگهداری صرف تعویض کارتریج‌های تونر و قطعات مصرفی موتور پرینتر می‌شود. هنگامی که سندی حاوی پس‌زمینه خاکستری یا سایه‌دار اسکن می‌شود، نرم‌افزارهای استاندارد چاپ تلاش می‌کنند تمام این نقاط ریز را بازتولید نمایند.',
    'این فرآیند باعث انتقال هزاران ذره پودر کربنی بر روی نقاط خالی کاغذ می‌گردد. در نتیجه علاوه بر اینکه خوانایی متن به شدت افت می‌کند، دمای غلتک‌های تفلونی فیوزر افزایش یافته و باعث چروک شدن زودهنگام کاغذ و افت رزولوشن خطوط ریز می‌گردد.',
    'استفاده از فیلترهای هوشمند آستانه‌گیری تطبیقی (Adaptive Binarization) امکان جداسازی دقیق جوهر نویسه‌ها از اعوجاج نور و سایه تای کتاب را فراهم ساخته و پس‌زمینه‌ای به سفیدی مطلق تولید می‌نماید.',
    'تحقیقات نشان می‌دهد چاپ اسناد بهینه‌شده، طول عمر هر کارتریج را از ۱۲۰۰ برگ استاندارد به بیش از ۳۴۰۰ برگ ارتقا داده و استهلاک قطعات داخلی را به یک‌چهارم تقلیل می‌دهد.',
  ];

  let currentY = 240;
  paragraphs.forEach(p => {
    const words = p.split(' ');
    let line = '';
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > 920 && n > 0) {
        ctx.fillText(line, canvas.width - 140, currentY);
        line = words[n] + ' ';
        currentY += 44;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, canvas.width - 140, currentY);
    currentY += 65;
  });

  // 3. Deep gutter shadow (book curve on the left side)
  const gutterGrad = ctx.createLinearGradient(0, 0, 280, 0);
  gutterGrad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  gutterGrad.addColorStop(0.3, 'rgba(20, 20, 20, 0.55)');
  gutterGrad.addColorStop(0.7, 'rgba(50, 40, 30, 0.25)');
  gutterGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gutterGrad;
  ctx.fillRect(0, 0, 320, canvas.height);

  // Dirty scan edges on top and bottom
  ctx.fillStyle = 'rgba(20, 20, 20, 0.4)';
  ctx.fillRect(0, 0, canvas.width, 30);
  ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

  return canvas.toDataURL('image/jpeg', 0.92);
}

function createReceiptSample(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1400;
  const ctx = canvas.getContext('2d')!;

  // 1. Off-white thermal paper with crinkles
  ctx.fillStyle = '#ece8e1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Diagonal crease shadows
  ctx.strokeStyle = 'rgba(70, 60, 50, 0.25)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(100, 300);
  ctx.lineTo(800, 500);
  ctx.moveTo(50, 800);
  ctx.lineTo(750, 1100);
  ctx.stroke();

  // Receipt content (faint dot-matrix style)
  ctx.fillStyle = '#3a3a3a';
  ctx.font = 'bold 34px JetBrains Mono, monospace';
  ctx.direction = 'ltr';
  ctx.fillText('*** STORE RECEIPT / رسید خرید ***', 110, 160);

  ctx.font = '22px JetBrains Mono, monospace';
  ctx.fillText('DATE: 2026/11/11    TIME: 14:22:05', 110, 230);
  ctx.fillText('TERMINAL: POS-8824   TRANS: #994102', 110, 270);
  ctx.fillText('--------------------------------------', 110, 320);
  ctx.fillText('1. TONER CARTRIDGE HP 85A     x2  $120.00', 110, 380);
  ctx.fillText('2. A4 COPY PAPER 80GSM (BOX)  x1   $45.00', 110, 430);
  ctx.fillText('3. DRUM CLEANING BLADE UNIT   x1   $28.50', 110, 480);
  ctx.fillText('4. TEFLON SLEEVE & GREASE     x1   $19.90', 110, 530);
  ctx.fillText('--------------------------------------', 110, 600);
  ctx.fillText('SUBTOTAL:                         $213.40', 110, 660);
  ctx.fillText('TAX (9%):                          $19.20', 110, 710);
  ctx.fillText('TOTAL DUE:                        $232.60', 110, 770);
  ctx.fillText('--------------------------------------', 110, 840);
  ctx.fillText('THANK YOU FOR YOUR PURCHASE! / سپاس', 110, 920);

  // Barcode
  ctx.fillStyle = '#222222';
  for (let x = 180; x < 720; x += 10) {
    const barW = (x % 30 === 0) ? 6 : (x % 20 === 0 ? 4 : 2);
    ctx.fillRect(x, 1020, barW, 90);
  }

  // Faded thermal spots (thermal print fades over time)
  const fadeGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  fadeGrad.addColorStop(0, 'rgba(235, 230, 220, 0.4)');
  fadeGrad.addColorStop(0.5, 'rgba(235, 230, 220, 0.1)');
  fadeGrad.addColorStop(1, 'rgba(235, 230, 220, 0.5)');
  ctx.fillStyle = fadeGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return canvas.toDataURL('image/jpeg', 0.92);
}
