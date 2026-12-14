// Datamou landing page.
// Every piece of text is in index.html, so the page reads fine without this file.
// This script adds: the EN / UZ / RU switch, the live demo, animated charts,
// the scroll story, the language showcase, role tabs, the calculator and the
// lazy 3D hero scene.

const translations = {
    en: {
        'meta.title': 'Datamou — ask your business data why, in Uzbek, Russian or English',
        'meta.description': 'Datamou turns your sales, expenses and stock data into a number, a chart and the reason behind the change — in Uzbek, Russian or English. Now in pilot.',

        'nav.story': 'How it works',
        'nav.roles': 'Who it’s for',
        'nav.security': 'Security',
        'nav.faq': 'FAQ',
        'nav.demo': 'Request a demo',

        'hero.eyebrow': 'Analytics for businesses in Uzbekistan',
        'hero.title': 'Ask your business a question. Get the answer, not a report.',
        'hero.lead': 'Datamou turns sales, expenses and stock data into a number, a chart and the reason it changed — in Uzbek, Russian or English.',
        'hero.cta': 'Request a demo',
        'hero.secondary': 'See how it finds the reason',
        'hero.note': 'Pilot stage · no public sign-up yet',

        'scene.caption': 'Example: monthly revenue. Scattered data comes together into one clear chart.',
        'scene.tag': 'Nov −14%',
        'scene.cap2': 'Example: revenue by branch in November, mln soʻm.',
        'scene.tag2': 'Yunusobod +19%',
        'scene.cap3': 'Example: expenses by category in November, mln soʻm.',
        'scene.tag3': 'Logistics +19%',
        'scene.cap4': 'Example: revenue by category in November, mln soʻm.',
        'scene.tag4': 'Smartphones 41%',

        'demo.label': 'Example',
        'demo.try': 'Pick a question',
        'demo.placeholder': 'Ask about your data…',

        'problem.kicker': '01 — The problem',
        'problem.title': 'Your numbers live in five places. The report arrives days later.',
        'problem.text': 'Sales sit in the cash register, costs in accounting, stock in Excel, payments at the bank and the context in someone’s Telegram. By the time it’s all merged, the moment to act has passed.',
        'problem.todayLabel': 'Today',
        'problem.todayTime': 'days',
        'problem.tool1': 'Cash register',
        'problem.tool2': 'Accounting',
        'problem.tool3': 'Excel files',
        'problem.tool4': 'Bank statements',
        'problem.tool5': 'Telegram chats',
        'problem.step1': 'Ask the accountant',
        'problem.step2': 'Collect exports',
        'problem.step3': 'Merge in Excel',
        'problem.step4': 'Check the numbers',
        'problem.step5': 'Report',
        'problem.withLabel': 'With Datamou',
        'problem.withTime': 'one conversation',
        'problem.with1': 'Your question',
        'problem.with2': 'Answer, chart and reason',

        'story.kicker': '02 — Finding the reason',
        'story.title': 'From “revenue fell” to the exact cause, in four questions.',
        'story.text': 'Example: an electronics retailer with four branches in Tashkent.',
        'story.step': 'Step',
        'story.s1Title': 'Revenue fell 14%',
        'story.s1Q': 'Why did revenue fall this month?',
        'story.s1Text': 'November: 412 mln soʻm, down 67 mln from October.',
        'story.s2Title': 'One branch explains most of it',
        'story.s2Q': 'Which branch?',
        'story.s2Text': 'Chilonzor fell by 61 mln soʻm. The other three branches were almost flat.',
        'story.s3Title': 'One product category',
        'story.s3Q': 'Which products in Chilonzor?',
        'story.s3Text': 'Smartphones fell by 48 mln soʻm. Laptops and appliances moved only a little.',
        'story.s4Title': 'The cause',
        'story.s4Q': 'What happened to smartphones?',
        'story.s4Text': 'The best-selling model was out of stock at Chilonzor from 9 to 24 November. The other branches had it.',
        'story.c1': 'Revenue by month, mln soʻm',
        'story.c2': 'Revenue by branch, Oct vs Nov, mln soʻm',
        'story.c3': 'Chilonzor by category, Oct vs Nov, mln soʻm',
        'story.c4': 'Chilonzor smartphone sales per day in November, mln soʻm',

        'lang.kicker': '03 — Your language',
        'lang.title': 'Ask in Uzbek, Russian or English. Get the same answer.',
        'lang.text': 'Your team asks in the language they think in. The numbers and the chart stay the same — only the words change.',

        'roles.kicker': '04 — Who it’s for',
        'roles.title': 'One tool for everyone who asks the questions.',
        'roles.qLabel': 'Example questions',
        'roles.owner': 'Owner',
        'roles.finance': 'Finance',
        'roles.sales': 'Sales',
        'roles.ownerText': 'See what changed and why, without waiting for anyone.',
        'roles.ownerQ1': 'Why did revenue fall this month?',
        'roles.ownerQ2': 'Which branch grew fastest over six months?',
        'roles.financeText': 'Check costs the moment a question comes up.',
        'roles.financeQ1': 'What were our expenses in November, by category?',
        'roles.financeQ2': 'Which costs grew the most since October?',
        'roles.salesText': 'Know which products and branches need attention this week.',
        'roles.salesQ1': 'Which category sold the most in November?',
        'roles.salesQ2': 'Which branch sold fewer smartphones than last month?',
        'roles.c1': 'Revenue by branch, mln soʻm',
        'roles.c2': 'Expenses in November, mln soʻm',
        'roles.c3': 'Revenue by category in November, mln soʻm',

        'calc.kicker': '05 — The cost of waiting',
        'calc.title': 'What do reports cost you today?',
        'calc.text': 'Enter your own numbers. We only multiply them — no assumptions about savings.',
        'calc.hours': 'Hours per week spent on reports',
        'calc.salary': 'Monthly salary of the person doing them, soʻm',
        'calc.week': 'Their working hours per week',
        'calc.result': 'Yearly cost of report work',
        'calc.som': 'soʻm',
        'calc.hoursYear': 'hours a year',
        'calc.share': 'of their working time',
        'calc.formula': 'Calculation: salary × 12 × report hours ÷ working hours.',
        'calc.example': 'Example values — replace them with yours.',

        'sources.kicker': '06 — Data sources',
        'sources.title': 'Start with the data you already have.',
        'sources.now': 'Available now',
        'sources.excelText': 'Upload .xlsx or .csv exports from any system — sales, costs, stock.',
        'sources.pgText': 'Connect your database directly and ask across all its tables.',
        'sources.nextTitle': 'What’s next',
        'sources.nextText': 'We add sources in the order pilot clients need them. Tell us what you use.',
        'sources.n1': 'Accounting',
        'sources.n2': 'Cash register (POS)',
        'sources.n3': 'CRM',
        'sources.n4': 'Other databases',
        'sources.onRequest': 'On request',

        'security.kicker': '07 — Security',
        'security.title': 'Your data can stay on your own server.',
        'security.text': 'For businesses that can’t send data outside, Datamou can run on a local server you control. In the demo we go through exactly where each part runs.',
        'security.p1Title': 'Local server option',
        'security.p1Text': 'Install Datamou on a server in your office or data centre.',
        'security.p2Title': 'Read-only access',
        'security.p2Text': 'Connect PostgreSQL with a read-only user. Datamou needs to read your data, not change it.',
        'security.p3Title': 'You choose what to share',
        'security.p3Text': 'Upload only the files you need, or grant access only to the tables you want to ask about.',
        'security.netLabel': 'Your network',
        'security.dbLabel': 'Your database and files',
        'security.serverLabel': 'Datamou on your server',
        'security.teamLabel': 'Your team’s browser',

        'pilot.kicker': '08 — The pilot',
        'pilot.title': 'From first call to first answers, in three steps.',
        'pilot.s1Title': 'Demo',
        'pilot.s1Text': 'We show Datamou on example data and listen to the questions you need answered.',
        'pilot.s2Title': 'Connect',
        'pilot.s2Text': 'We connect your Excel files or PostgreSQL — in the cloud or on your own server.',
        'pilot.s3Title': 'First answers',
        'pilot.s3Text': 'Your team asks real questions in their own language. We tune Datamou with your feedback.',

        'faq.kicker': '09 — FAQ',
        'faq.title': 'Questions and answers',
        'faq.q1': 'Which languages does Datamou understand?',
        'faq.a1': 'Uzbek, Russian and English. Ask in one, and the answer comes back in the same language.',
        'faq.q2': 'Do I need to know SQL or formulas?',
        'faq.a2': 'No. You type the question the way you would ask a colleague.',
        'faq.q3': 'What data can I connect today?',
        'faq.a3': 'Excel and CSV files, and PostgreSQL databases. Tell us what else you use.',
        'faq.q4': 'Where is my data stored?',
        'faq.a4': 'It depends on the setup you choose, including the option to run Datamou on your own server. We go through it in the demo.',
        'faq.q5': 'How much does it cost?',
        'faq.a5': 'Pricing isn’t public yet. Ask us during the demo.',
        'faq.q6': 'Can I sign up and try it myself?',
        'faq.a6': 'Not yet — there is no public sign-up during the pilot. Request a demo and we’ll show it to you.',

        'cta.title': 'Stop guessing why the numbers moved.',
        'cta.text': 'Request a demo on Telegram. We’ll show you Datamou and talk through the questions your business needs answered.',
        'cta.button': 'Request a demo on Telegram',
        'contact.phone': 'Phone',
        'contact.email': 'Email',

        'footer.rights': 'All rights reserved.',
        'footer.note': 'All figures on this page are examples.',

        'chart.months': 'Jun,Jul,Aug,Sep,Oct,Nov',
        'chart.branches': 'Chilonzor,Yunusobod,Sergeli,Mirzo Ulugbek',
        'chart.products': 'Smartphones,Laptops,Appliances',
        'chart.categories': 'Smartphones,Laptops,Appliances,Accessories',
        'chart.expenses': 'Payroll,Rent,Logistics,Marketing,Other',
        'chart.oos': 'Out of stock'
    },

    uz: {
        'meta.title': 'Datamou — biznes maʼlumotlaringizdan “nega?” deb oʻzbek, rus yoki ingliz tilida soʻrang',
        'meta.description': 'Datamou savdo, xarajat va ombor maʼlumotlarini raqam, grafik va oʻzgarish sababiga aylantiradi — oʻzbek, rus yoki ingliz tilida. Hozir pilot bosqichida.',

        'nav.story': 'Qanday ishlaydi',
        'nav.roles': 'Kim uchun',
        'nav.security': 'Xavfsizlik',
        'nav.faq': 'Savollar',
        'nav.demo': 'Demo soʻrash',

        'hero.eyebrow': 'Oʻzbekistondagi bizneslar uchun tahlil',
        'hero.title': 'Biznesingizga savol bering. Hisobot emas — javob oling.',
        'hero.lead': 'Datamou savdo, xarajat va ombor maʼlumotlarini raqam, grafik va oʻzgarish sababiga aylantiradi — oʻzbek, rus yoki ingliz tilida.',
        'hero.cta': 'Demo soʻrash',
        'hero.secondary': 'Sababni qanday topishini koʻring',
        'hero.note': 'Pilot bosqichi · ochiq roʻyxatdan oʻtish hali yoʻq',

        'scene.caption': 'Namuna: oylik tushum. Tarqoq maʼlumotlar bitta aniq grafikka yigʻiladi.',
        'scene.tag': 'Noy −14%',
        'scene.cap2': 'Namuna: noyabrda filiallar boʻyicha tushum, mln soʻm.',
        'scene.tag2': 'Yunusobod +19%',
        'scene.cap3': 'Namuna: noyabrda toifalar boʻyicha xarajatlar, mln soʻm.',
        'scene.tag3': 'Logistika +19%',
        'scene.cap4': 'Namuna: noyabrda toifalar boʻyicha tushum, mln soʻm.',
        'scene.tag4': 'Smartfonlar 41%',

        'demo.label': 'Namuna',
        'demo.try': 'Savolni tanlang',
        'demo.placeholder': 'Maʼlumotlaringiz haqida soʻrang…',

        'problem.kicker': '01 — Muammo',
        'problem.title': 'Raqamlar beshta joyda. Hisobot bir necha kundan keyin keladi.',
        'problem.text': 'Savdo kassada, xarajatlar buxgalteriyada, qoldiqlar Excelda, toʻlovlar bankda, izohlar esa kimningdir Telegramida. Hammasi birlashtirilguncha harakat qilish vaqti oʻtib ketadi.',
        'problem.todayLabel': 'Bugun',
        'problem.todayTime': 'bir necha kun',
        'problem.tool1': 'Kassa',
        'problem.tool2': 'Buxgalteriya',
        'problem.tool3': 'Excel fayllar',
        'problem.tool4': 'Bank koʻchirmalari',
        'problem.tool5': 'Telegram yozishmalar',
        'problem.step1': 'Buxgalterdan soʻrash',
        'problem.step2': 'Eksportlarni yigʻish',
        'problem.step3': 'Excelda birlashtirish',
        'problem.step4': 'Raqamlarni tekshirish',
        'problem.step5': 'Hisobot',
        'problem.withLabel': 'Datamou bilan',
        'problem.withTime': 'bitta suhbat',
        'problem.with1': 'Savolingiz',
        'problem.with2': 'Javob, grafik va sabab',

        'story.kicker': '02 — Sababni topish',
        'story.title': '“Tushum tushdi”dan aniq sababgacha — toʻrtta savolda.',
        'story.text': 'Namuna: Toshkentda toʻrtta filiali bor elektronika doʻkoni.',
        'story.step': 'Qadam',
        'story.s1Title': 'Tushum 14% kamaydi',
        'story.s1Q': 'Nega bu oyda tushum kamaydi?',
        'story.s1Text': 'Noyabr: 412 mln soʻm — oktabrdan 67 mln soʻm kam.',
        'story.s2Title': 'Pasayishning asosiy qismi bitta filialda',
        'story.s2Q': 'Qaysi filialda?',
        'story.s2Text': 'Chilonzor 61 mln soʻmga kamaydi. Qolgan uchta filial deyarli oʻzgarmadi.',
        'story.s3Title': 'Bitta mahsulot toifasi',
        'story.s3Q': 'Chilonzorda qaysi mahsulotlar?',
        'story.s3Text': 'Smartfonlar 48 mln soʻmga kamaydi. Noutbuk va maishiy texnika biroz oʻzgardi.',
        'story.s4Title': 'Sabab',
        'story.s4Q': 'Smartfonlarga nima boʻldi?',
        'story.s4Text': 'Eng koʻp sotiladigan model Chilonzorda 9–24-noyabr kunlari tugab qolgan. Boshqa filiallarda u bor edi.',
        'story.c1': 'Oylik tushum, mln soʻm',
        'story.c2': 'Filiallar boʻyicha tushum, okt va noy, mln soʻm',
        'story.c3': 'Chilonzor, toifalar boʻyicha, okt va noy, mln soʻm',
        'story.c4': 'Chilonzor, noyabrda kunlik smartfon savdosi, mln soʻm',

        'lang.kicker': '03 — Sizning tilingiz',
        'lang.title': 'Oʻzbek, rus yoki ingliz tilida soʻrang. Javob bir xil.',
        'lang.text': 'Jamoangiz qaysi tilda oʻylasa, shu tilda soʻraydi. Raqamlar va grafik oʻzgarmaydi — faqat soʻzlar oʻzgaradi.',

        'roles.kicker': '04 — Kim uchun',
        'roles.title': 'Savol beradigan har bir kishi uchun bitta vosita.',
        'roles.qLabel': 'Namuna savollar',
        'roles.owner': 'Biznes egasi',
        'roles.finance': 'Moliya',
        'roles.sales': 'Savdo',
        'roles.ownerText': 'Nima oʻzgarganini va nega oʻzgarganini hech kimni kutmasdan biling.',
        'roles.ownerQ1': 'Nega bu oyda tushum kamaydi?',
        'roles.ownerQ2': 'Olti oyda qaysi filial eng tez oʻsdi?',
        'roles.financeText': 'Xarajatlarni savol tugʻilgan zahoti tekshiring.',
        'roles.financeQ1': 'Noyabrdagi xarajatlar toifalar boʻyicha qancha?',
        'roles.financeQ2': 'Oktabrdan beri qaysi xarajatlar eng koʻp oshdi?',
        'roles.salesText': 'Bu hafta qaysi mahsulot va filialga eʼtibor kerakligini biling.',
        'roles.salesQ1': 'Noyabrda qaysi toifa eng koʻp sotildi?',
        'roles.salesQ2': 'Qaysi filial oʻtgan oydan kam smartfon sotdi?',
        'roles.c1': 'Filiallar boʻyicha tushum, mln soʻm',
        'roles.c2': 'Noyabr xarajatlari, mln soʻm',
        'roles.c3': 'Noyabrda toifalar boʻyicha tushum, mln soʻm',

        'calc.kicker': '05 — Kutish narxi',
        'calc.title': 'Hisobotlar bugun sizga qanchaga tushyapti?',
        'calc.text': 'Oʻz raqamlaringizni kiriting. Biz ularni faqat koʻpaytiramiz — tejash haqida hech qanday taxmin yoʻq.',
        'calc.hours': 'Hisobotlarga haftasiga sarflanadigan soat',
        'calc.salary': 'Shu ishni qiladigan xodimning oylik maoshi, soʻm',
        'calc.week': 'Uning haftalik ish soati',
        'calc.result': 'Hisobot ishining yillik narxi',
        'calc.som': 'soʻm',
        'calc.hoursYear': 'soat yiliga',
        'calc.share': 'ish vaqtining ulushi',
        'calc.formula': 'Hisob: maosh × 12 × hisobot soatlari ÷ ish soatlari.',
        'calc.example': 'Namuna qiymatlar — oʻzingiznikiga almashtiring.',

        'sources.kicker': '06 — Maʼlumot manbalari',
        'sources.title': 'Qoʻlingizdagi maʼlumotlardan boshlang.',
        'sources.now': 'Hozir mavjud',
        'sources.excelText': 'Istalgan tizimdan .xlsx yoki .csv eksportlarini yuklang — savdo, xarajat, qoldiq.',
        'sources.pgText': 'Bazangizni toʻgʻridan-toʻgʻri ulang va barcha jadvallar boʻyicha soʻrang.',
        'sources.nextTitle': 'Keyingi navbatda',
        'sources.nextText': 'Yangi manbalarni pilot mijozlarga kerak boʻlgan tartibda qoʻshamiz. Nimadan foydalanishingizni ayting.',
        'sources.n1': 'Buxgalteriya',
        'sources.n2': 'Kassa (POS)',
        'sources.n3': 'CRM',
        'sources.n4': 'Boshqa bazalar',
        'sources.onRequest': 'Soʻrov boʻyicha',

        'security.kicker': '07 — Xavfsizlik',
        'security.title': 'Maʼlumotlaringiz oʻz serveringizda qolishi mumkin.',
        'security.text': 'Maʼlumotni tashqariga chiqara olmaydigan bizneslar uchun Datamou siz boshqaradigan lokal serverda ishlashi mumkin. Qaysi qism qayerda ishlashini demoda batafsil koʻrib chiqamiz.',
        'security.p1Title': 'Lokal server varianti',
        'security.p1Text': 'Datamouʼni ofisingiz yoki maʼlumotlar markazingizdagi serverga oʻrnating.',
        'security.p2Title': 'Faqat oʻqish huquqi',
        'security.p2Text': 'PostgreSQLʼni faqat oʻqish huquqiga ega foydalanuvchi bilan ulang. Datamouga maʼlumotni oʻqish kerak, oʻzgartirish emas.',
        'security.p3Title': 'Nimani berishni oʻzingiz tanlaysiz',
        'security.p3Text': 'Faqat kerakli fayllarni yuklang yoki faqat kerakli jadvallarga ruxsat bering.',
        'security.netLabel': 'Sizning tarmogʻingiz',
        'security.dbLabel': 'Bazangiz va fayllaringiz',
        'security.serverLabel': 'Serveringizdagi Datamou',
        'security.teamLabel': 'Jamoangiz brauzeri',

        'pilot.kicker': '08 — Pilot',
        'pilot.title': 'Birinchi qoʻngʻiroqdan birinchi javoblargacha — uch qadam.',
        'pilot.s1Title': 'Demo',
        'pilot.s1Text': 'Datamouʼni namuna maʼlumotlarda koʻrsatamiz va sizga qanday savollarga javob kerakligini tinglaymiz.',
        'pilot.s2Title': 'Ulash',
        'pilot.s2Text': 'Excel fayllaringiz yoki PostgreSQLʼni ulaymiz — bulutda yoki oʻz serveringizda.',
        'pilot.s3Title': 'Birinchi javoblar',
        'pilot.s3Text': 'Jamoangiz oʻz tilida haqiqiy savollar beradi. Fikringiz asosida Datamouʼni sozlaymiz.',

        'faq.kicker': '09 — Savollar',
        'faq.title': 'Savollar va javoblar',
        'faq.q1': 'Datamou qaysi tillarni tushunadi?',
        'faq.a1': 'Oʻzbek, rus va ingliz tillarini. Qaysi tilda soʻrasangiz, javob ham shu tilda keladi.',
        'faq.q2': 'SQL yoki formulalarni bilish kerakmi?',
        'faq.a2': 'Yoʻq. Savolni hamkasbingizdan soʻragandek yozasiz.',
        'faq.q3': 'Hozir qanday maʼlumotlarni ulash mumkin?',
        'faq.a3': 'Excel va CSV fayllar hamda PostgreSQL bazalari. Yana nimadan foydalanishingizni ayting.',
        'faq.q4': 'Maʼlumotlarim qayerda saqlanadi?',
        'faq.a4': 'Tanlagan variantingizga bogʻliq, jumladan Datamouʼni oʻz serveringizda ishlatish varianti ham bor. Buni demoda koʻrib chiqamiz.',
        'faq.q5': 'Narxi qancha?',
        'faq.a5': 'Narxlar hali eʼlon qilinmagan. Demoda soʻrang.',
        'faq.q6': 'Oʻzim roʻyxatdan oʻtib sinab koʻra olamanmi?',
        'faq.a6': 'Hozircha yoʻq — pilot davrida ochiq roʻyxatdan oʻtish yoʻq. Demo soʻrang, sizga koʻrsatamiz.',

        'cta.title': 'Raqamlar nega oʻzgarganini taxmin qilishni bas qiling.',
        'cta.text': 'Telegramda demo soʻrang. Datamouʼni koʻrsatamiz va biznesingizga qanday savollarga javob kerakligini muhokama qilamiz.',
        'cta.button': 'Telegramda demo soʻrash',
        'contact.phone': 'Telefon',
        'contact.email': 'Email',

        'footer.rights': 'Barcha huquqlar himoyalangan.',
        'footer.note': 'Sahifadagi barcha raqamlar namuna sifatida keltirilgan.',

        'chart.months': 'Iyn,Iyl,Avg,Sen,Okt,Noy',
        'chart.branches': 'Chilonzor,Yunusobod,Sergeli,Mirzo Ulugʻbek',
        'chart.products': 'Smartfonlar,Noutbuklar,Maishiy texnika',
        'chart.categories': 'Smartfonlar,Noutbuklar,Maishiy texnika,Aksessuarlar',
        'chart.expenses': 'Ish haqi,Ijara,Logistika,Marketing,Boshqa',
        'chart.oos': 'Tugab qolgan'
    },

    ru: {
        'meta.title': 'Datamou — спросите свои бизнес-данные «почему?» на узбекском, русском или английском',
        'meta.description': 'Datamou превращает данные о продажах, расходах и остатках в цифру, график и причину изменения — на узбекском, русском или английском. Сейчас в пилоте.',

        'nav.story': 'Как это работает',
        'nav.roles': 'Для кого',
        'nav.security': 'Безопасность',
        'nav.faq': 'Вопросы',
        'nav.demo': 'Запросить демо',

        'hero.eyebrow': 'Аналитика для бизнеса в Узбекистане',
        'hero.title': 'Задайте вопрос своему бизнесу. Получите ответ, а не отчёт.',
        'hero.lead': 'Datamou превращает данные о продажах, расходах и остатках в цифру, график и причину изменения — на узбекском, русском или английском.',
        'hero.cta': 'Запросить демо',
        'hero.secondary': 'Как находится причина',
        'hero.note': 'Этап пилота · открытой регистрации пока нет',

        'scene.caption': 'Пример: выручка по месяцам. Разрозненные данные собираются в один понятный график.',
        'scene.tag': 'Ноя −14%',
        'scene.cap2': 'Пример: выручка по филиалам за ноябрь, млн сум.',
        'scene.tag2': 'Юнусабад +19%',
        'scene.cap3': 'Пример: расходы по категориям за ноябрь, млн сум.',
        'scene.tag3': 'Логистика +19%',
        'scene.cap4': 'Пример: выручка по категориям за ноябрь, млн сум.',
        'scene.tag4': 'Смартфоны 41%',

        'demo.label': 'Пример',
        'demo.try': 'Выберите вопрос',
        'demo.placeholder': 'Спросите о своих данных…',

        'problem.kicker': '01 — Проблема',
        'problem.title': 'Цифры живут в пяти местах. Отчёт приходит через несколько дней.',
        'problem.text': 'Продажи — в кассе, расходы — в бухгалтерии, остатки — в Excel, платежи — в банке, а пояснения — в чьём-то Telegram. Пока всё сведут вместе, момент для решения уже упущен.',
        'problem.todayLabel': 'Сейчас',
        'problem.todayTime': 'несколько дней',
        'problem.tool1': 'Касса',
        'problem.tool2': 'Бухгалтерия',
        'problem.tool3': 'Файлы Excel',
        'problem.tool4': 'Банковские выписки',
        'problem.tool5': 'Переписка в Telegram',
        'problem.step1': 'Спросить бухгалтера',
        'problem.step2': 'Собрать выгрузки',
        'problem.step3': 'Свести в Excel',
        'problem.step4': 'Проверить цифры',
        'problem.step5': 'Отчёт',
        'problem.withLabel': 'С Datamou',
        'problem.withTime': 'один разговор',
        'problem.with1': 'Ваш вопрос',
        'problem.with2': 'Ответ, график и причина',

        'story.kicker': '02 — Поиск причины',
        'story.title': 'От «выручка упала» до точной причины — за четыре вопроса.',
        'story.text': 'Пример: магазин электроники с четырьмя филиалами в Ташкенте.',
        'story.step': 'Шаг',
        'story.s1Title': 'Выручка упала на 14%',
        'story.s1Q': 'Почему в этом месяце упала выручка?',
        'story.s1Text': 'Ноябрь: 412 млн сум — на 67 млн меньше, чем в октябре.',
        'story.s2Title': 'Почти всё падение — в одном филиале',
        'story.s2Q': 'В каком филиале?',
        'story.s2Text': 'Чиланзар потерял 61 млн сум. Остальные три филиала почти не изменились.',
        'story.s3Title': 'Одна товарная категория',
        'story.s3Q': 'Какие товары в Чиланзаре?',
        'story.s3Text': 'Смартфоны упали на 48 млн сум. Ноутбуки и бытовая техника изменились немного.',
        'story.s4Title': 'Причина',
        'story.s4Q': 'Что случилось со смартфонами?',
        'story.s4Text': 'Самая продаваемая модель закончилась в Чиланзаре с 9 по 24 ноября. В других филиалах она была.',
        'story.c1': 'Выручка по месяцам, млн сум',
        'story.c2': 'Выручка по филиалам, окт и ноя, млн сум',
        'story.c3': 'Чиланзар по категориям, окт и ноя, млн сум',
        'story.c4': 'Чиланзар, продажи смартфонов по дням в ноябре, млн сум',

        'lang.kicker': '03 — Ваш язык',
        'lang.title': 'Спрашивайте на узбекском, русском или английском. Ответ тот же.',
        'lang.text': 'Команда спрашивает на том языке, на котором думает. Цифры и график не меняются — меняются только слова.',

        'roles.kicker': '04 — Для кого',
        'roles.title': 'Один инструмент для всех, кто задаёт вопросы.',
        'roles.qLabel': 'Примеры вопросов',
        'roles.owner': 'Владелец',
        'roles.finance': 'Финансы',
        'roles.sales': 'Продажи',
        'roles.ownerText': 'Узнавайте, что изменилось и почему, не дожидаясь никого.',
        'roles.ownerQ1': 'Почему в этом месяце упала выручка?',
        'roles.ownerQ2': 'Какой филиал рос быстрее всех за полгода?',
        'roles.financeText': 'Проверяйте расходы в тот момент, когда возник вопрос.',
        'roles.financeQ1': 'Какие были расходы в ноябре по категориям?',
        'roles.financeQ2': 'Какие расходы выросли сильнее всего с октября?',
        'roles.salesText': 'Знайте, каким товарам и филиалам нужно внимание на этой неделе.',
        'roles.salesQ1': 'Какая категория продавалась лучше всего в ноябре?',
        'roles.salesQ2': 'Какой филиал продал меньше смартфонов, чем в прошлом месяце?',
        'roles.c1': 'Выручка по филиалам, млн сум',
        'roles.c2': 'Расходы за ноябрь, млн сум',
        'roles.c3': 'Выручка по категориям за ноябрь, млн сум',

        'calc.kicker': '05 — Цена ожидания',
        'calc.title': 'Сколько вам сейчас стоят отчёты?',
        'calc.text': 'Введите свои цифры. Мы только перемножаем их — никаких допущений об экономии.',
        'calc.hours': 'Часов в неделю на отчёты',
        'calc.salary': 'Месячная зарплата сотрудника, который их делает, сум',
        'calc.week': 'Его рабочих часов в неделю',
        'calc.result': 'Стоимость работы над отчётами в год',
        'calc.som': 'сум',
        'calc.hoursYear': 'часов в год',
        'calc.share': 'рабочего времени',
        'calc.formula': 'Расчёт: зарплата × 12 × часы на отчёты ÷ рабочие часы.',
        'calc.example': 'Примерные значения — замените на свои.',

        'sources.kicker': '06 — Источники данных',
        'sources.title': 'Начните с данных, которые у вас уже есть.',
        'sources.now': 'Доступно сейчас',
        'sources.excelText': 'Загружайте выгрузки .xlsx или .csv из любой системы — продажи, расходы, остатки.',
        'sources.pgText': 'Подключите базу напрямую и задавайте вопросы по всем её таблицам.',
        'sources.nextTitle': 'Что дальше',
        'sources.nextText': 'Новые источники добавляем в том порядке, в котором они нужны пилотным клиентам. Расскажите, чем пользуетесь вы.',
        'sources.n1': 'Бухгалтерия',
        'sources.n2': 'Касса (POS)',
        'sources.n3': 'CRM',
        'sources.n4': 'Другие базы',
        'sources.onRequest': 'По запросу',

        'security.kicker': '07 — Безопасность',
        'security.title': 'Ваши данные могут оставаться на вашем сервере.',
        'security.text': 'Для компаний, которые не могут передавать данные наружу, Datamou может работать на локальном сервере под вашим контролем. На демо подробно разберём, где работает каждая часть.',
        'security.p1Title': 'Вариант с локальным сервером',
        'security.p1Text': 'Установите Datamou на сервер в вашем офисе или дата-центре.',
        'security.p2Title': 'Доступ только на чтение',
        'security.p2Text': 'Подключайте PostgreSQL пользователем с правами только на чтение. Datamou нужно читать данные, а не менять их.',
        'security.p3Title': 'Вы решаете, чем делиться',
        'security.p3Text': 'Загружайте только нужные файлы или открывайте доступ только к нужным таблицам.',
        'security.netLabel': 'Ваша сеть',
        'security.dbLabel': 'Ваша база и файлы',
        'security.serverLabel': 'Datamou на вашем сервере',
        'security.teamLabel': 'Браузер вашей команды',

        'pilot.kicker': '08 — Пилот',
        'pilot.title': 'От первого звонка до первых ответов — три шага.',
        'pilot.s1Title': 'Демо',
        'pilot.s1Text': 'Показываем Datamou на примере данных и слушаем, на какие вопросы вам нужны ответы.',
        'pilot.s2Title': 'Подключение',
        'pilot.s2Text': 'Подключаем ваши файлы Excel или PostgreSQL — в облаке или на вашем сервере.',
        'pilot.s3Title': 'Первые ответы',
        'pilot.s3Text': 'Ваша команда задаёт реальные вопросы на своём языке. Мы настраиваем Datamou по вашим отзывам.',

        'faq.kicker': '09 — Вопросы',
        'faq.title': 'Вопросы и ответы',
        'faq.q1': 'Какие языки понимает Datamou?',
        'faq.a1': 'Узбекский, русский и английский. На каком языке спросите — на том и придёт ответ.',
        'faq.q2': 'Нужно ли знать SQL или формулы?',
        'faq.a2': 'Нет. Вы пишете вопрос так, как спросили бы коллегу.',
        'faq.q3': 'Какие данные можно подключить сейчас?',
        'faq.a3': 'Файлы Excel и CSV, а также базы PostgreSQL. Расскажите, чем ещё вы пользуетесь.',
        'faq.q4': 'Где хранятся мои данные?',
        'faq.a4': 'Зависит от выбранного варианта, в том числе можно запустить Datamou на вашем сервере. Разберём это на демо.',
        'faq.q5': 'Сколько это стоит?',
        'faq.a5': 'Цены пока не опубликованы. Спросите на демо.',
        'faq.q6': 'Можно зарегистрироваться и попробовать самому?',
        'faq.a6': 'Пока нет — во время пилота открытой регистрации нет. Запросите демо, и мы всё покажем.',

        'cta.title': 'Хватит гадать, почему изменились цифры.',
        'cta.text': 'Запросите демо в Telegram. Покажем Datamou и обсудим, на какие вопросы нужны ответы вашему бизнесу.',
        'cta.button': 'Запросить демо в Telegram',
        'contact.phone': 'Телефон',
        'contact.email': 'Эл. почта',

        'footer.rights': 'Все права защищены.',
        'footer.note': 'Все цифры на этой странице — примеры.',

        'chart.months': 'Июн,Июл,Авг,Сен,Окт,Ноя',
        'chart.branches': 'Чиланзар,Юнусабад,Сергели,Мирзо-Улугбек',
        'chart.products': 'Смартфоны,Ноутбуки,Бытовая техника',
        'chart.categories': 'Смартфоны,Ноутбуки,Бытовая техника,Аксессуары',
        'chart.expenses': 'Зарплата,Аренда,Логистика,Маркетинг,Прочее',
        'chart.oos': 'Нет в наличии'
    }
};

