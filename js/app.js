/**
 * SATORI ADVERTISING & ENTERTAINMENT
 * Editorial Studio Redesign — Complete Catalogue, Team, Clients & Cinema Player
 * Source of Truth: Website Data.docx
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollReveal();
  initWorkArchive();
  initTeamDirectory();
  initClientsWall();
  initCinemaPlayer();
  initContactForm();
});

/* ==========================================================================
   1. COMPLETE WORK CATALOGUE (56 ENTRIES FROM WEBSITE DATA.DOCX)
   ========================================================================== */
const WORK_ITEMS = [
  // --- FEATURE FILMS (3) ---
  {
    id: "imago",
    client: "FEATURE FILM",
    title: "Imago (2018)",
    category: "feature",
    format: "Marathi Feature • Netflix",
    desc: "Premiered at Jio MAMI Mumbai Film Festival (2018) before streaming worldwide on Netflix across 126 countries (2019–2022) and Waves OTT. Winner of Best Director & Public Choice Award at KIFF (2019) and Honorable Jury Mention at Dadasaheb Phalke Film Festival (2019).",
    sourceType: "youtube",
    videoId: "nqsoq0Vhs2A",
    externalUrl: "https://youtu.be/nqsoq0Vhs2A?si=GSUOM-HeIWCWfu40"
  },
  {
    id: "bardovi",
    client: "FEATURE FILM",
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
    client: "FEATURE FILM • CO-PRODUCER",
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
    client: "SATORI HYBRID LAB",
    title: "AI + Live-Action Hybrid Production",
    category: "hybrid",
    format: "Hybrid Test Film",
    desc: "Combining the creative possibilities of artificial intelligence with live-action filmmaking—from AI-generated environments and characters to real-world cinematography and seamless visual integration.",
    sourceType: "youtube",
    videoId: "jMLfRd0auaA",
    externalUrl: "https://youtu.be/jMLfRd0auaA"
  },

  // --- AI SHORT FILMS (22 DISTINCT LINKS) ---
  {
    id: "the-last-wanderer",
    client: "AI SHORT FILM • NIFF 2026 WINNER",
    title: "The Last Wanderer",
    category: "ai",
    format: "Best AI Film Award",
    desc: "Showcased at the AI Summit in New Delhi and winner of the Best AI Film Award at the Nagpur International Film Festival (2026).",
    sourceType: "youtube",
    videoId: "rz29KnNttIU",
    externalUrl: "https://youtu.be/rz29KnNttIU"
  },
  {
    id: "maun",
    client: "AI SHORT FILM • AI SUMMIT DELHI",
    title: "Maun",
    category: "ai",
    format: "AI Summit Showcase",
    desc: "Officially showcased at the AI Summit in New Delhi, highlighting Satori's commitment to integrating artificial intelligence with atmospheric cinematic craft.",
    sourceType: "youtube",
    videoId: "8jvZNoimwnU",
    externalUrl: "https://youtu.be/8jvZNoimwnU"
  },
  {
    id: "meenakshi-1",
    client: "AI SHORT FILM",
    title: "Meenakshi",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short narrative exploring visual craft and emerging storytelling formats.",
    sourceType: "youtube",
    videoId: "FLhPvxVQNv4",
    externalUrl: "https://youtu.be/FLhPvxVQNv4"
  },
  {
    id: "meenakshi-2",
    client: "AI SHORT FILM",
    title: "Meenakshi (Edition II)",
    category: "ai",
    format: "AI Short Film",
    desc: "Second release cut of the AI-powered short film Meenakshi.",
    sourceType: "youtube",
    videoId: "3ReeRS1i7T8",
    externalUrl: "https://youtu.be/3ReeRS1i7T8?si=FbRS19NV2OCxei4F"
  },
  {
    id: "between",
    client: "AI SHORT FILM",
    title: "Between",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered narrative short exploring liminal psychological spaces.",
    sourceType: "youtube",
    videoId: "Ya6d_SGm-vk",
    externalUrl: "https://youtu.be/Ya6d_SGm-vk"
  },
  {
    id: "sara",
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
    title: "Bunny",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film from Satori Entertainment.",
    sourceType: "youtube",
    videoId: "NfgY-BZ8meU",
    externalUrl: "https://youtu.be/NfgY-BZ8meU?si=QO-DKC2gwlNiNAgw"
  },
  {
    id: "fly",
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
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
    client: "AI SHORT FILM",
    title: "The Last Train",
    category: "ai",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "QqihimkUQss",
    externalUrl: "https://youtu.be/QqihimkUQss"
  },

  // --- CORPORATE & BRAND FILMS (30 ENTRIES) ---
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
    client: "MEDTRANSGO",
    title: "ACCESS | Independence, with Care",
    category: "commercial",
    format: "Christmas Brand Film",
    desc: "Some journeys bring us closer to what matters most. Celebrate care, dignity, and the freedom to stay connected. ACCESS. Independence, with care.",
    sourceType: "youtube",
    videoId: "2YVHdmSl4k0",
    externalUrl: "https://youtu.be/2YVHdmSl4k0"
  },
  {
    id: "medtransgo-sample",
    client: "MEDTRANSGO",
    title: "MedTransGo Brand Story",
    category: "commercial",
    format: "Brand Film",
    desc: "A quick sample video created for MedTransGo, exploring the brand's communication and visual storytelling approach.",
    sourceType: "youtube",
    videoId: "3ilkX766-wg",
    externalUrl: "https://youtu.be/3ilkX766-wg"
  },
  {
    id: "ceasefire-brand",
    client: "CEASEFIRE",
    title: "CeaseFire | Brand Film",
    category: "commercial",
    format: "Brand Film",
    desc: "A brand film showcasing CeaseFire's fire safety solutions, bringing the importance of safety and protection into everyday spaces.",
    sourceType: "youtube",
    videoId: "yHOhlKpfbXc",
    externalUrl: "https://youtu.be/yHOhlKpfbXc"
  },
  {
    id: "bloomfield-pawna",
    client: "BLOOMFIELD HILLS OF PAWNA",
    title: "Bloomfield Hills of Pawna | Promotional Film",
    category: "commercial",
    format: "Promotional Film",
    desc: "A cinematic promotional film capturing the landscape, lifestyle and experience of Bloomfield Hills of Pawna.",
    sourceType: "youtube",
    videoId: "8HuBWUCrP_s",
    externalUrl: "https://youtu.be/8HuBWUCrP_s"
  },
  {
    id: "davakhar-bio",
    client: "DAVAKHAR INFRASTRUCTURE",
    title: "Santosh Davakhar | AI Bio Docu-Fiction",
    category: "commercial",
    format: "AI-Generated Docu-Fiction",
    desc: "An AI-created bio docu-fiction exploring the life and journey of Santosh Davakhar, director of the film Gondhal (India's Official Entry for the Oscars), through the visual language of cinematic storytelling.",
    sourceType: "youtube",
    videoId: "GHKThRNOjRs",
    externalUrl: "https://youtu.be/GHKThRNOjRs"
  },
  {
    id: "davakhar-1",
    client: "DAVAKHAR INFRASTRUCTURE",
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
    client: "DAVAKHAR INFRASTRUCTURE",
    title: "Davakhar Infrastructure | Brand Film 02",
    category: "commercial",
    format: "Brand Film",
    desc: "Highlighting the processes, material testing and quality-control practices that go into building strong and reliable structures.",
    sourceType: "youtube",
    videoId: "gQMIiqcMGEQ",
    externalUrl: "https://youtu.be/gQMIiqcMGEQ"
  },
  {
    id: "davakhar-3",
    client: "DAVAKHAR INFRASTRUCTURE",
    title: "Davakhar Infrastructure | Brand Film 03",
    category: "commercial",
    format: "Brand Film",
    desc: "Showcasing construction quality, on-site processes and the finer details that contribute to building better homes.",
    sourceType: "youtube",
    videoId: "_FgJL4w2Vmk",
    externalUrl: "https://youtu.be/_FgJL4w2Vmk"
  },
  {
    id: "rbi-bank",
    client: "RBI BANK",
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
    client: "IDFC BANK",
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
    client: "RISING SPACES",
    title: "Rising Spaces Brand Film",
    category: "commercial",
    format: "Real Estate Film",
    desc: "Corporate brand film for Rising Spaces.",
    sourceType: "youtube",
    videoId: "v9WOW4nyfDo",
    externalUrl: "https://youtu.be/v9WOW4nyfDo"
  },
  {
    id: "gokul-1",
    client: "GOKUL",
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
    client: "GOKUL",
    title: "Gokul Ads | Campaign 02",
    category: "commercial",
    format: "Commercial Ad",
    desc: "Brand advertisement for Gokul.",
    sourceType: "youtube",
    videoId: "9ICf4lOubfo",
    externalUrl: "https://youtu.be/9ICf4lOubfo"
  },
  // Revive Wellness & Gym (10 entries)
  {
    id: "revive-ai-intro",
    client: "REVIVE WELLNESS & GYM",
    title: "AI Intro Promo",
    category: "commercial",
    format: "AI Promotional Film",
    desc: "An AI-generated promotional film introducing Revive Wellness & Gym, bringing the brand's identity and fitness experience to life through AI-powered visual storytelling.",
    sourceType: "youtube",
    videoId: "9Up9YRW0BjU",
    externalUrl: "https://youtu.be/9Up9YRW0BjU"
  },
  {
    id: "revive-brand-film",
    client: "REVIVE WELLNESS & GYM",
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
    client: "REVIVE WELLNESS & GYM",
    title: "HYROX Feature I",
    category: "commercial",
    format: "Feature Reel",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive, capturing the intensity, movement and energy of functional fitness.",
    sourceType: "youtube",
    videoId: "n_ZlOSjFOoI",
    externalUrl: "https://youtube.com/shorts/n_ZlOSjFOoI"
  },
  {
    id: "revive-promo-reel",
    client: "REVIVE WELLNESS & GYM",
    title: "Promotional Reel",
    category: "commercial",
    format: "Promotional Reel",
    desc: "A promotional reel capturing the facilities, fitness offerings and overall experience at Revive Wellness & Gym.",
    sourceType: "youtube",
    videoId: "aM95MS3eDUk",
    externalUrl: "https://youtube.com/shorts/aM95MS3eDUk"
  },
  {
    id: "revive-ice-bath",
    client: "REVIVE WELLNESS & GYM",
    title: "Ice Bath Experience",
    category: "commercial",
    format: "Feature Reel",
    desc: "A feature reel showcasing Revive's ice bath facility, capturing the experience and recovery-focused wellness offering.",
    sourceType: "youtube",
    videoId: "iB2HrITBIbg",
    externalUrl: "https://youtube.com/shorts/iB2HrITBIbg?feature=share"
  },
  {
    id: "revive-spa",
    client: "REVIVE WELLNESS & GYM",
    title: "Spa & Steam Bath",
    category: "commercial",
    format: "Visual Feature",
    desc: "A visual feature highlighting Revive's spa and steam bath facilities, focusing on relaxation, wellness and the overall experience.",
    sourceType: "youtube",
    videoId: "lL7zhWcE5Fc",
    externalUrl: "https://youtube.com/shorts/lL7zhWcE5Fc"
  },
  {
    id: "revive-pilates",
    client: "REVIVE WELLNESS & GYM",
    title: "Pilates",
    category: "commercial",
    format: "Feature Reel",
    desc: "A feature reel capturing the Pilates experience at Revive, highlighting movement, practice and mindful fitness.",
    sourceType: "youtube",
    videoId: "Cqofs-Tcx3A",
    externalUrl: "https://youtube.com/shorts/Cqofs-Tcx3A"
  },
  {
    id: "revive-equipment-1",
    client: "REVIVE WELLNESS & GYM",
    title: "Gym Equipment Showcase 01",
    category: "commercial",
    format: "Visual Showcase",
    desc: "A visual showcase of Revive's gym equipment and training facilities, highlighting the space, machines and fitness experience.",
    sourceType: "youtube",
    videoId: "HKE08PQPf1w",
    externalUrl: "https://youtube.com/shorts/HKE08PQPf1w"
  },
  {
    id: "revive-equipment-2",
    client: "REVIVE WELLNESS & GYM",
    title: "Gym Equipment Showcase 02",
    category: "commercial",
    format: "Dynamic Showcase",
    desc: "A dynamic showcase of fitness machines and workout equipment, capturing the energy and details of Revive's training environment.",
    sourceType: "youtube",
    videoId: "0x6QBcV9CJQ",
    externalUrl: "https://youtube.com/shorts/0x6QBcV9CJQ"
  },
  {
    id: "revive-hyrox-2",
    client: "REVIVE WELLNESS & GYM",
    title: "HYROX Feature II",
    category: "commercial",
    format: "Feature Reel",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive, capturing the intensity, movement and energy of functional fitness.",
    sourceType: "youtube",
    videoId: "p9AtpcxC-i4",
    externalUrl: "https://youtube.com/shorts/p9AtpcxC-i4"
  },
  // Other Brand Films (6 Drive links)
  {
    id: "other-brand-1",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 01",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_",
    externalUrl: "https://drive.google.com/file/d/1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_/view?usp=drive_link"
  },
  {
    id: "other-brand-2",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 02",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc",
    externalUrl: "https://drive.google.com/file/d/1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc/view?usp=drive_link"
  },
  {
    id: "other-brand-3",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 03",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq",
    externalUrl: "https://drive.google.com/file/d/1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq/view?usp=drive_link"
  },
  {
    id: "other-brand-4",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 04",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11",
    externalUrl: "https://drive.google.com/file/d/1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11/view?usp=drive_link"
  },
  {
    id: "other-brand-5",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 05",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "13N3dSX8ABrb8x9VDQ5J33rxBfmletTny",
    externalUrl: "https://drive.google.com/file/d/13N3dSX8ABrb8x9VDQ5J33rxBfmletTny/view?usp=drive_link"
  },
  {
    id: "other-brand-6",
    client: "BRAND ARCHIVE",
    title: "Other Brand Film 06",
    category: "commercial",
    format: "Drive Reel",
    desc: "Commercial brand film from Satori Advertising & Entertainment archive.",
    sourceType: "drive",
    driveId: "1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO",
    externalUrl: "https://drive.google.com/file/d/1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO/view?usp=drive_link"
  }
];

