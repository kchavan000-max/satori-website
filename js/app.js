/**
 * SATORI ADVERTISING & ENTERTAINMENT — 2026 STUDIO EXPERIENCE
 * Source of Truth: Website Data.docx
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroReelSwitcher();
  initClientsWall();
  initWorkArchive();
  initTeamGrid();
  initCinemaModal();
  initBioModal();
  initContactForm();
});

/* ==========================================================================
   1. COMPLETE WORK CATALOGUE (56 ENTRIES FROM WEBSITE DATA.DOCX)
   ========================================================================== */
const WORK_ITEMS = [
  // --- FEATURE FILMS (3) ---
  {
    id: "imago",
    client: "Feature Film",
    title: "Imago (2018)",
    category: "feature",
    format: "Marathi • Netflix 126 Countries",
    desc: "Premiered at Jio MAMI Mumbai Film Festival (2018) before streaming worldwide on Netflix across 126 countries (2019–2022) and Waves OTT. Winner of Best Director & Public Choice Award at KIFF (2019).",
    sourceType: "youtube",
    videoId: "nqsoq0Vhs2A",
    externalUrl: "https://youtu.be/nqsoq0Vhs2A?si=GSUOM-HeIWCWfu40"
  },
  {
    id: "bardovi",
    client: "Feature Film",
    title: "Bardovi (2024)",
    category: "feature",
    format: "Hindi Supernatural Thriller",
    desc: "Hindi-language supernatural thriller released theatrically in India and selected cinemas in the United Kingdom before streaming globally on Waves OTT.",
    sourceType: "youtube",
    videoId: "r-jUhQPBJgs",
    externalUrl: "https://youtu.be/r-jUhQPBJgs?si=Ixg8tkeoHJ-Q0dlJ"
  },
  {
    id: "chikeezing",
    client: "Feature Film • Co-Producer",
    title: "Chikeezing",
    category: "feature",
    format: "Dir. Rajendra Bagate",
    desc: "A Marathi feature film directed by Rajendra Bagate and co-produced by Satori Entertainment. A tender coming-of-age story told through the curious eyes of a young boy and his dreams of a world beyond his own.",
    sourceType: "youtube",
    videoId: "z-lSYpghmAg",
    externalUrl: "https://youtu.be/z-lSYpghmAg"
  },

  // --- AI + LIVE-ACTION HYBRID (1) ---
  {
    id: "ai-hybrid-test",
    client: "Satori Hybrid Lab",
    title: "AI + Live-Action Hybrid Production",
    category: "hybrid",
    format: "Hybrid Test Reel",
    desc: "Combining the creative possibilities of artificial intelligence with live-action filmmaking—from AI-generated environments and characters to real-world cinematography and seamless visual integration.",
    sourceType: "youtube",
    videoId: "jMLfRd0auaA",
    externalUrl: "https://youtu.be/jMLfRd0auaA"
  },

  // --- AI SHORT FILMS (22) ---
  {
    id: "the-last-wanderer",
    client: "AI Cinema • NIFF 2026 Winner",
    title: "The Last Wanderer",
    category: "ai",
    format: "Best AI Film Award",
    desc: "Showcased at the AI Summit in New Delhi and awarded Best AI Film at the Nagpur International Film Festival (2026).",
    sourceType: "youtube",
    videoId: "rz29KnNttIU",
    externalUrl: "https://youtu.be/rz29KnNttIU"
  },
  {
    id: "maun",
    client: "AI Cinema • AI Summit Delhi",
    title: "Maun",
    category: "ai",
    format: "AI Summit Showcase",
    desc: "Officially showcased at the AI Summit in New Delhi, integrating artificial intelligence with atmospheric cinematic craft.",
    sourceType: "youtube",
    videoId: "8jvZNoimwnU",
    externalUrl: "https://youtu.be/8jvZNoimwnU"
  },
  {
    id: "meenakshi-1",
    client: "AI Short Film",
    title: "Meenakshi",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film from Satori Advertising & Entertainment.",
    sourceType: "youtube",
    videoId: "FLhPvxVQNv4",
    externalUrl: "https://youtu.be/FLhPvxVQNv4"
  },
  {
    id: "meenakshi-2",
    client: "AI Short Film",
    title: "Meenakshi (Edition II)",
    category: "ai",
    format: "AI Short Film",
    desc: "Second visual cut of the AI-powered short film Meenakshi.",
    sourceType: "youtube",
    videoId: "3ReeRS1i7T8",
    externalUrl: "https://youtu.be/3ReeRS1i7T8?si=FbRS19NV2OCxei4F"
  },
  {
    id: "between",
    client: "AI Short Film",
    title: "Between",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short narrative exploring liminal psychological spaces.",
    sourceType: "youtube",
    videoId: "Ya6d_SGm-vk",
    externalUrl: "https://youtu.be/Ya6d_SGm-vk"
  },
  {
    id: "sara",
    client: "AI Short Film",
    title: "Sara",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered character short film.",
    sourceType: "youtube",
    videoId: "qOpPHM4Ii7s",
    externalUrl: "https://youtu.be/qOpPHM4Ii7s?si=q4wSdOXUGRTKcPhk"
  },
  {
    id: "bunny",
    client: "AI Short Film",
    title: "Bunny",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "NfgY-BZ8meU",
    externalUrl: "https://youtu.be/NfgY-BZ8meU?si=QO-DKC2gwlNiNAgw"
  },
  {
    id: "fly",
    client: "AI Short Film",
    title: "Fly",
    category: "ai",
    format: "Drive Screening",
    desc: "AI short film hosted on Google Drive.",
    sourceType: "drive",
    driveId: "1CZ42T5XP1Dvtem7cPJ8AuTUiTJhp3d_r",
    externalUrl: "https://drive.google.com/file/d/1CZ42T5XP1Dvtem7cPJ8AuTUiTJhp3d_r/view?usp=drive_link"
  },
  {
    id: "radheya",
    client: "AI Short Film",
    title: "Radheya",
    category: "ai",
    format: "AI Short Film",
    desc: "Mythological AI visual short film.",
    sourceType: "youtube",
    videoId: "97rWGJ_PYog",
    externalUrl: "https://youtu.be/97rWGJ_PYog"
  },
  {
    id: "vasudev",
    client: "AI Short Film",
    title: "Vasudev",
    category: "ai",
    format: "AI Short Film",
    desc: "Cultural folklore visualized through AI-assisted filmmaking.",
    sourceType: "youtube",
    videoId: "YfRwtvyZwdQ",
    externalUrl: "https://youtu.be/YfRwtvyZwdQ?si=XGUMihJtb682tM0y"
  },
  {
    id: "void",
    client: "AI Short Film",
    title: "Void",
    category: "ai",
    format: "AI Short Film",
    desc: "Experimental AI-generated visual narrative.",
    sourceType: "youtube",
    videoId: "U3s8IndX0f8",
    externalUrl: "https://youtu.be/U3s8IndX0f8"
  },
  {
    id: "her",
    client: "AI Short Film",
    title: "Her",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "8tC6S3ghCig",
    externalUrl: "https://youtu.be/8tC6S3ghCig?si=0ERc56RP_6pOsjG1"
  },
  {
    id: "home",
    client: "AI Short Film",
    title: "Home",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "4KtCJwkYJEg",
    externalUrl: "https://youtu.be/4KtCJwkYJEg"
  },
  {
    id: "realm-of-the-serpents",
    client: "AI Short Film",
    title: "Realm of the Serpents",
    category: "ai",
    format: "AI Short Film",
    desc: "Mythological world-building AI short film.",
    sourceType: "youtube",
    videoId: "R_YSsTs5FhU",
    externalUrl: "https://youtu.be/R_YSsTs5FhU"
  },
  {
    id: "mukti",
    client: "AI Short Film",
    title: "Mukti",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "3tdGexWQNP8",
    externalUrl: "https://youtu.be/3tdGexWQNP8"
  },
  {
    id: "unnati",
    client: "AI Short Film",
    title: "Unnati",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "FyEk6eljwKQ",
    externalUrl: "https://youtu.be/FyEk6eljwKQ"
  },
  {
    id: "maaya",
    client: "AI Short Film",
    title: "Maaya",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "rncolX-EuW4",
    externalUrl: "https://youtu.be/rncolX-EuW4"
  },
  {
    id: "together",
    client: "AI Short Film",
    title: "Together",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "1lNEvOXWHDo",
    externalUrl: "https://youtu.be/1lNEvOXWHDo"
  },
  {
    id: "kaaljivi",
    client: "AI Short Film",
    title: "Kaaljivi",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "YH5yuRPpW7Q",
    externalUrl: "https://youtu.be/YH5yuRPpW7Q"
  },
  {
    id: "pal",
    client: "AI Short Film",
    title: "Pal",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "nL71yl8r8zk",
    externalUrl: "https://youtu.be/nL71yl8r8zk"
  },
  {
    id: "yatra",
    client: "AI Short Film",
    title: "Yatra",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "j8gEb9rrGYU",
    externalUrl: "https://youtu.be/j8gEb9rrGYU"
  },
  {
    id: "the-last-train",
    client: "AI Short Film",
    title: "The Last Train",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "QqihimkUQss",
    externalUrl: "https://youtu.be/QqihimkUQss"
  },

  // --- BRAND & CORPORATE WORK (30) ---
  {
    id: "everiq-pour",
    client: "EVERIQ",
    title: "Make Every Pour A Moment",
    category: "commercial",
    format: "Lifestyle AI Brand Film",
    desc: "A lifestyle film created for EVERIQ, capturing the spirit of modern living, spontaneous moments and everyday celebrations.",
    sourceType: "youtube",
    videoId: "ji7AiBec8Q4",
    externalUrl: "https://youtu.be/ji7AiBec8Q4"
  },
  {
    id: "medtransgo-access",
    client: "MedTransGo",
    title: "ACCESS | Independence, with Care",
    category: "commercial",
    format: "Christmas Brand Film",
    desc: "Some journeys bring us closer to what matters most. Celebrate care, dignity, and the freedom to stay connected. ACCESS. Independence, with care.",
    sourceType: "youtube",
    videoId: "2YVHdmSl4k0",
    externalUrl: "https://youtu.be/2YVHdmSl4k0"
  },
  {
    id: "ceasefire-brand",
    client: "CeaseFire",
    title: "CeaseFire | Brand Film",
    category: "commercial",
    format: "Brand Film",
    desc: "A brand film showcasing CeaseFire's fire safety solutions, bringing the importance of safety and protection into everyday spaces.",
    sourceType: "youtube",
    videoId: "yHOhlKpfbXc",
    externalUrl: "https://youtu.be/yHOhlKpfbXc"
  },
  {
    id: "davakhar-bio",
    client: "Davakhar Infrastructure",
    title: "Santosh Davakhar | AI Bio Docu-Fiction",
    category: "commercial",
    format: "AI-Generated Docu-Fiction",
    desc: "An AI-created bio docu-fiction exploring the life and journey of Santosh Davakhar, director of Gondhal (India's Official Entry for the Oscars).",
    sourceType: "youtube",
    videoId: "GHKThRNOjRs",
    externalUrl: "https://youtu.be/GHKThRNOjRs"
  },
  {
    id: "bloomfield-pawna",
    client: "Bloomfield Hills of Pawna",
    title: "Bloomfield Hills of Pawna | Promotional Film",
    category: "commercial",
    format: "Promotional Film",
    desc: "A cinematic promotional film capturing the landscape, lifestyle and experience of Bloomfield Hills of Pawna.",
    sourceType: "youtube",
    videoId: "8HuBWUCrP_s",
    externalUrl: "https://youtu.be/8HuBWUCrP_s"
  },
  {
    id: "rbi-bank",
    client: "RBI Bank",
    title: "Reserve Bank of India Campaign",
    category: "commercial",
    format: "Corporate Film",
    desc: "Corporate campaign film produced for RBI Bank.",
    sourceType: "youtube",
    videoId: "gJPHlJQCdLk",
    externalUrl: "https://youtu.be/gJPHlJQCdLk"
  },
  {
    id: "idfc-bank",
    client: "IDFC Bank",
    title: "IDFC Bank Digital Short",
    category: "commercial",
    format: "Digital Short",
    desc: "Digital campaign short produced for IDFC Bank.",
    sourceType: "youtube",
    videoId: "gS-pwfA13dg",
    externalUrl: "https://youtube.com/shorts/gS-pwfA13dg"
  },
  {
    id: "rising-spaces",
    client: "Rising Spaces",
    title: "Rising Spaces Brand Film",
    category: "commercial",
    format: "Real Estate Film",
    desc: "Corporate brand film for Rising Spaces.",
    sourceType: "youtube",
    videoId: "v9WOW4nyfDo",
    externalUrl: "https://youtu.be/v9WOW4nyfDo"
  },
  {
    id: "medtransgo-sample",
    client: "MedTransGo",
    title: "MedTransGo Brand Story",
    category: "commercial",
    format: "Brand Film",
    desc: "A quick sample video created for MedTransGo, exploring the brand's communication and visual storytelling approach.",
    sourceType: "youtube",
    videoId: "3ilkX766-wg",
    externalUrl: "https://youtu.be/3ilkX766-wg"
  },
  {
    id: "davakhar-1",
    client: "Davakhar Infrastructure",
    title: "Davakhar Infrastructure | Brand Film 01",
    category: "commercial",
    format: "Brand Film",
    desc: "Exploring the importance of material quality, concrete strength and precision in construction.",
    sourceType: "youtube",
    videoId: "76a_8SdE3XU",
    externalUrl: "https://youtu.be/76a_8SdE3XU"
  },
  {
    id: "davakhar-2",
    client: "Davakhar Infrastructure",
    title: "Davakhar Infrastructure | Brand Film 02",
    category: "commercial",
    format: "Brand Film",
    desc: "Highlighting the processes, material testing and quality-control practices behind strong and reliable structures.",
    sourceType: "youtube",
    videoId: "gQMIiqcMGEQ",
    externalUrl: "https://youtu.be/gQMIiqcMGEQ"
  },
  {
    id: "davakhar-3",
    client: "Davakhar Infrastructure",
    title: "Davakhar Infrastructure | Brand Film 03",
    category: "commercial",
    format: "Brand Film",
    desc: "Showcasing construction quality, on-site processes and finer details that contribute to building better homes.",
    sourceType: "youtube",
    videoId: "_FgJL4w2Vmk",
    externalUrl: "https://youtu.be/_FgJL4w2Vmk"
  },
  {
    id: "gokul-1",
    client: "Gokul",
    title: "Gokul Ads | Campaign 01",
    category: "commercial",
    format: "Commercial Ad",
    desc: "Brand advertisement for Gokul.",
    sourceType: "youtube",
    videoId: "2WK3taobHg4",
    externalUrl: "https://youtu.be/2WK3taobHg4"
  },
  {
    id: "gokul-2",
    client: "Gokul",
    title: "Gokul Ads | Campaign 02",
    category: "commercial",
    format: "Commercial Ad",
    desc: "Brand advertisement for Gokul.",
    sourceType: "youtube",
    videoId: "9ICf4lOubfo",
    externalUrl: "https://youtu.be/9ICf4lOubfo"
  },
  {
    id: "revive-ai-intro",
    client: "Revive Wellness & Gym",
    title: "AI Intro Promo",
    category: "commercial",
    format: "AI Promotional Film",
    desc: "An AI-generated promotional film introducing Revive Wellness & Gym through AI-powered visual storytelling.",
    sourceType: "youtube",
    videoId: "9Up9YRW0BjU",
    externalUrl: "https://youtu.be/9Up9YRW0BjU"
  },
  {
    id: "revive-brand-film",
    client: "Revive Wellness & Gym",
    title: "Brand Film",
    category: "commercial",
    format: "Brand Film",
    desc: "A brand film capturing Revive's identity, wellness philosophy and approach to fitness, movement and lifestyle.",
    sourceType: "youtube",
    videoId: "moIM3p2CQlY",
    externalUrl: "https://youtu.be/moIM3p2CQlY"
  },
  {
    id: "revive-hyrox-1",
    client: "Revive Wellness & Gym",
    title: "HYROX Feature I",
    category: "commercial",
    format: "Feature Reel",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive.",
    sourceType: "youtube",
    videoId: "n_ZlOSjFOoI",
    externalUrl: "https://youtube.com/shorts/n_ZlOSjFOoI"
  },
  {
    id: "revive-promo-reel",
    client: "Revive Wellness & Gym",
    title: "Promotional Reel",
    category: "commercial",
    format: "Promotional Reel",
    desc: "A promotional reel capturing the facilities and fitness offerings at Revive Wellness & Gym.",
    sourceType: "youtube",
    videoId: "aM95MS3eDUk",
    externalUrl: "https://youtube.com/shorts/aM95MS3eDUk"
  },
  {
    id: "revive-ice-bath",
    client: "Revive Wellness & Gym",
    title: "Ice Bath Experience",
    category: "commercial",
    format: "Feature Reel",
    desc: "Showcasing Revive's ice bath facility and recovery-focused wellness offering.",
    sourceType: "youtube",
    videoId: "iB2HrITBIbg",
    externalUrl: "https://youtube.com/shorts/iB2HrITBIbg?feature=share"
  },
  {
    id: "revive-spa",
    client: "Revive Wellness & Gym",
    title: "Spa & Steam Bath",
    category: "commercial",
    format: "Visual Feature",
    desc: "Highlighting Revive's spa and steam bath facilities, focusing on relaxation and wellness.",
    sourceType: "youtube",
    videoId: "lL7zhWcE5Fc",
    externalUrl: "https://youtube.com/shorts/lL7zhWcE5Fc"
  },
  {
    id: "revive-pilates",
    client: "Revive Wellness & Gym",
    title: "Pilates",
    category: "commercial",
    format: "Feature Reel",
    desc: "Capturing the Pilates experience at Revive, highlighting movement, practice and mindful fitness.",
    sourceType: "youtube",
    videoId: "Cqofs-Tcx3A",
    externalUrl: "https://youtube.com/shorts/Cqofs-Tcx3A"
  },
  {
    id: "revive-equipment-1",
    client: "Revive Wellness & Gym",
    title: "Gym Equipment Showcase 01",
    category: "commercial",
    format: "Visual Showcase",
    desc: "A visual showcase of Revive's gym equipment and training facilities.",
    sourceType: "youtube",
    videoId: "HKE08PQPf1w",
    externalUrl: "https://youtube.com/shorts/HKE08PQPf1w"
  },
  {
    id: "revive-equipment-2",
    client: "Revive Wellness & Gym",
    title: "Gym Equipment Showcase 02",
    category: "commercial",
    format: "Dynamic Showcase",
    desc: "A dynamic showcase of fitness machines and workout equipment at Revive.",
    sourceType: "youtube",
    videoId: "0x6QBcV9CJQ",
    externalUrl: "https://youtube.com/shorts/0x6QBcV9CJQ"
  },
  {
    id: "revive-hyrox-2",
    client: "Revive Wellness & Gym",
    title: "HYROX Feature II",
    category: "commercial",
    format: "Feature Reel",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive.",
    sourceType: "youtube",
    videoId: "p9AtpcxC-i4",
    externalUrl: "https://youtube.com/shorts/p9AtpcxC-i4"
  },
  {
    id: "other-brand-1",
    client: "Brand Archive",
    title: "Other Brand Film 01",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_",
    externalUrl: "https://drive.google.com/file/d/1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_/view?usp=drive_link"
  },
  {
    id: "other-brand-2",
    client: "Brand Archive",
    title: "Other Brand Film 02",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc",
    externalUrl: "https://drive.google.com/file/d/1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc/view?usp=drive_link"
  },
  {
    id: "other-brand-3",
    client: "Brand Archive",
    title: "Other Brand Film 03",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq",
    externalUrl: "https://drive.google.com/file/d/1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq/view?usp=drive_link"
  },
  {
    id: "other-brand-4",
    client: "Brand Archive",
    title: "Other Brand Film 04",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11",
    externalUrl: "https://drive.google.com/file/d/1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11/view?usp=drive_link"
  },
  {
    id: "other-brand-5",
    client: "Brand Archive",
    title: "Other Brand Film 05",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "13N3dSX8ABrb8x9VDQ5J33rxBfmletTny",
    externalUrl: "https://drive.google.com/file/d/13N3dSX8ABrb8x9VDQ5J33rxBfmletTny/view?usp=drive_link"
  },
  {
    id: "other-brand-6",
    client: "Brand Archive",
    title: "Other Brand Film 06",
    category: "commercial",
    format: "Drive Screening",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO",
    externalUrl: "https://drive.google.com/file/d/1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO/view?usp=drive_link"
  }
];