let currentLang = 'en';

function t(key, lang) {
    const dict = translations[lang || currentLang] || translations.en;
    return dict[key] != null ? dict[key] : translations.en[key];
}

function list(key, lang) {
    return t(key, lang).split(',');
}

/* ------------------------------------------------------------------ */
/* Example data (one fictional retailer, used everywhere on the page)  */
/* ------------------------------------------------------------------ */

const DATA = {
    months: [455, 470, 462, 481, 479, 412],
    branchLines: [
        [160, 164, 158, 170, 168, 107],
        [108, 112, 116, 121, 132, 129],
        [104, 108, 104, 104, 97, 95],
        [83, 86, 84, 86, 82, 81]
    ],
    branchOct: [168, 132, 97, 82],
    branchNov: [107, 129, 95, 81],
    productOct: [92, 41, 35],
    productNov: [44, 33, 30],
    categories: [168, 104, 86, 54],
    expenses: [121, 62, 38, 24, 21],
    daily: Array.from({ length: 30 }, (_, i) => {
        const d = i + 1;
        return d >= 9 && d <= 24 ? 0.12 + ((d * 7) % 3) * 0.05 : 2.8 + ((d * 13) % 5) * 0.06;
    })
};

const SPECS = {
    months: lang => ({ type: 'bars', labels: list('chart.months', lang), values: DATA.months, focus: 5, show: [4, 5] }),
    branchLines: (lang, focus) => ({ type: 'line', labels: list('chart.months', lang), names: list('chart.branches', lang), series: DATA.branchLines, focus }),
    branches: lang => {
        const m = list('chart.months', lang);
        return { type: 'grouped', labels: list('chart.branches', lang), a: DATA.branchOct, b: DATA.branchNov, legend: [m[4], m[5]], focus: 0 };
    },
    products: lang => {
        const m = list('chart.months', lang);
        return { type: 'grouped', labels: list('chart.products', lang), a: DATA.productOct, b: DATA.productNov, legend: [m[4], m[5]], focus: 0 };
    },
    daily: lang => ({ type: 'daily', values: DATA.daily, band: [9, 24], bandLabel: t('chart.oos', lang) }),
    expenses: (lang, focus) => ({ type: 'hbar', labels: list('chart.expenses', lang), values: DATA.expenses, focus }),
    categories: (lang, focus) => ({ type: 'hbar', labels: list('chart.categories', lang), values: DATA.categories, focus })
};

