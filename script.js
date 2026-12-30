"use strict";

/* =========================================================
   All UI text in one translations object
   ========================================================= */
const translations = {
  ar: {
    pageTitle: "أسامة أيمن شعبان | التسويق الرقمي",
    skipToContent: "تخطى إلى المحتوى",
    brandName: "أسامة شعبان",
    navAbout: "عني",
    navServices: "الخدمات",
    navSkills: "المهارات",
    navExperience: "الخبرات",
    navProjects: "المشاريع",
    navFaq: "الأسئلة",
    navContact: "تواصل",
    langBtn: "EN",
    themes: {
      "blue-black": "أزرق / أسود",
      "blue-white": "أزرق / أبيض",
      "purple-black": "بنفسجي / أسود",
    },

    colorPanelBtn: "الألوان",
    colorPanelTitle: "تخصيص الألوان",
    colorPrimaryLabel: "اللون الأساسي",
    colorSecondaryLabel: "اللون الثانوي",
    colorBgLabel: "لون الخلفية",
    colorTextLabel: "لون النص",
    randomPaletteBtn: "ألوان عشوائية",
    resetPaletteBtn: "إعادة ضبط",
    contrastGood: "تباين النص: ممتاز ({ratio}:1)",
    contrastLow: "تنبيه: التباين منخفض ({ratio}:1) — يُنصح بزيادته لسهولة القراءة",

    heroBadge: "متاح للتدريب، الوظيفة الأولى، والعمل الحر",
    heroGreeting: "مرحباً، أنا",
    heroName: "أسامة أيمن شعبان",
    heroRole: "متخصص في التسويق الرقمي | طالب بالفرقة الرابعة، إدارة أعمال، جامعة الزقازيق",
    heroTagline: "أبني حضورًا رقميًا مؤثرًا يجمع بين الإبداع، الإعلانات المدفوعة، وتحليل البيانات، مع شغف ثانوي بإدارة الموارد البشرية.",
    heroContactBtn: "تواصل معي",
    heroCvBtn: "تحميل السيرة الذاتية",

    aboutEyebrow: "نبذة عني",
    aboutTitle: "من أنا وما الذي أسعى إليه؟",
    aboutHeading: "رحلتي الأكاديمية وشغفي المهني",
    aboutText1: "أنا أسامة أيمن شعبان، طالب بالفرقة الرابعة بكلية التجارة — شعبة إدارة الأعمال بجامعة الزقازيق. خلال دراستي في إدارة الأعمال، اكتسبت أساسًا قويًا في التخطيط الاستراتيجي، سلوك المستهلك، وإدارة المؤسسات، مما ساعدني على فهم كيفية ارتباط التسويق بأهداف الأعمال الشاملة.",
    aboutText2: "ينصب تركيزي الأساسي على مجال التسويق الرقمي؛ بدءًا من إدارة صفحات التواصل الاجتماعي وكتابة المحتوى الإبداعي، وصولًا إلى إعداد الحملات الإعلانية المدفوعة وتحليل البيانات لتحسين الأداء. وإلى جانب ذلك، أمتلك اهتمامًا ثانويًا بمجال الموارد البشرية (HR) وفهم كيفية استقطاب المواهب وبناء بيئة عمل منتجة.",
    aboutText3: "هدفي المهني الحالي هو الانضمام إلى فريق عمل عبر فرصة تدريب عملي (Internship) أو وظيفتي الأولى، بالإضافة إلى تنفيذ مشاريع عمل حر (Freelance) أساعد من خلالها الشركات والعلامات التجارية على بناء حضور رقمي فعّال وتحقيق نمو حقيقي ومستدام.",
    aboutEduLabel: "التعليم",
    aboutEduValue: "إدارة الأعمال — جامعة الزقازيق",
    aboutEduSub: "الفرقة الرابعة",
    aboutFocusLabel: "التركيز الأساسي",
    aboutFocusValue: "التسويق الرقمي (Digital Marketing)",
    aboutFocusSub: "اهتمام ثانوي: الموارد البشرية (HR)",
    aboutGoalsLabel: "الأهداف الحالية",
    aboutGoalsValue: "تدريب عملي • وظيفة أولى • عمل حر",
    aboutGoalsSub: "جاهز للتعلم السريع وتحقيق قيمة حقيقية",

    servicesEyebrow: "الخدمات",
    servicesTitle: "كيف يمكنني مساعدة علامتك التجارية؟",
    service1Title: "إدارة منصات التواصل الاجتماعي",
    service1Desc: "إدارة كاملة للحسابات تشمل خطة النشر الشهرية، تنسيق المحتوى، التفاعل مع الجمهور، وبناء حضور متسق.",
    service2Title: "الإعلانات المدفوعة (Paid Ads)",
    service2Desc: "تخطيط وإطلاق حملات إعلانية مستهدفة للوصول إلى العملاء المناسبين ورفع كفاءة الميزانية الإعلانية.",
    service3Title: "كتابة المحتوى (Content Writing)",
    service3Desc: "كتابة نصوص تسويقية وإعلانية مقنعة تعبر عن صوت العلامة التجارية وتحفز الجمهور على التفاعل.",
    service4Title: "تحسين محركات البحث وتحليل البيانات",
    service4Desc: "تحسين الظهور في نتائج البحث، متابعة مؤشرات الأداء، وتقديم تقارير واضحة لتحسين النتائج المستمرة.",

    processEyebrow: "منهجية العمل",
    processTitle: "خطواتي في تنفيذ أي مشروع",
    process1Title: "البحث (Research)",
    process1Desc: "فهم النشاط التجاري، تحليل المنافسين، ودراسة احتياجات الجمهور المستهدف.",
    process2Title: "التخطيط (Plan)",
    process2Desc: "وضع الأهداف، تحديد القنوات المناسبة، وإعداد خطة المحتوى أو الحملة الإعلانية.",
    process3Title: "التنفيذ والإبداع (Create)",
    process3Desc: "صياغة النصوص التسويقية وتجهيز المواد الإعلانية بما يتوافق مع هوية العلامة.",
    process4Title: "النشر والإطلاق (Publish)",
    process4Desc: "نشر المحتوى في الأوقات المناسبة وإطلاق الحملات ومراقبة الأداء الأولي.",
    process5Title: "التحليل والتطوير (Analyze)",
    process5Desc: "قياس النتائج عبر البيانات واستخلاص الدروس لتحسين الحملات القادمة.",

    skillsEyebrow: "المهارات",
    skillsTitle: "مجالات الخبرة الأساسية",
    skill1Title: "إدارة منصات التواصل الاجتماعي",
    skill1Desc: "تخطيط جداول المحتوى، بناء التفاعل مع الجمهور، ومتابعة أداء الصفحات عبر مختلف المنصات.",
    skill2Title: "الإعلانات المدفوعة (Paid Ads)",
    skill2Desc: "إعداد الحملات الإعلانية، استهداف الشرائح المناسبة، واختبار الرسائل التسويقية لتحسين العائد.",
    skill3Title: "كتابة المحتوى (Content Writing)",
    skill3Desc: "صياغة نصوص تسويقية جذابة وإبداعية تتناسب مع هوية العلامة التجارية وهدف الحملة.",
    skill4Title: "تحسين محركات البحث وتحليل البيانات",
    skill4Desc: "تحليل مؤشرات الأداء (KPIs)، البحث عن الكلمات المفتاحية، واستخلاص الرؤى لتحسين النتائج.",
    sphereBadge: "عرض تفاعلي ثلاثي الأبعاد",
    sphereTitle: "كرة مهارات التسويق",
    sphereSkills: [
      "التسويق الرقمي",
      "إدارة السوشيال ميديا",
      "الإعلانات المدفوعة",
      "كتابة المحتوى",
      "تحسين محركات البحث",
      "تحليل البيانات",
      "استراتيجية العلامة",
      "إعلانات ميتا",
      "إعلانات جوجل",
      "الموارد البشرية",
    ],

    toolsEyebrow: "الأدوات",
    toolsTitle: "الأدوات التي أستخدمها",

    eduEyebrow: "التعليم",
    eduTitle: "المسار الأكاديمي",
    edu1Badge: "بكالوريوس إدارة الأعمال",
    edu1Date: "سبتمبر 2023 – سبتمبر 2027",
    edu1Title: "كلية التجارة — شعبة إدارة الأعمال، جامعة الزقازيق",
    edu1Desc: "طالب بالفرقة الرابعة، مع تركيز على مبادئ التسويق، الإدارة الاستراتيجية، سلوك المستهلك، وأساسيات الموارد البشرية.",
    edu2Badge: "دراسة ذاتية وتدريب",
    edu2Date: "مستمر",
    edu2Title: "تطوير مستمر في التسويق الرقمي والموارد البشرية",
    edu2Desc: "تطبيق عملي من خلال الدورات التدريبية، المشاريع الجامعية، ومتابعة أحدث ممارسات التسويق الرقمي وتحليل الأداء.",

    expEyebrow: "الخبرات",
    expTitle: "التجارب العملية",
    exp1Type: "برنامج تدريبي",
    exp1Date: "نوفمبر 2026",
    exp1Title: "برنامج الشمول المالي — بنك مصر",
    exp1Desc: "برنامج تدريبي في الشمول المالي.",
    exp2Type: "تدريب صيفي",
    exp2Date: "أغسطس 2026",
    exp2Title: "التدريب الصيفي — البنك التجاري الدولي (CIB)",
    exp2Desc: "تدريب صيفي.",
    exp3Type: "تدريب افتراضي",
    exp3Date: "يوليو 2026",
    exp3Title: "تدريب LEAP الافتراضي — بنك الإسكندرية (ALEXBANK)",
    exp3Desc: "تدريب افتراضي.",

    learningEyebrow: "أتعلم حالياً",
    learningTitle: "مسارات التعلم الحالية",
    learningStatus: "قيد الدراسة",
    learning1Title: "الذكاء الاصطناعي للأعمال (AI for Business)",
    learning1Org: "مبادرة رواد مصر الرقمية (Digital Egypt Pioneers) وكريتيفا الزقازيق (Creativa Zagazig)",
    learning2Title: "التسويق الرقمي (Digital Marketing)",
    learning2Org: "مبادرة رواد مصر الرقمية (Digital Egypt Pioneers) وكريتيفا الزقازيق (Creativa Zagazig)",

    softEyebrow: "المهارات الشخصية",
    softTitle: "المهارات الشخصية",
    langsEyebrow: "اللغات",
    langsTitle: "اللغات",

    projEyebrow: "المشاريع",
    projTitle: "نماذج من الأعمال والتطبيقات",
    filterAll: "الكل",
    filterMarketing: "تسويق رقمي",
    filterPaidAds: "إعلانات مدفوعة",
    filterUniversity: "مشاريع جامعية",
    projRoleLabel: "دوري في المشروع",
    projResultLabel: "النتيجة",
    proj1Tag: "تسويق رقمي",
    proj1Title: "[اسم المشروع الأول]",
    proj1Desc: "[وصف موجز لفكرة المشروع أو الحملة التسويقية والجمهور المستهدف.]",
    proj1Role: "[كتابة المحتوى، إدارة الصفحة، أو إعداد الحملة الإعلانية]",
    proj1Result: "[أضف النتيجة أو المؤشر الفعلي هنا]",
    proj2Tag: "إعلانات مدفوعة",
    proj2Title: "[اسم المشروع الثاني]",
    proj2Desc: "[وصف موجز لهدف الحملة الإعلانية والمنصة المستخدمة.]",
    proj2Role: "[تحديد الجمهور المستهدف، صياغة الإعلان، ومتابعة التحليلات]",
    proj2Result: "[أضف النتيجة أو المؤشر الفعلي هنا]",
    proj3Tag: "مشروع جامعي / بحث",
    proj3Title: "[اسم المشروع الثالث]",
    proj3Desc: "[وصف موجز لمشروع جامعي في التسويق أو الموارد البشرية.]",
    proj3Role: "[البحث والتحليل وإعداد العرض التقديمي]",
    proj3Result: "[أضف التقييم أو المخرجات الفعلية هنا]",

    certEyebrow: "الشهادات",
    certTitle: "الشهادات والدورات التدريبية",
    certSubtitle: "اضغط على أي شهادة لتكبيرها واستعراض التفاصيل.",
    certFilterAll: "الكل",
    certFilterBanking: "التدريب والبنوك",
    certFilterHr: "الموارد البشرية",
    certFilterMarketing: "التسويق والتجارة الإلكترونية",
    certFilterAi: "الذكاء الاصطناعي والبيانات",
    certFilterPm: "إدارة المشاريع",
    certFilterCareer: "ريادة الأعمال والمسار المهني",
    certFilterLangs: "اللغات",

    faqEyebrow: "الأسئلة الشائعة",
    faqTitle: "إجابات على الأسئلة المتكررة",
    faq1Q: "ما نوع الفرص التي تبحث عنها حاليًا؟",
    faq1A: "أبحث حاليًا عن فرصة تدريب عملي (Internship)، أو وظيفتي الأولى في مجال التسويق الرقمي (أو الموارد البشرية)، بالإضافة إلى مشاريع العمل الحر.",
    faq2Q: "ما الخدمات التي يمكنك تقديمها في مشاريع العمل الحر؟",
    faq2A: "أقدم خدمات إدارة منصات التواصل الاجتماعي، إعداد الحملات الإعلانية المدفوعة، كتابة المحتوى التسويقي، وتحسين محركات البحث وتحليل البيانات.",
    faq3Q: "هل يمكنك العمل عن بُعد (Remote) أم في مقر الشركة؟",
    faq3A: "أنا مرن للعمل عن بُعد (Remote)، أو بنظام العمل الهجين (Hybrid)، أو من مقر الشركة حسب طبيعة الفرصة وموقعها.",
    faq4Q: "كيف تتابع أداء الحملات التسويقية وتقيس نجاحها؟",
    faq4A: "أعتمد على تحديد مؤشرات أداء واضحة (KPIs) قبل الإطلاق، ثم متابعة التفاعل والوصول والتحويلات لتحسين النتائج باستمرار.",

    cvEyebrow: "السيرة الذاتية",
    cvTitle: "هل ترغب في الاطلاع على السيرة الذاتية كاملة؟",
    cvDesc: "يمكنك تحميل نسخة PDF محدثة تضم التعليم، المهارات، والخبرات.",
    cvDownloadBtn: "تحميل السيرة الذاتية (PDF)",

    contactEyebrow: "تواصل معي",
    contactTitle: "لنتحدث عن فرصة عمل أو مشروع جديد",
    contactSubtitle: "يسعدني التواصل بشأن فرص التدريب، الوظائف، أو مشاريع العمل الحر.",
    contactPhoneTitle: "الهاتف",
    contactWhatsappTitle: "واتساب",
    contactWhatsappValue: "01030758682",
    contactEmailTitle: "البريد الإلكتروني",
    contactEmailValue: "osamaayman222220@gmail.com",
    contactLinkedinTitle: "لينكدإن (LinkedIn)",
    contactLinkedinValue: "linkedin.com/in/osama-ayman-a70426366",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ!",
    formTitle: "أرسل رسالة مباشرة",
    formNameLabel: "الاسم",
    formEmailLabel: "البريد الإلكتروني",
    formSubjectLabel: "الموضوع",
    formMessageLabel: "الرسالة",
    formSubmitBtn: "فتح تطبيق البريد وإرسال الرسالة",

    footerCopy: "© 2026 أسامة أيمن شعبان. جميع الحقوق محفوظة.",

    uploadFilesBtn: "رفع ملفات",
    uploadPanelTitle: "رفع وإدارة الملفات",
    uploadDeviceNotice: "تُحفظ الملفات المرفوعة على هذا الجهاز فقط حتى تقوم بتصدير data.js واستبدال الملف في مجلد المشروع وإعادة النشر.",
    uploadStepTitle: "إضافة عنصر جديد",
    uploadEditStepTitle: "تعديل العنصر",
    uploadDropText: "اسحب وأفلت صورة أو ملف PDF هنا، أو اضغط للاختيار",
    uploadTargetLabel: "اختر القسم",
    targetProfile: "الصورة الشخصية",
    targetCertificates: "الشهادات",
    targetExperience: "الخبرات",
    targetProjects: "المشاريع",
    targetCv: "السيرة الذاتية (CV)",
    uploadCertCatLabel: "تصنيف الشهادة",
    uploadTitleLabel: "العنوان (اختياري)",
    uploadTitlePh: "مثال: شهادة التسويق الرقمي",
    uploadIssuerLabel: "الجهة المانحة / الشركة (اختياري)",
    uploadIssuerPh: "مثال: بنك مصر / Google",
    uploadDateLabel: "التاريخ (اختياري)",
    uploadDatePh: "مثال: أغسطس 2026",
    uploadSaveBtn: "حفظ",
    uploadCancelEditBtn: "إلغاء التعديل",
    exportSectionTitle: "نشر التعديلات",
    exportDataBtn: "تصدير data.js",
    manageItemsTitle: "إدارة العناصر الحالية",
    editItemBtn: "تعديل",
    editDeleteBtn: "حذف",
    moveToLabel: "نقل إلى:",
    editCvDefault: "الملف الافتراضي: assets/Osama_Ayman_Shaban_CV.pdf",
    editCvCustom: "ملف مخصص مرفوع: {name}",
    msgNeedFile: "يرجى اختيار ملف أو إدخال بيانات للحفظ.",
    msgSavedItem: "تم الحفظ بنجاح وظهور العنصر في القسم.",
    msgUpdatedItem: "تم تحديث العنصر بنجاح.",
    msgMovedItem: "تم نقل العنصر إلى القسم المختار.",
    msgDeletedItem: "تم حذف العنصر.",
    msgExported: "تم تصدير ملف data.js بنجاح. استبدل الملف في مجلد المشروع وأعد النشر.",
    msgInvalidFile: "نوع الملف غير مدعوم. استخدم صورة أو ملف PDF.",
    msgPdfOnlyForCv: "يرجى اختيار ملف PDF للسيرة الذاتية.",
    msgImageOnlyForProfile: "يرجى اختيار صورة صالحة للصورة الشخصية.",
    msgSaveError: "تعذر الحفظ في IndexedDB.",
  },

  en: {
    pageTitle: "Osama Ayman Shaban | Digital Marketing",
    skipToContent: "Skip to content",
    brandName: "Osama Shaaban",
    navAbout: "About",
    navServices: "Services",
    navSkills: "Skills",
    navExperience: "Experience",
    navProjects: "Projects",
    navFaq: "FAQ",
    navContact: "Contact",
    langBtn: "AR",
    themes: {
      "blue-black": "Blue / Black",
      "blue-white": "Blue / White",
      "purple-black": "Purple / Black",
    },

    colorPanelBtn: "Colors",
    colorPanelTitle: "Customize Colors",
    colorPrimaryLabel: "Primary",
    colorSecondaryLabel: "Secondary",
    colorBgLabel: "Background",
    colorTextLabel: "Text",
    randomPaletteBtn: "Random palette",
    resetPaletteBtn: "Reset",
    contrastGood: "Contrast: Good ({ratio}:1)",
    contrastLow: "Warning: Low contrast ({ratio}:1) — adjust for readability",

    heroBadge: "Open to Internships, Entry-Level Roles & Freelance",
    heroGreeting: "Hello, I am",
    heroName: "Osama Ayman Shaban",
    heroRole: "Digital Marketing Specialist | 4th-Year Business Administration Student, Zagazig University",
    heroTagline: "Building impactful digital presence through creative content, paid advertising, and data analysis, with a secondary interest in Human Resources.",
    heroContactBtn: "Contact me",
    heroCvBtn: "Download CV",

    aboutEyebrow: "About Me",
    aboutTitle: "Who I Am & What I Aim For",
    aboutHeading: "Academic Journey & Career Passion",
    aboutText1: "I am Osama Ayman Shaban, a 4th-year Business Administration student at Zagazig University. Through my Business Administration studies, I built a solid foundation in strategic planning, consumer behavior, and organizational management, helping me connect marketing efforts directly to business goals.",
    aboutText2: "My primary focus is Digital Marketing—ranging from social media management and creative content writing to paid advertising campaigns and data-driven optimization. Alongside this, I hold a secondary interest in Human Resources (HR) and understanding how teams are built and motivated.",
    aboutText3: "My current career goal is to join a driven team through an internship or my first full-time role, while also taking on freelance projects to help brands grow their digital presence with clarity and measurable effort.",
    aboutEduLabel: "Education",
    aboutEduValue: "Business Administration — Zagazig University",
    aboutEduSub: "4th Year",
    aboutFocusLabel: "Primary Focus",
    aboutFocusValue: "Digital Marketing",
    aboutFocusSub: "Secondary Interest: Human Resources (HR)",
    aboutGoalsLabel: "Current Goals",
    aboutGoalsValue: "Internship • First Job • Freelance",
    aboutGoalsSub: "Ready to learn fast and deliver measurable value",

    servicesEyebrow: "Services",
    servicesTitle: "How I Can Help Your Brand",
    service1Title: "Social Media Management",
    service1Desc: "End-to-end account management including monthly content calendars, publishing, community engagement, and consistent brand presence.",
    service2Title: "Paid Ads",
    service2Desc: "Planning and launching targeted ad campaigns to reach the right audience and make the most of your ad budget.",
    service3Title: "Content Writing",
    service3Desc: "Crafting persuasive marketing and ad copy that reflects your brand voice and encourages audience action.",
    service4Title: "SEO & Data Analysis",
    service4Desc: "Improving search visibility, tracking performance metrics, and turning analytics into clear next steps.",

    processEyebrow: "My Process",
    processTitle: "How I Approach Every Project",
    process1Title: "Research",
    process1Desc: "Understanding the business, analyzing competitors, and studying the target audience.",
    process2Title: "Plan",
    process2Desc: "Setting clear goals, choosing the right channels, and building the content or ad roadmap.",
    process3Title: "Create",
    process3Desc: "Writing compelling copy and preparing campaign creatives aligned with the brand.",
    process4Title: "Publish",
    process4Desc: "Scheduling posts at optimal times, launching campaigns, and monitoring initial performance.",
    process5Title: "Analyze",
    process5Desc: "Measuring results against KPIs and applying insights to improve future campaigns.",

    skillsEyebrow: "Skills",
    skillsTitle: "Core Areas of Expertise",
    skill1Title: "Social Media Management",
    skill1Desc: "Planning content calendars, growing audience engagement, and tracking page performance across platforms.",
    skill2Title: "Paid Ads",
    skill2Desc: "Setting up ad campaigns, targeting relevant audiences, and testing creatives to improve campaign return.",
    skill3Title: "Content Writing",
    skill3Desc: "Crafting engaging, on-brand copy tailored to campaign goals and target audience needs.",
    skill4Title: "SEO & Data Analysis",
    skill4Desc: "Tracking KPIs, conducting keyword research, and turning analytics insights into actionable improvements.",
    sphereBadge: "Interactive 3D View",
    sphereTitle: "Marketing Skills Sphere",
    sphereSkills: [
      "Digital Marketing",
      "Social Media",
      "Paid Ads",
      "Content Writing",
      "SEO",
      "Data Analysis",
      "Brand Strategy",
      "Meta Ads",
      "Google Ads",
      "HR Basics",
    ],

    toolsEyebrow: "Tools",
    toolsTitle: "Tools I Work With",

    eduEyebrow: "Education",
    eduTitle: "Academic Background",
    edu1Badge: "Bachelor of Business Administration",
    edu1Date: "Sept 2023 – Sept 2027",
    edu1Title: "Faculty of Commerce — Business Administration, Zagazig University",
    edu1Desc: "4th-year student focusing on marketing principles, strategic management, consumer behavior, and HR fundamentals.",
    edu2Badge: "Self-Study & Training",
    edu2Date: "Ongoing",
    edu2Title: "Continuous Learning in Digital Marketing & HR",
    edu2Desc: "Hands-on practice through training courses, university projects, and staying up to date with digital marketing and analytics.",

    expEyebrow: "Experience",
    expTitle: "Practical Experience",
    exp1Type: "Training Program",
    exp1Date: "Nov 2026",
    exp1Title: "Financial Inclusion training program — Banque Misr",
    exp1Desc: "Financial Inclusion training program.",
    exp2Type: "Summer Internship",
    exp2Date: "Aug 2026",
    exp2Title: "Summer Internship — CIB",
    exp2Desc: "Summer Internship.",
    exp3Type: "Virtual Internship",
    exp3Date: "Jul 2026",
    exp3Title: "LEAP Virtual Internship — ALEXBANK",
    exp3Desc: "LEAP Virtual Internship.",

    learningEyebrow: "Currently Learning",
    learningTitle: "Active Learning Tracks",
    learningStatus: "In progress",
    learning1Title: "AI for Business",
    learning1Org: "Digital Egypt Pioneers & Creativa Zagazig",
    learning2Title: "Digital Marketing",
    learning2Org: "Digital Egypt Pioneers & Creativa Zagazig",

    softEyebrow: "Soft Skills",
    softTitle: "Soft Skills",
    langsEyebrow: "Languages",
    langsTitle: "Languages",

    projEyebrow: "Projects",
    projTitle: "Selected Work & Case Studies",
    filterAll: "All",
    filterMarketing: "Digital Marketing",
    filterPaidAds: "Paid Ads",
    filterUniversity: "University Projects",
    projRoleLabel: "My Role",
    projResultLabel: "Result",
    proj1Tag: "Digital Marketing",
    proj1Title: "[Project One Title]",
    proj1Desc: "[Short description of the campaign or marketing project and its target audience.]",
    proj1Role: "[Content writing, page management, or campaign setup]",
    proj1Result: "[Add actual outcome or metric here]",
    proj2Tag: "Paid Ads",
    proj2Title: "[Project Two Title]",
    proj2Desc: "[Short description of the paid ad campaign objective and platform used.]",
    proj2Role: "[Audience targeting, ad copywriting, and analytics review]",
    proj2Result: "[Add actual outcome or metric here]",
    proj3Tag: "University Project",
    proj3Title: "[Project Three Title]",
    proj3Desc: "[Short description of an academic project in Marketing or Human Resources.]",
    proj3Role: "[Research, analysis, and presentation design]",
    proj3Result: "[Add actual grade or deliverable outcome here]",

    certEyebrow: "Certificates",
    certTitle: "Certificates & Training",
    certSubtitle: "Click any certificate to enlarge and view its details.",
    certFilterAll: "All",
    certFilterBanking: "Internships & Banking",
    certFilterHr: "HR",
    certFilterMarketing: "Marketing & E-commerce",
    certFilterAi: "AI & Data",
    certFilterPm: "Project Management",
    certFilterCareer: "Entrepreneurship & Career",
    certFilterLangs: "Languages",

    faqEyebrow: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "What kind of opportunities are you currently looking for?",
    faq1A: "I am looking for an internship, an entry-level role in Digital Marketing (or HR), as well as freelance marketing projects.",
    faq2Q: "Which services can you help with on freelance projects?",
    faq2A: "I can help with Social Media Management, Paid Ads setup and optimization, Content Writing, and SEO & Data Analysis.",
    faq3Q: "Are you available for remote or on-site work?",
    faq3A: "I am open to remote, hybrid, or on-site opportunities depending on the role and location.",
    faq4Q: "How do you measure campaign performance?",
    faq4A: "I define clear KPIs before launching, then track reach, engagement, and conversions to refine results over time.",

    cvEyebrow: "Resume / CV",
    cvTitle: "Want to view my full CV?",
    cvDesc: "Download an up-to-date PDF copy covering my education, skills, and experience.",
    cvDownloadBtn: "Download CV (PDF)",

    contactEyebrow: "Contact",
    contactTitle: "Let's Connect About an Opportunity",
    contactSubtitle: "Feel free to reach out for internships, entry-level roles, or freelance work.",
    contactPhoneTitle: "Phone",
    contactWhatsappTitle: "WhatsApp",
    contactWhatsappValue: "01030758682",
    contactEmailTitle: "Email",
    contactEmailValue: "osamaayman222220@gmail.com",
    contactLinkedinTitle: "LinkedIn",
    contactLinkedinValue: "linkedin.com/in/osama-ayman-a70426366",
    copyBtn: "Copy",
    copiedBtn: "Copied!",
    formTitle: "Send a Direct Message",
    formNameLabel: "Name",
    formEmailLabel: "Email",
    formSubjectLabel: "Subject",
    formMessageLabel: "Message",
    formSubmitBtn: "Open Email App & Send",

    footerCopy: "© 2026 Osama Ayman Shaban. All rights reserved.",

    uploadFilesBtn: "Upload files",
    uploadPanelTitle: "Upload & Manage Files",
    uploadDeviceNotice: "Uploads are saved on this device only until you export data.js, replace the file in the project folder and republish.",
    uploadStepTitle: "Add New Item",
    uploadEditStepTitle: "Edit Item",
    uploadDropText: "Drag & drop an image or PDF here, or click to choose",
    uploadTargetLabel: "Where to put it",
    targetProfile: "Profile photo",
    targetCertificates: "Certificates",
    targetExperience: "Experience",
    targetProjects: "Projects",
    targetCv: "CV (PDF)",
    uploadCertCatLabel: "Certificate Category",
    uploadTitleLabel: "Title (optional)",
    uploadTitlePh: "e.g. Digital Marketing Certificate",
    uploadIssuerLabel: "Issuer / Company (optional)",
    uploadIssuerPh: "e.g. Banque Misr / Google",
    uploadDateLabel: "Date (optional)",
    uploadDatePh: "e.g. Aug 2026",
    uploadSaveBtn: "Save",
    uploadCancelEditBtn: "Cancel Edit",
    exportSectionTitle: "Publish Changes",
    exportDataBtn: "Export data.js",
    manageItemsTitle: "Manage Existing Items",
    editItemBtn: "Edit",
    editDeleteBtn: "Delete",
    moveToLabel: "Move to:",
    editCvDefault: "Default file: assets/Osama_Ayman_Shaban_CV.pdf",
    editCvCustom: "Custom uploaded PDF: {name}",
    msgNeedFile: "Please choose a file or enter details to save.",
    msgSavedItem: "Saved! The item now appears in the chosen section.",
    msgUpdatedItem: "Item updated successfully.",
    msgMovedItem: "Item moved to the selected section.",
    msgDeletedItem: "Item deleted.",
    msgExported: "Exported data.js! Replace data.js in your project folder and republish.",
    msgInvalidFile: "Unsupported file type. Please choose an image or PDF.",
    msgPdfOnlyForCv: "Please choose a valid PDF file for CV.",
    msgImageOnlyForProfile: "Please choose a valid image for Profile photo.",
    msgSaveError: "Could not save to IndexedDB.",
  },
};

