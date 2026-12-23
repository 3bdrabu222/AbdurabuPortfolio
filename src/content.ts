export type Language = 'en' | 'ar';
export type CaseId = 'orders' | 'accidents' | 'movies' | 'tv';

export const profile = {
  email: 'alshrafi1999@gmail.com',
  phone: '+966 55 244 5377',
  whatsapp: '966552445377',
  github: 'https://github.com/3bdrabu222',
  linkedin: 'https://www.linkedin.com/in/abdurabu-saleh-ba7a7531a',
  cv: '/Abdurabu_Saleh_Ali_CV.pdf',
};

interface Case {
  id: CaseId;
  finding: string;
  context: string;
  tools: string;
  chart: string;
  chart2?: string;
  facts: { value: string; label: string }[];
  notes: { title: string; text: string }[];
  link?: { label: string; href: string };
}

interface Project {
  /** Also the anchor and the prefix of its pictures in public/work. */
  id: string;
  kind: string;
  name: string;
  text: string;
  points: string[];
  tools: string;
  caption: string;
  /** One description per picture, in file order. */
  shots: string[];
  live?: string;
  code?: string;
}

interface Certificate {
  /** Prefix of its pictures in public/certificates. */
  id: string;
  /** Height of the pictures, which are 1300 px wide. */
  height: number;
  name: string;
  issuer: string;
  when: string;
  text: string;
  shots: string[];
  verify?: string;
}