/* ==========================================================================
   2. TEAM DATA (ALL 6 MEMBERS FROM WEBSITE DATA.DOCX)
   ========================================================================== */
const TEAM_DATA = [
  {
    id: "karan",
    name: "Karan S Chavan",
    role: "Founder",
    photo: "assets/team/karan-chavan.jpg",
    paragraphs: [
      "Karan S. Chavan is an Indian filmmaker, writer, director, producer, and entrepreneur whose work explores the intersection of mythology, psychology, and contemporary human experience. Based in Kolhapur, Maharashtra, he has over 15 years of experience in filmmaking, creating feature films and award-winning short films that have been recognized at national and international film festivals.",
      "His debut feature, Imago (2018), premiered at the Jio MAMI Mumbai Film Festival before its worldwide release on Netflix, where it reached audiences across 126 countries. His second feature, Bardovi (2024), is a Hindi-language supernatural thriller released theatrically in India and selected cinemas in the United Kingdom before streaming globally on Waves OTT.",
      "His AI-powered short films Maun and The Last Wanderer were showcased at the AI Summit in New Delhi, and The Last Wanderer received the Best AI Film Award at the Nagpur International Film Festival in 2026. He is currently developing two feature films: LANGADI: Rise of the Curse and Dear Sakhi."
    ]
  },
  {
    id: "sid",
    name: "Sid Vinchurkar",
    role: "Creative Director",
    photo: "assets/team/sid-vinchurkar.jpg",
    paragraphs: [
      "Sid Vinchurkar is a creative entrepreneur and filmmaker with over two decades of experience across digital media, technology, gaming, advertising and cinema. His career brings together creative vision, business leadership and a passion for storytelling.",
      "He began his journey in the gaming industry with Gameloft, Mobile2win, Hungama and Digital Chocolate. In 2010, he joined Wunderman Thompson as Managing Director and Partner, leading its India operations for over eight years across business strategy, digital production, technology consulting and international collaborations.",
      "He currently leads UMAIN and New Zealand Motion Pictures, while pursuing filmmaking with credits including directing the Marathi feature Bol Bol Rani and co-producing Cheeking."
    ]
  },
  {
    id: "harish",
    name: "Harish Kulkarni",
    role: "Creative Strategist",
    photo: "assets/team/harish-kulkarni.jpg",
    paragraphs: [
      "Harish Kulkarni brings a strategic and creative perspective to storytelling and brand communication. With an eye for ideas and a passion for creative thinking, he focuses on shaping concepts into compelling narratives that connect with audiences and create meaningful impact."
    ]
  },
  {
    id: "digambar",
    name: "Digambar Patil",
    role: "Creative Head",
    photo: "assets/team/digambar-patil.jpg",
    paragraphs: [
      "Digambar Patil is a filmmaker and creative professional with over 10 years of experience in film and theatre and 6 years in advertising. His work spans feature films, short films, theatre productions, television commercials and branded content.",
      "With a background in English Literature, his film credits include Baradovi, Bol Bol Rani, Cheekizing, and short films Foolmate and Pages of Deceptions, alongside 15+ theatre productions and 10+ television commercials.",
      "At Satori Advertising & Entertainment, he leads creative development across film, advertising and AI-driven productions, overseeing concepts, scripts, visual direction and execution."
    ]
  },
  {
    id: "aman",
    name: "Aman Sinha",
    role: "Brand Manager",
    photo: "assets/team/aman-sinha.jpg",
    paragraphs: [
      "Aman Sinha leads client communication and brand management, offering strategic and digital guidance to help businesses strengthen their brand presence. Combining an understanding of brand positioning, digital technology and creative strategy, he translates business objectives into effective communication strategies and meaningful brand experiences."
    ]
  },
  {
    id: "vikram",
    name: "Vikram Patil",
    role: "Head of Live Action",
    photo: "assets/team/vikram-patil.jpg",
    paragraphs: [
      "Vikram Patil is a cinematographer with over 10 years of experience across feature films, commercials and documentaries. A Fine Arts graduate in Painting, he brings a distinct artistic sensibility to visual storytelling.",
      "His credits include Marathi feature Imago, Hindi feature Bardovi, Zee Studios' Ata Thambaycha Naay and Dharmatic Entertainment's Love Storiyaan. He is also a member of the ISC Mentorship Programme (6th Batch)."
    ]
  }
];