/* ------------------------------------------------------------------ */
/* SVG charts                                                          */
/* ------------------------------------------------------------------ */

function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function r1(n) {
    return Math.round(n * 10) / 10;
}

// Tick label that wraps onto two lines when it is long (e.g. "Mirzo Ulugʻbek").
function tickText(label, x, y, focus) {
    const cls = `tick${focus ? ' focus' : ''}`;
    const words = String(label).split(/[\s-]+/);
    if (label.length <= 10 || words.length < 2) return `<text class="${cls}" x="${r1(x)}" y="${y}">${esc(label)}</text>`;
    const mid = Math.ceil(words.length / 2);
    return `<text class="${cls}" x="${r1(x)}" y="${y}"><tspan x="${r1(x)}">${esc(words.slice(0, mid).join(' '))}</tspan><tspan x="${r1(x)}" dy="1.2em">${esc(words.slice(mid).join(' '))}</tspan></text>`;
}

function chartSVG(spec, aria) {
    const W = 360;
    let H = 200;
    let body = '';
    const padX = 6;
    const top = 24;
    const bottom = 26;

    if (spec.type === 'bars' || spec.type === 'grouped' || spec.type === 'daily') {
        if (spec.type === 'grouped') H = 214;
        const ih = H - top - bottom - (spec.type === 'grouped' ? 14 : 0);
        const base = top + ih;
        body += `<line class="axis" x1="0" y1="${base}" x2="${W}" y2="${base}"/>`;

        if (spec.type === 'bars') {
            const n = spec.values.length;
            const max = Math.max(...spec.values) * 1.1;
            const step = (W - padX * 2) / n;
            const bw = step * 0.6;
            spec.values.forEach((v, i) => {
                const h = (v / max) * ih;
                const x = padX + i * step + (step - bw) / 2;
                const cx = x + bw / 2;
                const f = i === spec.focus ? ' focus' : '';
                body += `<rect class="bar${f}" x="${r1(x)}" y="${r1(base - h)}" width="${r1(bw)}" height="${r1(h)}" rx="3" style="--i:${i}"/>`;
                if (spec.show && spec.show.includes(i)) body += `<text class="val${f}" x="${r1(cx)}" y="${r1(base - h - 7)}">${v}</text>`;
                body += `<text class="tick${f}" x="${r1(cx)}" y="${H - 8}">${esc(spec.labels[i])}</text>`;
            });
        }

        if (spec.type === 'grouped') {
            const n = spec.labels.length;
            const max = Math.max(...spec.a, ...spec.b) * 1.12;
            const step = (W - padX * 2) / n;
            const bw = Math.min(26, step * 0.3);
            spec.a.forEach((va, i) => {
                const vb = spec.b[i];
                const cx = padX + i * step + step / 2;
                const ha = (va / max) * ih;
                const hb = (vb / max) * ih;
                const f = i === spec.focus;
                body += `<rect class="bar prev" x="${r1(cx - bw - 2)}" y="${r1(base - ha)}" width="${r1(bw)}" height="${r1(ha)}" rx="3" style="--i:${i * 2}"/>`;
                body += `<rect class="bar${f ? ' focus' : ' curr'}" x="${r1(cx + 2)}" y="${r1(base - hb)}" width="${r1(bw)}" height="${r1(hb)}" rx="3" style="--i:${i * 2 + 1}"/>`;
                if (f) {
                    body += `<text class="val" x="${r1(cx - bw / 2 - 2)}" y="${r1(base - ha - 7)}">${va}</text>`;
                    body += `<text class="val focus" x="${r1(cx + bw / 2 + 2)}" y="${r1(base - hb - 7)}">${vb}</text>`;
                }
                body += tickText(spec.labels[i], cx, base + 18, f);
            });
            body += `<rect class="key prev" x="${W - 112}" y="2" width="10" height="10" rx="2"/><text class="legend" x="${W - 97}" y="11">${esc(spec.legend[0])}</text>`;
            body += `<rect class="key focus" x="${W - 58}" y="2" width="10" height="10" rx="2"/><text class="legend" x="${W - 43}" y="11">${esc(spec.legend[1])}</text>`;
        }

        if (spec.type === 'daily') {
            const n = spec.values.length;
            const max = Math.max(...spec.values) * 1.25;
            const step = (W - padX * 2) / n;
            const bw = step * 0.64;
            const bx0 = padX + (spec.band[0] - 1) * step;
            const bx1 = padX + spec.band[1] * step;
            body += `<rect class="band" x="${r1(bx0)}" y="${top - 6}" width="${r1(bx1 - bx0)}" height="${ih + 6}"/>`;
            body += `<text class="band-label" x="${r1((bx0 + bx1) / 2)}" y="${top + 10}">${esc(spec.bandLabel)}</text>`;
            spec.values.forEach((v, i) => {
                const d = i + 1;
                const h = Math.max(1.5, (v / max) * ih);
                const x = padX + i * step + (step - bw) / 2;
                const inBand = d >= spec.band[0] && d <= spec.band[1];
                body += `<rect class="bar${inBand ? ' focus' : ''}" x="${r1(x)}" y="${r1(base - h)}" width="${r1(bw)}" height="${r1(h)}" rx="1.5" style="--i:${i}"/>`;
                if ([1, spec.band[0], spec.band[1], n].includes(d)) body += `<text class="tick${inBand ? ' focus' : ''}" x="${r1(x + bw / 2)}" y="${H - 8}">${d}</text>`;
            });
        }
    }

    if (spec.type === 'line') {
        const ih = H - top - bottom;
        const base = top + ih;
        const all = spec.series.flat();
        const min = Math.min(...all) * 0.85;
        const max = Math.max(...all) * 1.05;
        const n = spec.labels.length;
        const left = 12;
        const right = 108;
        const step = (W - left - right) / (n - 1);
        const y = v => base - ((v - min) / (max - min)) * ih;
        body += `<line class="axis" x1="0" y1="${base}" x2="${W}" y2="${base}"/>`;
        spec.series.forEach((s, si) => {
            const f = si === spec.focus;
            const d = s.map((v, i) => `${i ? 'L' : 'M'}${r1(left + i * step)} ${r1(y(v))}`).join(' ');
            body += `<path class="line${f ? ' focus' : ''}" d="${d}" pathLength="1" style="--i:${si}"/>`;
            const lx = left + (n - 1) * step;
            const ly = y(s[n - 1]);
            body += `<circle class="dot${f ? ' focus' : ''}" cx="${r1(lx)}" cy="${r1(ly)}" r="${f ? 3.5 : 2.5}"/>`;
            body += `<text class="series${f ? ' focus' : ''}" x="${r1(lx + 8)}" y="${r1(ly + 4)}">${esc(spec.names[si])}</text>`;
        });
        spec.labels.forEach((l, i) => {
            body += `<text class="tick" x="${r1(left + i * step)}" y="${H - 8}">${esc(l)}</text>`;
        });
    }

    if (spec.type === 'hbar') {
        const n = spec.values.length;
        const rowH = 30;
        H = n * rowH + 4;
        const labelW = 124;
        const max = Math.max(...spec.values);
        const avail = W - labelW - 44;
        spec.values.forEach((v, i) => {
            const yy = i * rowH + 4;
            const w = (v / max) * avail;
            const f = i === spec.focus ? ' focus' : '';
            body += `<text class="row-label${f}" x="0" y="${yy + 15}">${esc(spec.labels[i])}</text>`;
            body += `<rect class="hbar${f}" x="${labelW}" y="${yy + 4}" width="${r1(w)}" height="16" rx="3" style="--i:${i}"/>`;
            body += `<text class="row-val${f}" x="${r1(labelW + w + 8)}" y="${yy + 16}">${v}</text>`;
        });
    }

    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria || '')}">${body}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Live demo in the hero                                               */