/* =========================================================
   Optional Lists (Add items here; empty lists stay hidden)
   ========================================================= */
const tools = [];
const softSkills = [];
const languagesList = [];

/* =========================================================
   Default Certificates & Projects (overridable via data.js / IndexedDB)
   ========================================================= */
const DEFAULT_CERTIFICATES = [];

const DEFAULT_PROJECTS = [
  {
    category: "campaign",
    image: "assets/projects/subway.jpg",
    tag: { ar: "مفهوم حملة متكاملة (2026)", en: "Integrated campaign concept (2026)" },
    title: { ar: "صب واي مصر: حملة «Made My Way»", en: "Subway Egypt: Made My Way" },
    desc: {
      ar: "مفهوم حملة متكاملة لصب واي مصر مبنية على إنساية: الحياة في مصر مليانة قرارات بياخدها غيرك، والأكل من القليل اللي لسه في إيدك. الحملة تحوّل «اعمل الساندويتش بطريقتك» للحظة اختيار يومية صغيرة، بشعار Made My Way.",
      en: "An integrated 360° concept for Subway Egypt built on the insight that life in Egypt is full of other people's decisions, and food is one of the few still in your hands. It turns build-your-own-sandwich into a small daily moment of autonomy, under the line Made My Way.",
    },
    role: {
      ar: "الاستراتيجية والفكرة الإبداعية وخطة التنفيذ: تشخيص العلامة والسوق، الشرائح الخمسة، رحلة العميل والقنوات، تفعيلات الجامعات والمولات، تقسيم الميزانية وخطة 90 يوم.",
      en: "Strategy, creative idea and execution plan: brand and market diagnosis, five audience segments, the customer journey and channels, university and mall activations, the media split and a 90-day rollout.",
    },
    result: { ar: "", en: "" },
  },
  {
    category: "campaign",
    image: "assets/projects/juhayna.jpg",
    tag: { ar: "حملة صيف 2026 (دبلومة التسويق)", en: "Summer 2026 campaign (marketing diploma)" },
    title: { ar: "جهينة كلاسيك: «صيفك أحلى مع جهينة كلاسيك»", en: "Juhayna Classic: 'Your summer is sweeter'" },
    desc: {
      ar: "حملة صيف كاملة لجهينة كلاسيك: بريف وإنساية (في الصيف بدوّر على عصير بارد بطعم طبيعي يناسب كل الأسرة)، رسالة أساسية وشعار «انتعاش طبيعي.. طول صيف»، فكرة إبداعية «جهينة تعانق موقفك»، وخطة قنوات من السوشيال للتجارة الإلكترونية والـPOSM والـDOOH، مع 15 كرييتف بصري مولّد بالذكاء الاصطناعي.",
      en: "A full summer campaign for Juhayna Classic: brief and insight, the core message and the slogan, the 'Juhayna hugs your moment' creative idea, and a channel plan across social, e-commerce, in-store POSM and digital out-of-home, with 15 AI-generated key visuals.",
    },
    role: {
      ar: "إعداد البريف والاستراتيجية، الفكرة الإبداعية، خطة القنوات والتفعيلات، وتنفيذ الكرييتف البصري بتوليد الصور بالذكاء الاصطناعي، كمشروع تخرج دبلومة التسويق في كريتيفا الزقازيق.",
      en: "Wrote the brief and strategy, the creative idea, the channel and activation plan, and produced the key visuals with AI image generation, as the Creativa Zagazig marketing diploma capstone.",
    },
    result: { ar: "", en: "" },
  },
  {
    category: "healthcare",
    image: "assets/projects/reaya.jpg",
    tag: { ar: "منصة رعاية صحية (قيد الإطلاق)", en: "Healthcare platform (pre-launch)" },
    title: { ar: "رعاية: منصة رعاية صحية منزلية", en: "Reaya: home healthcare platform" },
    desc: {
      ar: "منصة مصرية للرعاية الصحية المنزلية: تمريض منزلي، رعاية كبار السن، متابعة مرضى، وعلاج طبيعي، بحجز أونلاين. الشعار: «رعايتك الصحية لحد باب بيتك»، والإطلاق قريب.",
      en: "An Egyptian home-healthcare platform: home nursing, elderly care, patient follow-up and home physiotherapy, booked online. Slogan: \"Your healthcare, delivered to your home\"; launch is coming soon.",
    },
    role: {
      ar: "إعداد محتوى الإطلاق: سكربت الإعلان التشويقي، التعليق الصوتي، والإعلان المتحرك، ومحتوى السوشيال ميديا للإطلاق.",
      en: "Prepared the launch content: the teaser script, the voiceover, the motion ad, and the launch social media content.",
    },
    result: { ar: "", en: "" },
  },
  {
    category: "automotive",
    image: "assets/projects/carak.jpg",
    tag: { ar: "سوق سيارات (قيد التأسيس)", en: "Auto marketplace (in progress)" },
    title: { ar: "كارك: سوق قطع غيار وخدمات السيارات", en: "CARAK: auto parts and services marketplace" },
    desc: {
      ar: "فكرة مشروع لسوق أونلاين لقطع غيار السيارات والصيانة والطوارئ والونش في مصر، بموقع خاص، ودراسة سوق وتحليل استراتيجي كامل.",
      en: "A venture for an online marketplace for car parts, maintenance, roadside help and towing in Egypt, with its own website and a full market study and strategic analysis.",
    },
    role: {
      ar: "إعداد دراسة السوق والتحليل الاستراتيجي (PESTEL، تحليل بورتر، TAM/SAM/SOM، SWOT/TOWS، خطة تنفيذ ومحاكي مالي) في لوحة تفاعلية، وتصميم الموقع.",
      en: "Produced the market study and strategic analysis (PESTEL, Porter, TAM/SAM/SOM, SWOT/TOWS, roadmap and financial simulator) as an interactive dashboard, and designed the website.",
    },
    result: { ar: "", en: "" },
  },
  {
    category: "ecommerce",
    image: "",
    tag: { ar: "تجارة إلكترونية 2025", en: "E-commerce 2025" },
    title: { ar: "PEKO: متجر ملابس إلكتروني", en: "PEKO: clothing e-commerce store" },
    desc: {
      ar: "متجر إلكتروني من صفحة واحدة لماركة ملابس، مبني بـ HTML وJavaScript: أكثر من 45 منتج، فلترة أقسام، سلة، مفضلة، أكواد خصم، وضع ليلي، وتجربة شراء كاملة.",
      en: "A single-page e-commerce store for a clothing brand built in vanilla HTML/JS: 45+ products, category filters, cart, wishlist, coupon codes, dark mode and a full checkout flow.",
    },
    role: { ar: "التصميم والتطوير بالكامل.", en: "Designed and built it end to end." },
    result: { ar: "", en: "" },
  },
];

