const categories = {
  web: 'وب‌سایت', landing: 'صفحهٔ فرود', portfolio: 'نمونه‌کار', shop: 'فروشگاه',
  '3d': 'سه‌بعدی و تعاملی', architecture: 'معماری و املاک', travel: 'سفر و هتل',
  food: 'غذا و نوشیدنی', automotive: 'خودرو', tech: 'فناوری', sport: 'ورزش',
  minimal: 'مینیمال', cinema: 'سینمایی', dark: 'تیره', light: 'روشن',
  abstract: 'انتزاعی', nature: 'طبیعت', section: 'بخش‌های سایت', dashboard: 'داشبورد', motion: 'پس‌زمینهٔ متحرک', parts: 'اجزای رابط',
};

// شناسهٔ عکس‌های عمومی آنسپلش و تصویر جایگزین برای حالت آفلاین
const photos = {
  "peak": "1464822759023-fed622ff2c3b",
  "sea": "1500530855697-b586d89ba3ee",
  "hotel": "1571896349842-33c89424de2d",
  "car": "1503376780353-7e6692767b70",
  "food": "1476224203421-9ac39bcb3327",
  "chair": "1567538096630-e0c55bd6374c",
  "camera": "1516035069371-29a1b244cc32",
  "perfume": "1541643600914-78b084683601",
  "sky": "1462331940025-496dfbfc7564",
  "forest": "1441974231531-c6227db76b6e",
  "watch": "1524805444758-089113d48a6d",
  "coast": "1518837695005-2083093ee35b",
  "headphones": "1505740420928-5e560c06d30e",
  "interior": "1600210492486-724fe5c67fb0",
  "desert": "1509316785289-025f5b846b35",
  "fitness": "1534438327276-14e5300c3a48",
  "cafe": "1442512595331-e89e73853f31",
  "office": "1497366754035-f200968a6e72",
  "skyline": "1480714378408-67cf0d13bc1b",
  "flower": "1490750967868-88aa4486c946",
  "bike": "1485965120184-e220f721d03e",
  "snow": "1470770841072-f978cf4d019e",
  "studio": "1497366811353-6870744d04b2",
  "bakery": "1509440159596-0249088772ff"
};

categories['2d'] = 'دوبعدی';
const samples = [];
function template(id, title, labels, summary, headline, detail, action, fallback, style, kind = 'story') {
  const tags = labels.split(' ');
  if (!tags.includes('3d')) tags.push('2d');
  samples.push({
    id, title, tags, category: tags[0], summary, cover: [headline, summary],
    detail: [action, detail], fallback, style, kind,
  });
}

template('saye','سایه','architecture web minimal light','استودیوی معماری','خانهٔ کویر','حجم بتنی، نور عصر و درختی در دل حیاط.','دیدن پروژه','saye','stone');
template('forud','گام','landing shop sport','معرفی کفش دویدن','سبک‌تر بدو','رویهٔ مشبک و زیرهٔ انعطاف‌پذیر برای مسیرهای طولانی.','جزئیات کفش','forud','sport');
template('madar','مدار','3d landing tech dark','استودیوی طراحی سه‌بعدی','ورای ابعاد','زاویهٔ نمایش حجم را با لغزنده تغییر بده.','چرخش حجم','madar','orbit','tilt');
template('peak','فراز','travel web cinema dark','راهنمای کوه‌پیمایی','به سوی قله','مسیرهای یک‌روزه و چندروزه را با توجه به فصل و ارتفاع انتخاب کن.','یافتن مسیر','rad','center');
template('dam','دَم','food web shop','فروشگاه قهوه','عطر صبح','ترکیب خانه با رُست متوسط و رایحهٔ شکلات تلخ و پرتقال.','انتخاب قهوه','dam','classic');
template('car','شتاب','automotive landing cinema dark','نمایشگاه خودرو','فراتر از سرعت','طراحی بدنه، مشخصات فنی و نمای داخلی خودرو را مرور کن.','دیدن مدل‌ها','nabz','race');
template('chair','زاویه','shop minimal light','فروشگاه مبلمان','ساده بنشین','فرم‌های نرم، چوب طبیعی و پارچه‌های روشن برای یک اتاق کوچک.','خرید صندلی','saye','paper');
template('camera','نگاتیو','portfolio web dark','نمونه‌کار عکاس','نور و نگاه','روایتی تصویری از آدم‌ها و خیابان‌های شهر در شب.','دیدن مجموعه','nabz','center');
template('hotel','خلوت','travel web architecture','رزرو اقامتگاه','یک شب دیگر','اتاق‌های رو به حیاط را بر اساس ظرفیت و زمان سفر مرور کن.','دیدن اتاق‌ها','saye','classic');
template('perfume','رایحه','landing shop minimal','معرفی عطر','ردّ عطر','با نت‌های آغازین مرکبات، قلب گلی و پایهٔ چوبی آشنا شو.','شناخت رایحه','dam','paper');
template('food','چاشنی','food web','رستوران و منوی غذا','مزهٔ فصل','غذاهای ویژهٔ امروز با مواد تازه و سبزیجات محلی.','مرور منو','dam','classic');
template('watch','ثانیه','shop landing dark','فروشگاه ساعت','زمان تو','قطعات و پرداخت صفحه را در نمای نزدیک بررسی کن.','مشاهدهٔ ساعت','madar','race');
template('desert','سراب','travel portfolio cinema','سفرنامهٔ تصویری','آن سوی شن','عبور از تپه‌های شنی در روشنایی صبح تا آخرین نور غروب.','خواندن سفرنامه','saye','center');
template('headphones','پژواک','tech landing shop light','معرفی هدفون','صدای ناب','بالشتک‌های نرم و طراحی سبک برای استفادهٔ روزمره.','بررسی طراحی','forud','paper');
template('studio','راستا','architecture portfolio web','دفتر طراحی داخلی','فضای کار','نمونه‌های طراحی دفترهای باز با نور طبیعی و فضای اشتراکی.','مرور پروژه‌ها','saye','stone');
template('fitness','نیرو','sport web dark','باشگاه ورزشی','قوی‌تر شو','کلاس‌های گروهی را با توجه به هدف و سطح تمرین انتخاب کن.','برنامهٔ تمرین','nabz','sport');
template('bike','رکاب','sport landing shop','معرفی دوچرخه','شهر در حرکت','طراحی سبک برای رفت‌وآمد روزانه و مسیرهای شهری.','مشخصات فنی','forud','race');
template('flower','گلبرگ','shop web light','فروشگاه گل','رنگ امروز','دسته‌گل‌های فصل را بر اساس رنگ و مناسبت مرور کن.','انتخاب دسته‌گل','dam','classic');
template('bakery','خمیر','food web','نانوایی محلی','تازه از تنور','نان‌های خمیرترش و شیرینی‌های صبح را در منوی امروز ببین.','منوی امروز','dam','classic');
template('interior','آشیان','architecture web minimal','مشاور املاک','خانهٔ بعدی تو','خانه‌های نورگیر را با توجه به محله و تعداد اتاق‌ها بررسی کن.','دیدن خانه‌ها','saye','stone');
template('skyline','شهرنما','portfolio architecture cinema','عکاسی شهری','افق شهر','مجموعه‌ای از خطوط آسمان و برج‌ها در ساعت طلایی.','دیدن عکس‌ها','nabz','center');
template('snow','دریاچه','travel landing minimal','سفر در طبیعت','کنار آب','اقامت در کلبه و پیاده‌روی در مسیرهای کنار دریاچه.','برنامهٔ سفر','rad','center');
template('office','همکار','tech web minimal','فضای کار اشتراکی','کنار هم بسازیم','میز کار، اتاق جلسه و دفتر اختصاصی برای تیم‌های کوچک.','معرفی فضاها','saye','stone');
template('cafe','برشت','food web dark','معرفی کافه','عصر قهوه','منوی نوشیدنی‌های گرم و روش‌های دم‌آوری را کشف کن.','انتخاب نوشیدنی','dam','classic');