const en = {
  meta: {
    title: 'Abdurabu Saleh, Data Analyst in Riyadh',
    description:
      'Data analyst in Riyadh working with Power BI, SQL and Python. Case studies on real datasets, plus a live dashboard and SQL console you can use in the browser.',
  },
  nav: { work: 'Work', lab: 'Live lab', software: 'Software', certificates: 'Certificates', about: 'About', contact: 'Contact', cv: 'CV', menu: 'Menu', close: 'Close', theme: 'Switch between light and dark', language: 'العربية', skip: 'Skip to content' },
  hero: {
    name: 'Abdurabu Saleh',
    title: 'Data Analyst',
    text: 'I clean messy data, model it in Power BI and SQL, and say plainly what it means for the business. Computer science graduate and CDMP Associate, based in Riyadh and open to work.',
    work: 'See the work',
    cv: 'Download CV',
    chart: 'Daily revenue of a UK online retailer, 7-day average. £10.2M in total.',
    chart3d: 'Each column is one day of sales at a UK online retailer. £10.2M in total.',
    explore: 'Explore this data',
    alt: 'Portrait of Abdurabu Saleh in a white thobe, arms crossed',
  },
  work: {
    title: 'What the data said',
    intro: 'Four analyses, each led by its main finding. Open the notes to see the checks behind it.',
    notes: 'Method and limits',
    screens: 'Power BI report pages',
  },
  cases: [
    {
      id: 'orders',
      finding: 'Orders fell 24% when Ramadan began, not in March',
      context: 'A growth challenge for a Saudi ordering and loyalty platform, using its order log from January to March 2026 and about a thousand brands. The company is not named and volumes are shown as an index.',
      tools: 'Power BI, DAX, Excel',
      chart: 'Orders per day. 100 is the average for 1 to 17 February.',
      chart2: 'Share of orders by hour, Riyadh time (%)',
      facts: [
        { value: '−24%', label: 'orders per day from 18 February, the first day of Ramadan' },
        { value: '8–10 PM', label: 'busiest two hours, with 21% of all orders' },
        { value: '72%', label: 'of revenue came from brands with a synced point of sale' },
      ],
      notes: [
        { title: 'Checks', text: 'Timestamps were stored in UTC, so they were moved to Riyadh time before reading the peak. March data stops on the 25th, so months are compared by orders per day and not by totals.' },
        { title: 'Recommendation', text: 'Run offers in the evening peak, plan the win-back campaign before Ramadan starts, and offer point-of-sale sync first to brands with steady orders.' },
        { title: 'Limits', text: 'Synced brands earn more, but this data cannot show that syncing is the cause. One Ramadan is also not enough to call the drop a yearly pattern.' },
      ],
    },
    {
      id: 'accidents',
      finding: 'A recorded crash in Virginia is about 30 times likelier to be severe than one in California',
      context: 'A five-page Power BI report on US traffic accidents. The source file has 7.7 million rows covering 2016 to 2023, and the report covers January to March 2023.',
      tools: 'Power BI, Power Query, DAX',
      chart: 'Severe accidents as a share of all recorded accidents, by state (%)',
      facts: [
        { value: '246,629', label: 'accidents in the period' },
        { value: '2.86%', label: 'rated severe across all states' },
        { value: '3.71%', label: 'severe in fog, against 1.65% in rain' },
      ],
      notes: [
        { title: 'Checks', text: 'California has the most accidents by far, so ranking states by count mostly shows size. Dividing severe accidents by all accidents gives a fair comparison.' },
        { title: 'Recommendation', text: 'Look first at why Virginia, Georgia and the Carolinas report such high severity, and treat fog as a higher-risk condition than rain.' },
        { title: 'Limits', text: 'States may record and grade accidents differently, so part of the gap could come from reporting and not from the roads.' },
      ],
    },
    {
      id: 'movies',
      finding: 'The best-rated film genres are among the least profitable',
      context: 'An analysis of 3,229 films released between 1916 and 2016, with a written report and a Power BI dashboard.',
      tools: 'Power BI, Power Query, DAX',
      chart: 'Average rating against total profit, by genre (US$ billion)',
      facts: [
        { value: '$260.2B', label: 'combined profit, with each film counted once' },
        { value: '24%', label: 'of films earned less than their budget' },
        { value: '6.84', label: 'average for documentaries, the highest of any genre' },
      ],
      notes: [
        { title: 'Checks', text: 'Most films have several genres. Adding up genre rows counts the same film several times and inflates profit to $761B, so totals here are taken per film.' },
        { title: 'Recommendation', text: 'Judge a project by what it returns on its budget. Neither a high rating nor a large budget guarantees profit.' },
        { title: 'Limits', text: 'Figures are not adjusted for inflation, marketing costs are missing, and films without budget or revenue data were removed.' },
      ],
      link: { label: 'View on GitHub', href: 'https://github.com/3bdrabu222/TMDB-Data-Analysis' },
    },
    {
      id: 'tv',
      finding: 'The 2010s launched more TV shows than every earlier decade combined',
      context: 'A Power BI report on 168,639 shows from the TMDB database, with pages for genres, countries and show status.',
      tools: 'Power BI, Power Query, DAX',
      chart: 'Shows by the decade they first aired (thousands). The 2020s are incomplete.',
      facts: [
        { value: '51,162', label: 'shows first aired in the 2010s' },
        { value: '45%', label: 'of all shows are in English' },
        { value: '66%', label: 'have no audience votes at all' },
      ],
      notes: [
        { title: 'Checks', text: 'Shows with no votes carry a rating of zero. Leaving them in would drag every average down, so ratings only make sense for shows that people voted on.' },
        { title: 'Limits', text: '41% of shows have no genre, and TMDB is edited by volunteers. Older and non-English shows are probably under-counted.' },
      ],
    },
  ] as Case[],
  lab: {
    title: 'Try it yourself',
    intro: 'Everything in this section runs in your browser on real data.',
    dash: {
      title: 'Retail sales dashboard',
      text: 'One year of sales from a UK online retailer. Click any bar to filter the rest.',
      measure: 'Measure',
      revenue: 'Revenue', orders: 'Orders', units: 'Units', aov: 'Average order',
      month: 'By month', country: 'By country', weekday: 'By weekday', hour: 'By hour of day',
      clear: 'Clear filters', hint: 'No filters applied', none: 'No sales match these filters.',
      sql: 'The same selection in SQL',
      quality: 'Cleaned from 541,909 rows. Duplicates, cancelled invoices, zero prices and fully reversed bulk orders were removed.',
      other: 'Other',
    },
    sql: {
      title: 'Ask the film data in SQL',
      text: 'A real SQLite database with 3,229 films. Pick a question or write your own query.',
      run: 'Run query', loading: 'Loading the database…', edit: 'SQL query', tables: 'Tables',
      empty: 'Run the query to see its results here.', noRows: 'The query ran and returned no rows.',
      rows: (n: number, shown: number) => (n > shown ? `${n} rows, first ${shown} shown` : n === 1 ? '1 row' : `${n} rows`),
      failed: 'The database could not be loaded. Check your connection and run the query again.',
      questions: ['Which genres earn the most per film?', 'Which small films made it big?', 'Which films lost the most money?', 'Do longer films rate better?'],
    },
  },
  about: {
    title: 'Background',
    text: 'I studied computer science and moved toward data because I like finding the answer that holds up when someone questions it. My software background helps: I have built the systems that produce the data as well as the reports that read it.',
    skillsTitle: 'Skills, and where I used them',
    skills: [
      { name: 'Power BI and DAX', use: 'Multi-page reports with KPI measures, month-over-month change and year-to-date totals', href: '#accidents' },
      { name: 'Power Query and data cleaning', use: 'Duplicates, cancelled orders, mixed time zones and multi-value columns', href: '#orders' },
      { name: 'SQL', use: 'Joins, aggregation and a PostgreSQL schema for a point-of-sale system', href: '#lab' },
      { name: 'Python', use: 'Image preprocessing and a Keras model that reached 97% accuracy', href: '#software' },
      { name: 'Excel', use: 'Data preparation, reporting and presentation of results', href: '#orders' },
      { name: 'JavaScript and Node.js', use: 'Web apps, APIs and the live lab on this page', href: '#software' },
    ],
    pathTitle: 'Experience and education',
    path: [
      { when: 'Aug – Dec 2025', what: 'IT Service Delivery Trainee', where: 'Giza Arabia, Riyadh', text: 'Resolved hardware and software issues, supported users on site and remotely, and documented systems with the IT team.' },
      { when: '2022 – January 2026', what: 'BSc in Computer Science', where: 'Imam Mohammad Ibn Saud Islamic University', text: 'GPA 4.49 out of 5, second class honours. Graduation project: attendance by face recognition.' },
      { when: 'Nov 2021 – Jan 2022', what: 'Data Entry Clerk', where: 'Customer records', text: 'Registered and maintained customer data, and checked records with the team to reduce errors.' },
    ],
  },
  certificates: {
    title: 'Certificates',
    verify: 'Verify with the issuer',
    items: [
      { id: 'cdmp', height: 1005, name: 'Certified Data Management Professional, Associate', issuer: 'DAMA International', when: 'January 2026, valid to January 2029', text: 'An international credential in data management.', shots: ['CDMP Associate certificate'] },
      { id: 'athar', height: 920, name: 'Data Analysis and Business Intelligence Bootcamp, Top Achiever', issuer: 'Athar', when: '2026, more than 60 hours', text: 'Excel, SQL, Power BI, Power Query, DAX and Microsoft Fabric. Completed with honours.', shots: ['Certificate of excellence with honours', 'Certificate of completion'], verify: 'https://learn.atharhubs.com/certificates/ATHAR-DA-ACH-2026-000024' },
      { id: 'tharaa', height: 919, name: 'Data Analysis, Business Intelligence and AI Tools', issuer: 'Tharaa Training, accredited by TVTC', when: 'March 2026, 60 hours', text: 'Remote course over 20 days. The ID number is hidden in the picture.', shots: ['Course certificate, with the ID number hidden'] },
      { id: 'powerbi', height: 1005, name: 'Data Analysis Using Power BI', issuer: 'Professional Path Centre, accredited by TVTC', when: 'January 2026, 35 hours', text: 'In-person course over six days.', shots: ['Course certificate'] },
      { id: 'giza', height: 918, name: 'Co-op training completion', issuer: 'Giza Arabia', when: 'August to December 2025', text: 'Certificate of appreciation for completing the co-op programme.', shots: ['Certificate of appreciation'] },
    ] as Certificate[],
  },
  gallery: { open: 'Enlarge', previous: 'Previous', next: 'Next' },
  more: {
    title: 'Software I have built',
    intro: 'Business systems and a public website. Building them taught me where the numbers in a report come from.',
    live: 'Open site', code: 'Code', others: 'Earlier projects',
    featured: [
      {
        id: 'rawasi', kind: 'Windows desktop app, 2026, in development',
        name: 'Rawasi Almatn, a contractor management system',
        text: 'Built for a Riyadh construction contractor. It keeps accounting, projects, payroll and invoicing in one place, so the cost of each villa can be traced to the entries behind it.',
        points: [
          'Double-entry accounts, financial statements and the quarterly VAT return',
          'Project budgets against actual cost, schedules and daily site reports',
          'Attendance, payroll and end-of-service pay',
          'Encrypted database and backups, with access set by role',
        ],
        tools: 'Electron, React, TypeScript, SQLite',
        caption: 'Pages from the guide inside the app. The company and figures are made up.',
        shots: ['Project schedule with planned and actual progress', 'Income statement with balance checks', 'Project summary: progress, budget and subcontractors', 'Quarterly VAT return', 'Monthly payroll run'],
      },
      {
        id: 'pos', kind: 'Windows desktop app, 2026',
        name: 'Point-of-sale and inventory system',
        text: 'Covers a shop from the barcode scan to the sales report, in Arabic and English.',
        points: [
          'Each sale updates stock and its log in one transaction',
          'Returns, suppliers and purchase orders',
          'QR codes for ZATCA phase 1 e-invoices',
        ],
        tools: 'Next.js, Express, PostgreSQL, Electron',
        caption: 'Demo store with sample data.',
        shots: ['Checkout screen with a basket of five products', 'Dashboard with revenue, best sellers and low stock'],
      },
      {
        id: 'serielat', kind: 'Website, 2025',
        name: 'SerieLat, a film and TV guide',
        text: 'Helps people decide what to watch, using live data from TMDB.',
        points: [
          'Browse by genre, year, rating or person',
          'Trailers, cast and where to watch',
          'Accounts with favourites and a watch-later list, plus an AI assistant',
        ],
        tools: 'React, TypeScript, Express, MongoDB, TMDB API',
        caption: 'Live site.',
        shots: ['Top 100 series page', 'Series page with trailer, seasons and cast', 'Home page'],
        live: 'https://serielat.vercel.app/', code: 'https://github.com/3bdrabu222/SerieLat',
      },
    ] as Project[],
    items: [
      { name: 'Face recognition attendance', year: '2025', text: 'Graduation project. Detects students in real time and records their attendance at Imam University.', tools: 'Python, computer vision' },
      { name: 'Traffic sign recognition', year: '2025', text: 'Classifies German traffic signs with 97% accuracy, with a web page for testing your own images.', tools: 'TensorFlow, Keras, Gradio' },
      { name: 'Recipe sharing platform', year: '2024', text: 'Search, browse and share recipes, with image upload.', tools: 'Node.js, Express, MongoDB', live: 'https://cooking-recipes-nine.vercel.app/', code: 'https://github.com/3bdrabu222/cooking-recipes' },
    ] as { name: string; year: string; text: string; tools: string; live?: string; code?: string }[],
  },
  contact: {
    title: 'Have data that needs an answer?',
    text: 'I am looking for a data analyst role in Saudi Arabia. Write a short message and send it by WhatsApp or email.',
    about: 'What is it about?',
    topics: ['A job opening', 'A project', 'A question'],
    name: 'Your name', message: 'Message', placeholder: 'The role, the team, or the question you have',
    whatsapp: 'Send by WhatsApp', email: 'Send by email',
    note: 'This opens your own app with the message filled in. Nothing is stored on this site.',
    greeting: (topic: string, name: string) => `Hello Abdurabu, ${name ? `this is ${name}. ` : ''}I am writing about: ${topic.toLowerCase()}.`,
    copy: 'Copy email', copied: 'Copied', copyFailed: 'Select and copy the address',
  },
  footer: 'Riyadh, Saudi Arabia',
  top: 'Back to top',
};