/* ==========================================================================
   2. TEAM DATA (ALL 6 LEADERS FROM WEBSITE DATA.DOCX)
   ========================================================================== */
const TEAM_DATA = [
  {
    id: "karan",
    name: "Karan S Chavan",
    role: "Founder",
    photo: "assets/team/karan-chavan.jpg",
    summary: "Indian filmmaker, writer, director, producer, and entrepreneur with 15+ years of experience across Netflix features, theatrical releases, and award-winning AI cinema.",
    paragraphs: [
      "Karan S. Chavan is an Indian filmmaker, writer, director, producer, and entrepreneur whose work explores the intersection of mythology, psychology, and contemporary human experience. Based in Kolhapur, Maharashtra, he has over 15 years of experience in filmmaking, creating feature films and award-winning short films recognized at national and international film festivals.",
      "His debut feature, Imago (2018), premiered at the Jio MAMI Mumbai Film Festival before its worldwide release on Netflix, where it reached audiences across 126 countries. His second feature, Bardovi (2024), is a Hindi-language supernatural thriller released theatrically in India and selected cinemas in the United Kingdom before streaming globally on Waves OTT.",
      "His AI-powered short films Maun and The Last Wanderer were showcased at the AI Summit in New Delhi, and The Last Wanderer received the Best AI Film Award at the Nagpur International Film Festival in 2026. He is currently developing LANGADI: Rise of the Curse and Dear Sakhi."
    ]
  },
  {
    id: "sid",
    name: "Sid Vinchurkar",
    role: "Creative Director",
    photo: "assets/team/sid-vinchurkar.jpg",
    summary: "Creative entrepreneur and filmmaker with over two decades across gaming, digital media, advertising, and cinema—former MD & Partner at Wunderman Thompson India.",
    paragraphs: [
      "Sid Vinchurkar is a creative entrepreneur and filmmaker with over two decades of experience across digital media, technology, gaming, advertising and cinema. His career brings together creative vision, business leadership and a passion for storytelling.",
      "He began his journey in the gaming industry with Gameloft, Mobile2win, Hungama and Digital Chocolate, building creative teams and production studios. In 2010, he joined Wunderman Thompson as Managing Director and Partner, leading its India operations for over eight years.",
      "He currently leads UMAIN and New Zealand Motion Pictures, while pursuing filmmaking with credits including directing the Marathi feature Bol Bol Rani and co-producing Cheeking."
    ]
  },
  {
    id: "harish",
    name: "Harish Kulkarni",
    role: "Creative Strategist",
    photo: "assets/team/harish-kulkarni.jpg",
    summary: "Shaping concepts into strategic, high-impact narratives that connect brands and stories meaningfully with audiences.",
    paragraphs: [
      "Harish Kulkarni brings a strategic and creative perspective to storytelling and brand communication. With an eye for ideas and a passion for creative thinking, he focuses on shaping concepts into compelling narratives that connect with audiences and create meaningful impact."
    ]
  },
  {
    id: "digambar",
    name: "Digambar Patil",
    role: "Creative Head",
    photo: "assets/team/digambar-patil.jpg",
    summary: "Filmmaker and creative head with 10+ years in film and theatre and 6 years in advertising across features, 15+ stage plays, and 10+ TV commercials.",
    paragraphs: [
      "Digambar Patil is a filmmaker and creative professional with over 10 years of experience in film and theatre and 6 years in advertising. His work spans feature films, short films, theatre productions, television commercials and branded content.",
      "With a background in English Literature, he brings together narrative development, creative direction and cinematic storytelling. His credits include Baradovi, Bol Bol Rani, Cheekizing, and short films Foolmate and Pages of Deceptions, alongside 15+ theatre productions and 10+ television commercials.",
      "At Satori Advertising & Entertainment, he leads creative development across film, advertising and AI-driven productions, overseeing concepts, scripts, visual direction and execution."
    ]
  },
  {
    id: "aman",
    name: "Aman Sinha",
    role: "Brand Manager",
    photo: "assets/team/aman-sinha.jpg",
    summary: "Leads client communication and brand management, translating business objectives into cohesive digital and brand experiences.",
    paragraphs: [
      "Aman Sinha leads client communication and brand management, offering strategic and digital guidance to help businesses strengthen their brand presence. Combining an understanding of brand positioning, digital technology and creative strategy, he translates business objectives into effective communication strategies and meaningful brand experiences."
    ]
  },
  {
    id: "vikram",
    name: "Vikram Patil",
    role: "Head of Live Action",
    photo: "assets/team/vikram-patil.jpg",
    summary: "Cinematographer with 10+ years across features, commercials, and documentaries (Imago, Bardovi, Zee Studios, Dharmatic) and ISC Mentorship member.",
    paragraphs: [
      "Vikram Patil is a cinematographer with over 10 years of experience across feature films, commercials and documentaries. A Fine Arts graduate in Painting, he brings a distinct artistic sensibility to visual storytelling.",
      "His credits include Marathi feature Imago, Hindi feature Bardovi, Zee Studios' Ata Thambaycha Naay and Dharmatic Entertainment's Love Storiyaan. He is also a member of the ISC Mentorship Programme (6th Batch)."
    ]
  }
];