/* ------------------------------------------------------------------ */

const DEMO = [
    {
        lang: 'uz',
        q: 'Nega bu oyda tushum kamaydi?',
        lead: 'Noyabrda tushum <b>412 mln soʻm</b> — oktabrdan 67 mln soʻm (14%) kam.',
        reason: '<b>Sabab:</b> Chilonzorda eng koʻp sotiladigan smartfon 9–24-noyabr kunlari tugab qolgan.',
        caption: 'Oylik tushum, mln soʻm',
        spec: () => SPECS.months('uz'),
        scene: { values: DATA.months, focus: 5, tagKey: 'scene.tag', capKey: 'scene.caption' }
    },
    {
        lang: 'ru',
        q: 'Как менялась выручка филиалов за полгода?',
        lead: 'Быстрее всех растёт Юнусабад: со 108 до <b>129 млн сум</b> (+19%).',
        reason: '<b>Почему упал Чиланзар:</b> в ноябре там закончилась самая продаваемая модель смартфона.',
        caption: 'Выручка по филиалам, млн сум',
        spec: () => SPECS.branchLines('ru', 1),
        scene: { values: DATA.branchNov, focus: 1, tagKey: 'scene.tag2', capKey: 'scene.cap2' }
    },
    {
        lang: 'en',
        q: 'What did we spend in November?',
        lead: 'November expenses: <b>266 mln soʻm</b>. Payroll and rent make up 69%.',
        reason: '<b>What changed:</b> logistics rose 19% from October, from 32 to 38 mln soʻm.',
        caption: 'Expenses by category, mln soʻm',
        spec: () => SPECS.expenses('en', 2),
        scene: { values: DATA.expenses, focus: 2, tagKey: 'scene.tag3', capKey: 'scene.cap3' }
    },
    {
        lang: 'uz',
        q: 'Noyabrda qaysi toifa eng koʻp sotildi?',
        lead: 'Smartfonlar — <b>168 mln soʻm</b>, noyabr tushumining 41%.',
        reason: '<b>Eʼtibor bering:</b> Chilonzorda smartfon savdosi 48 mln soʻmga kamaygan — model tugab qolgan.',
        caption: 'Toifalar boʻyicha tushum, mln soʻm',
        spec: () => SPECS.categories('uz', 0),
        scene: { values: DATA.categories, focus: 0, tagKey: 'scene.tag4', capKey: 'scene.cap4' }
    }
];