export type Content = typeof en;

const ar: Content = {
  meta: {
    title: 'عبدربه صالح، محلل بيانات في الرياض',
    description: 'محلل بيانات في الرياض يعمل بـ Power BI وSQL وPython. دراسات حالة على بيانات حقيقية، مع لوحة تفاعلية ومحرر SQL يعملان داخل المتصفح.',
  },
  nav: { work: 'الأعمال', lab: 'المختبر الحي', software: 'البرمجيات', certificates: 'الشهادات', about: 'نبذة', contact: 'تواصل', cv: 'السيرة', menu: 'القائمة', close: 'إغلاق', theme: 'التبديل بين الفاتح والداكن', language: 'English', skip: 'انتقل إلى المحتوى' },
  hero: {
    name: 'عبدربه صالح',
    title: 'محلل بيانات',
    text: 'أنظّف البيانات الفوضوية، وأبني نماذجها في Power BI وSQL، ثم أقول بوضوح ماذا تعني للعمل. خريج علوم حاسب وحاصل على شهادة CDMP، مقيم في الرياض ومتاح للعمل.',
    work: 'شاهد الأعمال',
    cv: 'تحميل السيرة الذاتية',
    chart: 'الإيراد اليومي لمتجر إلكتروني بريطاني، بمتوسط 7 أيام. الإجمالي ‎£10.2M‎.',
    chart3d: 'كل عمود هو مبيعات يوم واحد في متجر إلكتروني بريطاني. الإجمالي ‎£10.2M‎.',
    explore: 'استكشف هذه البيانات',
    alt: 'صورة عبدربه صالح بثوب أبيض وذراعين متقاطعتين',
  },
  work: {
    title: 'ماذا قالت البيانات',
    intro: 'أربعة تحليلات، يبدأ كل منها بأهم نتيجة. افتح الملاحظات لترى الفحوص التي وراءها.',
    notes: 'المنهج والحدود',
    screens: 'صفحات تقرير Power BI',
  },
  cases: [
    {
      id: 'orders',
      finding: 'انخفضت الطلبات 24% مع بداية رمضان، لا في مارس',
      context: 'تحدي نمو لمنصة سعودية للطلبات والولاء، اعتمادًا على سجل طلباتها من يناير إلى مارس 2026 ونحو ألف علامة تجارية. لم يُذكر اسم الشركة، والأحجام معروضة كمؤشر.',
      tools: 'Power BI، DAX، Excel',
      chart: 'الطلبات اليومية. الرقم 100 هو متوسط الفترة من 1 إلى 17 فبراير.',
      chart2: 'حصة الطلبات حسب الساعة بتوقيت الرياض (%)',
      facts: [
        { value: '−24%', label: 'في الطلبات اليومية منذ 18 فبراير، أول أيام رمضان' },
        { value: '8–10 م', label: 'أنشط ساعتين، وفيهما 21% من الطلبات' },
        { value: '72%', label: 'من الإيراد جاء من علامات ربطت نقاط البيع' },
      ],
      notes: [
        { title: 'الفحوص', text: 'كانت الأوقات محفوظة بتوقيت UTC، فحُوّلت إلى توقيت الرياض قبل قراءة الذروة. وتتوقف بيانات مارس عند يوم 25، لذلك تُقارن الأشهر بالطلبات اليومية لا بالمجموع.' },
        { title: 'التوصية', text: 'إطلاق العروض في ذروة المساء، والتخطيط لحملة استعادة العملاء قبل رمضان، والبدء بعرض ربط نقاط البيع على العلامات ذات الطلبات المستقرة.' },
        { title: 'الحدود', text: 'العلامات المربوطة تحقق إيرادًا أعلى، لكن البيانات لا تثبت أن الربط هو السبب. كما أن رمضان واحدًا لا يكفي للحكم بأن الانخفاض نمط سنوي.' },
      ],
    },
    {
      id: 'accidents',
      finding: 'احتمال أن يكون الحادث المسجل شديدًا في فرجينيا يعادل نحو 30 ضعفًا لما في كاليفورنيا',
      context: 'تقرير Power BI من خمس صفحات عن حوادث المرور الأمريكية. يحوي الملف الأصلي 7.7 مليون صف من 2016 إلى 2023، ويغطي التقرير الفترة من يناير إلى مارس 2023.',
      tools: 'Power BI، Power Query، DAX',
      chart: 'نسبة الحوادث الشديدة من كل الحوادث المسجلة حسب الولاية (%)',
      facts: [
        { value: '246,629', label: 'حادثًا خلال الفترة' },
        { value: '2.86%', label: 'منها شديدة في كل الولايات' },
        { value: '3.71%', label: 'شديدة في الضباب، مقابل 1.65% في المطر' },
      ],
      notes: [
        { title: 'الفحوص', text: 'كاليفورنيا هي الأعلى عددًا بفارق كبير، فترتيب الولايات بالعدد يعكس حجمها غالبًا. قسمة الحوادث الشديدة على كل الحوادث تعطي مقارنة عادلة.' },
        { title: 'التوصية', text: 'البدء بدراسة سبب ارتفاع الشدة في فرجينيا وجورجيا وكارولاينا الشمالية والجنوبية، والتعامل مع الضباب كظرف أخطر من المطر.' },
        { title: 'الحدود', text: 'قد تختلف الولايات في تسجيل الحوادث وتصنيفها، فربما يعود جزء من الفارق إلى التسجيل لا إلى الطرق.' },
      ],
    },
    {
      id: 'movies',
      finding: 'أعلى تصنيفات الأفلام تقييمًا من بين الأقل ربحًا',
      context: 'تحليل 3,229 فيلمًا صدرت بين 1916 و2016، مع تقرير مكتوب ولوحة Power BI.',
      tools: 'Power BI، Power Query، DAX',
      chart: 'متوسط التقييم مقابل إجمالي الربح حسب التصنيف (مليار دولار)',
      facts: [
        { value: '$260.2B', label: 'مجموع الأرباح مع حساب كل فيلم مرة واحدة' },
        { value: '24%', label: 'من الأفلام حققت أقل من ميزانيتها' },
        { value: '6.84', label: 'متوسط تقييم الوثائقيات، وهو الأعلى بين التصنيفات' },
      ],
      notes: [
        { title: 'الفحوص', text: 'لمعظم الأفلام أكثر من تصنيف. جمع صفوف التصنيفات يحسب الفيلم عدة مرات ويضخم الربح إلى ‎$761B‎، لذلك حُسبت الإجماليات هنا لكل فيلم.' },
        { title: 'التوصية', text: 'الحكم على المشروع بعائده مقارنة بميزانيته، فلا التقييم المرتفع ولا الميزانية الكبيرة يضمنان الربح.' },
        { title: 'الحدود', text: 'الأرقام غير معدلة للتضخم، وتكاليف التسويق غير متوفرة، واستُبعدت الأفلام التي تنقصها الميزانية أو الإيراد.' },
      ],
      link: { label: 'المشروع على GitHub', href: 'https://github.com/3bdrabu222/TMDB-Data-Analysis' },
    },
    {
      id: 'tv',
      finding: 'مسلسلات العقد 2010 تفوق كل ما سبقه من عقود مجتمعة',
      context: 'تقرير Power BI عن 168,639 عملًا من قاعدة TMDB، مع صفحات للتصنيفات والدول وحالة العرض.',
      tools: 'Power BI، Power Query، DAX',
      chart: 'عدد الأعمال حسب عقد أول عرض (بالآلاف). بيانات 2020 غير مكتملة.',
      facts: [
        { value: '51,162', label: 'عملًا عُرض لأول مرة في العقد 2010' },
        { value: '45%', label: 'من كل الأعمال باللغة الإنجليزية' },
        { value: '66%', label: 'بلا أي تصويت من الجمهور' },
      ],
      notes: [
        { title: 'الفحوص', text: 'الأعمال التي بلا تصويت تقييمها صفر، وإبقاؤها يخفض كل المتوسطات. لذلك لا معنى للتقييم إلا للأعمال التي صوّت عليها الجمهور.' },
        { title: 'الحدود', text: '41% من الأعمال بلا تصنيف، وقاعدة TMDB يحررها متطوعون. لذا يُرجح أن الأعمال القديمة وغير الإنجليزية أقل من الواقع.' },
      ],
    },
  ],
  lab: {
    title: 'جرّب بنفسك',
    intro: 'كل ما في هذا القسم يعمل داخل متصفحك على بيانات حقيقية.',
    dash: {
      title: 'لوحة مبيعات التجزئة',
      text: 'سنة من مبيعات متجر إلكتروني بريطاني. اضغط أي عمود لتصفية بقية الرسوم.',
      measure: 'المقياس',
      revenue: 'الإيراد', orders: 'الطلبات', units: 'القطع', aov: 'متوسط الطلب',
      month: 'حسب الشهر', country: 'حسب الدولة', weekday: 'حسب اليوم', hour: 'حسب الساعة',
      clear: 'مسح التصفية', hint: 'لا توجد تصفية', none: 'لا توجد مبيعات تطابق هذه التصفية.',
      sql: 'الاختيار نفسه بلغة SQL',
      quality: 'نُظفت من 541,909 صفوف. حُذفت التكرارات والفواتير الملغاة والأسعار الصفرية والطلبات الكبيرة التي أُلغيت كاملة.',
      other: 'أخرى',
    },
    sql: {
      title: 'اسأل بيانات الأفلام بلغة SQL',
      text: 'قاعدة SQLite حقيقية فيها 3,229 فيلمًا. اختر سؤالًا أو اكتب استعلامك.',
      run: 'تشغيل الاستعلام', loading: 'جارٍ تحميل القاعدة…', edit: 'استعلام SQL', tables: 'الجداول',
      empty: 'شغّل الاستعلام لتظهر نتائجه هنا.', noRows: 'نُفذ الاستعلام ولم يُرجع أي صف.',
      rows: (n, shown) => (n > shown ? `عدد الصفوف ${n}، والمعروض أول ${shown}` : `عدد الصفوف ${n}`),
      failed: 'تعذر تحميل القاعدة. تحقق من اتصالك ثم شغّل الاستعلام مرة أخرى.',
      questions: ['أي التصنيفات أربح لكل فيلم؟', 'أي الأفلام الصغيرة حققت نجاحًا كبيرًا؟', 'أي الأفلام خسرت أكثر؟', 'هل تقييم الأفلام الأطول أعلى؟'],
    },
  },
  about: {
    title: 'الخلفية',
    text: 'درست علوم الحاسب واتجهت إلى البيانات لأنني أحب الوصول إلى إجابة تصمد أمام الأسئلة. وتساعدني خلفيتي البرمجية: فقد بنيت الأنظمة التي تُنتج البيانات والتقارير التي تقرؤها.',
    skillsTitle: 'المهارات وأين استخدمتها',
    skills: [
      { name: 'Power BI وDAX', use: 'تقارير متعددة الصفحات بمؤشرات أداء ونسب تغير شهرية وإجماليات منذ بداية السنة', href: '#accidents' },
      { name: 'Power Query وتنظيف البيانات', use: 'التكرارات والطلبات الملغاة واختلاف التوقيت والأعمدة متعددة القيم', href: '#orders' },
      { name: 'SQL', use: 'الربط والتجميع وتصميم قاعدة PostgreSQL لنظام نقاط بيع', href: '#lab' },
      { name: 'Python', use: 'معالجة الصور ونموذج Keras بلغت دقته 97%', href: '#software' },
      { name: 'Excel', use: 'تجهيز البيانات وإعداد التقارير وعرض النتائج', href: '#orders' },
      { name: 'JavaScript وNode.js', use: 'تطبيقات ويب وواجهات برمجية والمختبر الحي في هذه الصفحة', href: '#software' },
    ],
    pathTitle: 'الخبرة والتعليم',
    path: [
      { when: 'أغسطس – ديسمبر 2025', what: 'متدرب تقديم خدمات تقنية المعلومات', where: 'جيزة العربية، الرياض', text: 'حللت مشكلات الأجهزة والبرامج، ودعمت المستخدمين حضوريًا وعن بُعد، ووثقت الأنظمة مع الفريق التقني.' },
      { when: '2022 – يناير 2026', what: 'بكالوريوس علوم الحاسب', where: 'جامعة الإمام محمد بن سعود الإسلامية', text: 'المعدل 4.49 من 5 مع مرتبة الشرف الثانية. مشروع التخرج: تسجيل الحضور بالتعرف على الوجه.' },
      { when: 'نوفمبر 2021 – يناير 2022', what: 'مدخل بيانات', where: 'سجلات العملاء', text: 'سجلت بيانات العملاء وحدّثتها، وراجعت السجلات مع الفريق لتقليل الأخطاء.' },
    ],
  },
  certificates: {
    title: 'الشهادات',
    verify: 'تحقق من الجهة المصدرة',
    items: [
      { id: 'cdmp', height: 1005, name: 'محترف إدارة بيانات معتمد CDMP، مستوى Associate', issuer: 'DAMA International', when: 'يناير 2026، سارية حتى يناير 2029', text: 'شهادة دولية في إدارة البيانات.', shots: ['شهادة CDMP Associate'] },
      { id: 'athar', height: 920, name: 'معسكر تحليل البيانات وذكاء الأعمال، شهادة تفوق', issuer: 'أكاديمية أثر', when: '2026، أكثر من 60 ساعة', text: 'Excel وSQL وPower BI وPower Query وDAX وMicrosoft Fabric. أتممته مع مرتبة الشرف.', shots: ['شهادة التفوق مع مرتبة الشرف', 'شهادة إتمام المعسكر'], verify: 'https://learn.atharhubs.com/certificates/ATHAR-DA-ACH-2026-000024' },
      { id: 'tharaa', height: 919, name: 'تحليل البيانات وذكاء الأعمال وأدوات الذكاء الاصطناعي', issuer: 'ثراء للتدريب، باعتماد المؤسسة العامة للتدريب التقني والمهني', when: 'مارس 2026، 60 ساعة', text: 'دورة عن بُعد على مدى 20 يومًا. رقم الهوية مخفي في الصورة.', shots: ['شهادة الدورة مع إخفاء رقم الهوية'] },
      { id: 'powerbi', height: 1005, name: 'تحليل البيانات وعرض التقارير Power BI', issuer: 'مركز المسار الاحترافي، باعتماد المؤسسة العامة للتدريب التقني والمهني', when: 'يناير 2026، 35 ساعة', text: 'دورة حضورية على مدى ستة أيام.', shots: ['شهادة الدورة'] },
      { id: 'giza', height: 918, name: 'إتمام التدريب التعاوني', issuer: 'شركة جيزة العربية', when: 'أغسطس إلى ديسمبر 2025', text: 'شهادة شكر على إكمال برنامج التدريب التعاوني.', shots: ['شهادة شكر وتقدير'] },
    ],
  },
  gallery: { open: 'تكبير', previous: 'السابق', next: 'التالي' },
  more: {
    title: 'برمجيات بنيتها',
    intro: 'أنظمة أعمال وموقع عام. بناؤها علّمني من أين تأتي الأرقام التي تظهر في التقارير.',
    live: 'افتح الموقع', code: 'الكود', others: 'مشاريع سابقة',
    featured: [
      {
        id: 'rawasi', kind: 'تطبيق سطح مكتب لويندوز، 2026، قيد التطوير',
        name: 'رواسي المتن، نظام إدارة شركة مقاولات',
        text: 'بنيته لشركة مقاولات في الرياض. يجمع المحاسبة والمشاريع والرواتب والفوترة في مكان واحد، فيمكن تتبع تكلفة كل فيلا إلى القيود التي وراءها.',
        points: [
          'محاسبة بالقيد المزدوج وقوائم مالية وإقرار ضريبة القيمة المضافة الربعي',
          'ميزانية كل مشروع مقابل تكلفته الفعلية، والجدول الزمني وتقارير الموقع اليومية',
          'الحضور والرواتب ومكافأة نهاية الخدمة',
          'قاعدة بيانات ونسخ احتياطية مشفرة، وصلاحيات حسب الدور',
        ],
        tools: 'Electron، React، TypeScript، SQLite',
        caption: 'صفحات من الدليل المدمج في التطبيق. الشركة والأرقام وهمية.',
        shots: ['الجدول الزمني للمشروع مع الإنجاز المخطط والفعلي', 'قائمة الدخل مع فحوص المطابقة', 'ملخص المشروع: الإنجاز والميزانية ومقاولو الباطن', 'إقرار ضريبة القيمة المضافة الربعي', 'مسير الرواتب الشهري'],
      },
      {
        id: 'pos', kind: 'تطبيق سطح مكتب لويندوز، 2026',
        name: 'نظام نقاط بيع ومخزون',
        text: 'يغطي عمل المتجر من مسح الباركود إلى تقرير المبيعات، بالعربية والإنجليزية.',
        points: [
          'كل عملية بيع تحدّث المخزون وسجله في معاملة واحدة',
          'المرتجعات والموردون وأوامر الشراء',
          'رمز QR لفواتير المرحلة الأولى من هيئة الزكاة والضريبة والجمارك',
        ],
        tools: 'Next.js، Express، PostgreSQL، Electron',
        caption: 'متجر تجريبي ببيانات للعرض.',
        shots: ['شاشة البيع وفيها سلة من خمسة منتجات', 'لوحة التحكم: الإيرادات والأكثر مبيعًا والمخزون المنخفض'],
      },
      {
        id: 'serielat', kind: 'موقع إلكتروني، 2025',
        name: 'SerieLat، دليل الأفلام والمسلسلات',
        text: 'يساعد الناس على اختيار ما يشاهدونه، ببيانات مباشرة من TMDB.',
        points: [
          'تصفح حسب التصنيف أو السنة أو التقييم أو الممثل',
          'الإعلانات وطاقم العمل وأماكن المشاهدة',
          'حسابات بقائمة مفضلة وأخرى للمشاهدة لاحقًا، ومساعد بالذكاء الاصطناعي',
        ],
        tools: 'React، TypeScript، Express، MongoDB، TMDB API',
        caption: 'من الموقع المنشور.',
        shots: ['صفحة أفضل 100 مسلسل', 'صفحة مسلسل مع الإعلان والمواسم وطاقم العمل', 'الصفحة الرئيسية'],
        live: 'https://serielat.vercel.app/', code: 'https://github.com/3bdrabu222/SerieLat',
      },
    ],
    items: [
      { name: 'الحضور بالتعرف على الوجه', year: '2025', text: 'مشروع التخرج. يتعرف على الطلاب لحظيًا ويسجل حضورهم في جامعة الإمام.', tools: 'Python، رؤية حاسوبية' },
      { name: 'التعرف على إشارات المرور', year: '2025', text: 'يصنف إشارات المرور الألمانية بدقة 97%، مع صفحة لتجربة صورك الخاصة.', tools: 'TensorFlow، Keras، Gradio' },
      { name: 'منصة مشاركة الوصفات', year: '2024', text: 'البحث عن الوصفات وتصفحها ومشاركتها، مع رفع الصور.', tools: 'Node.js، Express، MongoDB', live: 'https://cooking-recipes-nine.vercel.app/', code: 'https://github.com/3bdrabu222/cooking-recipes' },
    ],
  },
  contact: {
    title: 'لديك بيانات تحتاج إلى إجابة؟',
    text: 'أبحث عن وظيفة محلل بيانات في السعودية. اكتب رسالة قصيرة وأرسلها عبر واتساب أو البريد.',
    about: 'ما موضوع الرسالة؟',
    topics: ['فرصة وظيفية', 'مشروع', 'سؤال'],
    name: 'اسمك', message: 'الرسالة', placeholder: 'الوظيفة أو الفريق أو السؤال الذي لديك',
    whatsapp: 'إرسال عبر واتساب', email: 'إرسال بالبريد',
    note: 'يفتح هذا تطبيقك والرسالة جاهزة فيه. لا يحفظ الموقع أي شيء.',
    greeting: (topic, name) => `مرحبًا عبدربه، ${name ? `معك ${name}. ` : ''}أكتب إليك بخصوص: ${topic}.`,
    copy: 'نسخ البريد', copied: 'تم النسخ', copyFailed: 'حدد العنوان وانسخه',
  },
  footer: 'الرياض، المملكة العربية السعودية',
  top: 'العودة إلى الأعلى',
};

export const content: Record<Language, Content> = { en, ar };
