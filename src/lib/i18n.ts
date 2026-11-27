/**
 * Site-wide translations for all pages, components, navbar, and footer.
 * Each key maps to { en: string, ar: string }.
 */

export interface L { en: string; ar: string }

/** Helper: pick the right string for a given locale */
export function t(value: L, locale: "en" | "ar"): string {
  return value[locale];
}

// ─── NAVBAR ───────────────────────────────────────────────
export const nav = {
  brand: { en: "AET Clinics", ar: "عيادات AET" } as L,
  links: {
    neurosurgery: { en: "Dr. Ahmed Nageeb Taha", ar: "د. أحمد نجيب طه" } as L,
    psychiatry: { en: "Dr. Ebrahim Taha", ar: "د. إبراهيم طه" } as L,
    about: { en: "About Us", ar: "من نحن" } as L,
    book: { en: "Book Appointment", ar: "حجز موعد" } as L,
  },
  bookNow: { en: "Book Now", ar: "احجز الآن" } as L,
  call: { en: "Call Us", ar: "اتصل بنا" } as L,
};

// ─── HOME PAGE ────────────────────────────────────────────
export const home = {
  heroEyebrow: { en: "Sheikh Zayed City · Cairo, Egypt", ar: "مدينة الشيخ زايد · القاهرة، مصر" } as L,
  heroTitle1: { en: "Elevate your health.", ar: "ارتقِ بصحتك." } as L,
  heroTitle2: { en: "Discover wellness.", ar: "اكتشف العافية." } as L,
  heroSubtitle: {
    en: "Expert care combining neurosurgical precision with holistic, compassionate mental health support. A sanctuary for complete neurological and psychiatric excellence.",
    ar: "رعاية متخصصة تجمع بين الدقة الجراحية في أمراض المخ والأعصاب والدعم النفسي الشامل. ملاذ للتميز في طب الأعصاب والطب النفسي.",
  } as L,
  bookConsultation: { en: "Book Consultation", ar: "احجز استشارة" } as L,
  exploreDepartments: { en: "Explore Departments", ar: "استكشف الأقسام" } as L,
  trustBar: {
    seniorConsultants: { en: "Senior Consultants", ar: "استشاريون" } as L,
    seniorConsultantsDesc: { en: "Mansoura University & Board Certified", ar: "جامعة المنصورة ومعتمدون دوليًا" } as L,
    dualPractice: { en: "Dual-Practice Model", ar: "نموذج ثنائي التخصص" } as L,
    dualPracticeDesc: { en: "Neurosurgery & Psychiatry", ar: "جراحة المخ والأعصاب والطب النفسي" } as L,
    modernDiagnostic: { en: "Modern Diagnostic Suite", ar: "أجهزة تشخيصية حديثة" } as L,
    modernDiagnosticDesc: { en: "High-Resolution Spine & Brain Imaging", ar: "تصوير عالي الدقة للعمود الفقري والمخ" } as L,
    onlineInPerson: { en: "Online & In-Person", ar: "حضوري وعن بُعد" } as L,
    onlineInPersonDesc: { en: "Virtual Telehealth Available", ar: "استشارات افتراضية متاحة" } as L,
  },
  servicesEyebrow: { en: "Our Clinical Departments", ar: "أقسامنا السريرية" } as L,
  servicesTitle1: { en: "Comprehensive", ar: "رعاية" } as L,
  servicesTitle2: { en: "Specialized Care", ar: "متخصصة وشاملة" } as L,
  servicesDesc: {
    en: "Delivering world-class surgical protocols and dedicated mental health care with clinical excellence.",
    ar: "تقديم بروتوكولات جراحية عالمية ورعاية صحة نفسية متفانية بتميز سريري.",
  } as L,
  learnMore: { en: "Learn More", ar: "اعرف المزيد" } as L,
  psychiatryEyebrow: { en: "Psychiatry & Mental Health Division", ar: "قسم الطب النفسي والصحة النفسية" } as L,
  psychiatryHighlightTitle: {
    en: "Dr. Ebrahim Taha — Holistic & Evidence-Based Psychiatry",
    ar: "د. إبراهيم طه — طب نفسي شمولي قائم على الأدلة",
  } as L,
  psychiatryHighlightDesc: {
    en: "You shouldn't have to navigate mental health challenges alone. Under the leadership of Consultant Psychiatrist Dr. Ebrahim Taha, our psychiatry department provides confidential assessments, structured 30-day treatment roadmaps, and continuous family support both in-person and via secure telehealth.",
    ar: "لا ينبغي أن تواجه التحديات النفسية وحدك. تحت قيادة الاستشاري د. إبراهيم طه، يوفر قسم الطب النفسي تقييمات سرية، وخطط علاجية لمدة ٣٠ يومًا، ودعمًا أسريًا مستمرًا حضوريًا وعبر الاستشارات عن بُعد.",
  } as L,
  psychiatryPrivate: { en: "100% Private & Confidential", ar: "سرية وخصوصية ١٠٠٪" } as L,
  psychiatryFamily: { en: "Step-by-Step Family Care", ar: "رعاية أسرية خطوة بخطوة" } as L,
  psychiatryTelehealth: { en: "Clinic & Telehealth Sessions", ar: "جلسات عيادة واستشارات عن بُعد" } as L,
  meetDrEbrahim: { en: "Meet Dr. Ebrahim Taha", ar: "تعرّف على د. إبراهيم طه" } as L,
  aboutEyebrow: { en: "About AET Clinics", ar: "عن عيادات AET" } as L,
  aboutTitle1: { en: "A Legacy of", ar: "إرث من" } as L,
  aboutTitle2: { en: "Healing & Trust", ar: "الشفاء والثقة" } as L,
  aboutDesc: {
    en: "AET Clinics was established with the vision of providing unparalleled medical care in Cairo. Our unique dual-practice model brings together recognized expertise in neurosurgery and psychiatry under one roof, treating neural health with scientific rigor and human empathy.",
    ar: "تأسست عيادات AET برؤية تقديم رعاية طبية لا مثيل لها في القاهرة. يجمع نموذجنا الثنائي الفريد بين خبرة معترف بها في جراحة الأعصاب والطب النفسي تحت سقف واحد.",
  } as L,
  aboutFeature1: { en: "Evidence-based minimally invasive surgical interventions", ar: "تدخلات جراحية طفيفة التوغل قائمة على الأدلة" } as L,
  aboutFeature2: { en: "Senior consultant-led evaluations with personalized care plans", ar: "تقييمات يقودها استشاريون أوائل مع خطط رعاية مخصصة" } as L,
  aboutFeature3: { en: "Private, state-of-the-art clinical suites in Sheikh Zayed City", ar: "عيادات خاصة حديثة في مدينة الشيخ زايد" } as L,
  readOurStory: { en: "Read Our Story", ar: "اقرأ قصتنا" } as L,
  speakWithClinic: { en: "Speak with Clinic", ar: "تحدث مع العيادة" } as L,
  navigator: {
    eyebrow: { en: "Guided Care Selection", ar: "دليل اختيار التخصص" } as L,
    title1: { en: "Not Sure Where", ar: "لست متأكدًا" } as L,
    title2: { en: "To Start?", ar: "من أين تبدأ؟" } as L,
    desc: {
      en: "Select what you or your loved one are experiencing to see the right consultant, recommended session format, and what to prepare.",
      ar: "اختر ما تشعر به أنت أو أحد أفراد أسرتك لتحديد الاستشاري الأنسب، وصيغة الجلسة المقترحة، وما يُنصح بتجهيزه.",
    } as L,
    recommendedConsultant: { en: "Recommended Consultant", ar: "الاستشاري المقترح" } as L,
    recommendedFormat: { en: "Recommended Format", ar: "الصيغة المقترحة" } as L,
    whatToPrepare: { en: "What to Prepare", ar: "ما يُنصح بتجهيزه" } as L,
    bookThis: { en: "Book This Consultation", ar: "احجز هذه الاستشارة" } as L,
    exploreDept: { en: "Explore Department", ar: "استكشف القسم" } as L,
  },
  testimonials: {
    eyebrow: { en: "Patient & Family Perspectives", ar: "تجارب المرضى والأسر" } as L,
    title1: { en: "Care Built Around", ar: "رعاية مبنية على" } as L,
    title2: { en: "Clarity & Respect", ar: "الوضوح والاحترام" } as L,
    desc: {
      en: "Anonymized reflections illustrating our dual-specialty approach to recovery, privacy, and informed decisions.",
      ar: "انطباعات مُلخّصة تعكس نهجنا ثنائي التخصص في التعافي، وحماية الخصوصية، واتخاذ القرار الطبي المستنير.",
    } as L,
    items: [
      {
        badge: { en: "Spine Microsurgery", ar: "جراحة العمود الفقري المجهرية" } as L,
        quote: {
          en: "“Every step of my lumbar MRI was explained calmly before discussing surgery. Recovery after the microdiscectomy was structured and reassuring.”",
          ar: "«تم شرح كل تفصيلة في أشعة الرنين المغناطيسي بهدوء قبل الحديث عن الجراحة. وكان مسار التعافي بعد استئصال الغضروف المجهري منظمًا ومطمئنًا.»",
        } as L,
        author: { en: "Post-op Spine Patient · Giza", ar: "مريض جراحة عمود فقري · الجيزة" } as L,
      },
      {
        badge: { en: "Online Psychiatry", ar: "الطب النفسي عن بُعد" } as L,
        quote: {
          en: "“Having a clear 30-day roadmap and a 48-hour check-in made all the difference. I never felt rushed, and my privacy was respected completely.”",
          ar: "«وجود خطة واضحة لمدة ٣٠ يومًا ومتابعة بعد ٤٨ ساعة صنع فارقًا حقيقيًا. لم أشعر بأي استعجال، وكانت خصوصيتي محفوظة بالكامل.»",
        } as L,
        author: { en: "Telehealth Patient · Cairo", ar: "مريضة استشارات عن بُعد · القاهرة" } as L,
      },
      {
        badge: { en: "Family Guidance", ar: "الإرشاد الأسري" } as L,
        quote: {
          en: "“With our consent, Dr. Ebrahim included us in a dedicated family session so we knew how to support without overwhelming our son.”",
          ar: "«بموافقتنا الكاملة، أشركنا د. إبراهيم في جلسة أسرية مخصصة لنفهم كيف نقدم الدعم بهدوء دون ضغط على ابننا.»",
        } as L,
        author: { en: "Family Caregiver · Sheikh Zayed", ar: "أسرة مريض · الشيخ زايد" } as L,
      },
    ],
  },
  visitHub: {
    eyebrow: { en: "Location & Telehealth", ar: "الموقع والاستشارات عن بُعد" } as L,
    title1: { en: "Sheikh Zayed Suite", ar: "عيادة الشيخ زايد" } as L,
    title2: { en: "& Remote Access", ar: "والتواصل عن بُعد" } as L,
    desc: {
      en: "Private sound-insulated suites in Sheikh Zayed City with seamless HD telehealth for patients across Egypt and abroad.",
      ar: "أجنحة استشارات خاصة عازلة للصوت في مدينة الشيخ زايد مع جلسات فيديو مشفرة للمرضى داخل مصر وخارجها.",
    } as L,
    hoursLabel: { en: "Clinic Hours", ar: "ساعات العمل" } as L,
    hoursValue: { en: "Daily 10:00 AM – 8:00 PM (Cairo Time)", ar: "يوميًا ١٠:٠٠ ص – ٨:٠٠ م (توقيت القاهرة)" } as L,
    directions: { en: "Open in Google Maps", ar: "فتح الموقع على خرائط جوجل" } as L,
  },
};