// The 3D chart beside the demo re-forms into each answer's numbers.
// Its caption and tag are translation keys, so they follow the site language
// (EN / UZ / RU), not the language the example question happens to be in.
function showInScene(ex) {
    const host = document.getElementById('scene');
    if (!host || !ex.scene) return;
    host.sceneData = { ...ex.scene };
    host.dispatchEvent(new CustomEvent('scene:data'));
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(res => setTimeout(res, ms));

function initDemo() {
    const root = document.getElementById('demo');
    if (!root) return;
    const chips = [...root.querySelectorAll('.chip')];
    const thread = root.querySelector('.demo-thread');
    const input = root.querySelector('.demo-input-text');
    let run = 0;
    let auto = !reduceMotion;
    let visible = false;
    let current = 0;

    function answerHTML(ex) {
        return `<div class="msg-user" lang="${ex.lang}">${esc(ex.q)}</div>
            <div class="msg-ai" lang="${ex.lang}">
                <p class="ai-lead">${ex.lead}</p>
                <div class="ai-chart"><p class="chart-caption">${esc(ex.caption)}</p>${chartSVG(ex.spec(), ex.caption)}</div>
                <p class="ai-reason">${ex.reason}</p>
            </div>`;
    }

    async function play(i) {
        const id = ++run;
        current = i;
        const ex = DEMO[i];
        root.dataset.playing = String(i);
        chips.forEach((c, ci) => c.setAttribute('aria-pressed', String(ci === i)));

        if (reduceMotion) {
            thread.innerHTML = answerHTML(ex);
            root.dataset.state = 'answered';
            return;
        }

        root.dataset.state = 'typing';
        thread.innerHTML = '';
        input.textContent = '';
        input.classList.add('is-typing');
        for (const ch of ex.q) {
            if (id !== run) return;
            input.textContent += ch;
            await wait(28);
        }
        await wait(260);
        if (id !== run) return;
        input.textContent = '';
        input.classList.remove('is-typing');
        thread.innerHTML = `<div class="msg-user" lang="${ex.lang}">${esc(ex.q)}</div><div class="msg-ai thinking" aria-hidden="true"><span></span><span></span><span></span></div>`;
        root.dataset.state = 'thinking';
        showInScene(ex);
        await wait(750);
        if (id !== run) return;
        thread.innerHTML = answerHTML(ex);
        root.dataset.state = 'answered';
    }

    async function loop() {
        while (auto) {
            const id = run;
            await wait(7000);
            if (!auto || id !== run) return;
            if (!visible || document.hidden) continue;
            play((current + 1) % DEMO.length);
        }
    }

    // Keep the panel the same height whichever answer is showing, so the page below never jumps.
    let measuredWidth = 0;
    function lockHeight() {
        const width = thread.clientWidth;
        if (!width || width === measuredWidth) return;
        measuredWidth = width;
        const probe = thread.cloneNode(false);
        probe.style.cssText = `position:fixed;left:-10000px;top:0;visibility:hidden;opacity:0;pointer-events:none;z-index:-1;width:${width}px;min-height:0`;
        probe.setAttribute('aria-hidden', 'true');
        root.appendChild(probe);
        let max = 0;
        DEMO.forEach(ex => {
            probe.innerHTML = answerHTML(ex);
            max = Math.max(max, probe.offsetHeight);
        });
        probe.remove();
        thread.style.minHeight = `${Math.ceil(max)}px`;
    }
    lockHeight();
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(lockHeight, 150);
    });
    if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(() => {
            measuredWidth = 0;
            lockHeight();
        });

    let started = false;

    chips.forEach((chip, i) =>
        chip.addEventListener('click', () => {
            // A tap also scrolls the panel into view; don't let autoplay override it.
            started = true;
            auto = false;
            play(i);
        })
    );

    const io = new IntersectionObserver(entries => {
        visible = entries.some(e => e.isIntersecting);
        if (visible && !started) {
            started = true;
            play(0).then(() => {
                if (auto) loop();
            });
        }
    });
    io.observe(root);
}

