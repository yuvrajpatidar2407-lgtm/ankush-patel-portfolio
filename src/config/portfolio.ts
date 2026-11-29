// ============================================================================
// CENTRAL PORTFOLIO CONFIGURATION — ANKUSH PATEL
// ============================================================================
// Edit this single file to update personal details, profile photo, gallery
// photographs, social media links, SEO canonical domain, and section copy.
// To replace any placeholder photo:
// 1. Place your photograph inside /public/images/ (e.g., /public/images/profile.jpg)
// 2. Update the `imageSrc` / `src` field below and set `isPlaceholder: false`.
// ============================================================================

export type GalleryCategory =
  | "Yuva Sansad 2026"
  | "Legal Internship"
  | "Court Visits"
  | "Public Events"
  | "Leadership Activities"
  | "Professional Meetings"
  | "Newspaper Publications";

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  date: string;
  category: GalleryCategory;
  imageSrc: string;
  alt: string;
  isPlaceholder: boolean;
}

export interface SocialLinkItem {
  id: "linkedin" | "instagram" | "facebook" | "whatsapp" | "email" | "x" | "youtube";
  name: string;
  label: string;
  subtitle: string;
  url: string;
  external: boolean;
}

export const portfolioConfig = {
  seo: {
    // Update `siteUrl` to your live production domain (e.g., "https://ankushpatel.in")
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ankushpatel.in",
    title: "Ankush Patel | Law Student, Legal Intern & Youth Representative",
    websiteTitle: "Ankush Patel – Official Portfolio",
    description:
      "Official website of Ankush Patel – Law Student, Legal Intern in Delhi and Yuva Sansad 2026 participant from Khandwa, Madhya Pradesh. Explore his legal journey, leadership interests and professional profile.",
    keywords: [
      "Ankush Patel",
      "Ankush Patel Delhi",
      "Ankush Patel Law Student",
      "Ankush Patel Legal Intern",
      "Ankush Patel Yuva Sansad",
      "Ankush Patel Khandwa",
      "Ankush Patel Madhya Pradesh",
      "Madhya Pradesh Yuva Sansad 2026",
      "Sage University LLB",
    ],
  },

  personal: {
    fullName: "Ankush Patel",
    displayName: "ANKUSH PATEL",
    identityLine: "Law Student | Legal Intern | Youth Representative",
    extendedIdentity:
      "Law Student | Legal Intern | Youth Representative | Aspiring Legal Professional",
    currentLocation: "Delhi, India",
    nativePlace: "Banjari Village, Khandwa District, Madhya Pradesh, India",
    shortOrigin: "Originally from Khandwa, Madhya Pradesh",
    originSummary: "Delhi, India | Originally from Khandwa, Madhya Pradesh",
    familyBackground:
      "I come from a farmer family in a small village in Madhya Pradesh.",
    headline: "From a Small Village to Bigger Dreams.",
    tagline: "FROM A SMALL VILLAGE TO BIGGER DREAMS.",
    motto: "Law. Leadership. Public Service.",
    supportingDescription:
      "A law student pursuing professional growth through legal education, courtroom exposure, youth leadership and social engagement.",
    profilePhoto: {
      // Replace with "/images/profile.jpg" and set isPlaceholder to false once your portrait is added
      src: "/images/profile-placeholder.jpg",
      alt: "Ankush Patel — Law Student, Legal Intern and Youth Representative",
      isPlaceholder: true,
      placeholderLabel: "Official Portrait Placeholder",
      replaceHint: "Upload your portrait to public/images/profile.jpg & update config",
    },
    roleClarification:
      "Ankush Patel is a Law Student and Legal Intern gaining practical legal exposure under senior legal professionals. He is not an enrolled Advocate.",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Legal Journey", href: "#legal-journey" },
    { label: "Yuva Sansad", href: "#yuva-sansad" },
    { label: "Leadership", href: "#leadership" },
    { label: "Achievements", href: "#achievements" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],

  about: {
    sectionTitle: "About Me",
    sectionSubtitle: "Roots, Determination & Purpose",
    lead: "My journey began in Banjari village, Khandwa district, Madhya Pradesh, where I belong to a farmer family.",
    paragraphs: [
      "Growing up in a farming household in a small village taught me resilience, humility, and the quiet dignity of hard work. I firmly believe that education, determination, and disciplined effort can create meaningful opportunities beyond geographical and social limitations.",
      "After completing my schooling through the MP Board in English medium and graduating with a Bachelor of Science (B.Sc.) in Physics, I turned my focus toward law and public discourse. Currently, I am pursuing my Bachelor of Laws (LL.B.) at Sage University while gaining practical legal exposure in Delhi under the guidance of senior legal professionals.",
      "My core interests lie at the intersection of law, justice, democracy, public policy, youth empowerment, farmers' welfare, and social development. My ambition is to build a strong foundation in the Indian legal profession and contribute constructively to a more just and equitable society.",
    ],
    quickFacts: [
      { label: "Native Place", value: "Banjari Village, Khandwa (M.P.)" },
      { label: "Current Base", value: "Delhi, India" },
      { label: "Current Degree", value: "LL.B. — Sage University" },
      { label: "Previous Degree", value: "B.Sc. in Physics" },
    ],
  },

  education: {
    sectionTitle: "Education",
    sectionSubtitle: "Academic Foundation & Legal Studies",
    items: [
      {
        stage: "Current Education",
        degree: "Bachelor of Laws (LL.B.)",
        institution: "Sage University",
        status: "Currently Pursuing",
        description:
          "Developing formal grounding in Indian statutory frameworks, constitutional principles, legal reasoning, procedural law, and legal drafting.",
      },
      {
        stage: "Previous Education",
        degree: "Bachelor of Science (B.Sc.) in Physics",
        institution: "Undergraduate Studies",
        status: "Completed",
        description:
          "Built analytical reasoning, structured problem-solving, and scientific rigor that complement legal research and statutory interpretation.",
      },
      {
        stage: "School Education",
        degree: "MP Board – English Medium",
        institution: "Higher Secondary & Schooling, Madhya Pradesh",
        status: "Completed",
        description:
          "Completed school education in English medium while staying deeply connected to rural realities in Khandwa district.",
      },
    ],
  },

  legalJourney: {
    sectionTitle: "MY LEGAL JOURNEY",
    sectionSubtitle: "Practical Exposure & Courtroom Learning in Delhi",
    intro:
      "I am currently gaining practical legal exposure through internships and structured learning under the guidance of senior legal professionals associated with major judicial forums in the national capital.",
    roleDisclosure:
      "Note: Currently pursuing LL.B. and learning as a Legal Intern — not an enrolled Advocate or independent legal practitioner.",
    courts: [
      {
        name: "Delhi District Courts",
        focus: "Observing trial-level procedures, filings, evidence stages, and daily court etiquette.",
      },
      {
        name: "Delhi High Court",
        focus: "Learning writ jurisdiction, appellate arguments, brief preparation, and High Court practice.",
      },
      {
        name: "Supreme Court of India",
        focus: "Observing constitutional and appellate hearings while studying legal research standards.",
      },
    ],
    areasOfInterest: [
      {
        name: "Criminal Law",
        summary: "Procedural fairness, criminal jurisprudence, and trial process observation.",
      },
      {
        name: "Civil Law",
        summary: "Civil remedies, pleadings, property disputes, and contractual obligations.",
      },
      {
        name: "Corporate Law",
        summary: "Commercial governance, compliance structures, and corporate documentation.",
      },
      {
        name: "Constitutional Law",
        summary: "Fundamental rights, separation of powers, federalism, and judicial review.",
      },
      {
        name: "Legal Research",
        summary: "Case-law analysis, statutory interpretation, and preparation of concise research notes.",
      },
      {
        name: "Legal Drafting",
        summary: "Learning structured legal writing, applications, summaries, and documentation formats.",
      },
      {
        name: "Litigation",
        summary: "Understanding case lifecycle, hearing preparation, and courtroom advocacy dynamics.",
      },
      {
        name: "Court Proceedings",
        summary: "Tracking cause lists, procedural rules, filings, and chamber-to-court workflows.",
      },
    ],
    learningPillars: [
      {
        title: "Legal Internship Experience",
        description:
          "Assisting senior chambers with background reading, file organization, and day-to-day legal tasks.",
      },
      {
        title: "Courtroom Learning",
        description:
          "Attending court hearings to understand judicial questioning, advocacy structure, and decorum.",
      },
      {
        title: "Legal Research",
        description:
          "Studying statutory provisions and judicial precedents to build strong analytical notes.",
      },
      {
        title: "Drafting & Documentation",
        description:
          "Practicing clarity and precision in legal notes, chronologies, and foundational drafts.",
      },
      {
        title: "Understanding Court Procedures",
        description:
          "Learning filing norms, procedural stages, and registry practices across court tiers.",
      },
      {
        title: "Mentorship from Senior Professionals",
        description:
          "Growing through direct observation and guidance from experienced legal professionals in Delhi.",
      },
    ],
    featuredVisuals: [
      {
        src: "/images/indian_constitutional_law_library.jpg",
        alt: "Constitutional law volumes and balance scales in a sunlit legal library",
        caption: "Legal Research & Constitutional Study",
      },
      {
        src: "/images/indian_judicial_architecture.jpg",
        alt: "Neoclassical Indian judicial architecture inspired by New Delhi courts at golden hour",
        caption: "Courtroom Exposure in New Delhi",
      },
    ],
  },

  yuvaSansad: {
    sectionTitle: "YUVA SANSAD 2026 – YOUTH & DEMOCRATIC PARTICIPATION",
    eyebrow: "Flagship Democratic Participation",
    event: "Madhya Pradesh Yuva Sansad 2026",
    role: "Parliamentary Debate Participant — Opposition Bench",
    debateTopic: "Viksit Bharat 2047 – Vaade Nahi, Parinaam Chahiye.",
    description:
      "Representing youth perspectives in the Madhya Pradesh Yuva Sansad 2026 was a defining milestone in my public speaking and democratic journey. Participating in the parliamentary debate from the Opposition bench allowed me to examine national development through accountability, citizen welfare, and measurable ground-level outcomes.",
    editorialNote:
      "Through structured parliamentary debate, I engaged deeply with policy questions affecting young citizens, farming communities, and social infrastructure—reinforcing my commitment to informed democratic dialogue.",
    chamberVisual: {
      src: "/images/indian_parliamentary_debate_hall.jpg",
      alt: "Semi-circular parliamentary debate hall representing democratic deliberation",
      caption: "Parliamentary Deliberation & Youth Voice",
    },
    topicsDiscussed: [
      "Youth Unemployment",
      "Farmers' Welfare",
      "Education and Employment",
      "Women's Safety",
      "Healthcare",
      "Privatisation",
      "Government Accountability",
      "Development and Public Policy",
    ],
    galleryPlaceholders: [
      {
        id: "ys-participation",
        title: "Yuva Sansad Participation Photographs",
        description: "Add candid or formal participation photographs from Madhya Pradesh Yuva Sansad 2026.",
        date: "2026",
        imageSrc: "/images/indian_parliamentary_debate_hall.jpg",
        isPlaceholder: true,
      },
      {
        id: "ys-debate",
        title: "Parliamentary Debate Photographs",
        description: "Add photographs while addressing the Opposition bench during the debate.",
        date: "2026",
        imageSrc: "",
        isPlaceholder: true,
      },
      {
        id: "ys-newspaper",
        title: "Newspaper Coverage",
        description: "Add regional or print newspaper clippings covering Yuva Sansad participation.",
        date: "2026",
        imageSrc: "",
        isPlaceholder: true,
      },
      {
        id: "ys-events",
        title: "Event Photographs",
        description: "Add group and auditorium event photographs from the youth parliament session.",
        date: "2026",
        imageSrc: "",
        isPlaceholder: true,
      },
      {
        id: "ys-memories",
        title: "Participation Memories",
        description: "Add memorable moments with fellow youth representatives and delegates.",
        date: "2026",
        imageSrc: "",
        isPlaceholder: true,
      },
    ],
  },

  leadership: {
    sectionTitle: "LEADERSHIP & SOCIAL ENGAGEMENT",
    sectionSubtitle: "Commitments Rooted in Community & Public Purpose",
    intro:
      "Beyond academic legal study, I remain deeply engaged with social issues shaping rural and urban India. My perspective is guided by listening to communities and advocating constructive dialogue.",
    pillars: [
      {
        title: "Youth Empowerment",
        description:
          "Encouraging young people—especially from rural backgrounds—to step into civic leadership, legal literacy, and public discourse.",
      },
      {
        title: "Farmers' Welfare",
        description:
          "Having grown up in a farmer family in Banjari village, I care deeply about agricultural dignity, fair support systems, and rural livelihoods.",
      },
      {
        title: "Rural Development",
        description:
          "Bridging the opportunity gap between villages and metropolitan centres through better awareness, connectivity, and local capacity.",
      },
      {
        title: "Education and Employment",
        description:
          "Supporting accessible quality education and meaningful skill-to-employment pathways for aspiring students across India.",
      },
      {
        title: "Public Policy",
        description:
          "Studying how legislative decisions translate into real-world outcomes for citizens at the grassroots level.",
      },
      {
        title: "Democracy and Governance",
        description:
          "Believing in constitutional values, institutional accountability, and informed civic participation.",
      },
      {
        title: "Social Awareness",
        description:
          "Promoting legal and civic awareness so communities understand both their constitutional rights and civic responsibilities.",
      },
      {
        title: "Community Development",
        description:
          "Working steadily toward inclusive social progress rooted in empathy, dialogue, and practical service.",
      },
    ],
  },

  vision: {
    mainStatement: "MY VISION – AN EDUCATED AND HEALTHY INDIA",
    supportingStatement:
      "I believe that education, healthcare, equal opportunities, justice and responsible leadership are essential for building a stronger society. My vision is to grow professionally while contributing to the development and empowerment of young people and rural communities.",
  },

  achievements: {
    sectionTitle: "Achievements & Milestones",
    sectionSubtitle: "Verified Steps in Legal Learning & Youth Representation",
    items: [
      {
        category: "Democratic Participation",
        title: "Madhya Pradesh Yuva Sansad 2026",
        detail:
          "Participated in the parliamentary debate from the Opposition bench on 'Viksit Bharat 2047 – Vaade Nahi, Parinaam Chahiye.', addressing youth employment, farmers' welfare, healthcare, and accountability.",
        period: "2026",
      },
      {
        category: "Practical Legal Exposure",
        title: "Legal Internship in Delhi Courts",
        detail:
          "Gaining practical legal exposure under senior legal professionals associated with the Delhi District Courts, Delhi High Court, and Supreme Court of India.",
        period: "Ongoing",
      },
      {
        category: "Academic Progression",
        title: "B.Sc. in Physics to LL.B. at Sage University",
        detail:
          "Transitioned from an undergraduate science degree to pursuing a Bachelor of Laws (LL.B.) while building research and drafting discipline.",
        period: "Academic Journey",
      },
      {
        category: "Personal Milestone",
        title: "Banjari Village, Khandwa to Delhi",
        detail:
          "Carrying the values of a Madhya Pradesh farmer family into legal education, courtroom observation, and national youth discourse.",
        period: "Ongoing Journey",
      },
    ],
  },

  gallery: {
    sectionTitle: "Photo Gallery & Visual Archive",
    sectionSubtitle:
      "Curated moments from Yuva Sansad, courtroom exposure, events, and print features. Every slot is editable in portfolio configuration.",
    categories: [
      "Yuva Sansad 2026",
      "Legal Internship",
      "Court Visits",
      "Public Events",
      "Leadership Activities",
      "Professional Meetings",
      "Newspaper Publications",
    ] as GalleryCategory[],
    items: [
      {
        id: "gal-yuva-sansad-1",
        title: "Madhya Pradesh Yuva Sansad 2026 — Opposition Debate",
        description:
          "Parliamentary debate participation on 'Viksit Bharat 2047 – Vaade Nahi, Parinaam Chahiye.' Replace with your official Yuva Sansad photograph.",
        date: "2026",
        category: "Yuva Sansad 2026" as GalleryCategory,
        imageSrc: "/images/indian_parliamentary_debate_hall.jpg",
        alt: "Parliamentary debate chamber representing Yuva Sansad 2026",
        isPlaceholder: true,
      },
      {
        id: "gal-legal-internship-1",
        title: "Legal Research & Chamber Learning — Delhi",
        description:
          "Daily legal research, brief reading, and drafting practice under the guidance of senior legal professionals. Replace with your chamber photo.",
        date: "Current",
        category: "Legal Internship" as GalleryCategory,
        imageSrc: "/images/indian_constitutional_law_library.jpg",
        alt: "Constitutional law volumes and balance scales representing legal internship research",
        isPlaceholder: true,
      },
      {
        id: "gal-court-visits-1",
        title: "Delhi Courts Exposure & Proceedings Observation",
        description:
          "Observing proceedings across Delhi District Courts, Delhi High Court, and Supreme Court of India. Replace with your court visit photo.",
        date: "Current",
        category: "Court Visits" as GalleryCategory,
        imageSrc: "/images/indian_judicial_architecture.jpg",
        alt: "Indian judicial architecture representing court visits in New Delhi",
        isPlaceholder: true,
      },
      {
        id: "gal-public-events-1",
        title: "Youth Dialogue & Public Event Participation",
        description:
          "Public speaking and youth policy discussions. Replace this slot with an event photograph.",
        date: "Editable Date",
        category: "Public Events" as GalleryCategory,
        imageSrc: "",
        alt: "Placeholder for Ankush Patel public event photograph",
        isPlaceholder: true,
      },
      {
        id: "gal-leadership-1",
        title: "Youth & Rural Community Engagement",
        description:
          "Community interactions focused on education, youth empowerment, and rural awareness. Replace with your field photograph.",
        date: "Editable Date",
        category: "Leadership Activities" as GalleryCategory,
        imageSrc: "",
        alt: "Placeholder for Ankush Patel leadership activity photograph",
        isPlaceholder: true,
      },
      {
        id: "gal-meetings-1",
        title: "Interactions with Senior Legal Mentors",
        description:
          "Professional guidance and mentorship moments during legal internships in Delhi. Replace with your meeting photograph.",
        date: "Editable Date",
        category: "Professional Meetings" as GalleryCategory,
        imageSrc: "",
        alt: "Placeholder for Ankush Patel professional meeting photograph",
        isPlaceholder: true,
      },
      {
        id: "gal-newspaper-1",
        title: "Press & Newspaper Coverage Archive",
        description:
          "Upload scanned newspaper clippings or media mentions covering Yuva Sansad 2026 and youth activities.",
        date: "2026",
        category: "Newspaper Publications" as GalleryCategory,
        imageSrc: "",
        alt: "Placeholder for Ankush Patel newspaper publication clipping",
        isPlaceholder: true,
      },
    ] as GalleryItem[],
  },

  // Edit any URL below; leave `url` as "" to automatically hide a channel.
  socialLinks: [
    {
      id: "linkedin",
      name: "LinkedIn",
      label: "LinkedIn – Professional Profile",
      subtitle: "Connect professionally & follow legal learning updates",
      url: "https://www.linkedin.com/in/ankush-patel-b41704409",
      external: true,
    },
    {
      id: "instagram",
      name: "Instagram",
      label: "Instagram – Personal Updates and Activities",
      subtitle: "Daily reflections, events & youth activities",
      url: "https://www.instagram.com/adv_ankush_011/",
      external: true,
    },
    {
      id: "facebook",
      name: "Facebook",
      label: "Facebook – Public Updates",
      subtitle: "Community engagement & public posts",
      url: "https://www.facebook.com/share/1DkJQuWsf1/",
      external: true,
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      label: "WhatsApp – Contact Me",
      subtitle: "Direct message for conversations & coordination",
      url: "https://wa.me/918815075097",
      external: true,
    },
    {
      id: "email",
      name: "Email",
      label: "Email – Professional Enquiries",
      subtitle: "ankushpatel5775@gmail.com",
      url: "mailto:ankushpatel5775@gmail.com",
      external: false,
    },
    {
      id: "x",
      name: "X (Twitter)",
      label: "X – Public Commentary",
      subtitle: "",
      url: "",
      external: true,
    },
    {
      id: "youtube",
      name: "YouTube",
      label: "YouTube – Speeches & Debates",
      subtitle: "",
      url: "",
      external: true,
    },
  ] as SocialLinkItem[],

  contact: {
    sectionTitle: "Contact",
    sectionSubtitle: "Open to Legal Learning, Mentorship & Public Dialogue",
    emailAddress: "ankushpatel5775@gmail.com",
    location: "Delhi, India",
    availabilityNote:
      "Available for legal internships, academic collaborations, youth forums, and constructive public dialogue.",
  },
} as const;