const DEFAULT_EXPERIENCE = [
  {
    type: { ar: "برنامج تدريبي", en: "Training Program" },
    date: { ar: "3-4 نوفمبر 2026", en: "3-4 Nov 2026" },
    title: { ar: "برنامج الشمول المالي — بنك مصر", en: "Financial Inclusion training program — Banque Misr" },
    desc: { ar: "برنامج تدريبي في الشمول المالي.", en: "Financial Inclusion training program." },
    image: "assets/certificates/cert-01.jpg",
  },
  {
    type: { ar: "تدريب صيفي", en: "Summer Internship" },
    date: { ar: "أغسطس 2026", en: "Aug 2026" },
    title: { ar: "التدريب الصيفي — البنك التجاري الدولي (CIB)", en: "Summer Internship — CIB" },
    desc: { ar: "تدريب صيفي.", en: "Summer Internship." },
    image: "assets/certificates/cert-03.jpg",
  },
  {
    type: { ar: "تدريب افتراضي", en: "Virtual Internship" },
    date: { ar: "12-30 يوليو 2026", en: "12-30 Jul 2026" },
    title: { ar: "تدريب LEAP الافتراضي — بنك الإسكندرية (ALEXBANK)", en: "LEAP Virtual Internship — ALEXBANK" },
    desc: { ar: "تدريب افتراضي.", en: "LEAP Virtual Internship." },
    image: "assets/certificates/cert-05.jpg",
  },
];

