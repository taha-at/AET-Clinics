// Content for Rifqa (رفقة) — the online psychiatry clinic led by Dr. Ebrahim Taha.
// Every string ships in Arabic (primary) and English so the page can switch
// between the two without touching the markup.

export type Locale = "ar" | "en";

export interface L10n {
  en: string;
  ar: string;
}

export const rifqa = {
  brand: { ar: "رفقة", en: "Rifqa" } as L10n,

  hero: {
    tagline: { ar: "عيادة نفسية أونلاين", en: "An online psychiatry clinic" } as L10n,
    title: {
      ar: "لا ينبغي أن تخوض هذا وحدك، ولا أن تخوضه أسرتك وحدها.",
      en: "You shouldn't have to go through this alone — and neither should your family.",
    } as L10n,
    subtitle: {
      ar: "عيادة نفسية أونلاين يقودها استشاريون، تتابعك أنت وأهلك خطوة بخطوة، بخصوصية تامة وخطة واضحة.",
      en: "Rifqa is an online psychiatry clinic led by consultants. We walk with you and your family, step by step — full privacy, a clear plan.",
    } as L10n,
    primaryCta: { ar: "اعرف مسارك في دقيقة", en: "Find your path in a minute" } as L10n,
    secondaryCta: { ar: "كيف تسير الرحلة؟", en: "How does the journey work?" } as L10n,
  },

  breathe: {
    label: { ar: "تنفّس", en: "Breathe" } as L10n,
    note: {
      ar: "تمرين بسيط للاسترخاء، وليس بديلًا عن العلاج.",
      en: "A simple exercise to help you unwind — it isn't a substitute for treatment.",
    } as L10n,
    phases: {
      ar: ["شهيق", "احبس", "زفير"],
      en: ["Breathe in", "Hold", "Breathe out"],
    },
  },

  match: {
    title: { ar: "اعرف مسارك", en: "Find your path" } as L10n,
    intro: {
      ar: "أجب عن سؤالين لنقترح عليك أنسب بداية. ليس تشخيصًا — التشخيص يتم مع الاستشاري.",
      en: "Answer two questions and we'll suggest the gentlest place to start. It isn't a diagnosis — that happens with your consultant.",
    } as L10n,
    forLabel: { ar: "الطلب لـ", en: "This request is for" } as L10n,
    forOptions: [
      { ar: "لي", en: "Myself" },
      { ar: "لقريب لي", en: "A loved one" },
      { ar: "لطفلي", en: "My child" },
    ] as L10n[],
    whatLabel: { ar: "ما الذي يحدث؟", en: "What's going on?" } as L10n,
    whatPlaceholder: {
      ar: "اكتب بكلماتك… لا داعي للترتيب.",
      en: "In your own words — no need to have it tidy.",
    } as L10n,
    cta: { ar: "احجز الجلسة الأولى", en: "Book your first session" } as L10n,
    success: {
      ar: "وصلتنا رسالتك. سنتواصل معك قريبًا — بهدوء، وبدون أي التزام.",
      en: "We've got your message. We'll be in touch soon — gently, and with no obligation.",
    } as L10n,
    prototypeNote: {
      ar: "نموذج تصميمي: الحجز الفعلي يُربط لاحقًا.",
      en: "Design prototype — real booking will be connected later.",
    } as L10n,
  },

  journey: {
    title: { ar: "أول ٣٠ يومًا معنا", en: "Your first 30 days with us" } as L10n,
    lead: {
      ar: "لا نكتفي بجلسة واحدة ثم نختفي. هذا ما يحدث بعد الحجز.",
      en: "We don't stop at one session and disappear. Here's what happens after you book.",
    } as L10n,
    steps: [
      {
        when: { ar: "اليوم ١", en: "Day 1" } as L10n,
        text: {
          ar: "جلسة تقييم كاملة ٤٥ دقيقة، وتنتهي بخطة مكتوبة.",
          en: "A full 45-minute assessment that ends with a written plan.",
        } as L10n,
      },
      {
        when: { ar: "بعد ٤٨ ساعة", en: "48 hours later" } as L10n,
        text: {
          ar: "رسالة قصيرة من الفريق: كيف تسير الأمور؟",
          en: "A short note from the team: how are things going?",
        } as L10n,
      },
      {
        when: { ar: "الأسبوع ٢", en: "Week 2" } as L10n,
        text: {
          ar: "جلسة متابعة، وتعديل الخطة حسب استجابتك.",
          en: "A follow-up session, and we adjust the plan to how you're responding.",
        } as L10n,
      },
      {
        when: { ar: "الأسبوع ٤", en: "Week 4" } as L10n,
        text: {
          ar: "مراجعة التحسن بالمقاييس، وجلسة للأسرة إن رغبت.",
          en: "We review your progress with real measures — and a family session, if you'd like.",
        } as L10n,
      },
    ],
  },
  family: {
    title: { ar: "الأسرة جزء من العلاج", en: "Family is part of the treatment" } as L10n,
    lead: {
      ar: "أغلب المنصات تتعامل مع المريض وحده. نحن نمنح الأهل مكانًا حقيقيًا، وبموافقتك أنت فقط.",
      en: "Most platforms treat the patient alone. We give your family a real place in your care — only ever with your consent.",
    } as L10n,
    items: [
      {
        ar: "جلسة توجيه لأهلك: كيف تدعمني وماذا تتوقع؟",
        en: "A guidance session for your family: how to support you, and what to expect.",
      },
      {
        ar: "تثقيف نفسي مبسط عن الحالة والعلاج",
        en: "Simple, jargon-free psychoeducation about your condition and treatment.",
      },
      {
        ar: "دعم مقدمي الرعاية لكبار السن",
        en: "Support for those caring for elderly loved ones.",
      },
      {
        ar: "تقييم الطفل والمراهق مع والديه",
        en: "Child and adolescent assessments, together with the parents.",
      },
    ] as L10n[],
  },

  commitments: {
    title: { ar: "التزاماتنا", en: "Our commitments" } as L10n,
    items: [
      {
        icon: "fa-solid fa-user-doctor",
        title: { ar: "استشاريون مرخصون", en: "Licensed consultants" } as L10n,
        text: {
          ar: "تحقق من الترخيص قبل انضمام أي طبيب.",
          en: "We verify every doctor's license before they join.",
        } as L10n,
      },
      {
        icon: "fa-solid fa-lock",
        title: { ar: "خصوصية بموافقتك", en: "Privacy, with your consent" } as L10n,
        text: {
          ar: "لا تُشارك أي معلومة مع الأسرة دون إذنك.",
          en: "Nothing is shared with your family without your permission.",
        } as L10n,
      },
      {
        icon: "fa-solid fa-shield-heart",
        title: { ar: "خطة أمان لكل مريض", en: "A safety plan for every patient" } as L10n,
        text: {
          ar: "بروتوكول مكتوب لمن تظهر عليه أفكار إيذاء النفس.",
          en: "A written protocol for anyone experiencing thoughts of self-harm.",
        } as L10n,
      },
      {
        icon: "fa-solid fa-tag",
        title: { ar: "سعر معلن مسبقًا", en: "Prices announced upfront" } as L10n,
        text: {
          ar: "لا مفاجآت: تعرف التكلفة قبل الحجز.",
          en: "No surprises — you know the cost before you book.",
        } as L10n,
      },
    ],
  },

  safety: {
    text: {
      ar: "لسنا خدمة طوارئ. إن كنت أو كان أحد أحبائك في خطر الآن، توجه لأقرب طوارئ أو اتصل بخط الطوارئ في بلدك.",
      en: "We are not an emergency service. If you or someone you love is in danger right now, please go to your nearest emergency room or call your local emergency line.",
    } as L10n,
  },

  faq: {
    title: { ar: "أسئلة شائعة", en: "Common questions" } as L10n,
    items: [
      {
        q: {
          ar: "هل الجلسة عن بُعد مثل الجلسة في العيادة؟",
          en: "Is a remote session really like an in-clinic one?",
        } as L10n,
        a: {
          ar: "في أغلب الحالات نعم. وإن رأى الاستشاري أن حالتك تحتاج فحصًا مباشرًا، سيوجهك لذلك بنفسه.",
          en: "In most cases, yes. If your consultant feels you need an in-person examination, they will refer you themselves.",
        } as L10n,
      },
      {
        q: {
          ar: "هل سأحصل على دواء من الجلسة الأولى؟",
          en: "Will I get medication from the first session?",
        } as L10n,
        a: {
          ar: "الدواء قرار طبي بعد التقييم، وقد لا تحتاجه أصلًا. وبعض الأدوية الخاضعة للرقابة لها ضوابط قانونية خاصة.",
          en: "Medication is a medical decision made after assessment — and you may not need it at all. Some controlled medications also carry special legal requirements.",
        } as L10n,
      },
      {
        q: {
          ar: "كيف أشرك أهلي دون أن أفقد خصوصيتي؟",
          en: "How do I involve my family without giving up my privacy?",
        } as L10n,
        a: {
          ar: "أنت من يقرر: ماذا يُشارك ومع من، ويمكنك التراجع في أي وقت.",
          en: "You decide: what is shared and with whom — and you can change your mind at any time.",
        } as L10n,
      },
    ],
  },

  cta: {
    title: { ar: "ابدأ اليوم", en: "Start today" } as L10n,
    text: {
      ar: "الخطوة الأولى هي الأصعب، ونحن معك فيها.",
      en: "The first step is the hardest one — and we'll be right there with you for it.",
    } as L10n,
    button: { ar: "احجز الجلسة الأولى", en: "Book your first session" } as L10n,
  },

  footer: {
    license: { ar: "[رقم الترخيص]", en: "[License number]" } as L10n,
    privacy: { ar: "سياسة الخصوصية", en: "Privacy Policy" } as L10n,
    terms: { ar: "الشروط والأحكام", en: "Terms & Conditions" } as L10n,
    disclaimer: {
      ar: "الاستشارة عن بُعد لا تغني عن الفحص المباشر عند الحاجة.",
      en: "Remote consultation does not replace an in-person examination when one is needed.",
    } as L10n,
    proposedName: { ar: "اسم مقترح", en: "A proposed name" } as L10n,
  },
};

/** Pick the string for a locale, typed so a missing key can't slip through. */
export function t(value: L10n, locale: Locale): string {
  return value[locale];
}