/* ------------------------------------------------------------------ */
/* Pinned "why" story                                                  */
/* ------------------------------------------------------------------ */

let storyStep = 1;

function storySpec(step) {
    return [SPECS.months, SPECS.branches, SPECS.products, SPECS.daily][step - 1](currentLang);
}

function renderStory(force) {
    const panel = document.getElementById('storyPanel');
    if (!panel) return;
    const step = storyStep;
    if (!force && panel.dataset.step === String(step)) return;
    panel.dataset.step = String(step);
    panel.querySelector('.story-count').textContent = `${t('story.step')} ${step} / 4`;
    panel.querySelector('.story-q').textContent = t(`story.s${step}Q`);
    panel.querySelector('.chart-caption').textContent = t(`story.c${step}`);
    panel.querySelector('.story-chart').innerHTML = chartSVG(storySpec(step), t(`story.c${step}`));
    panel.querySelectorAll('.story-dots span').forEach((d, i) => d.classList.toggle('on', i < step));
    document.querySelectorAll('.story-step').forEach((s, i) => s.classList.toggle('is-active', i + 1 === step));
}

function initStory() {
    const steps = [...document.querySelectorAll('.story-step')];
    if (!steps.length) return;
    let ticking = false;
    function update() {
        ticking = false;
        const line = window.innerHeight * (window.innerWidth <= 900 ? 0.72 : 0.55);
        let active = 1;
        steps.forEach((s, i) => {
            if (s.getBoundingClientRect().top < line) active = i + 1;
        });
        if (active !== storyStep) {
            storyStep = active;
            renderStory();
        }
    }
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
}