// ─── ABOUT PAGE ───────────────────────────────────────────
export const about = {
  headerEyebrow: { en: "Our Legacy", ar: "إرثنا" } as L,
  headerTitle1: { en: "Healing Through", ar: "الشفاء من خلال" } as L,
  headerTitle2: { en: "Expertise & Trust", ar: "الخبرة والثقة" } as L,
  headerDesc: {
    en: "AET Clinics brings together the pinnacle of surgical precision and compassionate mental healthcare under one unified medical sanctuary.",
    ar: "تجمع عيادات AET بين قمة الدقة الجراحية والرعاية النفسية الرحيمة تحت سقف طبي موحد.",
  } as L,
  doctorsEyebrow: { en: "Medical Leadership", ar: "القيادة الطبية" } as L,
  doctorsTitle1: { en: "Meet Our", ar: "تعرّف على" } as L,
  doctorsTitle2: { en: "Specialists", ar: "أخصائيينا" } as L,
  doctorsDesc: {
    en: "Our senior consultants bring decades of distinguished clinical experience, combining surgical excellence with holistic care.",
    ar: "يقدم استشاريونا الأوائل عقودًا من الخبرة السريرية المتميزة، يجمعون بين التميز الجراحي والرعاية الشاملة.",
  } as L,
  viewDepartment: { en: "View Department", ar: "عرض القسم" } as L,
  bookConsultation: { en: "Book Consultation", ar: "حجز استشارة" } as L,
  yearsExp: { en: "Years of Experience", ar: "سنوات من الخبرة" } as L,
  integratedSpecialties: { en: "Integrated Specialties", ar: "تخصصات متكاملة" } as L,
  confidentialCare: { en: "Confidential Care", ar: "رعاية سرية" } as L,
  coordinatorSupport: { en: "Coordinator Support", ar: "دعم المنسقين" } as L,
  storyEyebrow: { en: "Our Story", ar: "قصتنا" } as L,
  storyTitle1: { en: "A Unified", ar: "رؤية" } as L,
  storyTitle2: { en: "Medical Vision", ar: "طبية موحدة" } as L,
  storyP1: {
    en: "Founded with the conviction that physical neural systems and psychological wellbeing are deeply intertwined, AET Clinics was established to pioneer a dual-practice model in Egypt.",
    ar: "تأسست عيادات AET بقناعة أن الجهاز العصبي الجسدي والصحة النفسية مترابطان بعمق، لريادة نموذج ثنائي التخصص في مصر.",
  } as L,
  storyP2: {
    en: "By aligning advanced neurosurgical intervention with compassionate, evidence-based psychiatric and psychotherapy care, we provide seamless clinical pathways without requiring patients to coordinate between disconnected medical centers.",
    ar: "من خلال المواءمة بين التدخلات الجراحية العصبية المتقدمة والرعاية النفسية الرحيمة القائمة على الأدلة، نوفر مسارات سريرية سلسة دون الحاجة لتنسيق بين مراكز طبية متفرقة.",
  } as L,
  scheduleVisit: { en: "Schedule a Visit", ar: "حجز زيارة" } as L,
  facilityName: { en: "Sheikh Zayed Facility", ar: "مرفق الشيخ زايد" } as L,
  facilityDesc: {
    en: "Equipped with modern diagnostic technology, private suites, and comfortable therapeutic recovery environments.",
    ar: "مجهز بأحدث تقنيات التشخيص والعيادات الخاصة وبيئات تعافي مريحة.",
  } as L,
};