/* ==========================================================================
   3. CLIENTS WALL (21 CLIENT LOGOS FROM WEBSITE DATA.DOCX)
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
   4. NAVIGATION & SCROLL BEHAVIOUR
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileCloseBtn = document.getElementById("mobile-close-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-drawer-nav a");

  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    updateActiveSection();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const setDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (mobileBtn) mobileBtn.addEventListener("click", () => setDrawer(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", () => setDrawer(false));
  mobileLinks.forEach((link) => link.addEventListener("click", () => setDrawer(false)));

  function updateActiveSection() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 180;
    sections.forEach((sec) => {
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav-item-link[href="#${id}"]`);
      if (!link) return;
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
}

/* ==========================================================================
   5. EDITORIAL SCROLL REVEAL (RESPECTS REDUCED MOTION)
   ========================================================================== */
function initScrollReveal() {
  const blocks = document.querySelectorAll(".block-featured");
  if (!blocks.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    blocks.forEach((b) => b.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  blocks.forEach((b) => observer.observe(b));
}

/* ==========================================================================
   6. TRIPLE-VIEW WORK ARCHIVE (GRID / COMPACT / INDEX)
   ========================================================================== */
function initWorkArchive() {
  const container = document.getElementById("work-archive-container");
  const filterButtons = document.querySelectorAll(".filter-tab");
  const viewButtons = document.querySelectorAll(".view-mode-btn");
  if (!container) return;

  let currentCategory = "all";
  let currentView = "grid"; // "grid" (3-col), "compact" (5-col), "index" (numbered 3-col)

  // Dynamically populate accurate filter counts
  const counts = {
    all: WORK_ITEMS.length,
    feature: WORK_ITEMS.filter((i) => i.category === "feature").length,
    ai: WORK_ITEMS.filter((i) => i.category === "ai").length,
    commercial: WORK_ITEMS.filter((i) => i.category === "commercial").length,
    hybrid: WORK_ITEMS.filter((i) => i.category === "hybrid").length
  };

  filterButtons.forEach((btn) => {
    const key = btn.getAttribute("data-filter");
    const countSpan = btn.querySelector(".filter-count");
    if (countSpan && counts[key] !== undefined) {
      countSpan.textContent = `(${counts[key]})`;
    }
  });

  function render() {
    const filtered =
      currentCategory === "all"
        ? WORK_ITEMS
        : WORK_ITEMS.filter((item) => item.category === currentCategory);

    if (currentView === "index") {
      container.className = "work-index-grid";
      container.innerHTML = filtered
        .map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          return `
            <div class="work-index-row" role="button" tabindex="0" data-play-id="${item.id}">
              <div class="work-index-left">
                <span class="work-index-num">(${num})</span>
                <div class="work-index-titles">
                  <span class="work-index-client">${item.client}</span>
                  <span class="work-index-name">${item.title}</span>
                </div>
              </div>
              <span class="work-index-format">${item.format}</span>
            </div>
          `;
        })
        .join("");
    } else {
      container.className = currentView === "compact" ? "work-grid-5" : "work-grid-3";
      container.innerHTML = filtered
        .map((item, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const mediaHtml =
            item.sourceType === "youtube"
              ? `<img class="work-thumb-img" src="https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg" alt="${item.title} — ${item.client}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                 <div class="work-slate-fallback" style="display:none;">
                   <div class="work-slate-top"><span>(${num}) ${item.client}</span><span>WATCH</span></div>
                   <div class="work-slate-title">${item.title}</div>
                 </div>`
              : `<div class="work-slate-fallback">
                   <div class="work-slate-top"><span>(${num}) ${item.client}</span><span>SCREENING</span></div>
                   <div class="work-slate-title">${item.title}</div>
                 </div>`;

          return `
            <article class="work-card" role="button" tabindex="0" data-play-id="${item.id}">
              <div class="work-thumb-wrap">
                ${mediaHtml}
              </div>
              <div class="work-card-meta">
                <div class="work-meta-left">
                  <span class="work-client-line">${item.client}</span>
                  <span class="work-title-line">${item.title}</span>
                </div>
                <div class="work-meta-right">${item.format}</div>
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

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-filter");
      render();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      viewButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentView = btn.getAttribute("data-view");
      render();
    });
  });

  // Expose quick filter helper for hero bottom anchor bar
  window.jumpToWorkFilter = function (category) {
    currentCategory = category;
    filterButtons.forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-filter") === category);
    });
    render();
    document.getElementById("work").scrollIntoView({ behavior: "smooth" });
  };

  render();
}

/* ==========================================================================
   7. TEAM DIRECTORY (6 PORTRAITS + EXPANDABLE BIOS)
   ========================================================================== */
function initTeamDirectory() {
  const grid = document.getElementById("team-grid-container");
  if (!grid) return;

  grid.innerHTML = TEAM_DATA.map((member) => {
    const bioParas = member.paragraphs.map((p) => `<p>${p}</p>`).join("");
    return `
      <article class="team-card">
        <div class="team-photo-wrap">
          <img src="${member.photo}" alt="${member.name} — ${member.role}" class="team-photo-img" loading="lazy" />
        </div>
        <div class="team-meta-row">
          <h3 class="team-name">${member.name}</h3>
          <span class="team-role">${member.role}</span>
        </div>
        <button type="button" class="team-bio-toggle" aria-expanded="false" data-bio-target="bio-${member.id}">
          View Bio +
        </button>
        <div id="bio-${member.id}" class="team-bio-panel">
          ${bioParas}
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".team-bio-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-bio-target");
      const panel = document.getElementById(targetId);
      const isOpen = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      btn.textContent = isOpen ? "Close Bio —" : "View Bio +";
    });
  });
}