/* ------------------------------------------------------------------ */
/* Same question in three languages                                    */
/* ------------------------------------------------------------------ */

function initLangShow() {
    const root = document.getElementById('langShow');
    if (!root) return;
    const tabs = [...root.querySelectorAll('.ls-tab')];
    const variants = [...root.querySelectorAll('.ls-variant')];
    const chartBox = root.querySelector('.ls-chart');
    const caption = root.querySelector('.ls-caption');
    const order = tabs.map(tb => tb.dataset.variant);
    let idx = 0;
    let visible = false;
    let auto = !reduceMotion;

    function show(i) {
        idx = i;
        const lang = order[i];
        tabs.forEach((tb, ti) => tb.setAttribute('aria-selected', String(ti === i)));
        variants.forEach(v => v.classList.toggle('is-active', v.dataset.variant === lang));
        root.dataset.active = lang;
        const cap = { uz: 'Oylik tushum, mln soʻm', ru: 'Выручка по месяцам, млн сум', en: 'Revenue by month, mln soʻm' }[lang];
        caption.textContent = cap;
        chartBox.innerHTML = chartSVG(SPECS.months(lang), cap);
    }

    tabs.forEach((tb, i) =>
        tb.addEventListener('click', () => {
            auto = false;
            show(i);
        })
    );
    new IntersectionObserver(es => {
        visible = es.some(e => e.isIntersecting);
    }).observe(root);
    setInterval(() => {
        if (auto && visible && !document.hidden) show((idx + 1) % order.length);
    }, 3600);
    show(0);
}

