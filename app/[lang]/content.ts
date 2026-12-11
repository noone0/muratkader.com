export const locales = ["tr", "en", "ru", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const siteUrl = "https://muratkader.com";

// ISO dates for sitemap lastmod and schema.org dateCreated / dateModified.
// Bump lastUpdated whenever the content below changes.
export const published = "2026-12-08";
export const lastUpdated = "2026-12-11";

export const ogLocales: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_US",
  ru: "ru_RU",
  de: "de_DE",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const links = {
  path: "https://path.com.tr",
  linkedin: "https://www.linkedin.com/in/mrtkader",
  brandyourself: "https://muratkader.brandyourself.com",
};

type TimelineItem = { year: string; org: string; text: string };
type Certificate = { name: string; issuer: string; date?: string; id?: string };
type Faq = { q: string; a: string };

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  photoAlt: string;
  languageLabel: string;
  role: string;
  highlights: string[];
  aboutTitle: string;
  about: string[];
  expertiseTitle: string;
  expertise: string[];
  careerTitle: string;
  timeline: TimelineItem[];
  certificatesTitle: string;
  certificates: Certificate[];
  faqTitle: string;
  faq: Faq[];
  contactTitle: string;
  contactText: string;
  otherProfile: string;
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    metaTitle: "Murat Kader — Co-Founder at Path Software & Product House",
    metaDescription:
      "Murat Kader is the co-founder of Path Software & Product House. Six startups built from scratch, startup accelerator, senior software and e-commerce consultant, freediver.",
    photoAlt: "Portrait of Murat Kader",
    languageLabel: "Language",
    role: "Co-Founder at Path Software & Product House",
    highlights: ["6 startups from scratch", "Startup accelerator", "Freediver"],
    aboutTitle: "About",
    about: [
      "I was born in Istanbul in 1984 and graduated from Marmara University's Tourism and Hotel Management department. Information technology started as a hobby and became my profession in 2003.",
      "Since then I have worked on game servers and large network infrastructures, online marketing at Microsoft, multimedia development, and large-scale e-commerce at limango, the Otto Group company that introduced private shopping to Turkey. There I was also responsible for the AraBulVar marketplace and the OGLI e-Solutions logistics platform.",
      "Today I build software and products at Path, and advise companies as a senior software and e-commerce consultant.",
    ],
    expertiseTitle: "Expertise",
    expertise: [
      "Large-scale systems",
      "Logistics operations",
      "E-commerce payment systems",
      "Cache architectures",
      "MySQL database systems",
      "PHP development",
      "Linux",
    ],
    careerTitle: "Career",
    timeline: [
      {
        year: "Today",
        org: "Path",
        text: "Co-Founder at Path Software & Product House. Founder and Senior Software & E-commerce Consultant at Path Internet.",
      },
      {
        year: "2012",
        org: "AraBulVar & OGLI e-Solutions Platform",
        text: "Responsible for Otto Group's marketplace project in Turkey and its logistics infrastructure platform.",
      },
      {
        year: "2009",
        org: "limango · Otto Group",
        text: "Software Developer. Took an active role in many of limango's largest operations.",
      },
      {
        year: "2007",
        org: "e-Store",
        text: "Multimedia and ActionScript development.",
      },
      { year: "2007", org: "Vision DMR", text: "Multimedia development." },
      {
        year: "2006",
        org: "Microsoft",
        text: "One year in online marketing.",
      },
      {
        year: "2004",
        org: "Portakal Bilişim",
        text: "IT Department Chief. Game servers, large network infrastructures and hardware.",
      },
      {
        year: "2003",
        org: "Adex",
        text: "First step into a professional career in IT.",
      },
    ],
    certificatesTitle: "Certifications",
    certificates: [
      {
        name: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        date: "October 2014",
        id: "Credential ID 1911100",
      },
      { name: "Red Hat Certified System Administrator", issuer: "Red Hat" },
      { name: "Professional Scrum Master", issuer: "Scrum.org" },
      { name: "SSI Freediver Level 2", issuer: "SSI", date: "May 2014" },
      { name: "SSI Freediver Level 1", issuer: "SSI", date: "August 2012" },
      { name: "AIDA 2 Freediver", issuer: "AIDA" },
      {
        name: "Amateur Seaman's Certificate (ADB)",
        issuer: "Amatör Denizcilik Federasyonu",
        date: "June 2016",
      },
    ],
    faqTitle: "Quick facts",
    faq: [
      {
        q: "Who is Murat Kader?",
        a: "Murat Kader is a software entrepreneur and consultant born in Istanbul in 1984. He is the co-founder of Path Software & Product House and has worked in information technology since 2003.",
      },
      {
        q: "What does Murat Kader do today?",
        a: "Murat Kader builds software and products at Path, the company he co-founded, and advises companies as a senior software and e-commerce consultant. He has built six startups from scratch and works as a startup accelerator.",
      },
      {
        q: "Where did Murat Kader work before Path?",
        a: "He was a software developer at limango, the Otto Group company that introduced private shopping to Turkey, where he was also responsible for the AraBulVar marketplace and the OGLI e-Solutions logistics platform. Before that he worked in online marketing at Microsoft, in multimedia development at e-Store and Vision DMR, and as IT department chief at Portakal Bilişim.",
      },
      {
        q: "What is Murat Kader's expertise?",
        a: "Large-scale systems, logistics operations, e-commerce payment systems, cache architectures, MySQL database systems, PHP development and Linux.",
      },
      {
        q: "Which certifications does Murat Kader hold?",
        a: "Certified Ethical Hacker (CEH) from EC-Council, Red Hat Certified System Administrator and Professional Scrum Master. As a freediver he holds SSI Freediver Level 2 and AIDA 2 certifications, and he also has an amateur seaman's certificate.",
      },
      {
        q: "How can I contact Murat Kader?",
        a: "The best way to reach Murat Kader is LinkedIn: linkedin.com/in/mrtkader.",
      },
    ],
    contactTitle: "Contact",
    contactText: "The best way to reach me is LinkedIn.",
    otherProfile: "BrandYourself profile",
  },

  tr: {
    metaTitle: "Murat Kader — Path Software & Product House Kurucu Ortağı",
    metaDescription:
      "Murat Kader, Path Software & Product House kurucu ortağı. Sıfırdan kurulan altı girişim, girişim hızlandırıcı, kıdemli yazılım ve e-ticaret danışmanı, serbest dalışçı.",
    photoAlt: "Murat Kader portresi",
    languageLabel: "Dil",
    role: "Path Software & Product House Kurucu Ortağı",
    highlights: [
      "Sıfırdan 6 girişim",
      "Girişim hızlandırıcı",
      "Serbest dalışçı",
    ],
    aboutTitle: "Hakkımda",
    about: [
      "1984 yılında İstanbul'da doğdum. Marmara Üniversitesi Turizm ve Otelcilik Bölümü'nden mezun oldum. Önceleri hobi olarak ilgilendiğim bilgi teknolojileri, 2003 yılında mesleğim oldu.",
      "O günden bugüne oyun sunucuları ve geniş network yapıları, Microsoft'ta online pazarlama, multimedya geliştirme ve Türkiye'ye özel alışverişi tanıtan Otto Group şirketi limango'da büyük ölçekli e-ticaret üzerine çalıştım. limango'da ayrıca pazaryeri iş modelindeki AraBulVar projesinin ve lojistik altyapı projesi OGLI e-Solutions Platform'un sorumluluğunu yürüttüm.",
      "Bugün Path'te yazılım ve ürün geliştiriyor, şirketlere kıdemli yazılım ve e-ticaret danışmanlığı veriyorum.",
    ],
    expertiseTitle: "Uzmanlık",
    expertise: [
      "Büyük ölçekli sistemler",
      "Lojistik operasyonları",
      "E-ticaret ödeme sistemleri",
      "Cache yapıları",
      "MySQL veritabanı sistemleri",
      "PHP geliştirme",
      "Linux",
    ],
    careerTitle: "Kariyer",
    timeline: [
      {
        year: "Bugün",
        org: "Path",
        text: "Path Software & Product House Kurucu Ortağı. Path Internet Kurucusu, Kıdemli Yazılım ve E-ticaret Danışmanı.",
      },
      {
        year: "2012",
        org: "AraBulVar & OGLI e-Solutions Platform",
        text: "Otto Group'un Türkiye'de hayata geçirdiği pazaryeri projesinin ve lojistik altyapı platformunun sorumluluğu.",
      },
      {
        year: "2009",
        org: "limango · Otto Group",
        text: "Software Developer. limango'nun ses getiren birçok büyük operasyonunda aktif görev ve sorumluluk.",
      },
      {
        year: "2007",
        org: "e-Store",
        text: "Multimedya ve ActionScript geliştirme.",
      },
      { year: "2007", org: "Vision DMR", text: "Multimedya geliştirme." },
      {
        year: "2006",
        org: "Microsoft",
        text: "Bir yıl online pazarlama.",
      },
      {
        year: "2004",
        org: "Portakal Bilişim",
        text: "IT Departmanı Şefi. Oyun sunucuları, geniş network yapıları ve donanım.",
      },
      {
        year: "2003",
        org: "Adex",
        text: "Bilgi teknolojilerinde ilk mesleki adım.",
      },
    ],
    certificatesTitle: "Sertifikalar",
    certificates: [
      {
        name: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        date: "Ekim 2014",
        id: "Sertifika No 1911100",
      },
      { name: "Red Hat Certified System Administrator", issuer: "Red Hat" },
      { name: "Professional Scrum Master", issuer: "Scrum.org" },
      { name: "SSI Freediver Level 2", issuer: "SSI", date: "Mayıs 2014" },
      { name: "SSI Freediver Level 1", issuer: "SSI", date: "Ağustos 2012" },
      { name: "AIDA 2 Freediver", issuer: "AIDA" },
      {
        name: "ADB Amatör Denizci Belgesi",
        issuer: "Amatör Denizcilik Federasyonu",
        date: "Haziran 2016",
      },
    ],
    faqTitle: "Kısaca",
    faq: [
      {
        q: "Murat Kader kimdir?",
        a: "Murat Kader, 1984 yılında İstanbul'da doğmuş bir yazılım girişimcisi ve danışmanıdır. Path Software & Product House'un kurucu ortağıdır ve 2003 yılından beri bilgi teknolojileri alanında çalışmaktadır.",
      },
      {
        q: "Murat Kader bugün ne yapıyor?",
        a: "Murat Kader, kurucu ortağı olduğu Path'te yazılım ve ürün geliştiriyor, şirketlere kıdemli yazılım ve e-ticaret danışmanlığı veriyor. Sıfırdan altı girişim kurdu ve girişim hızlandırıcı olarak çalışıyor.",
      },
      {
        q: "Murat Kader Path'ten önce nerede çalıştı?",
        a: "Türkiye'ye özel alışverişi tanıtan Otto Group şirketi limango'da yazılım geliştirici olarak çalıştı; burada pazaryeri projesi AraBulVar'ın ve lojistik altyapı platformu OGLI e-Solutions'ın sorumluluğunu da yürüttü. Öncesinde Microsoft'ta online pazarlama, e-Store ve Vision DMR'da multimedya geliştirme alanlarında çalıştı, Portakal Bilişim'de IT departmanı şefliği yaptı.",
      },
      {
        q: "Murat Kader'in uzmanlık alanları neler?",
        a: "Büyük ölçekli sistemler, lojistik operasyonları, e-ticaret ödeme sistemleri, cache yapıları, MySQL veritabanı sistemleri, PHP geliştirme ve Linux.",
      },
      {
        q: "Murat Kader hangi sertifikalara sahip?",
        a: "EC-Council Certified Ethical Hacker (CEH), Red Hat Certified System Administrator ve Professional Scrum Master. Serbest dalışçı olarak SSI Freediver Level 2 ve AIDA 2 sertifikalarına, ayrıca ADB Amatör Denizci Belgesi'ne sahip.",
      },
      {
        q: "Murat Kader'e nasıl ulaşabilirim?",
        a: "Murat Kader'e ulaşmanın en iyi yolu LinkedIn: linkedin.com/in/mrtkader.",
      },
    ],
    contactTitle: "İletişim",
    contactText: "Bana ulaşmanın en iyi yolu LinkedIn.",
    otherProfile: "BrandYourself profili",
  },

  ru: {
    metaTitle: "Мурат Кадер — сооснователь Path Software & Product House",
    metaDescription:
      "Мурат Кадер — сооснователь Path Software & Product House. Шесть стартапов с нуля, стартап-акселератор, старший консультант по разработке и электронной коммерции, фридайвер.",
    photoAlt: "Портрет Мурата Кадера",
    languageLabel: "Язык",
    role: "Сооснователь Path Software & Product House",
    highlights: ["6 стартапов с нуля", "Стартап-акселератор", "Фридайвер"],
    aboutTitle: "Обо мне",
    about: [
      "Я родился в Стамбуле в 1984 году и окончил факультет туризма и гостиничного дела Университета Мармара. Информационные технологии начинались как хобби, а в 2003 году стали моей профессией.",
      "С тех пор я работал с игровыми серверами и крупными сетевыми инфраструктурами, занимался онлайн-маркетингом в Microsoft, мультимедийной разработкой и крупномасштабной электронной коммерцией в limango — компании Otto Group, которая познакомила Турцию с закрытыми распродажами. Там же я отвечал за маркетплейс AraBulVar и логистическую платформу OGLI e-Solutions.",
      "Сегодня я создаю программное обеспечение и продукты в Path и консультирую компании по разработке и электронной коммерции.",
    ],
    expertiseTitle: "Экспертиза",
    expertise: [
      "Крупномасштабные системы",
      "Логистические операции",
      "Платёжные системы для e-commerce",
      "Архитектуры кэширования",
      "Базы данных MySQL",
      "Разработка на PHP",
      "Linux",
    ],
    careerTitle: "Карьера",
    timeline: [
      {
        year: "Сегодня",
        org: "Path",
        text: "Сооснователь Path Software & Product House. Основатель и старший консультант по разработке и электронной коммерции в Path Internet.",
      },
      {
        year: "2012",
        org: "AraBulVar & OGLI e-Solutions Platform",
        text: "Ответственный за маркетплейс Otto Group в Турции и платформу логистической инфраструктуры.",
      },
      {
        year: "2009",
        org: "limango · Otto Group",
        text: "Разработчик программного обеспечения. Активное участие во многих крупнейших проектах limango.",
      },
      {
        year: "2007",
        org: "e-Store",
        text: "Мультимедийная разработка и ActionScript.",
      },
      { year: "2007", org: "Vision DMR", text: "Мультимедийная разработка." },
      {
        year: "2006",
        org: "Microsoft",
        text: "Год в онлайн-маркетинге.",
      },
      {
        year: "2004",
        org: "Portakal Bilişim",
        text: "Руководитель ИТ-отдела. Игровые серверы, крупные сетевые инфраструктуры и оборудование.",
      },
      {
        year: "2003",
        org: "Adex",
        text: "Первый шаг в профессиональной карьере в ИТ.",
      },
    ],
    certificatesTitle: "Сертификаты",
    certificates: [
      {
        name: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        date: "Октябрь 2014",
        id: "ID сертификата 1911100",
      },
      { name: "Red Hat Certified System Administrator", issuer: "Red Hat" },
      { name: "Professional Scrum Master", issuer: "Scrum.org" },
      { name: "SSI Freediver Level 2", issuer: "SSI", date: "Май 2014" },
      { name: "SSI Freediver Level 1", issuer: "SSI", date: "Август 2012" },
      { name: "AIDA 2 Freediver", issuer: "AIDA" },
      {
        name: "Удостоверение яхтсмена-любителя (ADB)",
        issuer: "Amatör Denizcilik Federasyonu",
        date: "Июнь 2016",
      },
    ],
    faqTitle: "Коротко",
    faq: [
      {
        q: "Кто такой Мурат Кадер?",
        a: "Мурат Кадер — предприниматель и консультант в сфере разработки программного обеспечения, родился в Стамбуле в 1984 году. Он сооснователь Path Software & Product House и работает в сфере информационных технологий с 2003 года.",
      },
      {
        q: "Чем Мурат Кадер занимается сегодня?",
        a: "Мурат Кадер создаёт программное обеспечение и продукты в Path, сооснователем которой он является, и консультирует компании как старший консультант по разработке и электронной коммерции. Он создал с нуля шесть стартапов и работает как стартап-акселератор.",
      },
      {
        q: "Где Мурат Кадер работал до Path?",
        a: "Он был разработчиком программного обеспечения в limango — компании Otto Group, которая познакомила Турцию с закрытыми распродажами, — и отвечал там за маркетплейс AraBulVar и логистическую платформу OGLI e-Solutions. До этого он занимался онлайн-маркетингом в Microsoft, мультимедийной разработкой в e-Store и Vision DMR и руководил ИТ-отделом в Portakal Bilişim.",
      },
      {
        q: "В чём экспертиза Мурата Кадера?",
        a: "Крупномасштабные системы, логистические операции, платёжные системы для e-commerce, архитектуры кэширования, базы данных MySQL, разработка на PHP и Linux.",
      },
      {
        q: "Какие сертификаты есть у Мурата Кадера?",
        a: "Certified Ethical Hacker (CEH) от EC-Council, Red Hat Certified System Administrator и Professional Scrum Master. Как фридайвер он имеет сертификаты SSI Freediver Level 2 и AIDA 2, а также удостоверение яхтсмена-любителя.",
      },
      {
        q: "Как связаться с Муратом Кадером?",
        a: "Лучший способ связаться с Муратом Кадером — LinkedIn: linkedin.com/in/mrtkader.",
      },
    ],
    contactTitle: "Контакты",
    contactText: "Лучший способ связаться со мной — LinkedIn.",
    otherProfile: "Профиль на BrandYourself",
  },

  de: {
    metaTitle: "Murat Kader — Mitgründer von Path Software & Product House",
    metaDescription:
      "Murat Kader ist Mitgründer von Path Software & Product House. Sechs Startups von Grund auf aufgebaut, Startup-Accelerator, Senior-Berater für Software und E-Commerce, Freitaucher.",
    photoAlt: "Porträt von Murat Kader",
    languageLabel: "Sprache",
    role: "Mitgründer von Path Software & Product House",
    highlights: [
      "6 Startups von Grund auf",
      "Startup-Accelerator",
      "Freitaucher",
    ],
    aboutTitle: "Über mich",
    about: [
      "Ich wurde 1984 in Istanbul geboren und habe an der Marmara-Universität Tourismus und Hotelmanagement studiert. Die Informationstechnologie begann als Hobby und wurde 2003 zu meinem Beruf.",
      "Seitdem habe ich an Spieleservern und großen Netzwerkinfrastrukturen gearbeitet, im Online-Marketing bei Microsoft, in der Multimedia-Entwicklung und im großskaligen E-Commerce bei limango, dem Unternehmen der Otto Group, das Private Shopping in der Türkei bekannt gemacht hat. Dort war ich außerdem für den Marktplatz AraBulVar und die Logistikplattform OGLI e-Solutions verantwortlich.",
      "Heute entwickle ich bei Path Software und Produkte und berate Unternehmen als Senior-Berater für Software und E-Commerce.",
    ],
    expertiseTitle: "Expertise",
    expertise: [
      "Großskalige Systeme",
      "Logistikprozesse",
      "E-Commerce-Zahlungssysteme",
      "Cache-Architekturen",
      "MySQL-Datenbanksysteme",
      "PHP-Entwicklung",
      "Linux",
    ],
    careerTitle: "Werdegang",
    timeline: [
      {
        year: "Heute",
        org: "Path",
        text: "Mitgründer von Path Software & Product House. Gründer und Senior-Berater für Software und E-Commerce bei Path Internet.",
      },
      {
        year: "2012",
        org: "AraBulVar & OGLI e-Solutions Platform",
        text: "Verantwortlich für das Marktplatz-Projekt der Otto Group in der Türkei und die Plattform für die Logistikinfrastruktur.",
      },
      {
        year: "2009",
        org: "limango · Otto Group",
        text: "Softwareentwickler. Aktive Rolle in vielen der größten Projekte von limango.",
      },
      {
        year: "2007",
        org: "e-Store",
        text: "Multimedia- und ActionScript-Entwicklung.",
      },
      { year: "2007", org: "Vision DMR", text: "Multimedia-Entwicklung." },
      {
        year: "2006",
        org: "Microsoft",
        text: "Ein Jahr im Online-Marketing.",
      },
      {
        year: "2004",
        org: "Portakal Bilişim",
        text: "Leiter der IT-Abteilung. Spieleserver, große Netzwerkinfrastrukturen und Hardware.",
      },
      {
        year: "2003",
        org: "Adex",
        text: "Erster Schritt in die berufliche IT-Laufbahn.",
      },
    ],
    certificatesTitle: "Zertifikate",
    certificates: [
      {
        name: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        date: "Oktober 2014",
        id: "Zertifikats-ID 1911100",
      },
      { name: "Red Hat Certified System Administrator", issuer: "Red Hat" },
      { name: "Professional Scrum Master", issuer: "Scrum.org" },
      { name: "SSI Freediver Level 2", issuer: "SSI", date: "Mai 2014" },
      { name: "SSI Freediver Level 1", issuer: "SSI", date: "August 2012" },
      { name: "AIDA 2 Freediver", issuer: "AIDA" },
      {
        name: "Amateur-Seemannsschein (ADB)",
        issuer: "Amatör Denizcilik Federasyonu",
        date: "Juni 2016",
      },
    ],
    faqTitle: "Kurz gefasst",
    faq: [
      {
        q: "Wer ist Murat Kader?",
        a: "Murat Kader ist ein 1984 in Istanbul geborener Softwareunternehmer und Berater. Er ist Mitgründer von Path Software & Product House und arbeitet seit 2003 in der Informationstechnologie.",
      },
      {
        q: "Was macht Murat Kader heute?",
        a: "Murat Kader entwickelt Software und Produkte bei Path, dem von ihm mitgegründeten Unternehmen, und berät Unternehmen als Senior-Berater für Software und E-Commerce. Er hat sechs Startups von Grund auf aufgebaut und ist als Startup-Accelerator tätig.",
      },
      {
        q: "Wo hat Murat Kader vor Path gearbeitet?",
        a: "Er war Softwareentwickler bei limango, dem Unternehmen der Otto Group, das Private Shopping in der Türkei bekannt gemacht hat, und war dort auch für den Marktplatz AraBulVar und die Logistikplattform OGLI e-Solutions verantwortlich. Davor arbeitete er im Online-Marketing bei Microsoft, in der Multimedia-Entwicklung bei e-Store und Vision DMR sowie als Leiter der IT-Abteilung bei Portakal Bilişim.",
      },
      {
        q: "Was sind die Fachgebiete von Murat Kader?",
        a: "Großskalige Systeme, Logistikprozesse, E-Commerce-Zahlungssysteme, Cache-Architekturen, MySQL-Datenbanksysteme, PHP-Entwicklung und Linux.",
      },
      {
        q: "Welche Zertifikate hat Murat Kader?",
        a: "Certified Ethical Hacker (CEH) des EC-Council, Red Hat Certified System Administrator und Professional Scrum Master. Als Freitaucher besitzt er die Zertifikate SSI Freediver Level 2 und AIDA 2 sowie einen Amateur-Seemannsschein.",
      },
      {
        q: "Wie erreiche ich Murat Kader?",
        a: "Am besten erreichen Sie Murat Kader über LinkedIn: linkedin.com/in/mrtkader.",
      },
    ],
    contactTitle: "Kontakt",
    contactText: "Am besten erreichen Sie mich über LinkedIn.",
    otherProfile: "BrandYourself-Profil",
  },
};
