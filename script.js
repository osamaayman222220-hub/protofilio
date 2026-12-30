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
    heroTagline: "أبني حضورًا رقميًا مؤثرًا يجمع بين الإبداع، الإعلانات المدفوعة، وتحليل البيانات، مع شغف ثانوي بإدارة الموارد البشرية وإدارة المشروعات والمخاطر.",
    heroContactBtn: "تواصل معي",
    heroCvBtn: "تحميل السيرة الذاتية",

    aboutEyebrow: "نبذة عني",
    aboutTitle: "من أنا وما الذي أسعى إليه؟",
    aboutHeading: "رحلتي الأكاديمية وشغفي المهني",
    aboutText1: "أنا أسامة أيمن شعبان، طالب بالفرقة الرابعة بكلية التجارة — شعبة إدارة الأعمال بجامعة الزقازيق. خلال دراستي في إدارة الأعمال، اكتسبت أساسًا قويًا في التخطيط الاستراتيجي، سلوك المستهلك، وإدارة المؤسسات، مما ساعدني على فهم كيفية ارتباط التسويق بأهداف الأعمال الشاملة.",
    aboutText2: "ينصب تركيزي الأساسي على مجال التسويق الرقمي؛ بدءًا من إدارة صفحات التواصل الاجتماعي وكتابة المحتوى الإبداعي، وصولًا إلى إعداد الحملات الإعلانية المدفوعة وتحليل البيانات لتحسين الأداء. وإلى جانب ذلك، أمتلك اهتمامًا ثانويًا بمجال الموارد البشرية (HR) وفهم كيفية استقطاب المواهب وبناء بيئة عمل منتجة، واهتمامًا بإدارة المشروعات وإدارة المخاطر: تخطيط المشروع، متابعة التنفيذ، وتحديد المخاطر قبل ما تتحول لمشكلة.",
    aboutText3: "هدفي المهني الحالي هو الانضمام إلى فريق عمل عبر فرصة تدريب عملي (Internship) أو وظيفتي الأولى، بالإضافة إلى تنفيذ مشاريع عمل حر (Freelance) أساعد من خلالها الشركات والعلامات التجارية على بناء حضور رقمي فعّال وتحقيق نمو حقيقي ومستدام.",
    aboutEduLabel: "التعليم",
    aboutEduValue: "إدارة الأعمال — جامعة الزقازيق",
    aboutEduSub: "الفرقة الرابعة",
    aboutFocusLabel: "التركيز الأساسي",
    aboutFocusValue: "التسويق الرقمي (Digital Marketing)",
    aboutFocusSub: "اهتمامات ثانوية: الموارد البشرية، إدارة المشروعات والمخاطر",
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
      "إدارة المشروعات",
      "إدارة المخاطر",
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
    edu2Title: "تطوير مستمر في التسويق الرقمي والموارد البشرية وإدارة المشروعات",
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
    heroTagline: "Building impactful digital presence through creative content, paid advertising, and data analysis, with a secondary interest in Human Resources, project management and risk management.",
    heroContactBtn: "Contact me",
    heroCvBtn: "Download CV",

    aboutEyebrow: "About Me",
    aboutTitle: "Who I Am & What I Aim For",
    aboutHeading: "Academic Journey & Career Passion",
    aboutText1: "I am Osama Ayman Shaban, a 4th-year Business Administration student at Zagazig University. Through my Business Administration studies, I built a solid foundation in strategic planning, consumer behavior, and organizational management, helping me connect marketing efforts directly to business goals.",
    aboutText2: "My primary focus is Digital Marketing—ranging from social media management and creative content writing to paid advertising campaigns and data-driven optimization. Alongside this, I hold a secondary interest in Human Resources (HR) and in how teams are built and motivated, plus a growing interest in project management and risk management: planning the work, tracking delivery, and spotting risks before they turn into problems.",
    aboutText3: "My current career goal is to join a driven team through an internship or my first full-time role, while also taking on freelance projects to help brands grow their digital presence with clarity and measurable effort.",
    aboutEduLabel: "Education",
    aboutEduValue: "Business Administration — Zagazig University",
    aboutEduSub: "4th Year",
    aboutFocusLabel: "Primary Focus",
    aboutFocusValue: "Digital Marketing",
    aboutFocusSub: "Secondary Interests: HR, Project & Risk Management",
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
      "Project Management",
      "Risk Management",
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
    edu2Title: "Continuous Learning in Digital Marketing, HR & Project Management",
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