function getBaseCertificates() {
  if (!Array.isArray(window.CERTIFICATES)) return [];
  return window.CERTIFICATES.map((c) => ({
    image: c.image || "",
    category: c.category || "Banking",
    title: c.title || "",
    issuer: c.issuer || "",
    date: c.date || "",
  }));
}

let portfolioState = {
  profilePhoto: null,
  cv: null,
  certificates: getBaseCertificates(),
  experience: DEFAULT_EXPERIENCE.map((e) => ({ ...e })),
  projects: DEFAULT_PROJECTS.map((p) => ({ ...p })),
};

/* =========================================================
   Theme Palettes & Defaults
   ========================================================= */
const PRESET_COLORS = {
  "blue-black": { primary: "#3b82f6", secondary: "#06b6d4", bg: "#050811", text: "#f8fafc" },
  "blue-white": { primary: "#2563eb", secondary: "#0284c7", bg: "#f8fafc", text: "#0f172a" },
  "purple-black": { primary: "#8b5cf6", secondary: "#d946ef", bg: "#070510", text: "#f8fafc" },
};

const THEMES = ["blue-black", "blue-white", "purple-black"];
const STORAGE_THEME_KEY = "osama_portfolio_theme";
const STORAGE_LANG_KEY = "osama_portfolio_lang";
const STORAGE_CUSTOM_COLORS_KEY = "osama_portfolio_custom_colors";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isMobileViewport = () => window.innerWidth < 768;

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) === "en" ? "en" : "ar";
let currentTheme = THEMES.includes(localStorage.getItem(STORAGE_THEME_KEY))
  ? localStorage.getItem(STORAGE_THEME_KEY)
  : "blue-black";
let customColors = null;
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_COLORS_KEY) || "null");
  if (saved && saved.primary && saved.secondary && saved.bg && saved.text) {
    customColors = saved;
  }
} catch (e) {
  customColors = null;
}

let lastFocusedElement = null;

/* =========================================================
   DOM Elements
   ========================================================= */
const htmlEl = document.documentElement;
const introLoaderEl = document.getElementById("intro-loader");
const scrollProgressEl = document.getElementById("scroll-progress");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabelEl = document.getElementById("theme-label");
const langToggleBtn = document.getElementById("lang-toggle");
const langLabelEl = document.getElementById("lang-label");
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinksEl = document.getElementById("nav-links");
const certificatesGridEl = document.getElementById("certificates-grid");

const colorPanelToggleBtn = document.getElementById("color-panel-toggle");
const colorPanelEl = document.getElementById("color-panel");
const colorPanelCloseBtn = document.getElementById("color-panel-close");
const pickerPrimary = document.getElementById("picker-primary");
const pickerSecondary = document.getElementById("picker-secondary");
const pickerBg = document.getElementById("picker-bg");
const pickerText = document.getElementById("picker-text");
const contrastStatusEl = document.getElementById("contrast-status");
const randomPaletteBtn = document.getElementById("random-palette-btn");
const resetPaletteBtn = document.getElementById("reset-palette-btn");

const lightboxEl = document.getElementById("lightbox");
const lightboxBackdropEl = document.getElementById("lightbox-backdrop");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxImgEl = document.getElementById("lightbox-img");
const lightboxTitleEl = document.getElementById("lightbox-title");
const lightboxIssuerEl = document.getElementById("lightbox-issuer");

/* =========================================================
   Color Math & Full Color Control Engine
   ========================================================= */
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mixHex(hex1, hex2, weight) {
  const a = hexToRgb(hex1);
  const b = hexToRgb(hex2);
  return rgbToHex(
    a.r * (1 - weight) + b.r * weight,
    a.g * (1 - weight) + b.g * weight,
    a.b * (1 - weight) + b.b * weight
  );
}

function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function rgbaFromHex(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const CUSTOM_CSS_VARS = [
  "--bg-primary",
  "--bg-secondary",
  "--bg-surface",
  "--bg-surface-hover",
  "--bg-nav",
  "--text-primary",
  "--text-secondary",
  "--text-muted",
  "--accent-primary",
  "--accent-secondary",
  "--accent-contrast",
  "--accent-soft",
  "--border-color",
  "--border-hover",
  "--glow-1",
  "--glow-2",
];

function clearCustomCssVars() {
  CUSTOM_CSS_VARS.forEach((v) => htmlEl.style.removeProperty(v));
}

function updateContrastIndicator(bg, text) {
  if (!contrastStatusEl) return;
  const ratio = getContrastRatio(bg, text);
  const formatted = ratio.toFixed(1);
  const isGood = ratio >= 4.5;
  contrastStatusEl.classList.toggle("is-warning", !isGood);
  const template = isGood
    ? translations[currentLang].contrastGood
    : translations[currentLang].contrastLow;
  contrastStatusEl.textContent = template.replace("{ratio}", formatted);
}

function applyCustomColors(colors, save = true) {
  customColors = colors;
  if (save) {
    localStorage.setItem(STORAGE_CUSTOM_COLORS_KEY, JSON.stringify(colors));
  }

  const isDarkBg = getLuminance(colors.bg) < 0.45;
  const surfaceTarget = isDarkBg ? "#ffffff" : "#000000";
  const bgSecondary = mixHex(colors.bg, colors.primary, isDarkBg ? 0.06 : 0.05);
  const bgSurface = mixHex(colors.bg, surfaceTarget, isDarkBg ? 0.05 : 0.03);
  const bgSurfaceHover = mixHex(colors.bg, surfaceTarget, isDarkBg ? 0.09 : 0.06);

  const accentContrast = getContrastRatio(colors.primary, "#ffffff") >= 4.5 ? "#ffffff" : "#0f172a";

  htmlEl.style.setProperty("--bg-primary", colors.bg);
  htmlEl.style.setProperty("--bg-secondary", bgSecondary);
  htmlEl.style.setProperty("--bg-surface", bgSurface);
  htmlEl.style.setProperty("--bg-surface-hover", bgSurfaceHover);
  htmlEl.style.setProperty("--bg-nav", rgbaFromHex(colors.bg, 0.85));

  htmlEl.style.setProperty("--text-primary", colors.text);
  htmlEl.style.setProperty("--text-secondary", mixHex(colors.text, colors.bg, 0.2));
  htmlEl.style.setProperty("--text-muted", mixHex(colors.text, colors.bg, 0.38));

  htmlEl.style.setProperty("--accent-primary", colors.primary);
  htmlEl.style.setProperty("--accent-secondary", colors.secondary);
  htmlEl.style.setProperty("--accent-contrast", accentContrast);
  htmlEl.style.setProperty("--accent-soft", rgbaFromHex(colors.primary, 0.14));

  htmlEl.style.setProperty("--border-color", rgbaFromHex(colors.text, 0.15));
  htmlEl.style.setProperty("--border-hover", rgbaFromHex(colors.primary, 0.55));
  htmlEl.style.setProperty("--glow-1", rgbaFromHex(colors.primary, 0.22));
  htmlEl.style.setProperty("--glow-2", rgbaFromHex(colors.secondary, 0.16));

  syncColorPickers(colors);
  updateContrastIndicator(colors.bg, colors.text);

  if (heroThemeUpdater) heroThemeUpdater(colors);
  if (sphereThemeUpdater) sphereThemeUpdater(colors);
}

function syncColorPickers(colors) {
  if (!pickerPrimary) return;
  pickerPrimary.value = colors.primary;
  pickerSecondary.value = colors.secondary;
  pickerBg.value = colors.bg;
  pickerText.value = colors.text;
}

function getActivePalette() {
  return customColors || PRESET_COLORS[currentTheme] || PRESET_COLORS["blue-black"];
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
}

function generateRandomPalette() {
  const darkMode = Math.random() > 0.3;
  const hue = Math.floor(Math.random() * 360);
  const hue2 = (hue + 35 + Math.floor(Math.random() * 40)) % 360;
  const primary = hslToHex(hue, 78, darkMode ? 58 : 48);
  const secondary = hslToHex(hue2, 82, darkMode ? 55 : 44);
  const bg = darkMode ? hslToHex(hue, 28, 6) : hslToHex(hue, 30, 97);
  const text = darkMode ? "#f8fafc" : "#0f172a";
  applyCustomColors({ primary, secondary, bg, text });
}

/* =========================================================
   Word-Splitting Helper (Never splits Arabic letters)
   ========================================================= */
function splitElementByWords(el) {
  const text = el.textContent.trim();
  if (!text) return;
  const words = text.split(/\s+/);
  el.innerHTML = words
    .map((word) => `<span class="word-wrap"><span class="word">${word}</span></span>`)
    .join(" ");
}

function splitAllTitles() {
  document.querySelectorAll(".split-words").forEach(splitElementByWords);
}

/* =========================================================
   Theme & Language Functions (with smooth transition)
   ========================================================= */
let heroThemeUpdater = null;
let sphereThemeUpdater = null;
let sphereLabelsUpdater = null;

function triggerSwitchAnimation(callback) {
  if (prefersReducedMotion) {
    callback();
    return;
  }
  document.body.classList.add("is-switching");
  window.setTimeout(() => {
    callback();
    window.requestAnimationFrame(() => {
      document.body.classList.remove("is-switching");
    });
  }, 140);
}

function applyTheme(theme) {
  currentTheme = theme;
  customColors = null;
  localStorage.removeItem(STORAGE_CUSTOM_COLORS_KEY);
  clearCustomCssVars();

  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_THEME_KEY, theme);
  if (themeLabelEl) themeLabelEl.textContent = translations[currentLang].themes[theme];

  const preset = PRESET_COLORS[theme] || PRESET_COLORS["blue-black"];
  syncColorPickers(preset);
  updateContrastIndicator(preset.bg, preset.text);

  if (heroThemeUpdater) heroThemeUpdater(preset);
  if (sphereThemeUpdater) sphereThemeUpdater(preset);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];

  htmlEl.setAttribute("lang", lang);
  htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.title = dict.pageTitle;
  localStorage.setItem(STORAGE_LANG_KEY, lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  splitAllTitles();
  langLabelEl.textContent = dict.langBtn;
  if (themeLabelEl) themeLabelEl.textContent = dict.themes[currentTheme];

  const palette = getActivePalette();
  updateContrastIndicator(palette.bg, palette.text);

  renderExperience();
  renderProjects();
  renderCertificateFilters();
  renderCertificates();
  renderOptionalLists();
  if (sphereLabelsUpdater) sphereLabelsUpdater();
  if (typeof refreshEditModeUI === "function") refreshEditModeUI();
}