/* ==========================================================================
   3. CLIENTS WALL (21 LOGOS)
   ========================================================================== */
const CLIENTS_LIST = [
  { name: "HSBC", logo: "assets/clients/hsbc.png" },
  { name: "Microsoft", logo: "assets/clients/microsoft.png" },
  { name: "Mercedes-Benz", logo: "assets/clients/mercedes-benz.png" },
  { name: "Aston Martin", logo: "assets/clients/aston-martin.png" },
  { name: "Nissan", logo: "assets/clients/nissan.png" },
  { name: "Credit Suisse", logo: "assets/clients/credit-suisse.png" },
  { name: "Unilever", logo: "assets/clients/unilever.png" },
  { name: "Bayer", logo: "assets/clients/bayer.png" },
  { name: "Nokia", logo: "assets/clients/nokia.png" },
  { name: "Danone", logo: "assets/clients/danone.png" },
  { name: "Aditya Birla Group", logo: "assets/clients/aditya-birla.png" },
  { name: "Apollo Tyres", logo: "assets/clients/apollo-tyres.png" },
  { name: "Suzlon", logo: "assets/clients/suzlon.png" },
  { name: "CeaseFire", logo: "assets/clients/ceasefire.png" },
  { name: "MedTransGo", logo: "assets/clients/medtransgo.png" },
  { name: "Davakhar Infrastructure", logo: "assets/clients/davakhar-infra.png" },
  { name: "Rising Spaces", logo: "assets/clients/rising-spaces.png" },
  { name: "Gokul", logo: "assets/clients/gokul.png" },
  { name: "Revive Wellness & Gym", logo: "assets/clients/revive.png" },
  { name: "Swastik Wellbeing Sanctuary", logo: "assets/clients/swastik.png" },
  { name: "Firefly", logo: "assets/clients/firefly.png" }
];