/* The hero background loop is decoration: never play it for someone who
   asked their device for less motion. The poster frame stays in place. */
const heroLoopVideo = document.getElementById("hero-loop");
if (heroLoopVideo && prefersReducedMotion) {
  heroLoopVideo.removeAttribute("autoplay");
  heroLoopVideo.autoplay = false;
  heroLoopVideo.pause();
}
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
const scrollProgressEl = document.getElementById("scroll-progress");
const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabelEl = document.getElementById("theme-label");
const langToggleBtn = document.getElementById("lang-toggle");
const langLabelEl = document.getElementById("lang-label");
const menuToggleBtn = document.getElementById("menu-toggle");
const navLinksEl = document.getElementById("nav-links");
const navBackdropEl = document.getElementById("nav-backdrop");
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
      window.setTimeout(() => document.body.classList.remove("is-switching"), 40);
    });
  }, 160);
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
  if (openProjectId) renderProjectPanel(openProjectId);
  observeReveals(document);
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
   Hero Entrance (no loader: the hero plays in front of the visitor)
   ========================================================= */
function showHeroEntrance() {
  const profileWrap = document.getElementById("hero-profile-wrap");
  if (profileWrap) profileWrap.classList.add("is-entered");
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

  observeReveals(container);
}

function renderProjects() {
  const gridEl = document.getElementById("projects-grid");
  if (!gridEl) return;
  const activeFilterBtn = document.querySelector("#projects .filter-btn.active");
  const activeFilter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
  const dict = translations[currentLang];
  const openLabel = currentLang === "ar" ? "اعرف الحالة كاملة" : "Read the full case";

  gridEl.innerHTML = "";
  portfolioState.projects.forEach((proj) => {
    const projectId = getProjectId(proj);
    const card = document.createElement("article");
    const shouldHide = activeFilter !== "all" && proj.category !== activeFilter;
    card.className = `card project-card tilt-card${shouldHide ? " is-hidden" : ""}`;
    card.setAttribute("data-category", proj.category || "digital-marketing");
    if (projectId) card.setAttribute("data-project-id", projectId);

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
    const openHtml = projectId
      ? `<button type="button" class="project-open" data-project-id="${projectId}"><span>${openLabel}</span>${PROJECT_ARROW_SVG}</button>`
      : "";

    card.innerHTML = `
      <div class="project-top">
        ${thumbHtml}
        <span class="badge">${getLocalizedText(proj.tag)}</span>
        <h3>${getLocalizedText(proj.title)}</h3>
        <p class="project-desc">${getLocalizedText(proj.desc)}</p>
      </div>
      ${detailsHtml}
      ${openHtml}
    `;
    gridEl.appendChild(card);
  });

  bindTiltToCards(gridEl.querySelectorAll(".tilt-card"));
  observeReveals(gridEl);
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
  observeReveals(certificatesGridEl);
}

function initCertificateFilters() {
  renderCertificateFilters();
}

let lightboxCloseTimer = null;