/* ==========================================================================
   8. CLIENTS WALL (21 BRANDS)
   ========================================================================== */
function initClientsWall() {
  const grid = document.getElementById("clients-grid-container");
  if (!grid) return;

  grid.innerHTML = CLIENTS_LIST.map(
    (c) => `
      <div class="client-cell" title="${c.name}">
        <img src="${c.logo}" alt="${c.name} logo" class="client-logo-img" loading="lazy" />
      </div>
    `
  ).join("");
}

/* ==========================================================================
   9. FULL-VIEWPORT DARK CINEMA PLAYER MODAL
   ========================================================================== */
function initCinemaPlayer() {
  const modal = document.getElementById("cinema-modal");
  const frameBox = document.getElementById("cinema-frame-box");
  const clientEl = document.getElementById("cinema-client");
  const titleEl = document.getElementById("cinema-title");
  const descEl = document.getElementById("cinema-desc");
  const extLinkEl = document.getElementById("cinema-ext-link");
  const closeBtn = document.getElementById("cinema-close-btn");

  if (!modal) return;

  window.openCinemaPlayer = function (itemId) {
    const item = WORK_ITEMS.find((w) => w.id === itemId);
    if (!item) return;

    clientEl.textContent = item.client;
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;
    extLinkEl.href = item.externalUrl;

    const embedSrc =
      item.sourceType === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1`
        : `https://drive.google.com/file/d/${item.driveId}/preview`;

    frameBox.innerHTML = `<span class="cinema-loading-hint">Loading Screening...</span><iframe src="${embedSrc}" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeCinemaPlayer = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    frameBox.innerHTML = "";
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeCinemaPlayer);

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("cinema-stage")) {
      closeCinemaPlayer();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeCinemaPlayer();
    }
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
      const projectType = document.getElementById("contact-type").value;
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        statusBox.textContent = "Please complete your name, email address, and project brief.";
        statusBox.classList.add("visible");
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending Brief...";

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Studio Brief";
        form.reset();
        statusBox.innerHTML = `Thank you, <strong>${name}</strong>. Your inquiry regarding <strong>${projectType}</strong> has been prepared. We will follow up via <strong>${email}</strong> or you can reach us directly at <a href="mailto:satoriientertainment@gmail.com" style="text-decoration:underline;">satoriientertainment@gmail.com</a>.`;
        statusBox.classList.add("visible");
      }, 600);
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const text = encodeURIComponent(
        "Hello Karan, I would like to discuss a film or brand production with Satori Advertising & Entertainment."
      );
      window.open(`https://wa.me/918408800532?text=${text}`, "_blank", "noopener,noreferrer");
    });
  }
}