function cycleTheme() {
  const nextIndex = (THEMES.indexOf(currentTheme) + 1) % THEMES.length;
  triggerSwitchAnimation(() => applyTheme(THEMES[nextIndex]));
}

function toggleLanguage() {
  triggerSwitchAnimation(() => applyLanguage(currentLang === "ar" ? "en" : "ar"));
}

/* =========================================================
   Optional Lists (Tools, Soft Skills, Languages)
   ========================================================= */
function renderChipList(items, gridEl, containerEl) {
  if (!gridEl || !containerEl) return;
  if (!items || items.length === 0) {
    containerEl.hidden = true;
    gridEl.innerHTML = "";
    return false;
  }
  containerEl.hidden = false;
  gridEl.innerHTML = items
    .map((item) => {
      const label = typeof item === "string" ? item : item[currentLang] || item.en || item.ar;
      return `<span class="chip-item">${label}</span>`;
    })
    .join("");
  return true;
}

function renderOptionalLists() {
  renderChipList(tools, document.getElementById("tools-grid"), document.getElementById("tools"));

  const hasSoft = renderChipList(
    softSkills,
    document.getElementById("soft-skills-grid"),
    document.getElementById("soft-skills-block")
  );
  const hasLangs = renderChipList(
    languagesList,
    document.getElementById("languages-grid"),
    document.getElementById("languages-block")
  );
  const softLangSection = document.getElementById("soft-skills-languages");
  if (softLangSection) {
    softLangSection.hidden = !hasSoft && !hasLangs;
  }
}

/* =========================================================
   Intro Loader ("OA")
   ========================================================= */
function hideIntroLoader() {
  const profileWrap = document.getElementById("hero-profile-wrap");
  if (!introLoaderEl) {
    if (profileWrap) profileWrap.classList.add("is-entered");
    return;
  }
  if (prefersReducedMotion) {
    introLoaderEl.classList.add("is-done");
    if (profileWrap) profileWrap.classList.add("is-entered");
    return;
  }
  window.setTimeout(() => {
    introLoaderEl.classList.add("is-done");
    if (profileWrap) profileWrap.classList.add("is-entered");
  }, 550);
}

/* =========================================================
   Profile Photo, Projects, Certificates & CV Rendering
   ========================================================= */
function applyProfilePhoto() {
  const imgEl = document.getElementById("hero-profile-img");
  const placeholderEl = document.getElementById("hero-profile-placeholder");
  if (!imgEl || !placeholderEl) return;

  const src = portfolioState.profilePhoto || "assets/profile.jpg";
  imgEl.hidden = false;
  placeholderEl.hidden = true;

  imgEl.onerror = () => {
    imgEl.hidden = true;
    placeholderEl.hidden = false;
  };
  imgEl.onload = () => {
    imgEl.hidden = false;
    placeholderEl.hidden = true;
  };
  imgEl.src = src;
}

function applyCvLink() {
  document.querySelectorAll(".cv-download-link").forEach((link) => {
    if (portfolioState.cv && portfolioState.cv.dataUrl) {
      link.href = portfolioState.cv.dataUrl;
      link.setAttribute("download", portfolioState.cv.name || "Osama_Ayman_Shaban_CV.pdf");
    } else {
      link.href = "assets/Osama_Ayman_Shaban_CV.pdf";
      link.setAttribute("download", "Osama_Ayman_Shaban_CV.pdf");
    }
  });
}

function getLocalizedText(field) {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[currentLang] || field.ar || field.en || "";
}

function renderExperience() {
  const container = document.getElementById("experience-items");
  if (!container) return;
  container.innerHTML = "";
  const viewHint = currentLang === "ar" ? "اضغط لتكبير الشهادة" : "Click to enlarge certificate";

  portfolioState.experience.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card timeline-item";
    const titleText = getLocalizedText(item.title);
    const dateText = getLocalizedText(item.date);

    article.innerHTML = `
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-meta">
        <span class="badge">${getLocalizedText(item.type)}</span>
        <span class="timeline-date">${dateText}</span>
      </div>
      <h3>${titleText}</h3>
      <p>${getLocalizedText(item.desc)}</p>
    `;

    if (item.image) {
      const certBtn = document.createElement("button");
      certBtn.type = "button";
      certBtn.className = "exp-cert-btn";
      certBtn.setAttribute("aria-label", `${titleText} — ${viewHint}`);
      certBtn.innerHTML = `
        <img src="${item.image}" alt="${titleText}" class="exp-cert-thumb" loading="lazy" />
        <span class="exp-cert-hint">${viewHint}</span>
      `;
      const imgEl = certBtn.querySelector("img");
      imgEl.addEventListener("error", () => {
        certBtn.hidden = true;
      });
      certBtn.addEventListener("click", () => {
        openLightboxItem(
          { image: item.image, title: titleText, subtitle: dateText, alt: titleText },
          certBtn
        );
      });
      article.appendChild(certBtn);
    }

    container.appendChild(article);
  });
}

function renderProjects() {
  const gridEl = document.getElementById("projects-grid");
  if (!gridEl) return;
  const activeFilterBtn = document.querySelector("#projects .filter-btn.active");
  const activeFilter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
  const dict = translations[currentLang];

  gridEl.innerHTML = "";
  portfolioState.projects.forEach((proj) => {
    const card = document.createElement("article");
    const shouldHide = activeFilter !== "all" && proj.category !== activeFilter;
    card.className = `card project-card tilt-card${shouldHide ? " is-hidden" : ""}`;
    card.setAttribute("data-category", proj.category || "digital-marketing");

    const thumbHtml = proj.image
      ? `<div class="project-thumb"><img src="${proj.image}" alt="${getLocalizedText(proj.title)}" loading="lazy" /></div>`
      : "";

    const roleText = getLocalizedText(proj.role);
    const resultText = getLocalizedText(proj.result);
    const roleRow = roleText
      ? `<div><dt>${dict.projRoleLabel}</dt><dd>${roleText}</dd></div>`
      : "";
    const resultRow = resultText
      ? `<div><dt>${dict.projResultLabel}</dt><dd>${resultText}</dd></div>`
      : "";
    const detailsHtml = roleRow || resultRow
      ? `<dl class="project-details">${roleRow}${resultRow}</dl>`
      : "";

    card.innerHTML = `
      <div class="project-top">
        ${thumbHtml}
        <span class="badge">${getLocalizedText(proj.tag)}</span>
        <h3>${getLocalizedText(proj.title)}</h3>
        <p class="project-desc">${getLocalizedText(proj.desc)}</p>
      </div>
      ${detailsHtml}
    `;
    gridEl.appendChild(card);
  });

  bindTiltToCards(gridEl.querySelectorAll(".tilt-card"));
}

const CERT_CATEGORY_LABELS = {
  Banking: { ar: "التدريب والبنوك", en: "Internships & Banking" },
  HR: { ar: "الموارد البشرية", en: "HR" },
  Marketing: { ar: "التسويق والتجارة الإلكترونية", en: "Marketing" },
  "AI & Data": { ar: "الذكاء الاصطناعي والبيانات", en: "AI & Data" },
  "Project Management": { ar: "إدارة المشاريع", en: "Project Management" },
  Entrepreneurship: { ar: "ريادة الأعمال", en: "Entrepreneurship" },
  Languages: { ar: "اللغات", en: "Languages" },
};

let activeCertCategory = "all";

function formatCertSubtitle(cert) {
  const issuer = getLocalizedText(cert.issuer);
  const date = getLocalizedText(cert.date);
  return [issuer, date].filter(Boolean).join(" • ");
}