function openLightboxItem(item, triggerEl) {
  if (!item || !item.image) return;
  lastFocusedElement = triggerEl || document.activeElement;
  lightboxImgEl.src = item.image;
  lightboxImgEl.alt = item.alt || item.title || "";
  lightboxTitleEl.textContent = item.title || "";
  lightboxIssuerEl.textContent = item.subtitle || "";

  if (lightboxCloseTimer) {
    window.clearTimeout(lightboxCloseTimer);
    lightboxCloseTimer = null;
  }

  lightboxEl.hidden = false;
  document.body.style.overflow = "hidden";
  window.requestAnimationFrame(() => {
    lightboxEl.classList.add("is-open");
    lightboxCloseBtn.focus({ preventScroll: true });
  });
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
  if (!lightboxEl || lightboxEl.hidden || !lightboxEl.classList.contains("is-open")) return;
  lightboxEl.classList.remove("is-open");
  lightboxCloseTimer = window.setTimeout(() => {
    lightboxEl.hidden = true;
    lightboxImgEl.src = "";
    if (!openProjectId) document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus({ preventScroll: true });
    }
    lightboxCloseTimer = null;
  }, 240);
}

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
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!btn || !answer) return;

    answer.style.maxHeight = "0px";

    answer.addEventListener("transitionend", (event) => {
      if (event.propertyName !== "max-height") return;
      if (item.classList.contains("is-open")) {
        answer.style.maxHeight = "none";
      }
    });

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      if (isOpen) {
        answer.style.maxHeight = `${answer.scrollHeight}px`;
        window.requestAnimationFrame(() => {
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          answer.style.maxHeight = "0px";
        });
      } else {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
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
    document.documentElement.classList.remove("js-motion");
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

  gsap.set(".hero-title", { opacity: 1 });

  gsap.fromTo(
    ".hero .word",
    { yPercent: 110, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.05,
      ease: "power3.out",
      delay: 0.05,
    }
  );

  gsap.fromTo(
    ".hero-anim",
    { y: 22, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.18,
      clearProps: "transform",
    }
  );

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

  });

  observeReveals(document);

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
function setMobileMenu(open) {
  const isOpen = typeof open === "boolean" ? open : !navLinksEl.classList.contains("open");
  navLinksEl.classList.toggle("open", isOpen);
  menuToggleBtn.classList.toggle("is-open", isOpen);
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  if (navBackdropEl) navBackdropEl.classList.toggle("is-visible", isOpen);
}

function closeMobileMenu() {
  setMobileMenu(false);
}

if (themeToggleBtn) themeToggleBtn.addEventListener("click", cycleTheme);
langToggleBtn.addEventListener("click", toggleLanguage);

menuToggleBtn.addEventListener("click", () => setMobileMenu());

if (navBackdropEl) navBackdropEl.addEventListener("click", closeMobileMenu);

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024 && navLinksEl.classList.contains("open")) {
    setMobileMenu(false);
  }
});

navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightboxBackdropEl.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeProjectPanel();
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

function isRemovedProject(project) {
  const title = project && project.title;
  const titles = title && typeof title === "object" ? Object.values(title) : [title];
  return titles.some((value) => /peko|بيكو/i.test(String(value || "")));
}