/* ==========================================================================
   4. NAVIGATION & DRAWER
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileCloseBtn = document.getElementById("mobile-close-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerLinks = document.querySelectorAll(".mobile-drawer-list a, .mobile-drawer-foot a");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
    const sections = document.querySelectorAll("section[id]");
    const pos = window.scrollY + 180;
    sections.forEach((sec) => {
      const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (!link) return;
      const inView = pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight;
      link.classList.toggle("active", inView);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (mobileBtn) mobileBtn.addEventListener("click", () => toggleDrawer(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", () => toggleDrawer(false));
  drawerLinks.forEach((l) => l.addEventListener("click", () => toggleDrawer(false)));
}

/* ==========================================================================
   5. HERO INTERACTIVE REEL SWITCHER
   ========================================================================== */
function initHeroReelSwitcher() {
  const REELS = {
    imago: {
      id: "imago",
      badge: "Feature Film • Netflix 126 Countries",
      title: "Imago (2018)",
      sub: "Jio MAMI Official Selection • KIFF Best Director",
      img: "https://i.ytimg.com/vi/nqsoq0Vhs2A/hqdefault.jpg"
    },
    bardovi: {
      id: "bardovi",
      badge: "Hindi Supernatural Thriller • India & UK Theatrical",
      title: "Bardovi (2024)",
      sub: "Theatrical Release • Streaming on Waves OTT",
      img: "https://i.ytimg.com/vi/r-jUhQPBJgs/hqdefault.jpg"
    },
    "the-last-wanderer": {
      id: "the-last-wanderer",
      badge: "Winner • Best AI Film Award (NIFF 2026)",
      title: "The Last Wanderer",
      sub: "Showcased at AI Summit, New Delhi",
      img: "https://i.ytimg.com/vi/rz29KnNttIU/hqdefault.jpg"
    },
    "ai-hybrid-test": {
      id: "ai-hybrid-test",
      badge: "Satori Hybrid Lab • AI + Live Action",
      title: "AI + Live-Action Hybrid Production",
      sub: "Generative Environments & Real-World Cinematography",
      img: "https://i.ytimg.com/vi/jMLfRd0auaA/hqdefault.jpg"
    }
  };

  const screen = document.getElementById("hero-reel-screen");
  const imgEl = document.getElementById("hero-reel-img");
  const badgeEl = document.getElementById("hero-reel-badge");
  const titleEl = document.getElementById("hero-reel-title");
  const subEl = document.getElementById("hero-reel-sub");
  const switchBtns = document.querySelectorAll(".reel-switch-btn");

  if (!screen) return;
  let activeReelId = "imago";

  const setReel = (key) => {
    const r = REELS[key];
    if (!r) return;
    activeReelId = r.id;
    imgEl.src = r.img;
    imgEl.alt = r.title;
    badgeEl.textContent = r.badge;
    titleEl.textContent = r.title;
    subEl.textContent = r.sub;
    switchBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-reel") === key));
  };

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => setReel(btn.getAttribute("data-reel")));
  });

  screen.addEventListener("click", () => window.openCinemaPlayer(activeReelId));
  screen.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      window.openCinemaPlayer(activeReelId);
    }
  });
}