/* ------------------------------------------------------------------ */
/* Role tabs                                                           */
/* ------------------------------------------------------------------ */

function renderRoleCharts() {
    const specs = { owner: SPECS.branchLines(currentLang, 1), finance: SPECS.expenses(currentLang, 2), sales: SPECS.categories(currentLang, 0) };
    const caps = { owner: 'roles.c1', finance: 'roles.c2', sales: 'roles.c3' };
    document.querySelectorAll('.role-panel').forEach(p => {
        const key = p.dataset.role;
        const box = p.querySelector('.role-chart');
        if (box) box.innerHTML = chartSVG(specs[key], t(caps[key]));
    });
}

function initRoles() {
    const tabs = [...document.querySelectorAll('.role-tab')];
    const panels = [...document.querySelectorAll('.role-panel')];
    if (!tabs.length) return;
    function select(i, focus) {
        tabs.forEach((tb, ti) => {
            tb.setAttribute('aria-selected', String(ti === i));
            tb.tabIndex = ti === i ? 0 : -1;
        });
        panels.forEach((p, pi) => (p.hidden = pi !== i));
        if (focus) tabs[i].focus();
        // Restart the chart animation of the panel that just opened.
        const box = panels[i].querySelector('.role-chart');
        if (box) box.innerHTML = box.innerHTML;
    }
    tabs.forEach((tb, i) => {
        tb.addEventListener('click', () => select(i));
        tb.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
            if (e.key === 'ArrowLeft') select((i + tabs.length - 1) % tabs.length, true);
        });
    });
    renderRoleCharts();
    select(0);
}

/* ------------------------------------------------------------------ */
/* Cost calculator — uses only the visitor's inputs                    */
/* ------------------------------------------------------------------ */

function fmtNum(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function parseNum(v) {
    const n = parseFloat(String(v).replace(/[\s ,]/g, ''));
    return Number.isFinite(n) && n >= 0 ? n : NaN;
}

function updateCalc() {
    const form = document.getElementById('calc');
    if (!form) return;
    const hours = parseNum(form.hours.value);
    const salary = parseNum(form.salary.value);
    const week = parseNum(form.week.value);
    const out = form.querySelector('.calc-total');
    const hy = form.querySelector('.calc-hours-year');
    const share = form.querySelector('.calc-share');
    const bar = form.querySelector('.calc-bar span');
    const ok = !isNaN(hours) && !isNaN(salary) && week > 0;
    if (!ok) {
        out.textContent = '—';
        hy.textContent = '—';
        share.textContent = '—';
        bar.style.width = '0';
        return;
    }
    const ratio = hours / week;
    out.textContent = `${fmtNum(salary * 12 * ratio)} ${t('calc.som')}`;
    hy.textContent = fmtNum(hours * 52);
    share.textContent = `${Math.round(ratio * 100)}%`;
    bar.style.width = `${Math.min(100, ratio * 100)}%`;
}

function initCalc() {
    const form = document.getElementById('calc');
    if (!form) return;
    form.addEventListener('input', updateCalc);
    form.addEventListener('submit', e => e.preventDefault());
    form.salary.addEventListener('blur', () => {
        const n = parseNum(form.salary.value);
        if (!isNaN(n)) form.salary.value = fmtNum(n);
    });
    updateCalc();
}

/* ------------------------------------------------------------------ */
/* Mobile: bottom "Request a demo" dock once the hero button is gone   */
/* ------------------------------------------------------------------ */

function initDock() {
    const dock = document.getElementById('dock');
    const hero = document.querySelector('.hero-actions');
    const contact = document.getElementById('contact');
    if (!dock || !hero || !contact) return;
    let heroVisible = true;
    let contactVisible = false;
    const update = () => {
        const show = !heroVisible && !contactVisible && hero.getBoundingClientRect().top < 0;
        dock.classList.toggle('is-shown', show);
        dock.inert = !show;
    };
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.target === hero) heroVisible = e.isIntersecting;
            else contactVisible = e.isIntersecting;
        });
        update();
    });
    io.observe(hero);
    io.observe(contact);
}

/* ------------------------------------------------------------------ */
/* Language switch                                                     */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'datamou-lang';

function applyLanguage(lang, save) {
    if (!translations[lang]) return;
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = t(el.getAttribute('data-i18n'));
        if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));

    renderStory(true);
    renderRoleCharts();
    updateCalc();

    if (save) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            // Storage blocked: the choice still applies to this visit.
        }
    }
}

/* ------------------------------------------------------------------ */
/* 3D hero scene: lazy, optional, with a static fallback               */
/* ------------------------------------------------------------------ */

function hasWebGL() {
    try {
        const c = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (e) {
        return false;
    }
}

function initScene() {
    const host = document.getElementById('scene');
    if (!host) return;
    const conn = navigator.connection;
    const slowNet = !!(conn && (conn.saveData || /2g/.test(conn.effectiveType || '')));
    const weak = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
    const reason = reduceMotion ? 'reduced-motion' : slowNet ? 'save-data' : weak ? 'weak-device' : !hasWebGL() ? 'no-webgl' : '';
    if (reason) {
        host.dataset.scene = 'static';
        host.dataset.reason = reason;
        return;
    }
    const lite = window.matchMedia('(max-width: 720px), (pointer: coarse)').matches;

    const load = () => {
        host.dataset.scene = 'loading';
        import('./scene.js?v=4')
            .then(m => m.startScene(host, { lite, translate: key => t(key) }))
            .catch(() => {
                host.dataset.scene = 'static';
                host.dataset.reason = 'error';
            });
    };
    const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 1200 }) : setTimeout(load, 200));
    const io = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        io.disconnect();
        if (document.readyState === 'complete') whenIdle();
        else window.addEventListener('load', whenIdle, { once: true });
    }, { rootMargin: '200px' });
    io.observe(host);
}

/* ------------------------------------------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
    let saved = null;
    try {
        saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
        saved = null;
    }
    if (saved && saved !== 'en' && translations[saved]) currentLang = saved;

    initRoles();
    initCalc();
    initStory();
    if (currentLang !== 'en') applyLanguage(currentLang, false);
    else renderStory(true);
    initLangShow();
    initDemo();
    initDock();
    initScene();

    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => applyLanguage(b.dataset.lang, true)));
});