function mergePortfolioData(source) {
  if (!source || typeof source !== "object") return;
  if ("profilePhoto" in source) portfolioState.profilePhoto = source.profilePhoto;
  if ("cv" in source) portfolioState.cv = source.cv;
  if (Array.isArray(source.experience)) portfolioState.experience = source.experience;
  if (Array.isArray(source.projects)) portfolioState.projects = source.projects.filter((project) => !isRemovedProject(project));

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
      if (Array.isArray(saved.projects)) {
        const filteredProjects = saved.projects.filter((project) => !isRemovedProject(project));
        if (filteredProjects.length !== saved.projects.length) {
          saved.projects = filteredProjects;
          dirty = true;
        }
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
  observeReveals(document);
  if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
}

/* =========================================================
   Project Detail Panel (one page, no routes)
   ========================================================= */
const PROJECT_ARROW_SVG =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

const PROJECT_IDS_BY_IMAGE = {
  "assets/projects/subway.jpg": "subway",
  "assets/projects/juhayna.jpg": "juhayna",
  "assets/projects/reaya.jpg": "reaya",
  "assets/projects/carak.jpg": "carak",
};

function getProjectId(project) {
  if (!project) return "";
  if (project.id) return project.id;
  return PROJECT_IDS_BY_IMAGE[project.image] || "";
}

const PROJECT_DETAILS = {
  subway: {
    image: "assets/projects/subway.jpg",
    tag: { ar: "مفهوم حملة متكاملة (2026)", en: "Integrated campaign concept (2026)" },
    title: { ar: "صب واي مصر: حملة «Made My Way»", en: "Subway Egypt: Made My Way" },
    blocks: [
      {
        label: { ar: "الموقف", en: "The situation" },
        text: {
          ar: "صب واي معروفة في مصر كعلامة «أكل صحي»، وده بالظبط المشكلة: علامة محترمة بس مش شهية، واللي بيدور على حاجة يتفنن فيها بيروح لسلسلة تانية. والسوق مش واقف: قطاع الأكل السريع في مصر بينمو 12–15% في السنة، والجمهور صغير في السن وبيعتمد على تطبيقات الدليفري، والوعي الصحي بيزيد عند جيل Z، لكن السعر والطعم لسه هما اللي بيحسموا قرار الشراء.",
          en: "Subway is known in Egypt as the healthy option, and that is the problem: a respected brand but not a craveable one, so anyone looking for food they actually want goes elsewhere. The market is not standing still either. Egypt's quick-service sector is growing 12-15% a year, the audience is young and lives on delivery apps, and health awareness is rising among Gen Z, but price and taste still decide the purchase.",
        },
      },
      {
        label: { ar: "الإنسايت", en: "The insight" },
        text: {
          ar: "في مصر، حياة الواحد مليانة قرارات بياخدها عنه. الأكل من القليل اللي لسه في إيده.",
          en: "In Egypt, life is full of decisions other people make for you. Food is one of the few still in your hands.",
        },
      },
      {
        label: { ar: "الفكرة", en: "The idea" },
        text: {
          ar: "«Made My Way»: الحملة بتعرض المواقف اليومية اللي حد تاني بيقرر فيها، وبعدها تقطع على لحظة صب واي اللي إنت فيها اللي بتختار. الشعار: Subway. Made My Way. وجُمل مساندة زي «محدش بيقرر غيرك» و«إنت الشيف، إحنا بنساعد بس».",
          en: "Made My Way: show the everyday moments where someone else decides, then cut to the Subway moment where you do. Tagline: Subway. Made My Way. Supporting lines like 'No one decides but you' and 'You are the chef, we just help'.",
        },
      },
      {
        label: { ar: "اللي عملته", en: "What I did" },
        items: [
          {
            ar: "تشخيص العلامة والسوق: مكان صب واي الحالي، وفرص النمو في مصر، والمواسم اللي تستاهل حملة (رمضان، العودة للمدارس، الصيف).",
            en: "Brand and market diagnosis: where Subway sits today, where it can grow in Egypt, and the seasonal moments worth a campaign (Ramadan, back to school, summer).",
          },
          {
            ar: "خمس شرائح جمهور (جيل Z، الموظفين، العائلات، الجيم، طلبة الجامعات) ودور كل واحدة في الخطة.",
            en: "Five audience segments (Gen Z, working professionals, families, the gym crowd, university students) and the role each one plays in the plan.",
          },
          {
            ar: "تحليل المنافسة وSWOT: مقابل السلاسل العالمية، الشاورما والكشري، وشركات الأكل الصحي.",
            en: "Competitive analysis and SWOT: against global chains, against shawarma and koshary, and against healthy-eating startups.",
          },
          {
            ar: "رحلة العميل والقنوات من الوعي للترشيح والشراء والولاء والتوصية.",
            en: "The customer journey and channel strategy, from awareness through consideration, purchase, loyalty and advocacy.",
          },
          {
            ar: "تفعيلات على الأرض: Build Battle بين فرق الجامعات، Mood Wall في المولات، وأفكار جيريلا زي «مين قرر ده؟» ومقابلات الشارع.",
            en: "On-ground activations: a Build Battle between university teams, a Mood Wall in malls, and guerrilla ideas like 'Who decided this?' plus street interviews.",
          },
          {
            ar: "توزيع الميزانية: 40% ديجيتال مدفوع، 25% أوه أوه وتفعيلات، 20% مؤثرين، 15% عروض وولاء.",
            en: "The budget split: 40% paid digital, 25% out-of-home and activations, 20% influencers, 15% promotions and loyalty.",
          },
          {
            ar: "خطة المؤثرين والعروض: ساندويتشات بتوقيع المؤثرين، عرض الطلبة، وأوفر أول طلب من التطبيق، وفلاتر AR على تيك توك.",
            en: "The influencer and offers plan: creator signature subs, a student deal, a first-order app offer, and AR filters on TikTok.",
          },
          {
            ar: "مؤشرات أداء وخطة تنفيذ 90 يوم على 6 مراحل، من التيزر لحد فيلم الـrecap.",
            en: "KPIs and a 90-day rollout in six phases, from teaser to the recap film.",
          },
        ],
      },
      {
        label: { ar: "النتيجة", en: "What came out of it" },
        result: true,
        text: {
          ar: "دراسة حالة حملة مكتملة: استراتيجية وفكرة وخطة تنفيذ، مكتوبة في أغسطس 2026. الحملة نفسها ماتنفذتش، فأرقام الـKPI اللي في الدراسة أهداف مخططة لـ90 يوم، مش نتائج محققة.",
          en: "A completed campaign case study: strategy, creative idea and a 90-day execution plan, written in August 2026. The campaign itself was not run, so the KPI numbers in the study are planned 90-day targets, not measured results.",
        },
      },
    ],
  },

  juhayna: {
    image: "assets/projects/juhayna.jpg",
    tag: { ar: "حملة صيف 2026 (دبلومة التسويق)", en: "Summer 2026 campaign (marketing diploma)" },
    title: { ar: "جهينة كلاسيك: «صيفك أحلى مع جهينة كلاسيك»", en: "Juhayna Classic: your summer, sweeter" },
    blocks: [
      {
        label: { ar: "الموقف", en: "The situation" },
        text: {
          ar: "مشروع تخرج دبلومة التسويق في كريتيفا الزقازيق: حملة صيف لجهينة كلاسيك. التحدي إن رف العصائر في الصيف مليان اختيارات، والقرار بيتاخد في ثانية: إيه اللي هيبرد، وطعمه طبيعي، ويرضي كل الأسرة في نفس الوقت.",
          en: "The capstone project of the marketing diploma at Creativa Zagazig: a summer campaign for Juhayna Classic. The challenge is that the summer juice shelf is crowded and the decision takes a second: what is cold, tastes natural, and works for the whole family at once.",
        },
      },
      {
        label: { ar: "الإنسايت", en: "The insight" },
        text: {
          ar: "في الصيف بدوّر على عصير بارد بطعم طبيعي يناسب كل الأسرة.",
          en: "In summer I look for a cold juice that tastes natural and suits the whole family.",
        },
      },
      {
        label: { ar: "الفكرة", en: "The idea" },
        text: {
          ar: "«جهينة غير مودك»: الباكيت نفسه بقى شخصية في مواقف الصيف — على الموج، على كرسي حمام السباحة، في رحلة بالاسكوتر، وعلى مكتب الشغل — والرسالة إن انتعاش طبيعي بيغيّر مود اليوم. الخطوط اللي اتبنى عليها الكرييتف: «غير مودك»، Drink Cool Live Fresh، Summer Buddies، «جرّبها وشوف الفرق»، «طاقة يومك من كل خير».",
          en: "Juhayna changes your mood: the pack itself becomes a character in summer situations, on the waves, on a pool lounger, on a scooter road trip, at a desk, and the message is that a natural refresh changes the mood of the day. The lines the creative was built on: Ghayer Moodak, Drink Cool Live Fresh, Summer Buddies, try it and taste the difference, and your daily energy from every good thing.",
        },
      },
      {
        label: { ar: "اللي عملته", en: "What I did" },
        items: [
          {
            ar: "البريف والإنسايت والرسالة الأساسية، والشعار: «انتعاش طبيعي.. طول صيف».",
            en: "The brief, the insight and the core message, with the line natural refreshment all summer long.",
          },
          {
            ar: "الفكرة الإبداعية، وخطة القنوات والتفعيلات: من السوشيال ميديا للتجارة الإلكترونية، POSM في المحلات، وDOOH.",
            en: "The creative idea, plus the channel and activation plan: social, e-commerce, in-store POSM and digital out-of-home.",
          },
          {
            ar: "تنفيذ الكرييتف البصري: ديك من 15 كرييتف مولّد بالذكاء الاصطناعي، فيه كرييتف بصيغة بوست إنستجرام بالكابشن، وكرييتف بانرات أفقية، وكرييتف بأبعاد أوه أوه.",
            en: "Produced the visuals: a 15-piece deck generated with AI image tools, including an Instagram post with its caption, horizontal banner crops, and out-of-home formats.",
          },
        ],
      },
      {
        label: { ar: "النتيجة", en: "What came out of it" },
        result: true,
        text: {
          ar: "مشروع تخرج الدبلومة: ديك كرييتف من 15 لقطة مع خطة القنوات. اتعمل كتطبيق دراسي وماتنفذش على جهينة، فمفيش نتائج حملة أقدر أقولها.",
          en: "The diploma capstone: a 15-piece creative deck with the channel plan. It was coursework, not a campaign run for Juhayna, so there are no campaign results to report.",
        },
      },
    ],
  },

  reaya: {
    image: "assets/projects/reaya.jpg",
    tag: { ar: "منصة رعاية صحية (قيد الإطلاق)", en: "Healthcare platform (pre-launch)" },
    title: { ar: "رعاية: منصة رعاية صحية منزلية", en: "Reaya: home healthcare platform" },
    blocks: [
      {
        label: { ar: "الموقف", en: "The situation" },
        text: {
          ar: "رعاية منصة مصرية للرعاية الصحية المنزلية: تمريض منزلي، رعاية كبار السن، متابعة مرضى، وعلاج طبيعي، بحجز أونلاين. وقت الشغل عليها كانت لسه قبل الإطلاق، والمطلوب كان حاجتين في نفس الوقت: تعرّف الناس بالمنصة، وتجيب ممرضين وأخصائيين علاج طبيعي يسجلوا كمقدمي خدمة.",
          en: "Reaya is an Egyptian home-healthcare platform: home nursing, elderly care, patient follow-up and home physiotherapy, booked online. When I worked on it the platform had not launched yet, and the job was two things at once: introduce it to patients, and bring in nurses and physiotherapists to join as early providers.",
        },
      },
      {
        label: { ar: "الفكرة", en: "The idea" },
        text: {
          ar: "التموضع: «رعايتك الصحية لحد باب بيتك»، ورعاية مكمّلة للدكتور مش بديل عنه. والرسالة التانية لمقدمي الخدمة: كن من أول المنضمين، بشهادات وتصديق نقابة.",
          en: "The positioning: your healthcare, delivered to your door, care that supports the doctor rather than replacing them. The second message, for providers: be one of the first to join, with verified certificates and syndicate registration.",
        },
      },
      {
        label: { ar: "اللي عملته", en: "What I did" },
        items: [
          {
            ar: "سكربت الإعلان التشويقي: «قريباً» + دعوة مقدمي الخدمة للانضمام.",
            en: "The teaser script: coming soon, plus the call for providers to join.",
          },
          {
            ar: "التعليق الصوتي بصوت مصري هادي، والإعلان المتحرك اللي الموشن فيه متزامن مع الصوت.",
            en: "The voiceover in a calm Egyptian voice, and the motion ad with the motion synced to it.",
          },
          {
            ar: "محتوى الإطلاق للسوشيال ميديا: الكابشن والهاشتاجات.",
            en: "Launch social content: the caption and hashtags.",
          },
          {
            ar: "إجابات جاهزة للأسئلة المتكررة: إزاي تحجز، شروط الانضمام، والتغطية.",
            en: "Ready answers to the recurring questions: how to book, joining requirements, and coverage.",
          },
        ],
      },
      {
        label: { ar: "النتيجة", en: "What came out of it" },
        result: true,
        text: {
          ar: "المنصة كانت لسه قبل الإطلاق في ديسمبر 2026. المحتوى اتعمل واتسلّم للمراجعة، ومفيش حملة اتنشرت ومفيش نتائج. اللي موجود هو الأصول الجاهزة للإطلاق.",
          en: "The platform was still pre-launch as of December 2026. The content was produced and handed over for review; no campaign has been published and there are no results. What exists is the launch material, ready.",
        },
      },
    ],
  },

  carak: {
    image: "assets/projects/carak.jpg",
    tag: { ar: "سوق سيارات (قيد التأسيس)", en: "Auto marketplace (in progress)" },
    title: { ar: "كارك: سوق قطع غيار وخدمات السيارات", en: "CARAK: auto parts and services marketplace" },
    blocks: [
      {
        label: { ar: "الموقف", en: "The situation" },
        text: {
          ar: "فكرة مشروع: سوق أونلاين لقطع غيار السيارات، والصيانة، والطوارئ والونش في مصر. الهدف إن الواحد يلاقي مكان واحد بدل ما يدور على قطعة غيار أو صنايعي أو ونش في لحظة احتياج.",
          en: "A venture idea: an online marketplace for car parts, maintenance, roadside help and towing in Egypt. The aim is one place instead of hunting for a part, a mechanic or a tow truck in the moment you need one.",
        },
      },
      {
        label: { ar: "الفكرة", en: "The idea" },
        text: {
          ar: "«كل ما تحتاجه لسيارتك في مكان واحد»: قطع غيار، خدمات، وشحن لكل المحافظات، بموقع خاص بالعلامة.",
          en: "Everything your car needs in one place: parts, services and shipping to every governorate, with the brand's own website.",
        },
      },
      {
        label: { ar: "اللي عملته", en: "What I did" },
        items: [
          {
            ar: "دراسة سوق وتحليل استراتيجي كامل في لوحة تفاعلية: PESTEL، تحليل بورتر، TAM/SAM/SOM، SWOT/TOWS، خارطة طريق، ومحاكي مالي.",
            en: "A full market study and strategic analysis in an interactive dashboard: PESTEL, Porter's five forces, TAM/SAM/SOM, SWOT/TOWS, a roadmap and a financial simulator.",
          },
          {
            ar: "تصميم الموقع وبناء صفحة الهيرو والموشن بتاعها.",
            en: "Designed the website and built its hero section and motion.",
          },
          {
            ar: "خطة الإطلاق الأولية على القاهرة والجيزة.",
            en: "The initial launch plan for Cairo and Giza.",
          },
        ],
      },
      {
        label: { ar: "النتيجة", en: "What came out of it" },
        result: true,
        text: {
          ar: "الدراسة والموقع موجودين، والمشروع لسه في مرحلة التأسيس: مفيش إطلاق، ولا تمويل، ولا عملاء. والدراسة نفسها فيها خانة تمويل فاضية لأن مفيش رقم محدد.",
          en: "The study and the website exist, and the venture is still being formed: no launch, no funding, no customers. The study leaves the funding figure blank because no number has been set.",
        },
      },
    ],
  },
};

const projectPanelEl = document.getElementById("project-panel");
const projectPanelBackdropEl = document.getElementById("project-panel-backdrop");
const projectPanelCloseBtn = document.getElementById("project-panel-close");
const projectPanelScrollEl = document.getElementById("project-panel-scroll");
const projectPanelImgEl = document.getElementById("project-panel-img");
const projectPanelTagEl = document.getElementById("project-panel-tag");
const projectPanelTitleEl = document.getElementById("project-panel-title");
const projectPanelContentEl = document.getElementById("project-panel-content");

let openProjectId = null;
let projectPanelTrigger = null;
let projectPanelCloseTimer = null;

function renderProjectPanel(projectId) {
  const data = PROJECT_DETAILS[projectId];
  if (!data || !projectPanelEl) return;

  projectPanelImgEl.src = data.image;
  projectPanelImgEl.alt = getLocalizedText(data.title);
  projectPanelTagEl.textContent = getLocalizedText(data.tag);
  projectPanelTitleEl.textContent = getLocalizedText(data.title);
  projectPanelContentEl.innerHTML = data.blocks
    .map((block) => {
      const body = block.items
        ? `<ul>${block.items.map((item) => `<li>${getLocalizedText(item)}</li>`).join("")}</ul>`
        : `<p>${getLocalizedText(block.text)}</p>`;
      return `<section class="pp-block${block.result ? " pp-block-result" : ""}"><h3>${getLocalizedText(block.label)}</h3>${body}</section>`;
    })
    .join("");
}

function openProjectPanel(projectId, triggerEl) {
  const data = PROJECT_DETAILS[projectId];
  if (!data || !projectPanelEl) return;

  if (projectPanelCloseTimer) {
    window.clearTimeout(projectPanelCloseTimer);
    projectPanelCloseTimer = null;
  }

  openProjectId = projectId;
  projectPanelTrigger = triggerEl || document.activeElement;
  renderProjectPanel(projectId);
  projectPanelEl.hidden = false;
  if (projectPanelScrollEl) projectPanelScrollEl.scrollTop = 0;
  document.body.style.overflow = "hidden";

  window.requestAnimationFrame(() => {
    projectPanelEl.classList.add("is-open");
    if (projectPanelCloseBtn) projectPanelCloseBtn.focus({ preventScroll: true });
  });
}

function closeProjectPanel() {
  if (!projectPanelEl || projectPanelEl.hidden || !projectPanelEl.classList.contains("is-open")) return;

  projectPanelEl.classList.remove("is-open");
  openProjectId = null;
  if (!lightboxEl || lightboxEl.hidden) document.body.style.overflow = "";

  projectPanelCloseTimer = window.setTimeout(() => {
    projectPanelEl.hidden = true;
    if (projectPanelTrigger && typeof projectPanelTrigger.focus === "function") {
      projectPanelTrigger.focus({ preventScroll: true });
    }
    projectPanelTrigger = null;
    projectPanelCloseTimer = null;
  }, 280);
}

const projectsGridEl = document.getElementById("projects-grid");

if (projectsGridEl) {
  projectsGridEl.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-id]");
    if (!trigger || !projectsGridEl.contains(trigger)) return;
    event.preventDefault();
    openProjectPanel(trigger.getAttribute("data-project-id"), trigger);
  });
}