/* ==========================================================================
   6. CLIENTS WALL
   ========================================================================== */
function initClientsWall() {
  const grid = document.getElementById("clients-grid-container");
  if (!grid) return;
  grid.innerHTML = CLIENTS_LIST.map(
    (c) => `
      <div class="client-logo-card" title="${c.name}">
        <img src="${c.logo}" alt="${c.name} logo" loading="lazy" />
      </div>
    `
  ).join("");
}

/* ==========================================================================
   7. COMPLETE WORK ARCHIVE (FILTER + SEARCH + GRID/INDEX + SHOW ALL)
   ========================================================================== */
function initWorkArchive() {
  const container = document.getElementById("work-archive-container");
  const filterPills = document.querySelectorAll(".filter-pill");
  const viewBtns = document.querySelectorAll(".view-btn");
  const searchInput = document.getElementById("archive-search");
  const loadMoreWrap = document.getElementById("archive-load-more");
  const loadMoreBtn = document.getElementById("load-more-btn");

  if (!container) return;

  let currentFilter = "all";
  let currentView = "grid";
  let searchQuery = "";
  let expandedAll = false;
  const INITIAL_LIMIT = 9;

  // Populate accurate counts
  const counts = {
    all: WORK_ITEMS.length,
    feature: WORK_ITEMS.filter((w) => w.category === "feature").length,
    ai: WORK_ITEMS.filter((w) => w.category === "ai").length,
    commercial: WORK_ITEMS.filter((w) => w.category === "commercial").length,
    hybrid: WORK_ITEMS.filter((w) => w.category === "hybrid").length
  };

  filterPills.forEach((pill) => {
    const k = pill.getAttribute("data-filter");
    const span = pill.querySelector(".pill-count");
    if (span && counts[k] !== undefined) span.textContent = `(${counts[k]})`;
  });

  function render() {
    let items =
      currentFilter === "all"
        ? WORK_ITEMS
        : WORK_ITEMS.filter((w) => w.category === currentFilter);

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.client.toLowerCase().includes(q) ||
          w.format.toLowerCase().includes(q)
      );
    }

    const shouldTruncate = currentFilter === "all" && !searchQuery && !expandedAll && currentView === "grid";
    const visibleItems = shouldTruncate ? items.slice(0, INITIAL_LIMIT) : items;

    if (loadMoreWrap) {
      loadMoreWrap.style.display = shouldTruncate && items.length > INITIAL_LIMIT ? "flex" : "none";
      if (loadMoreBtn) {
        loadMoreBtn.textContent = `Show All ${items.length} Productions`;
      }
    }

    if (!visibleItems.length) {
      container.className = "";
      container.innerHTML = `<p style="color:var(--text-secondary); padding:32px 0;">No productions match "${searchQuery}".</p>`;
      return;
    }

    if (currentView === "list") {
      container.className = "archive-index-list";
      container.innerHTML = visibleItems
        .map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          return `
            <div class="archive-index-row" role="button" tabindex="0" data-play-id="${item.id}">
              <div class="archive-index-left">
                <span class="archive-index-num">${num}</span>
                <div class="archive-index-text">
                  <div class="archive-index-name">${item.title}</div>
                  <div class="archive-index-sub">${item.client} • ${item.format}</div>
                </div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:var(--accent); flex-shrink:0;"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </div>
          `;
        })
        .join("");
    } else {
      container.className = "archive-grid";
      container.innerHTML = visibleItems
        .map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const thumbHtml =
            item.sourceType === "youtube"
              ? `<img src="https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg" alt="${item.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                 <div class="archive-slate" style="display:none;">
                   <div class="archive-slate-top"><span>#${num}</span><span>${item.format}</span></div>
                   <div class="archive-slate-title">${item.title}</div>
                 </div>`
              : `<div class="archive-slate">
                   <div class="archive-slate-top"><span>#${num} • ${item.client}</span><span>Drive Reel</span></div>
                   <div class="archive-slate-title">${item.title}</div>
                 </div>`;

          return `
            <article class="archive-card" role="button" tabindex="0" data-play-id="${item.id}">
              <div class="archive-thumb">
                ${thumbHtml}
                <div class="flagship-media-overlay" style="padding:12px;">
                  <span class="flagship-tag">${item.format}</span>
                  <span class="play-circle-sm" style="width:34px; height:34px;">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
                  </span>
                </div>
              </div>
              <div class="archive-meta">
                <span class="archive-client">${item.client}</span>
                <h3 class="archive-title">${item.title}</h3>
              </div>
            </article>
          `;
        })
        .join("");
    }

    container.querySelectorAll("[data-play-id]").forEach((el) => {
      const id = el.getAttribute("data-play-id");
      el.addEventListener("click", () => window.openCinemaPlayer(id));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.openCinemaPlayer(id);
        }
      });
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilter = pill.getAttribute("data-filter");
      expandedAll = false;
      render();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      viewBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentView = btn.getAttribute("data-view");
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      render();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      expandedAll = true;
      render();
    });
  }

  render();
}