// ─── NEUROSURGERY PAGE ────────────────────────────────────
export const neuro = {
  eyebrow: { en: "Medical Specialty", ar: "تخصص طبي" } as L,
  conditionsEyebrow: { en: "Conditions & Treatments", ar: "الحالات والعلاجات" } as L,
  learnMore: { en: "Learn More", ar: "اعرف المزيد" } as L,
};

// ─── BOOKING PAGE ─────────────────────────────────────────
export const booking = {
  eyebrow: { en: "Direct Reservations", ar: "حجز مباشر" } as L,
  title1: { en: "Book a", ar: "احجز" } as L,
  title2: { en: "Consultation", ar: "استشارة" } as L,
  desc: {
    en: "Choose between private in-person appointments at our Sheikh Zayed clinic or secure online consultations with our senior consultants.",
    ar: "اختر بين المواعيد الحضورية الخاصة في عيادتنا بالشيخ زايد أو الاستشارات الإلكترونية المؤمنة مع استشاريينا الأوائل.",
  } as L,
  loading: { en: "Loading appointment form...", ar: "جارِ تحميل نموذج الحجز..." } as L,
  step1: { en: "1. Select Department", ar: "١. اختر القسم" } as L,
  step2: { en: "2. Consultation Format", ar: "٢. صيغة الاستشارة" } as L,
  visitReasonLabel: { en: "Visit Purpose", ar: "سبب الزيارة" } as L,
  reasons: {
    "first-visit": { en: "First Consultation", ar: "كشف واستشارة أولى" } as L,
    "follow-up": { en: "Follow-up Visit", ar: "زيارة متابعة" } as L,
    "mri-review": { en: "MRI / Second Opinion", ar: "مراجعة أشعة / رأي ثانٍ" } as L,
    "family-guidance": { en: "Family Guidance", ar: "إرشاد أسري" } as L,
  },
  step3: { en: "3. Preferred Schedule", ar: "٣. الموعد المفضل" } as L,
  step4: { en: "4. Your Information", ar: "٤. بياناتك الشخصية" } as L,
  step5: { en: "5. Additional Notes", ar: "٥. ملاحظات إضافية" } as L,
  inPerson: { en: "In-Person Clinic Visit", ar: "زيارة حضورية للعيادة" } as L,
  inPersonDesc: { en: "Private consultation suite in Sheikh Zayed City, Giza.", ar: "عيادة استشارات خاصة في مدينة الشيخ زايد، الجيزة." } as L,
  virtual: { en: "Online / Telehealth", ar: "أونلاين / استشارة عن بُعد" } as L,
  virtualDesc: { en: "Secure HD encrypted video consultation (ideal for follow-ups & psychiatry).", ar: "استشارة فيديو مشفرة عالية الجودة (مثالية للمتابعات والطب النفسي)." } as L,
  fullName: { en: "Full Name", ar: "الاسم الكامل" } as L,
  phone: { en: "Phone / WhatsApp", ar: "الهاتف / واتساب" } as L,
  email: { en: "Email (Optional)", ar: "البريد الإلكتروني (اختياري)" } as L,
  preferredDate: { en: "Preferred Date", ar: "التاريخ المفضل" } as L,
  morning: { en: "Morning (10–1 PM)", ar: "صباحي (١٠ ص – ١ م)" } as L,
  afternoon: { en: "Afternoon (1–5 PM)", ar: "ظهري (١ م – ٥ م)" } as L,
  evening: { en: "Evening (5–8 PM)", ar: "مسائي (٥ م – ٨ م)" } as L,
  notes: { en: "Additional notes or symptoms...", ar: "ملاحظات إضافية أو أعراض..." } as L,
  submit: { en: "Submit Appointment Request", ar: "إرسال طلب الموعد" } as L,
  submitting: { en: "Submitting...", ar: "جارِ الإرسال..." } as L,
  successTitle: { en: "Appointment Request Received", ar: "تم استلام طلب الموعد" } as L,
  successMsg1: { en: "Thank you,", ar: "شكرًا لك،" } as L,
  successMsg2: { en: ". Our clinical coordinator will contact you via phone or WhatsApp at", ar: ". سيتواصل معك منسق العيادة عبر الهاتف أو واتساب على" } as L,
  confirmWhatsApp: { en: "Confirm via WhatsApp", ar: "تأكيد عبر واتساب" } as L,
  specialty: { en: "Specialty:", ar: "التخصص:" } as L,
  format: { en: "Format:", ar: "الصيغة:" } as L,
  date: { en: "Date:", ar: "التاريخ:" } as L,
  time: { en: "Preferred Time:", ar: "الوقت المفضل:" } as L,
  earliestAvailable: { en: "Earliest available", ar: "أقرب وقت متاح" } as L,
};