if (projectPanelBackdropEl) projectPanelBackdropEl.addEventListener("click", closeProjectPanel);
if (projectPanelCloseBtn) projectPanelCloseBtn.addEventListener("click", closeProjectPanel);

if (projectPanelEl) {
  projectPanelEl.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusables = projectPanelEl.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* =========================================================
   Scroll Reveals (per element, so long sections keep animating)
   ========================================================= */
let revealObserver = null;

function ensureRevealObserver() {
  if (revealObserver) return;
  if (typeof IntersectionObserver === "undefined") return;

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        revealObserver.unobserve(el);
        if (typeof gsap === "undefined") {
          el.style.opacity = "";
          el.style.transform = "";
          return;
        }
        const delay = Number(el.dataset.revealDelay || 0);
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.55,
          delay: delay,
          ease: "power2.out",
          clearProps: "transform,opacity",
          overwrite: "auto",
        });
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
  );
}

function observeReveals(root) {
  if (prefersReducedMotion) return;
  if (typeof gsap === "undefined") return;
  ensureRevealObserver();
  if (!revealObserver) return;

  const scope = root && root.querySelectorAll ? root : document;
  const nodes = [];
  if (scope !== document && scope.classList && scope.classList.contains("card")) nodes.push(scope);
  scope.querySelectorAll(".card").forEach((el) => nodes.push(el));

  nodes.forEach((el) => {
    if (el.dataset.revealReady === "1") return;
    if (!el.closest(".reveal-section")) return;
    if (el.closest("[hidden]")) return;
    el.dataset.revealReady = "1";

    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((child) => child.classList.contains("card"))
      : [];
    const index = siblings.indexOf(el);
    el.dataset.revealDelay = String(Math.max(0, index % 3) * 0.06);

    gsap.set(el, { y: 26, opacity: 0 });
    revealObserver.observe(el);
  });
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
showHeroEntrance();