/* ==========================================================================
   8. TEAM GRID & BIO MODAL
   ========================================================================== */
function initTeamGrid() {
  const grid = document.getElementById("team-grid-container");
  if (!grid) return;

  grid.innerHTML = TEAM_DATA.map(
    (m) => `
      <article class="team-card">
        <div class="team-photo-box">
          <img src="${m.photo}" alt="${m.name} — ${m.role}" loading="lazy" />
        </div>
        <div class="team-card-body">
          <div class="team-role-pill">${m.role}</div>
          <h3 class="team-name">${m.name}</h3>
          <p class="team-summary">${m.summary}</p>
          <button type="button" class="team-bio-btn" data-bio-id="${m.id}">
            <span>Read Full Bio</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </button>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll("[data-bio-id]").forEach((btn) => {
    btn.addEventListener("click", () => window.openBioModal(btn.getAttribute("data-bio-id")));
  });
}

function initBioModal() {
  const modal = document.getElementById("bio-modal");
  const closeBtn = document.getElementById("bio-close-btn");
  const avatarEl = document.getElementById("bio-modal-avatar");
  const roleEl = document.getElementById("bio-modal-role");
  const nameEl = document.getElementById("bio-modal-name");
  const bodyEl = document.getElementById("bio-modal-body");

  if (!modal) return;

  window.openBioModal = function (memberId) {
    const m = TEAM_DATA.find((t) => t.id === memberId);
    if (!m) return;
    avatarEl.src = m.photo;
    avatarEl.alt = m.name;
    roleEl.textContent = m.role;
    nameEl.textContent = m.name;
    bodyEl.innerHTML = m.paragraphs.map((p) => `<p>${p}</p>`).join("");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeBio = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeBio);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeBio();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeBio();
  });
}

/* ==========================================================================
   9. CINEMA VIDEO PLAYER MODAL
   ========================================================================== */
function initCinemaModal() {
  const modal = document.getElementById("cinema-modal");
  const iframeWrap = document.getElementById("cinema-iframe-wrap");
  const clientEl = document.getElementById("cinema-client");
  const titleEl = document.getElementById("cinema-title");
  const descEl = document.getElementById("cinema-desc");
  const extLink = document.getElementById("cinema-ext-link");
  const closeBtn = document.getElementById("cinema-close-btn");

  if (!modal) return;

  window.openCinemaPlayer = function (itemId) {
    const item = WORK_ITEMS.find((w) => w.id === itemId);
    if (!item) return;

    clientEl.textContent = `${item.client} • ${item.format}`;
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;
    extLink.href = item.externalUrl;

    const embedSrc =
      item.sourceType === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1`
        : `https://drive.google.com/file/d/${item.driveId}/preview`;

    iframeWrap.innerHTML = `<iframe src="${embedSrc}" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeCinema = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    iframeWrap.innerHTML = "";
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeCinema);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCinema();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeCinema();
  });
}

/* ==========================================================================
   10. CONTACT FORM & WHATSAPP LAUNCHER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("satori-contact-form");
  const statusBox = document.getElementById("form-status");
  const whatsappBtn = document.getElementById("whatsapp-direct-btn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const type = document.getElementById("contact-type").value;
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        statusBox.textContent = "Please complete your name, email address, and project brief.";
        statusBox.classList.add("visible");
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Studio Inquiry";
        form.reset();
        statusBox.innerHTML = `Thank you, <strong>${name}</strong>. Your inquiry for <strong>${type}</strong> is ready. We will follow up at <strong>${email}</strong>, or you can email us directly at <a href="mailto:satoriientertainment@gmail.com" style="text-decoration:underline;">satoriientertainment@gmail.com</a>.`;
        statusBox.classList.add("visible");
      }, 500);
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(
        "Hello Karan, I would like to discuss a film or brand production with Satori Advertising & Entertainment."
      );
      window.open(`https://wa.me/918408800532?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }
}