function renderCertificateFilters() {
  const container = document.getElementById("certificate-filters");
  if (!container) return;

  const categories = [];
  portfolioState.certificates.forEach((cert) => {
    const cat = cert.category;
    if (cat && !categories.includes(cat)) categories.push(cat);
  });

  if (activeCertCategory !== "all" && !categories.includes(activeCertCategory)) {
    activeCertCategory = "all";
  }

  const allLabel = translations[currentLang].certFilterAll || "All";
  container.innerHTML = "";

  const makeBtn = (catValue, labelText) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn cert-filter-btn magnetic${activeCertCategory === catValue ? " active" : ""}`;
    btn.setAttribute("data-cert-filter", catValue);
    btn.textContent = labelText;
    btn.addEventListener("click", () => {
      activeCertCategory = catValue;
      renderCertificateFilters();
      renderCertificates();
      if (typeof gsap !== "undefined" && !prefersReducedMotion) {
        gsap.fromTo(
          "#certificates-grid .certificate-card",
          { opacity: 0, y: 14, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.03, ease: "power2.out", clearProps: "transform" }
        );
      }
    });
    return btn;
  };

  container.appendChild(makeBtn("all", allLabel));
  categories.forEach((cat) => {
    const labelObj = CERT_CATEGORY_LABELS[cat];
    const labelText = labelObj ? labelObj[currentLang] : cat;
    container.appendChild(makeBtn(cat, labelText));
  });
}

function renderCertificates() {
  certificatesGridEl.innerHTML = "";

  portfolioState.certificates.forEach((cert, index) => {
    const category = cert.category || "all";
    if (activeCertCategory !== "all" && category !== activeCertCategory) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card certificate-card tilt-card";
    btn.setAttribute("data-cert-category", category);
    const titleText = getLocalizedText(cert.title);
    const issuerText = formatCertSubtitle(cert);
    const altText = getLocalizedText(cert.alt) || titleText;
    btn.setAttribute("aria-label", titleText);

    btn.innerHTML = `
      <div class="certificate-thumb">
        <img src="${cert.image}" alt="${altText}" loading="lazy" />
        <div class="certificate-thumb-fallback" hidden>${titleText}</div>
      </div>
      <div class="certificate-info">
        <h3>${titleText}</h3>
        <p>${issuerText}</p>
      </div>
    `;

    const imgEl = btn.querySelector("img");
    const fallbackEl = btn.querySelector(".certificate-thumb-fallback");
    imgEl.addEventListener("error", () => {
      imgEl.hidden = true;
      fallbackEl.hidden = false;
    });

    btn.addEventListener("click", () => openLightbox(index, btn));
    certificatesGridEl.appendChild(btn);
  });

  bindTiltToCards(certificatesGridEl.querySelectorAll(".tilt-card"));
}

function initCertificateFilters() {
  renderCertificateFilters();
}

function openLightboxItem(item, triggerEl) {
  if (!item || !item.image) return;
  lastFocusedElement = triggerEl || document.activeElement;
  lightboxImgEl.src = item.image;
  lightboxImgEl.alt = item.alt || item.title || "";
  lightboxTitleEl.textContent = item.title || "";
  lightboxIssuerEl.textContent = item.subtitle || "";

  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxCloseBtn.focus();
}

function openLightbox(index, triggerEl) {
  const cert = portfolioState.certificates[index];
  if (!cert) return;

  const titleText = getLocalizedText(cert.title);
  openLightboxItem(
    {
      image: cert.image,
      title: titleText,
      subtitle: formatCertSubtitle(cert),
      alt: getLocalizedText(cert.alt) || titleText,
    },
    triggerEl
  );
}

function closeLightbox() {
  if (lightboxEl.hidden) return;
  lightboxEl.hidden = true;
  lightboxImgEl.src = "";
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

/* =========================================================
   Three.js Hero Scene (Particle Network + Wireframes)
   ========================================================= */
function initHero3D() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("hero");
  if (!canvas || !heroSection || typeof THREE === "undefined" || prefersReducedMotion) {
    if (canvas) canvas.style.display = "none";
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    canvas.style.display = "none";
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 16;

  const palette = getActivePalette();

  const particleCount = isMobileViewport() ? 36 : 80;
  const maxDist = isMobileViewport() ? 3.8 : 4.2;
  const bounds = { x: 14, y: 8, z: 6 };

  const positions = new Float32Array(particleCount * 3);
  const velocities = [];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * bounds.x * 2;
    positions[i * 3 + 1] = (Math.random() - 0.5) * bounds.y * 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z * 2;
    velocities.push({
      x: (Math.random() - 0.5) * 0.014,
      y: (Math.random() - 0.5) * 0.014,
      z: (Math.random() - 0.5) * 0.01,
    });
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: palette.primary,
    size: 0.14,
    transparent: true,
    opacity: 0.85,
  });
  scene.add(new THREE.Points(particleGeo, particleMat));

  const linePositions = new Float32Array(particleCount * particleCount * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: palette.secondary,
    transparent: true,
    opacity: 0.22,
  });
  scene.add(new THREE.LineSegments(lineGeo, lineMat));

  const wireframeGroup = new THREE.Group();
  const shapeMat1 = new THREE.MeshBasicMaterial({
    color: palette.primary,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const shapeMat2 = new THREE.MeshBasicMaterial({
    color: palette.secondary,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  });

  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 0), shapeMat1);
  ico.position.set(6.5, 2.2, -2);
  const oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), shapeMat2);
  oct.position.set(-7, -2.5, -1);
  const torus = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.38, 8, 20), shapeMat1);
  torus.position.set(4.5, -3.8, -3);

  wireframeGroup.add(ico, oct, torus);
  scene.add(wireframeGroup);

  heroThemeUpdater = (colors) => {
    particleMat.color.set(colors.primary);
    lineMat.color.set(colors.secondary);
    shapeMat1.color.set(colors.primary);
    shapeMat2.color.set(colors.secondary);
  };

  function resize() {
    const width = heroSection.clientWidth;
    const height = heroSection.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const updatePointer = (clientX, clientY) => {
    const rect = heroSection.getBoundingClientRect();
    pointer.targetX = ((clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.targetY = ((clientY - rect.top) / rect.height - 0.5) * -2;
  };
  heroSection.addEventListener("mousemove", (e) => updatePointer(e.clientX, e.clientY));
  heroSection.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );

  let isHeroVisible = true;
  let rafId = null;

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) animate();
      },
      { threshold: 0.05 }
    );
    obs.observe(heroSection);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isHeroVisible && !rafId) animate();
  });

  function animate() {
    if (!isHeroVisible || document.hidden) {
      rafId = null;
      return;
    }

    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    camera.position.x = pointer.x * 1.4;
    camera.position.y = pointer.y * 0.9;
    camera.lookAt(0, 0, 0);

    const posAttr = particleGeo.attributes.position;
    let lineVertexCount = 0;

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      positions[ix] += velocities[i].x;
      positions[ix + 1] += velocities[i].y;
      positions[ix + 2] += velocities[i].z;

      if (Math.abs(positions[ix]) > bounds.x) velocities[i].x *= -1;
      if (Math.abs(positions[ix + 1]) > bounds.y) velocities[i].y *= -1;
      if (Math.abs(positions[ix + 2]) > bounds.z) velocities[i].z *= -1;

      for (let j = i + 1; j < particleCount; j++) {
        const jx = j * 3;
        const dx = positions[ix] - positions[jx];
        const dy = positions[ix + 1] - positions[jx + 1];
        const dz = positions[ix + 2] - positions[jx + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDist * maxDist) {
          linePositions[lineVertexCount++] = positions[ix];
          linePositions[lineVertexCount++] = positions[ix + 1];
          linePositions[lineVertexCount++] = positions[ix + 2];
          linePositions[lineVertexCount++] = positions[jx];
          linePositions[lineVertexCount++] = positions[jx + 1];
          linePositions[lineVertexCount++] = positions[jx + 2];
        }
      }
    }

    posAttr.needsUpdate = true;
    lineGeo.setDrawRange(0, lineVertexCount / 3);
    lineGeo.attributes.position.needsUpdate = true;

    ico.rotation.x += 0.003;
    ico.rotation.y += 0.004;
    oct.rotation.x -= 0.004;
    oct.rotation.y += 0.003;
    torus.rotation.x += 0.0025;
    torus.rotation.z -= 0.0035;

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  }

  animate();
}

/* =========================================================
   Rotating 3D Sphere of Marketing Skills
   ========================================================= */
function initSkillsSphere() {
  const wrapEl = document.getElementById("skills-sphere-wrap");
  const canvas = document.getElementById("skills-sphere-canvas");
  const labelsEl = document.getElementById("skills-sphere-labels");
  const fallbackEl = document.getElementById("skills-sphere-fallback");
  if (!wrapEl || !labelsEl || !fallbackEl) return;

  function renderFallback() {
    wrapEl.style.display = "none";
    fallbackEl.hidden = false;
    fallbackEl.innerHTML = translations[currentLang].sphereSkills
      .map((skill) => `<span class="badge">${skill}</span>`)
      .join("");
  }

  if (prefersReducedMotion) {
    renderFallback();
    sphereLabelsUpdater = renderFallback;
    return;
  }

  let sphereMesh = null;
  let sphereMat = null;
  let renderer = null;
  let scene = null;
  let camera = null;

  if (canvas && typeof THREE !== "undefined") {
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
      camera.position.z = 5.5;
      const palette = getActivePalette();
      sphereMat = new THREE.MeshBasicMaterial({
        color: palette.primary,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      sphereMesh = new THREE.Mesh(new THREE.SphereGeometry(1.75, 14, 10), sphereMat);
      scene.add(sphereMesh);

      const resizeCanvas = () => {
        const w = wrapEl.clientWidth;
        const h = wrapEl.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      sphereThemeUpdater = (colors) => {
        if (sphereMat) sphereMat.color.set(colors.primary);
      };
    } catch (e) {
      canvas.style.display = "none";
    }
  }

  let points = [];
  function buildTags() {
    labelsEl.innerHTML = "";
    const skills = translations[currentLang].sphereSkills;
    const n = skills.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    points = skills.map((label, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const el = document.createElement("span");
      el.className = "sphere-tag";
      el.textContent = label;
      labelsEl.appendChild(el);
      return {
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        el,
      };
    });
  }

  buildTags();
  sphereLabelsUpdater = buildTags;

  let angleX = 0.004;
  let angleY = 0.008;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let isVisible = true;
  let rafId = null;

  labelsEl.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    angleY = dx * 0.004;
    angleX = dy * 0.004;
  });

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) tick();
      },
      { threshold: 0.05 }
    );
    obs.observe(wrapEl);
  }

  function tick() {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    if (!isDragging) {
      angleX += (0.003 - angleX) * 0.03;
      angleY += (0.007 - angleY) * 0.03;
    }

    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const radius = Math.min(wrapEl.clientWidth, wrapEl.clientHeight) * 0.34;

    points.forEach((p) => {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      p.x = x1;
      p.y = y2;
      p.z = z2;

      const scale = (z2 + 2.2) / 3.2;
      const opacity = Math.max(0.28, (z2 + 1.4) / 2.4);
      const px = p.x * radius;
      const py = p.y * radius;

      p.el.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), calc(-50% + ${py.toFixed(1)}px), 0) scale(${scale.toFixed(2)})`;
      p.el.style.opacity = opacity.toFixed(2);
      p.el.style.zIndex = String(Math.round((z2 + 1) * 10));
    });

    if (sphereMesh && renderer && scene && camera) {
      sphereMesh.rotation.y += angleY;
      sphereMesh.rotation.x += angleX;
      renderer.render(scene, camera);
    }

    rafId = window.requestAnimationFrame(tick);
  }

  tick();
}

/* =========================================================
   3D Tilt Effect on Project & Certificate Cards
   ========================================================= */
function bindTiltToCards(cards) {
  if (!isDesktopPointer || prefersReducedMotion) return;

  cards.forEach((card) => {
    if (card.dataset.tiltBound === "true") return;
    card.dataset.tiltBound = "true";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 9).toFixed(2);
      const rotateY = (x * 9).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* =========================================================
   Custom Cursor & Magnetic Buttons (Desktop Only)
   ========================================================= */
function initDesktopInteractions() {
  if (!isDesktopPointer || prefersReducedMotion) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (dot && ring) {
    document.body.classList.add("has-custom-cursor");
    let ringX = 0;
    let ringY = 0;
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    });

    const followCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      window.requestAnimationFrame(followCursor);
    };
    followCursor();

    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, .card")) {
        ring.classList.add("is-hovering");
      } else {
        ring.classList.remove("is-hovering");
      }
    });
  }

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* =========================================================
   Project Filtering, FAQ Accordion & Contact Interactions
   ========================================================= */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll("#projects .filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const projectCards = document.querySelectorAll(".project-card");
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow && typeof gsap !== "undefined" && !prefersReducedMotion) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 16, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out", clearProps: "transform" }
          );
        }
      });
    });
  });
}