template('rad','موج شب','motion dark abstract','پس‌زمینهٔ رگه‌های نور','موج شب','حرکت آرام خطوط نور در پس‌زمینه.','پخش حرکت','rad','plain','motion');
template('sky','کهکشان','motion dark nature','پس‌زمینهٔ ستاره‌ای','کهکشان','حرکت آرام میان ستاره‌ها برای صفحهٔ آغازین.','پخش حرکت','madar','plain','motion');
template('coast','جزر و مد','motion cinema nature','پس‌زمینهٔ اقیانوس','جزر و مد','حرکت آب برای معرفی یک سفر دریایی.','پخش حرکت','rad','plain','motion');
template('forest','مه‌سبز','motion dark nature','پس‌زمینهٔ جنگلی','مه‌سبز','حرکت آرام درختان با بزرگ‌نمایی نرم.','پخش حرکت','hero','plain','motion');
template('glow','تابش','motion 3d abstract','پس‌زمینهٔ سبز شیشه‌ای','تابش','عبور نور از میان لایه‌های شیشه.','پخش حرکت','hero','plain','motion');
template('nabz','نبض','dashboard tech dark','داشبورد تحلیل فروش','گزارش فروش','مقایسهٔ بازه‌های زمانی با داده‌های نمونه.','گزارش','nabz','plain','chart');
template('sea','ساحل','section travel','بخش آغازین سایت سفر','از شهر دور شو','یک مسیر کوتاه برای تعطیلات آخر هفته پیدا کن.','انتخاب مقصد','rad','center');
template('line','خط آخر','section minimal','بخش تماس استودیوی طراحی','همکاری کنیم؟','موضوع پروژه، زمان و بودجهٔ پیشنهادی را بنویس.','شروع گفتگو','hero','orbit');
template('button','کلید','parts','دکمهٔ تأیید تعاملی','ذخیرهٔ تغییرات','تغییر وضعیت دکمه با کلیک','تأیید','nabz','plain','widget');
template('switch','روشن','parts','کلید تغییر حالت','حالت روشن','تغییر حالت نمایش در پنل','تغییر حالت','rad','plain','widget');
template('accordion','پرسش','parts','پرسش و پاسخ بازشونده','چطور شروع کنم؟','یک طرح را باز کن و روی دیدن دمو بزن.','پاسخ','madar','plain','widget');

// ترتیب انتخاب سردبیری، محبوبیت نمونه و ترتیب انتشار مستقل‌اند.
const popular = ['madar','dam','peak','forud','car','saye','nabz','rad','hotel','chair','sky','button'];
samples.forEach((item, index) => {
  item.rank = popular.includes(item.id) ? popular.indexOf(item.id) : popular.length + index;
  item.release = index;
});