// ─── FOOTER ───────────────────────────────────────────────
export const footer = {
  brandDesc: {
    en: "Pioneering medical sanctuary combining surgical precision in neurosurgery with holistic, evidence-based psychiatric care in Sheikh Zayed City, Cairo, Egypt.",
    ar: "صرح طبي رائد يجمع بين الدقة الجراحية في جراحة الأعصاب والرعاية النفسية الشاملة القائمة على الأدلة في مدينة الشيخ زايد، القاهرة.",
  } as L,
  departments: { en: "Departments", ar: "الأقسام" } as L,
  bookAppointment: { en: "Book Appointment", ar: "حجز موعد" } as L,
  clinicContact: { en: "Clinic & Contact", ar: "العيادة والتواصل" } as L,
  hours: { en: "Daily: 10:00 AM – 8:00 PM (Cairo Time)", ar: "يوميًا: ١٠:٠٠ ص – ٨:٠٠ م (توقيت القاهرة)" } as L,
  rights: { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." } as L,
  aboutAET: { en: "About AET", ar: "عن AET" } as L,
  physicianPortal: { en: "Physician Portal", ar: "بوابة الأطباء" } as L,
};

// ─── DOCTORS ──────────────────────────────────────────────
export const doctorsI18n = [
  {
    name: { en: "Dr. Ahmed Nageeb Taha", ar: "د. أحمد نجيب طه" } as L,
    title: { en: "Consultant Neurosurgeon", ar: "استشاري جراحة المخ والأعصاب" } as L,
    bio: {
      en: "An expert in complex brain and spine surgeries, Dr. Nageeb utilizes the latest minimally invasive techniques to ensure rapid recovery and superior neurological outcomes. He leads the neurosurgical division with precision and dedication.",
      ar: "خبير في جراحات المخ والعمود الفقري المعقدة، يستخدم د. نجيب أحدث تقنيات التدخل الجراحي طفيف التوغل لضمان التعافي السريع ونتائج عصبية متفوقة. يقود قسم جراحة الأعصاب بدقة وتفانٍ.",
    } as L,
    slug: "/neurosurgery",
  },
  {
    name: { en: "Dr. Ebrahim Taha", ar: "د. إبراهيم طه" } as L,
    title: { en: "Consultant Psychiatrist", ar: "استشاري الطب النفسي" } as L,
    bio: {
      en: "With decades of distinguished clinical experience in mental healthcare, Dr. Ebrahim Taha provides comprehensive, evidence-based psychiatric evaluation, psychotherapy, and supportive counseling for patients and their families — walking with you step by step with complete privacy and a clear plan.",
      ar: "بعقود من الخبرة السريرية المتميزة في الرعاية النفسية، يقدم د. إبراهيم طه تقييمًا نفسيًا شاملًا قائمًا على الأدلة، وعلاجًا نفسيًا، وإرشادًا داعمًا للمرضى وعائلاتهم — يرافقك خطوة بخطوة بخصوصية تامة وخطة واضحة.",
    } as L,
    slug: "/psychiatry",
    image: "/images/dr-ebrahim-taha.jpg",
  },
];

// ─── SPECIALTIES ──────────────────────────────────────────
export const specialtiesI18n = {
  neurosurgery: {
    name: { en: "Neurosurgery & Spine", ar: "جراحة المخ والأعصاب والعمود الفقري" } as L,
    summary: {
      en: "Specialized surgical and minimally invasive care for complex brain, spine, and peripheral nerve conditions led by Dr. Ahmed Nageeb Taha.",
      ar: "رعاية جراحية متخصصة وطفيفة التوغل لحالات المخ والعمود الفقري والأعصاب الطرفية بقيادة د. أحمد نجيب طه.",
    } as L,
    heroTitle1: { en: "Advanced", ar: "جراحة" } as L,
    heroTitle2: { en: "Neurosurgery & Spine", ar: "الأعصاب والعمود الفقري المتقدمة" } as L,
    heroDesc: {
      en: "Led by Dr. Ahmed Nageeb Taha, our Neurosurgery department is dedicated to providing world-class surgical and non-surgical treatments for complex conditions affecting the brain, spine, and peripheral nervous system.",
      ar: "بقيادة د. أحمد نجيب طه، يقدم قسم جراحة الأعصاب علاجات جراحية وغير جراحية عالمية المستوى للحالات المعقدة التي تصيب المخ والعمود الفقري والجهاز العصبي الطرفي.",
    } as L,
    treatmentsTitle1: { en: "What We", ar: "ما" } as L,
    treatmentsTitle2: { en: "Treat", ar: "نعالج" } as L,
    treatments: [
      {
        icon: "fa-solid fa-x-ray",
        title: { en: "Spinal Disorders", ar: "أمراض العمود الفقري" } as L,
        desc: {
          en: "Minimally invasive spine surgery, microdiscectomy, treatment for herniated discs, spinal stenosis, and complex spinal reconstruction.",
          ar: "جراحة العمود الفقري طفيفة التوغل، استئصال القرص المجهري، علاج الانزلاق الغضروفي، ضيق القناة الشوكية، وإعادة بناء العمود الفقري المعقدة.",
        } as L,
      },
      {
        icon: "fa-solid fa-head-side-virus",
        title: { en: "Brain Tumors", ar: "أورام المخ" } as L,
        desc: {
          en: "Advanced oncological neurosurgery focusing on the safe removal of benign and malignant brain tumors with cranial navigation.",
          ar: "جراحة أعصاب أورام متقدمة تركز على الاستئصال الآمن لأورام المخ الحميدة والخبيثة بالملاحة الجراحية.",
        } as L,
      },
      {
        icon: "fa-solid fa-network-wired",
        title: { en: "Peripheral Nerve", ar: "الأعصاب الطرفية" } as L,
        desc: {
          en: "Expert surgical interventions for carpal tunnel syndrome, ulnar neuropathy, and peripheral nerve trauma repair.",
          ar: "تدخلات جراحية متخصصة لمتلازمة النفق الرسغي، واعتلال العصب الزندي، وإصلاح إصابات الأعصاب الطرفية.",
        } as L,
      },
      {
        icon: "fa-solid fa-bone",
        title: { en: "Cervical Spine & Myelopathy", ar: "العمود الفقري العنقي" } as L,
        desc: {
          en: "Microscopic anterior and posterior cervical decompression preserving spinal stability and relieving arm numbness or weakness.",
          ar: "تخفيف الضغط المجهري على فقرات الرقبة مع الحفاظ على ثبات العمود الفقري وعلاج تنميل أو ضعف الذراعين.",
        } as L,
      },
      {
        icon: "fa-solid fa-crutch",
        title: { en: "Minimally Invasive Fusion & Trauma", ar: "التثبيت المحدود وإصابات العمود الفقري" } as L,
        desc: {
          en: "Percutaneous spinal stabilization, vertebral fracture care, and motion-preserving surgical protocols for faster mobility.",
          ar: "تثبيت الفقرات بالتدخل المحدود، وعلاج كسور الفقرات، وبروتوكولات جراحية حديثة لاستعادة الحركة بسرعة.",
        } as L,
      },
      {
        icon: "fa-solid fa-file-waveform",
        title: { en: "MRI Second-Opinion & Neuro-Diagnostics", ar: "مراجعة أشعة الرنين والرأي الطبي الثاني" } as L,
        desc: {
          en: "Detailed review of your Brain or Spine MRI/CT scans to clarify whether conservative management or surgery is truly indicated.",
          ar: "تقييم دقيق لأشعة الرنين المغناطيسي والمقطعية للمخ أو العمود الفقري لتحديد الحاجة الحقيقية للعلاج التحفظي أو الجراحي.",
        } as L,
      },
    ],
  },
  psychiatry: {
    name: { en: "Psychiatry & Mental Health", ar: "الطب النفسي والصحة النفسية" } as L,
    summary: {
      en: "Compassionate, consultant-led mental healthcare, psychiatric evaluation, and evidence-based personalized therapy with Dr. Ebrahim Taha.",
      ar: "رعاية صحة نفسية رحيمة بقيادة استشاري، تقييم نفسي، وعلاج شخصي قائم على الأدلة مع د. إبراهيم طه.",
    } as L,
    treatments: [
      {
        icon: "fa-solid fa-cloud-rain",
        title: { en: "Mood Disorders & Depression", ar: "اضطرابات المزاج والاكتئاب" } as L,
        desc: {
          en: "Evidence-based therapies and medical management for depression, bipolar disorder, and chronic mood dysregulation.",
          ar: "علاجات قائمة على الأدلة وإدارة طبية للاكتئاب، الاضطراب ثنائي القطب، واضطراب المزاج المزمن.",
        } as L,
      },
      {
        icon: "fa-solid fa-wind",
        title: { en: "Anxiety, Panic & OCD", ar: "القلق والهلع والوسواس القهري" } as L,
        desc: {
          en: "Targeted treatments for generalized anxiety disorder, panic attacks, PTSD, and obsessive-compulsive disorder.",
          ar: "علاجات موجهة لاضطراب القلق العام، نوبات الهلع، اضطراب ما بعد الصدمة، والوسواس القهري.",
        } as L,
      },
      {
        icon: "fa-solid fa-comments",
        title: { en: "Psychotherapy & Family Guidance", ar: "العلاج النفسي والإرشاد الأسري" } as L,
        desc: {
          en: "Cognitive Behavioral Therapy (CBT), supportive counseling, and family sessions walking you through recovery step by step.",
          ar: "العلاج السلوكي المعرفي (CBT)، إرشاد داعم، وجلسات أسرية ترافقك خطوة بخطوة في رحلة التعافي.",
        } as L,
      },
    ],
  },
};