function initFaqAccordion() {
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        }
      } catch (e) {
        // Fallback if clipboard API is restricted
      }
      btn.classList.add("is-copied");
      btn.textContent = translations[currentLang].copiedBtn;
      window.setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = translations[currentLang].copyBtn;
      }, 1600);
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const subject = document.getElementById("form-subject").value.trim();
    const message = document.getElementById("form-message").value.trim();

    const body = `${message}\n\n---\n${name}\n${email}`;
    const mailtoUrl = `mailto:osamaayman222220@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });
}

function initColorPanel() {
  if (!colorPanelToggleBtn || !colorPanelEl) return;

  const togglePanel = (open) => {
    const shouldOpen = typeof open === "boolean" ? open : colorPanelEl.hidden;
    colorPanelEl.hidden = !shouldOpen;
    colorPanelToggleBtn.setAttribute("aria-expanded", String(shouldOpen));
  };

  colorPanelToggleBtn.addEventListener("click", () => togglePanel());
  colorPanelCloseBtn.addEventListener("click", () => togglePanel(false));

  const onPickerInput = () => {
    applyCustomColors({
      primary: pickerPrimary.value,
      secondary: pickerSecondary.value,
      bg: pickerBg.value,
      text: pickerText.value,
    });
  };

  [pickerPrimary, pickerSecondary, pickerBg, pickerText].forEach((input) => {
    if (input) input.addEventListener("input", onPickerInput);
  });

  if (randomPaletteBtn) {
    randomPaletteBtn.addEventListener("click", generateRandomPalette);
  }

  if (resetPaletteBtn) {
    resetPaletteBtn.addEventListener("click", () => applyTheme(currentTheme));
  }
}

/* =========================================================
   GSAP + ScrollTrigger Motion Graphics (with fallback)
   ========================================================= */
function initMotionGraphics() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || prefersReducedMotion) {
    if (scrollProgressEl) {
      window.addEventListener(
        "scroll",
        () => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
          scrollProgressEl.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
        },
        { passive: true }
      );
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (scrollProgressEl) {
    gsap.to(scrollProgressEl, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
      },
    });
  }

  gsap.from(".hero .word", {
    yPercent: 110,
    opacity: 0,
    duration: 0.7,
    stagger: 0.05,
    ease: "power3.out",
    delay: 0.35,
  });

  gsap.from(".hero-anim", {
    y: 22,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: "power2.out",
    delay: 0.45,
  });

  document.querySelectorAll(".reveal-section").forEach((section) => {
    if (section.hidden) return;

    const words = section.querySelectorAll(".section-title .word, .cv-text .word");
    if (words.length) {
      gsap.from(words, {
        yPercent: 105,
        opacity: 0,
        duration: 0.55,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    }

    const cards = section.querySelectorAll(".card");
    if (cards.length) {
      gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });
    }
  });

  document.querySelectorAll(".draw-svg").forEach((svg) => {
    const shapes = svg.querySelectorAll("path, circle, rect, line, polyline, polygon");
    shapes.forEach((shape) => {
      if (typeof shape.getTotalLength === "function") {
        const len = shape.getTotalLength();
        shape.style.strokeDasharray = String(len);
        shape.style.strokeDashoffset = String(len);
        gsap.to(shape, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: svg,
            start: "top 85%",
            once: true,
          },
        });
      }
    });
  });

  document.querySelectorAll(".timeline").forEach((timelineEl) => {
    const progressEl = timelineEl.querySelector("[data-timeline-progress]");
    if (progressEl) {
      gsap.to(progressEl, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timelineEl,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 0.25,
        },
      });
    }
  });
}

/* =========================================================
   Mobile Menu & Event Listeners
   ========================================================= */
function closeMobileMenu() {
  navLinksEl.classList.remove("open");
  menuToggleBtn.setAttribute("aria-expanded", "false");
}

if (themeToggleBtn) themeToggleBtn.addEventListener("click", cycleTheme);
langToggleBtn.addEventListener("click", toggleLanguage);

menuToggleBtn.addEventListener("click", () => {
  const isOpen = navLinksEl.classList.toggle("open");
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightboxBackdropEl.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeMobileMenu();
    if (colorPanelEl && !colorPanelEl.hidden) {
      colorPanelEl.hidden = true;
      colorPanelToggleBtn.setAttribute("aria-expanded", "false");
    }
  }
});

/* =========================================================
   IndexedDB, Image Compression & Edit Mode (?edit=1)
   ========================================================= */
const IDB_NAME = "osama_portfolio_db";
const IDB_STORE = "portfolio_data";
const IDB_KEY = "main";
let refreshEditModeUI = null;

function openPortfolioDb() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB not supported"));
      return;
    }
    const req = window.indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const IDB_FALLBACK_KEY = "osama_portfolio_fallback_v1";

async function idbLoadState() {
  try {
    const db = await openPortfolioDb();
    const res = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    });
    if (res) return res;
  } catch (e) {
    // Fall through to localStorage fallback
  }
  try {
    const raw = localStorage.getItem(IDB_FALLBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

async function idbSaveState(state) {
  try {
    const db = await openPortfolioDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const req = tx.objectStore(IDB_STORE).put(state, IDB_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error || new Error("IndexedDB write failed"));
      tx.oncomplete = () => db.close();
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error("IndexedDB transaction failed"));
      };
    });
    return;
  } catch (idbErr) {
    try {
      localStorage.setItem(IDB_FALLBACK_KEY, JSON.stringify(state));
      return;
    } catch (lsErr) {
      throw idbErr;
    }
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function isImageFile(file) {
  if (!file) return false;
  return file.type.startsWith("image/") || /\.(jpe?g|png|webp|gif|bmp|svg)$/i.test(file.name);
}

async function compressImageFile(file, maxDim = 1400, quality = 0.82) {
  if (!isImageFile(file)) {
    throw new Error("INVALID_IMAGE");
  }
  const dataUrl = await readFileAsDataUrl(file);
  if (file.type === "image/svg+xml") {
    return dataUrl;
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
      resolve(canvas.toDataURL(outputType, quality));
    };
    img.onerror = () => reject(new Error("INVALID_IMAGE"));
    img.src = dataUrl;
  });
}

function mergePortfolioData(source) {
  if (!source || typeof source !== "object") return;
  if ("profilePhoto" in source) portfolioState.profilePhoto = source.profilePhoto;
  if ("cv" in source) portfolioState.cv = source.cv;
  if (Array.isArray(source.experience)) portfolioState.experience = source.experience;
  if (Array.isArray(source.projects)) portfolioState.projects = source.projects;

  if (Array.isArray(source.certificates)) {
    const base = getBaseCertificates();
    const baseImages = new Set(base.map((c) => c.image));
    const additions = source.certificates.filter((c) => {
      if (!c || !c.image) return false;
      if (c.image.endsWith(".svg")) return false;
      return !baseImages.has(c.image);
    });
    portfolioState.certificates = [...additions, ...base];
  }
}

function initUploadPanel() {
  const modal = document.getElementById("upload-modal");
  const backdrop = document.getElementById("upload-backdrop");
  const closeBtn = document.getElementById("upload-panel-close");
  const openBtns = document.querySelectorAll("[data-open-upload]");
  const exportBtn = document.getElementById("export-data-btn");
  const statusEl = document.getElementById("upload-status");

  const form = document.getElementById("upload-form");
  const formHeading = document.getElementById("upload-form-heading");
  const dropzone = document.getElementById("upload-dropzone");
  const fileInput = document.getElementById("upload-file-input");
  const fileNameEl = document.getElementById("upload-file-name");
  const targetSelect = document.getElementById("upload-target");
  const certCatWrap = document.getElementById("upload-cert-category-wrap");
  const certCatSelect = document.getElementById("upload-cert-category");
  const metaFieldsWrap = document.getElementById("upload-meta-fields");
  const titleInput = document.getElementById("upload-title");
  const issuerInput = document.getElementById("upload-issuer");
  const dateInput = document.getElementById("upload-date");

  const previewBox = document.getElementById("upload-preview-box");
  const previewImg = document.getElementById("upload-preview-img");
  const previewTitle = document.getElementById("upload-preview-title");
  const previewSub = document.getElementById("upload-preview-sub");
  const cancelEditBtn = document.getElementById("upload-cancel-edit-btn");
  const managerEl = document.getElementById("upload-items-manager");

  if (!modal || !form) return;

  let pendingFile = null;
  let editingRef = null;
  let statusTimer = null;

  function showStatus(msgKey, isError = false, detail = "") {
    if (!statusEl) return;
    window.clearTimeout(statusTimer);
    statusEl.hidden = false;
    statusEl.classList.toggle("is-error", isError);
    const baseMsg = translations[currentLang][msgKey] || msgKey;
    statusEl.textContent = detail ? `${baseMsg} (${detail})` : baseMsg;
    statusEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    statusTimer = window.setTimeout(() => {
      statusEl.hidden = true;
    }, 5000);
  }

  function updateFieldVisibility() {
    const target = targetSelect.value;
    const isMediaOnly = target === "profile" || target === "cv";
    certCatWrap.hidden = target !== "certificates";
    metaFieldsWrap.hidden = isMediaOnly;
    updatePreview();
  }

  function updatePreview() {
    const titleVal = titleInput.value.trim();
    const issuerVal = issuerInput.value.trim();
    const dateVal = dateInput.value.trim();
    const hasFile = Boolean(pendingFile && pendingFile.dataUrl);
    const hasText = Boolean(titleVal || issuerVal || dateVal);

    if (!hasFile && !hasText) {
      previewBox.hidden = true;
      return;
    }

    previewBox.hidden = false;
    if (hasFile && !pendingFile.isPdf) {
      previewImg.src = pendingFile.dataUrl;
      previewImg.hidden = false;
    } else {
      previewImg.hidden = true;
    }

    previewTitle.textContent = titleVal || (pendingFile ? pendingFile.name : "");
    const parts = [issuerVal, dateVal].filter(Boolean);
    previewSub.textContent = parts.join(" • ") || (pendingFile && pendingFile.isPdf ? "PDF" : "");
  }

  function resetFormState() {
    pendingFile = null;
    editingRef = null;
    form.reset();
    targetSelect.disabled = false;
    fileNameEl.textContent = "";
    cancelEditBtn.hidden = true;
    formHeading.textContent = translations[currentLang].uploadStepTitle;
    updateFieldVisibility();
  }

  async function handleChosenFile(file) {
    if (!file) return;
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const isImage = isImageFile(file);
    const target = targetSelect.value;

    if (!isPdf && !isImage) {
      showStatus("msgInvalidFile", true);
      return;
    }
    if (target === "profile" && !isImage) {
      showStatus("msgImageOnlyForProfile", true);
      return;
    }
    if (target === "cv" && !isPdf) {
      showStatus("msgPdfOnlyForCv", true);
      return;
    }

    try {
      const dataUrl = isPdf
        ? await readFileAsDataUrl(file)
        : await compressImageFile(file, target === "profile" ? 1000 : 1400, 0.82);
      pendingFile = { dataUrl, isPdf, name: file.name };
      fileNameEl.textContent = file.name;
      updatePreview();
    } catch (err) {
      showStatus("msgInvalidFile", true, err && err.message ? err.message : "");
    }
  }

  async function persistAll(msgKey) {
    applyProfilePhoto();
    applyCvLink();
    renderExperience();
    renderProjects();
    renderCertificateFilters();
    renderCertificates();
    renderManagerList();

    try {
      await idbSaveState(portfolioState);
      if (msgKey) showStatus(msgKey, false);
    } catch (e) {
      showStatus("msgSaveError", true, e && e.message ? e.message : "");
    }
  }

  function moveItem(fromSection, index, toSection) {
    if (fromSection === toSection) return;
    const sourceArr = portfolioState[fromSection];
    if (!Array.isArray(sourceArr) || !sourceArr[index]) return;
    const [raw] = sourceArr.splice(index, 1);

    const titleText = getLocalizedText(raw.title);
    const subText =
      fromSection === "certificates"
        ? getLocalizedText(raw.issuer)
        : fromSection === "experience"
        ? getLocalizedText(raw.date)
        : getLocalizedText(raw.desc);
    const imgUrl = raw.image || "";

    if (toSection === "certificates") {
      portfolioState.certificates.unshift({
        category: raw.category || "Banking",
        image: imgUrl,
        title: { ar: titleText, en: titleText },
        issuer: { ar: subText, en: subText },
        alt: { ar: titleText, en: titleText },
      });
    } else if (toSection === "experience") {
      portfolioState.experience.unshift({
        type: { ar: "خبرة", en: "Experience" },
        date: { ar: subText, en: subText },
        title: { ar: titleText, en: titleText },
        desc: { ar: subText, en: subText },
        image: imgUrl,
      });
    } else if (toSection === "projects") {
      portfolioState.projects.unshift({
        category: "digital-marketing",
        image: imgUrl,
        tag: { ar: "مشروع", en: "Project" },
        title: { ar: titleText, en: titleText },
        desc: { ar: subText, en: subText },
        role: { ar: "", en: "" },
        result: { ar: "", en: "" },
      });
    }
  }

  function renderManagerList() {
    if (!managerEl) return;
    const dict = translations[currentLang];
    managerEl.innerHTML = "";

    if (portfolioState.profilePhoto) {
      const card = document.createElement("div");
      card.className = "manager-item-card";
      card.innerHTML = `
        <div class="manager-item-head">
          <img src="${portfolioState.profilePhoto}" alt="" class="edit-thumb" />
          <div class="manager-item-text">
            <strong>${dict.targetProfile}</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-sm">${dict.editDeleteBtn}</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", async () => {
        portfolioState.profilePhoto = null;
        await persistAll("msgDeletedItem");
      });
      managerEl.appendChild(card);
    }

    if (portfolioState.cv && portfolioState.cv.name) {
      const card = document.createElement("div");
      card.className = "manager-item-card";
      card.innerHTML = `
        <div class="manager-item-head">
          <div class="manager-item-text">
            <strong>${dict.targetCv}</strong>
            <span>${portfolioState.cv.name}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm">${dict.editDeleteBtn}</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", async () => {
        portfolioState.cv = null;
        await persistAll("msgDeletedItem");
      });
      managerEl.appendChild(card);
    }

    const sections = [
      { key: "certificates", label: dict.targetCertificates },
      { key: "experience", label: dict.targetExperience },
      { key: "projects", label: dict.targetProjects },
    ];

    sections.forEach(({ key, label }) => {
      portfolioState[key].forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "manager-item-card";
        const titleText = getLocalizedText(item.title) || label;
        const thumb = item.image ? `<img src="${item.image}" alt="" class="edit-thumb" />` : "";
        card.innerHTML = `
          <div class="manager-item-head">
            ${thumb}
            <div class="manager-item-text">
              <strong>${titleText}</strong>
              <span>${label}</span>
            </div>
          </div>
          <div class="manager-item-controls">
            <button type="button" class="btn btn-secondary btn-sm" data-action="edit">${dict.editItemBtn}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="delete">${dict.editDeleteBtn}</button>
            <select class="manager-move-select" aria-label="${dict.moveToLabel}">
              <option value="">${dict.moveToLabel}</option>
              ${sections
                .filter((s) => s.key !== key)
                .map((s) => `<option value="${s.key}">${s.label}</option>`)
                .join("")}
            </select>
          </div>
        `;

        card.querySelector('[data-action="edit"]').addEventListener("click", () => {
          editingRef = { section: key, index };
          targetSelect.value = key;
          targetSelect.disabled = true;
          updateFieldVisibility();

          titleInput.value = getLocalizedText(item.title);
          if (key === "certificates") {
            certCatSelect.value = item.category || "internships-banking";
            const parts = getLocalizedText(item.issuer).split("•").map((s) => s.trim());
            issuerInput.value = parts[0] || "";
            dateInput.value = parts[1] || "";
          } else if (key === "experience") {
            issuerInput.value = getLocalizedText(item.type);
            dateInput.value = getLocalizedText(item.date);
          } else {
            issuerInput.value = getLocalizedText(item.desc);
            dateInput.value = getLocalizedText(item.result);
          }

          pendingFile = item.image ? { dataUrl: item.image, isPdf: false, name: titleText } : null;
          cancelEditBtn.hidden = false;
          formHeading.textContent = translations[currentLang].uploadEditStepTitle;
          updatePreview();
          form.scrollIntoView({ behavior: "smooth", block: "start" });
        });

        card.querySelector('[data-action="delete"]').addEventListener("click", async () => {
          portfolioState[key].splice(index, 1);
          await persistAll("msgDeletedItem");
        });

        card.querySelector(".manager-move-select").addEventListener("change", async (e) => {
          const dest = e.target.value;
          if (!dest) return;
          moveItem(key, index, dest);
          await persistAll("msgMovedItem");
        });

        managerEl.appendChild(card);
      });
    });
  }

  refreshEditModeUI = () => {
    formHeading.textContent = editingRef
      ? translations[currentLang].uploadEditStepTitle
      : translations[currentLang].uploadStepTitle;
    renderManagerList();
  };

  function openModal() {
    closeMobileMenu();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    renderManagerList();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  fileInput.addEventListener("click", (e) => e.stopPropagation());
  dropzone.addEventListener("click", (e) => {
    if (e.target !== fileInput) fileInput.click();
  });
  dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) handleChosenFile(file);
    fileInput.value = "";
  });

  ["dragenter", "dragover"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
    });
  });
  dropzone.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) handleChosenFile(file);
  });

  targetSelect.addEventListener("change", updateFieldVisibility);
  [titleInput, issuerInput, dateInput].forEach((inp) => inp.addEventListener("input", updatePreview));
  cancelEditBtn.addEventListener("click", resetFormState);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const target = targetSelect.value;
    const titleVal = titleInput.value.trim();
    const issuerVal = issuerInput.value.trim();
    const dateVal = dateInput.value.trim();

    if (target === "profile") {
      if (!pendingFile || pendingFile.isPdf) {
        showStatus("msgImageOnlyForProfile", true);
        return;
      }
      portfolioState.profilePhoto = pendingFile.dataUrl;
      resetFormState();
      await persistAll("msgSavedItem");
      return;
    }

    if (target === "cv") {
      if (!pendingFile || !pendingFile.isPdf) {
        showStatus("msgPdfOnlyForCv", true);
        return;
      }
      portfolioState.cv = { name: pendingFile.name, dataUrl: pendingFile.dataUrl };
      resetFormState();
      await persistAll("msgSavedItem");
      return;
    }

    if (!pendingFile && !titleVal && !issuerVal && !dateVal) {
      showStatus("msgNeedFile", true);
      return;
    }

    const fallbackTitle = pendingFile ? pendingFile.name.replace(/\.[^.]+$/, "") : "";
    const finalTitle = titleVal || fallbackTitle;
    const imgUrl = pendingFile && !pendingFile.isPdf ? pendingFile.dataUrl : "";

    if (editingRef) {
      const { section, index } = editingRef;
      const existing = portfolioState[section][index];
      if (existing) {
        const finalImg = imgUrl || existing.image || "";
        if (section === "certificates") {
          const issuerStr = [issuerVal, dateVal].filter(Boolean).join(" • ");
          portfolioState.certificates[index] = {
            ...existing,
            category: certCatSelect.value,
            image: finalImg,
            title: { ar: finalTitle, en: finalTitle },
            issuer: { ar: issuerStr, en: issuerStr },
            alt: { ar: finalTitle, en: finalTitle },
          };
        } else if (section === "experience") {
          portfolioState.experience[index] = {
            ...existing,
            type: { ar: issuerVal || getLocalizedText(existing.type), en: issuerVal || getLocalizedText(existing.type) },
            date: { ar: dateVal, en: dateVal },
            title: { ar: finalTitle, en: finalTitle },
            image: finalImg,
          };
        } else if (section === "projects") {
          portfolioState.projects[index] = {
            ...existing,
            image: finalImg,
            title: { ar: finalTitle, en: finalTitle },
            desc: { ar: issuerVal || getLocalizedText(existing.desc), en: issuerVal || getLocalizedText(existing.desc) },
            result: { ar: dateVal || getLocalizedText(existing.result), en: dateVal || getLocalizedText(existing.result) },
          };
        }
      }
      resetFormState();
      await persistAll("msgUpdatedItem");
      return;
    }

    if (target === "certificates") {
      const issuerStr = [issuerVal, dateVal].filter(Boolean).join(" • ");
      portfolioState.certificates.unshift({
        category: certCatSelect.value,
        image: imgUrl,
        title: { ar: finalTitle, en: finalTitle },
        issuer: { ar: issuerStr, en: issuerStr },
        alt: { ar: finalTitle, en: finalTitle },
      });
    } else if (target === "experience") {
      portfolioState.experience.unshift({
        type: { ar: issuerVal || "خبرة", en: issuerVal || "Experience" },
        date: { ar: dateVal, en: dateVal },
        title: { ar: finalTitle, en: finalTitle },
        desc: { ar: issuerVal ? `${issuerVal}${dateVal ? " — " + dateVal : ""}` : finalTitle, en: issuerVal ? `${issuerVal}${dateVal ? " — " + dateVal : ""}` : finalTitle },
        image: imgUrl,
      });
    } else if (target === "projects") {
      portfolioState.projects.unshift({
        category: "digital-marketing",
        image: imgUrl,
        tag: { ar: "مشروع", en: "Project" },
        title: { ar: finalTitle, en: finalTitle },
        desc: { ar: issuerVal || finalTitle, en: issuerVal || finalTitle },
        role: { ar: "", en: "" },
        result: { ar: dateVal || "", en: dateVal || "" },
      });
    }

    resetFormState();
    await persistAll("msgSavedItem");
  });

  exportBtn.addEventListener("click", () => {
    const content = `// Exported portfolio data — replace data.js in your project folder\nwindow.PORTFOLIO_DATA = ${JSON.stringify(
      portfolioState,
      null,
      2
    )};\n`;
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showStatus("msgExported", false);
  });

  updateFieldVisibility();
}

async function initPortfolioData() {
  if (window.PORTFOLIO_DATA) {
    mergePortfolioData(window.PORTFOLIO_DATA);
  }
  const saved = await idbLoadState();
  if (saved) {
    try {
      let dirty = false;
      if (!localStorage.getItem("osama_profile_v2_cleared") && saved.profilePhoto) {
        saved.profilePhoto = null;
        dirty = true;
      }
      if (!localStorage.getItem("osama_cv_v2_cleared") && saved.cv) {
        saved.cv = null;
        dirty = true;
      }
      if (dirty) {
        await idbSaveState(saved);
      }
      localStorage.setItem("osama_profile_v2_cleared", "1");
      localStorage.setItem("osama_cv_v2_cleared", "1");
    } catch (e) {
      // Ignore storage error
    }
    mergePortfolioData(saved);
  } else {
    try {
      localStorage.setItem("osama_profile_v2_cleared", "1");
      localStorage.setItem("osama_cv_v2_cleared", "1");
    } catch (e) {
      // Ignore storage error
    }
  }
  applyProfilePhoto();
  applyCvLink();
  renderExperience();
  renderProjects();
  renderCertificateFilters();
  renderCertificates();
  if (refreshEditModeUI) refreshEditModeUI();
}

/* =========================================================
   Initialize Everything
   ========================================================= */
if (customColors) {
  htmlEl.setAttribute("data-theme", currentTheme);
  applyCustomColors(customColors, false);
} else {
  applyTheme(currentTheme);
}

applyLanguage(currentLang);
bindTiltToCards(document.querySelectorAll(".tilt-card"));
initHero3D();
initSkillsSphere();
initDesktopInteractions();
initProjectFilters();
initCertificateFilters();
initFaqAccordion();
initCopyButtons();
initContactForm();
initColorPanel();
initMotionGraphics();
function initHeroProfileMotion() {
  const wrapEl = document.getElementById("hero-profile-wrap");
  const cardEl = document.getElementById("hero-profile-card");
  const heroEl = document.getElementById("hero");
  const orbitEl = wrapEl ? wrapEl.querySelector(".profile-orbit") : null;
  if (!wrapEl || !cardEl || !heroEl || prefersReducedMotion) {
    if (wrapEl) wrapEl.classList.add("is-entered");
    return;
  }

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let isVisible = true;
  let rafId = null;

  function renderFrame() {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    const rotateY = (currentX * 7).toFixed(2);
    const rotateX = (-currentY * 7).toFixed(2);
    const shiftX = (currentX * 8).toFixed(2);
    const shiftY = (currentY * 8).toFixed(2);

    cardEl.style.transform = `perspective(900px) translate3d(${shiftX}px, ${shiftY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    if (orbitEl) {
      const orbitX = (-currentX * 12).toFixed(2);
      const orbitY = (-currentY * 12).toFixed(2);
      orbitEl.style.transform = `translate3d(${orbitX}px, ${orbitY}px, 0)`;
    }

    if (
      Math.abs(targetX - currentX) > 0.002 ||
      Math.abs(targetY - currentY) > 0.002
    ) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function scheduleFrame() {
    if (!rafId && isVisible && !document.hidden) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function setTargetFromPoint(clientX, clientY, container) {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
    targetX = Math.max(-1, Math.min(1, nx));
    targetY = Math.max(-1, Math.min(1, ny));
    scheduleFrame();
  }

  heroEl.addEventListener("mousemove", (e) => setTargetFromPoint(e.clientX, e.clientY, heroEl));
  heroEl.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
    scheduleFrame();
  });

  wrapEl.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches && e.touches[0]) {
        setTargetFromPoint(e.touches[0].clientX, e.touches[0].clientY, wrapEl);
      }
    },
    { passive: true }
  );
  wrapEl.addEventListener(
    "touchend",
    () => {
      targetX = 0;
      targetY = 0;
      scheduleFrame();
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        wrapEl.classList.toggle("is-paused", !isVisible);
        if (isVisible) scheduleFrame();
      },
      { threshold: 0.05 }
    );
    obs.observe(wrapEl);
  }

  document.addEventListener("visibilitychange", () => {
    wrapEl.classList.toggle("is-paused", document.hidden);
    if (!document.hidden && isVisible) scheduleFrame();
  });
}

initUploadPanel();
initPortfolioData();
initHeroProfileMotion();
hideIntroLoader();
