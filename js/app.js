/**
 * SATORI ADVERTISING & ENTERTAINMENT — STUDIO APPLICATION
 * Source of Truth: Website Data (1).docx
 */

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initNavbarAndScroll();
  initRevealAndCounters();
  initPortfolio();
  initClients();
  initTeam();
  initCaseStudyModal();
  initBioModal();
  initContactForm();
});

/* ==========================================================================
   1. PROJECTS CATALOGUE (WEBSITE DATA (1).DOCX)
   Categories:
   - feature       (Feature Films)
   - ai            (AI Cinema)
   - live-action   (Live Action Commercials & Brand Films)
   - ai-commercial (AI Commercials & Brand Films)
   - hybrid        (Hybrid Productions)
   ========================================================================== */
const PROJECTS = [
  // --- FEATURE FILMS (4) ---
  {
    id: "imago",
    title: "Imago (2018)",
    category: "feature",
    categoryLabel: "Feature Film",
    client: "Satori Entertainment",
    director: "Karan S. Chavan",
    format: "Marathi Feature Film",
    distribution: "Netflix (126 Countries, 2019–2022) · Waves OTT",
    recognition: "Jio MAMI (Official Selection & Oxfam Nominee), NFDC Film Bazaar Goa, KIFF (Best Director & Public Choice), Dadasaheb Phalke Jury Mention, Jagran Film Festival, 10th Chicago South Asian Film Festival",
    desc: "Karan S. Chavan's debut Marathi feature film premiered at the Jio MAMI Mumbai Film Festival (2018) before its worldwide release on Netflix across 126 countries and current streaming on Waves OTT.",
    sourceType: "youtube",
    videoId: "nqsoq0Vhs2A",
    externalUrl: "https://youtu.be/nqsoq0Vhs2A?si=GSUOM-HeIWCWfu40"
  },
  {
    id: "bardovi",
    title: "Bardovi (2024)",
    category: "feature",
    categoryLabel: "Feature Film",
    client: "Satori Entertainment",
    director: "Karan S. Chavan",
    format: "Hindi Supernatural Thriller",
    distribution: "Theatrical (India & Selected UK Cinemas) · Waves OTT",
    recognition: "Theatrical Release in India & UK · Global Streaming on Waves OTT",
    desc: "A Hindi-language supernatural thriller released theatrically in India and selected cinemas in the United Kingdom before streaming globally on Waves OTT—rooted in Indian culture with a distinctive visual language.",
    sourceType: "youtube",
    videoId: "r-jUhQPBJgs",
    externalUrl: "https://youtu.be/r-jUhQPBJgs?si=Ixg8tkeoHJ-Q0dlJ"
  },
  {
    id: "bol-bol-rani",
    title: "Bol Bol Rani",
    category: "feature",
    categoryLabel: "Feature Film",
    client: "Marathi Feature Film",
    director: "Sid Vinchurkar",
    format: "Marathi Feature Film",
    distribution: "Theatrical (India & Selected Cinemas Worldwide) · Amazon Prime OTT",
    recognition: "Theatrical Release in India & Worldwide · Streaming on Amazon Prime OTT",
    desc: "Marathi feature film directed by Sid Vinchurkar, released theatrically in India and selected cinemas worldwide before streaming globally on Amazon Prime OTT.",
    sourceType: "youtube",
    videoId: "QCics-nk2y0",
    externalUrl: "https://youtu.be/QCics-nk2y0?si=vznw3I7sYuFzvgZe"
  },
  {
    id: "chikeezing",
    title: "Chikeezing",
    category: "feature",
    categoryLabel: "Feature Film",
    client: "Co-Producer: Satori Entertainment",
    director: "Rajendra Bagate",
    format: "Marathi Feature Film",
    distribution: "Theatrical Release in India",
    recognition: "Co-Produced by Satori Entertainment & Sid Vinchurkar",
    desc: "A Marathi feature film directed by Rajendra Bagate and co-produced by Satori Entertainment. A tender coming-of-age story told through the curious eyes of a young boy and his dreams of a world beyond his own.",
    sourceType: "youtube",
    videoId: "z-lSYpghmAg",
    externalUrl: "https://youtu.be/z-lSYpghmAg"
  },

  // --- HYBRID PRODUCTIONS (1) ---
  {
    id: "ai-hybrid-test",
    title: "AI + Live-Action Hybrid Test",
    category: "hybrid",
    categoryLabel: "Hybrid Production",
    client: "Satori Hybrid Lab",
    director: "Satori Advertising & Entertainment",
    format: "AI + Live-Action Hybrid Production",
    distribution: "Studio Production Pipeline Showcase",
    recognition: "AI-generated environments & characters integrated with real-world cinematography",
    desc: "We combine the creative possibilities of artificial intelligence with the craft of live-action filmmaking to create visually compelling, high-impact content—seamlessly blending AI-generated worlds with real-world cinematography.",
    sourceType: "youtube",
    videoId: "jMLfRd0auaA",
    externalUrl: "https://youtu.be/jMLfRd0auaA"
  },

  // --- AI CINEMA (16) ---
  {
    id: "the-last-wanderer",
    title: "The Last Wanderer",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    director: "Karan S. Chavan",
    format: "AI Short Film",
    recognition: "Best AI Film Award — Nagpur IFF (2026) · AI Summit, New Delhi",
    desc: "Showcased at the AI Summit in New Delhi and awarded Best AI Film at the Nagpur International Film Festival in 2026, highlighting Satori's integration of artificial intelligence with cinematic craft.",
    sourceType: "youtube",
    videoId: "rz29KnNttIU",
    externalUrl: "https://youtu.be/rz29KnNttIU"
  },
  {
    id: "maun",
    title: "Maun",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    director: "Karan S. Chavan",
    format: "AI Short Film",
    recognition: "Official Showcase — AI Summit, New Delhi",
    desc: "Officially showcased at the AI Summit in New Delhi alongside The Last Wanderer, exploring emerging AI-powered storytelling formats.",
    sourceType: "youtube",
    videoId: "8jvZNoimwnU",
    externalUrl: "https://youtu.be/8jvZNoimwnU"
  },
  {
    id: "meenakshi-1",
    title: "Meenakshi",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    campaignGroup: "Meenakshi",
    desc: "AI-powered short film exploring atmospheric storytelling and generative cinema craft.",
    sourceType: "youtube",
    videoId: "FLhPvxVQNv4",
    externalUrl: "https://youtu.be/FLhPvxVQNv4"
  },
  {
    id: "meenakshi-2",
    title: "Meenakshi — Cut II",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    campaignGroup: "Meenakshi",
    desc: "Alternate edition of the AI-powered short film Meenakshi.",
    sourceType: "youtube",
    videoId: "3ReeRS1i7T8",
    externalUrl: "https://youtu.be/3ReeRS1i7T8?si=FbRS19NV2OCxei4F"
  },
  {
    id: "between",
    title: "Between",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short narrative exploring psychological space and visual rhythm.",
    sourceType: "youtube",
    videoId: "Ya6d_SGm-vk",
    externalUrl: "https://youtu.be/Ya6d_SGm-vk"
  },
  {
    id: "sara",
    title: "Sara",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered character short film from Satori Entertainment.",
    sourceType: "youtube",
    videoId: "qOpPHM4Ii7s",
    externalUrl: "https://youtu.be/qOpPHM4Ii7s?si=q4wSdOXUGRTKcPhk"
  },
  {
    id: "bunny",
    title: "Bunny",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short film exploring stylized visual storytelling.",
    sourceType: "youtube",
    videoId: "NfgY-BZ8meU",
    externalUrl: "https://youtu.be/NfgY-BZ8meU?si=QO-DKC2gwlNiNAgw"
  },
  {
    id: "fly",
    title: "Fly",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film (Drive Screening)",
    desc: "AI-powered short film hosted on Google Drive.",
    sourceType: "drive",
    driveId: "1CZ42T5XP1Dvtem7cPJ8AuTUiTJhp3d_r",
    externalUrl: "https://drive.google.com/file/d/1CZ42T5XP1Dvtem7cPJ8AuTUiTJhp3d_r/view?usp=drive_link"
  },
  {
    id: "radheya",
    title: "Radheya",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "Mythological AI visual short film.",
    sourceType: "youtube",
    videoId: "97rWGJ_PYog",
    externalUrl: "https://youtu.be/97rWGJ_PYog"
  },
  {
    id: "vasudev",
    title: "Vasudev",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "Cultural folklore visualized through AI-assisted filmmaking.",
    sourceType: "youtube",
    videoId: "YfRwtvyZwdQ",
    externalUrl: "https://youtu.be/YfRwtvyZwdQ?si=XGUMihJtb682tM0y"
  },
  {
    id: "void",
    title: "Void",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "Experimental AI-generated visual narrative.",
    sourceType: "youtube",
    videoId: "U3s8IndX0f8",
    externalUrl: "https://youtu.be/U3s8IndX0f8"
  },
  {
    id: "her",
    title: "Her",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "8tC6S3ghCig",
    externalUrl: "https://youtu.be/8tC6S3ghCig?si=0ERc56RP_6pOsjG1"
  },
  {
    id: "home",
    title: "Home",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "4KtCJwkYJEg",
    externalUrl: "https://youtu.be/4KtCJwkYJEg"
  },
  {
    id: "realm-of-the-serpents",
    title: "Realm of the Serpents",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "Mythological world-building AI short film.",
    sourceType: "youtube",
    videoId: "R_YSsTs5FhU",
    externalUrl: "https://youtu.be/R_YSsTs5FhU"
  },
  {
    id: "mukti",
    title: "Mukti",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "3tdGexWQNP8",
    externalUrl: "https://youtu.be/3tdGexWQNP8"
  },
  {
    id: "yatra",
    title: "Yatra",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Satori Entertainment",
    format: "AI Short Film",
    desc: "AI-powered short film.",
    sourceType: "youtube",
    videoId: "j8gEb9rrGYU",
    externalUrl: "https://youtu.be/j8gEb9rrGYU"
  },

  // --- LIVE ACTION COMMERCIALS & BRAND FILMS (10) ---
  {
    id: "nokia-lumia",
    title: "Nokia Lumia",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Nokia",
    format: "Live-Action Corporate Film",
    thumb: "assets/thumbnails/nokia-lumia.jpg",
    desc: "Live-action corporate commercial work for Nokia Lumia.",
    sourceType: "drive",
    driveId: "1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_",
    externalUrl: "https://drive.google.com/file/d/1Wtk41AkEPRYNgwPifuENhnASxc1ePQN_/view?usp=drive_link"
  },
  {
    id: "storaenzo",
    title: "StoraEnzo",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "StoraEnzo",
    format: "Live-Action Corporate Film",
    thumb: "assets/thumbnails/storaenzo.jpg",
    desc: "Live-action corporate film for StoraEnzo.",
    sourceType: "drive",
    driveId: "1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc",
    externalUrl: "https://drive.google.com/file/d/1HORpe8HzvaWqDYsIwMhGO2MWMrsSUqjc/view?usp=drive_link"
  },
  {
    id: "finnair-holidays",
    title: "FinnAir Holidays",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "FinnAir Holidays",
    format: "Live-Action Corporate Film",
    thumb: "assets/thumbnails/finnair-holidays.jpg",
    desc: "Live-action commercial film for FinnAir Holidays.",
    sourceType: "drive",
    driveId: "1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq",
    externalUrl: "https://drive.google.com/file/d/1lQ5Uk6AWblVU7AUu8f6-f8fwL-0AOZmq/view?usp=drive_link"
  },
  {
    id: "ezifish",
    title: "Ezifish",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Ezifish",
    format: "Live-Action Corporate Film",
    thumb: "assets/thumbnails/ezifish.jpg",
    desc: "Live-action commercial work for Ezifish.",
    sourceType: "drive",
    driveId: "1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11",
    externalUrl: "https://drive.google.com/file/d/1ijyNRXQ6lngcuW6cg8f_WpfOLX9EUQ11/view?usp=drive_link"
  },
  {
    id: "mossybees",
    title: "MossyBees",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "MossyBees",
    format: "Live-Action Corporate Film",
    thumb: "assets/thumbnails/mossybees.jpg",
    desc: "Live-action brand film for MossyBees.",
    sourceType: "drive",
    driveId: "13N3dSX8ABrb8x9VDQ5J33rxBfmletTny",
    externalUrl: "https://drive.google.com/file/d/13N3dSX8ABrb8x9VDQ5J33rxBfmletTny/view?usp=drive_link"
  },
  {
    id: "toms-video-nz",
    title: "Tom's Video New Zealand",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "New Zealand Motion Pictures",
    format: "Live-Action Film",
    thumb: "assets/thumbnails/toms-video-nz.jpg",
    desc: "Live-action commercial production from New Zealand.",
    sourceType: "drive",
    driveId: "1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO",
    externalUrl: "https://drive.google.com/file/d/1r4G94UVTVsO6yKjSi3c-MpZDSDEC8WnO/view?usp=drive_link"
  },
  {
    id: "swastik-1",
    title: "Swastik Wellbeing Sanctuary — Film I",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Swastik Wellbeing Sanctuary",
    format: "Live-Action Brand Film",
    campaignGroup: "Swastik",
    desc: "Live-action brand film crafted for Swastik Wellbeing Sanctuary.",
    sourceType: "youtube",
    videoId: "8jfl7Q3yPho",
    externalUrl: "https://youtu.be/8jfl7Q3yPho?si=ubjgBydSm5zPOkbX"
  },
  {
    id: "swastik-2",
    title: "Swastik Wellbeing Sanctuary — Film II",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Swastik Wellbeing Sanctuary",
    format: "Live-Action Brand Film",
    campaignGroup: "Swastik",
    desc: "Live-action brand film crafted for Swastik Wellbeing Sanctuary.",
    sourceType: "youtube",
    videoId: "cb8JpT9KSOo",
    externalUrl: "https://youtu.be/cb8JpT9KSOo?si=7FGDdwtmQGnHqgDb"
  },
  {
    id: "win11",
    title: "Win11",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Microsoft / Win11",
    format: "Live-Action Brand Film",
    desc: "Live-action corporate commercial work for Windows 11.",
    sourceType: "youtube",
    videoId: "1QUOy9kOJcc",
    externalUrl: "https://youtu.be/1QUOy9kOJcc?si=FvIagtJFb_x6eSI5"
  },
  {
    id: "firefly",
    title: "Firefly",
    category: "live-action",
    categoryLabel: "Live Action Commercial",
    client: "Firefly",
    format: "Live-Action Brand Film",
    desc: "Live-action brand commercial produced for Firefly.",
    sourceType: "youtube",
    videoId: "-__ZUbTJxqI",
    externalUrl: "https://youtu.be/-__ZUbTJxqI?si=b9ArvAOXVWuRCm6C"
  },

  // --- AI COMMERCIALS & BRAND FILMS (24) ---
  {
    id: "everiq-pour",
    title: "EVERIQ | Make Every Pour A Moment",
    category: "ai-commercial",
    categoryLabel: "AI Brand Film",
    client: "EVERIQ",
    format: "Lifestyle AI Brand Film",
    desc: "A lifestyle film created for EVERIQ, capturing the spirit of modern living, spontaneous moments and everyday celebrations. From everyday escapes to unforgettable experiences, this film brings EVERIQ's brand philosophy to life.",
    sourceType: "youtube",
    videoId: "ji7AiBec8Q4",
    externalUrl: "https://youtu.be/ji7AiBec8Q4"
  },
  {
    id: "davakhar-bio",
    title: "Santosh Davakhar | AI Bio Docu-Fiction",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Davakhar Infrastructure Pvt. Ltd.",
    format: "AI-Generated Docu-Fiction",
    campaignGroup: "Davakhar",
    desc: "An AI-created bio docu-fiction exploring the life and journey of Santosh Davakhar, director of the film Gondhal (India's Official Entry for the Oscars), through the visual language of cinematic storytelling.",
    sourceType: "youtube",
    videoId: "GHKThRNOjRs",
    externalUrl: "https://youtu.be/GHKThRNOjRs"
  },
  {
    id: "medtransgo-access",
    title: "ACCESS | Independence, with Care",
    category: "ai-commercial",
    categoryLabel: "AI Brand Film",
    client: "MedTransGo",
    format: "Christmas Brand Film",
    campaignGroup: "MedTransGo",
    desc: "Some journeys bring us closer to what matters most. This Christmas, celebrate care, dignity, and the freedom to stay connected. ACCESS. Independence, with care.",
    sourceType: "youtube",
    videoId: "2YVHdmSl4k0",
    externalUrl: "https://youtu.be/2YVHdmSl4k0"
  },
  {
    id: "ceasefire-brand",
    title: "CeaseFire | Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Brand Film",
    client: "CeaseFire",
    format: "Brand Film",
    desc: "A brand film showcasing CeaseFire's fire safety solutions, bringing the importance of safety and protection into everyday spaces.",
    sourceType: "youtube",
    videoId: "yHOhlKpfbXc",
    externalUrl: "https://youtu.be/yHOhlKpfbXc"
  },
  {
    id: "bloomfield-pawna",
    title: "Bloomfield Hills of Pawna | Promotional Film",
    category: "ai-commercial",
    categoryLabel: "AI Promotional Film",
    client: "Bloomfield Hills of Pawna",
    format: "Promotional Film",
    desc: "A cinematic promotional film capturing the landscape, lifestyle and experience of Bloomfield Hills of Pawna.",
    sourceType: "youtube",
    videoId: "yXhADfjh4mk",
    externalUrl: "https://youtu.be/yXhADfjh4mk"
  },
  {
    id: "rbi-bank",
    title: "RBI Bank Campaign",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "RBI Bank",
    format: "AI Corporate Campaign",
    desc: "Corporate campaign film created for RBI Bank.",
    sourceType: "youtube",
    videoId: "gJPHlJQCdLk",
    externalUrl: "https://youtu.be/gJPHlJQCdLk"
  },
  {
    id: "idfc-bank",
    title: "IDFC Bank Digital Campaign",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "IDFC Bank",
    format: "Digital Short",
    desc: "Digital campaign film for IDFC Bank.",
    sourceType: "youtube",
    videoId: "gS-pwfA13dg",
    externalUrl: "https://youtube.com/shorts/gS-pwfA13dg"
  },
  {
    id: "rising-spaces",
    title: "Rising Spaces",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Rising Spaces",
    format: "Corporate Brand Film",
    desc: "Corporate brand film for Rising Spaces.",
    sourceType: "youtube",
    videoId: "v9WOW4nyfDo",
    externalUrl: "https://youtu.be/v9WOW4nyfDo"
  },
  {
    id: "gokul-1",
    title: "Gokul Ads — Campaign I",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Gokul",
    format: "Brand Advertisement",
    campaignGroup: "Gokul",
    desc: "Brand advertisement for Gokul.",
    sourceType: "youtube",
    videoId: "2WK3taobHg4",
    externalUrl: "https://youtu.be/2WK3taobHg4"
  },
  {
    id: "gokul-2",
    title: "Gokul Ads — Campaign II",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Gokul",
    format: "Brand Advertisement",
    campaignGroup: "Gokul",
    desc: "Brand advertisement for Gokul.",
    sourceType: "youtube",
    videoId: "9ICf4lOubfo",
    externalUrl: "https://youtu.be/9ICf4lOubfo"
  },
  {
    id: "medtransgo-sample",
    title: "MedTransGo Brand Story",
    category: "ai-commercial",
    categoryLabel: "AI Brand Film",
    client: "MedTransGo",
    format: "Brand Film",
    campaignGroup: "MedTransGo",
    desc: "A quick sample video created for MedTransGo, exploring the brand's communication and visual storytelling approach.",
    sourceType: "youtube",
    videoId: "3ilkX766-wg",
    externalUrl: "https://youtu.be/3ilkX766-wg"
  },
  {
    id: "davakhar-1",
    title: "Davakhar Infrastructure | Brand Film 01",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Davakhar Infrastructure Pvt. Ltd.",
    format: "Brand Film",
    campaignGroup: "Davakhar",
    desc: "A brand film for Davakhar Infrastructure, exploring the importance of material quality, concrete strength and precision in construction.",
    sourceType: "youtube",
    videoId: "76a_8SdE3XU",
    externalUrl: "https://youtu.be/76a_8SdE3XU"
  },
  {
    id: "davakhar-2",
    title: "Davakhar Infrastructure | Brand Film 02",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Davakhar Infrastructure Pvt. Ltd.",
    format: "Brand Film",
    campaignGroup: "Davakhar",
    desc: "A film highlighting the processes, material testing and quality-control practices that go into building strong and reliable structures.",
    sourceType: "youtube",
    videoId: "gQMIiqcMGEQ",
    externalUrl: "https://youtu.be/gQMIiqcMGEQ"
  },
  {
    id: "davakhar-3",
    title: "Davakhar Infrastructure | Brand Film 03",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Davakhar Infrastructure Pvt. Ltd.",
    format: "Brand Film",
    campaignGroup: "Davakhar",
    desc: "A brand film showcasing construction quality, on-site processes and the finer details that contribute to building better homes.",
    sourceType: "youtube",
    videoId: "_FgJL4w2Vmk",
    externalUrl: "https://youtu.be/_FgJL4w2Vmk"
  },
  {
    id: "revive-ai-intro",
    title: "Revive Wellness & Gym | AI Intro Promo",
    category: "ai-commercial",
    categoryLabel: "AI Promotional Film",
    client: "Revive Wellness & Gym",
    format: "AI-Generated Promotional Film",
    campaignGroup: "Revive",
    desc: "An AI-generated promotional film introducing Revive Wellness & Gym, bringing the brand's identity and fitness experience to life through AI-powered visual storytelling.",
    sourceType: "youtube",
    videoId: "9Up9YRW0BjU",
    externalUrl: "https://youtu.be/9Up9YRW0BjU"
  },
  {
    id: "revive-brand-film",
    title: "Revive Wellness & Gym | Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Brand Film",
    client: "Revive Wellness & Gym",
    format: "Brand Film",
    campaignGroup: "Revive",
    desc: "A brand film capturing Revive's identity, wellness philosophy and approach to fitness, movement and lifestyle.",
    sourceType: "youtube",
    videoId: "moIM3p2CQlY",
    externalUrl: "https://youtu.be/moIM3p2CQlY"
  },
  {
    id: "revive-hyrox-1",
    title: "Revive | HYROX Feature I",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive, capturing the intensity, movement and energy of functional fitness.",
    sourceType: "youtube",
    videoId: "n_ZlOSjFOoI",
    externalUrl: "https://youtube.com/shorts/n_ZlOSjFOoI"
  },
  {
    id: "revive-promo-reel",
    title: "Revive | Promotional Reel",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Promotional Reel",
    campaignGroup: "Revive",
    desc: "A promotional reel capturing the facilities, fitness offerings and overall experience at Revive Wellness & Gym.",
    sourceType: "youtube",
    videoId: "aM95MS3eDUk",
    externalUrl: "https://youtube.com/shorts/aM95MS3eDUk"
  },
  {
    id: "revive-ice-bath",
    title: "Revive | Ice Bath Experience",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A feature reel showcasing Revive's ice bath facility, capturing the experience and recovery-focused wellness offering.",
    sourceType: "youtube",
    videoId: "iB2HrITBIbg",
    externalUrl: "https://youtube.com/shorts/iB2HrITBIbg?feature=share"
  },
  {
    id: "revive-spa",
    title: "Revive | Spa & Steam Bath",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Visual Feature",
    campaignGroup: "Revive",
    desc: "A visual feature highlighting Revive's spa and steam bath facilities, focusing on relaxation, wellness and the overall experience.",
    sourceType: "youtube",
    videoId: "lL7zhWcE5Fc",
    externalUrl: "https://youtube.com/shorts/lL7zhWcE5Fc"
  },
  {
    id: "revive-pilates",
    title: "Revive | Pilates",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A feature reel capturing the Pilates experience at Revive, highlighting movement, practice and mindful fitness.",
    sourceType: "youtube",
    videoId: "Cqofs-Tcx3A",
    externalUrl: "https://youtube.com/shorts/Cqofs-Tcx3A"
  },
  {
    id: "revive-equipment-1",
    title: "Revive | Gym Equipment Showcase 01",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Visual Showcase",
    campaignGroup: "Revive",
    desc: "A visual showcase of Revive's gym equipment and training facilities, highlighting the space, machines and fitness experience.",
    sourceType: "youtube",
    videoId: "HKE08PQPf1w",
    externalUrl: "https://youtube.com/shorts/HKE08PQPf1w"
  },
  {
    id: "revive-equipment-2",
    title: "Revive | Gym Equipment Showcase 02",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Dynamic Showcase",
    campaignGroup: "Revive",
    desc: "A dynamic showcase of fitness machines and workout equipment, capturing the energy and details of Revive's training environment.",
    sourceType: "youtube",
    videoId: "0x6QBcV9CJQ",
    externalUrl: "https://youtube.com/shorts/0x6QBcV9CJQ"
  },
  {
    id: "revive-hyrox-2",
    title: "Revive | HYROX Feature II",
    category: "ai-commercial",
    categoryLabel: "AI Brand Reel",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive, capturing the intensity, movement and energy of functional fitness.",
    sourceType: "youtube",
    videoId: "p9AtpcxC-i4",
    externalUrl: "https://youtube.com/shorts/p9AtpcxC-i4"
  }
];

/* ==========================================================================
   2. TEAM DATA (UPDATED BIOS & PORTRAITS FROM WEBSITE DATA (1).DOCX)
   ========================================================================== */
const TEAM_DATA = [
  {
    id: "karan",
    name: "Karan S Chavan",
    role: "Founder",
    photo: "assets/team/karan-chavan.jpg",
    summary: "Indian filmmaker, writer, director, producer, and entrepreneur with 15+ years across Netflix features, theatrical cinema, and award-winning AI films.",
    paragraphs: [
      "Karan S. Chavan is an Indian filmmaker, writer, director, producer, and entrepreneur whose work explores the intersection of mythology, psychology, and contemporary human experience. Based in Kolhapur, Maharashtra, he has over 15 years of experience in filmmaking, creating feature films and award-winning short films that have been recognized at national and international film festivals.",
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
      "He currently leads UMAIN and New Zealand Motion Pictures, while pursuing filmmaking with credits including directing the Marathi feature Bol Bol Rani and co-producing Chikeezing."
    ]
  },
  {
    id: "harish",
    name: "Harish Kulkarni",
    role: "Creative Strategist",
    photo: "assets/team/harish-kulkarni.jpg",
    summary: "Creative Strategist with a cinematographer's eye, 15+ years across wildlife, brand films, and documentaries, uniting science, human psychology, and storytelling.",
    paragraphs: [
      "Harish Kulkarni is a Creative Strategist with a cinematographer's eye and a storyteller's mind. With a foundation in science, he was drawn to the science behind commercial art, which led him to pursue his career as a creative professional.",
      "With over 15 years of experience, he has worked on wildlife films, brand films, and documentaries on various subjects. His work has been screened at renowned festivals and won awards for cinematography.",
      "After a decade of leading end-to-end production, he transitioned into the role of Creative Strategist. His edge lies in bringing science and creativity together—using deep grounded understanding and a keen interest in human psychology to shape concepts into impactful stories."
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
      "With a background in English Literature, he brings together narrative development, creative direction and cinematic storytelling. His film credits include Bardovi, Bol Bol Rani, Chikeezing, and short films Foolmate and Pages of Deceptions, alongside 15+ theatre productions and 10+ television commercials.",
      "At Satori Advertising & Entertainment, he leads creative development across film, advertising and AI-driven productions, overseeing concepts, scripts, visual direction and execution."
    ]
  },
  {
    id: "aman",
    name: "Aman Sinha",
    role: "Brand Manager",
    photo: "assets/team/aman-sinha.jpg",
    summary: "Leads client communication and brand management, translating business objectives into effective digital and brand strategies.",
    paragraphs: [
      "Aman Sinha leads client communication and brand management, offering strategic and digital guidance to help businesses strengthen their brand presence. Combining an understanding of brand positioning, digital technology and creative strategy, he translates business objectives into effective communication strategies and meaningful brand experiences."
    ]
  },
  {
    id: "vikram",
    name: "Vikram Patil",
    role: "Head of Live Action",
    photo: "assets/team/vikram-patil.jpg",
    summary: "Mumbai-based cinematographer with 10+ years across features, commercials, and documentaries (Imago, Bardovi, Zee Studios, Dharmatic) and ISC Mentorship member.",
    paragraphs: [
      "Vikram Patil is a Mumbai-based cinematographer with over 10 years of experience across feature films, commercials and documentaries. A Fine Arts graduate in Painting, he brings a distinct artistic sensibility to visual storytelling.",
      "His credits include Marathi feature Imago, Hindi feature Bardovi, Zee Studios' Ata Thambaycha Naay and Dharmatic Entertainment's Love Storiyaan. He is also a member of the ISC Mentorship Programme (6th Batch)."
    ]
  }
];

/* ==========================================================================
   3. CLIENTS LIST (21 BRANDS)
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
   4. PRELOADER
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    preloader.classList.add("hidden");
    return;
  }
  setTimeout(() => preloader.classList.add("hidden"), 900);
}

/* ==========================================================================
   5. NAVBAR, MOBILE DRAWER & SCROLL TO TOP
   ========================================================================== */
function initNavbarAndScroll() {
  const navbar = document.getElementById("navbar");
  const scrollTopBtn = document.getElementById("scrollTop");
  const toggler = document.getElementById("nav-toggler");
  const mobilePanel = document.getElementById("mobile-nav-panel");
  const mobileClose = document.getElementById("mobile-nav-close");
  const mobileLinks = document.querySelectorAll(".mobile-nav-links a, .mobile-nav-foot a");

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("visible", y > 480);

    const sections = document.querySelectorAll("section[id]");
    const pos = y + 180;
    sections.forEach((sec) => {
      const link = document.querySelector(`.nav-link-custom[href="#${sec.id}"]`);
      if (!link) return;
      link.classList.toggle("active", pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const setDrawer = (open) => {
    if (!mobilePanel) return;
    mobilePanel.classList.toggle("open", open);
    mobilePanel.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (toggler) toggler.addEventListener("click", () => setDrawer(true));
  if (mobileClose) mobileClose.addEventListener("click", () => setDrawer(false));
  mobileLinks.forEach((l) => l.addEventListener("click", () => setDrawer(false)));
}

/* ==========================================================================
   6. SCROLL REVEAL & COUNTERS
   ========================================================================== */
function initRevealAndCounters() {
  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => revealObs.observe(el));

  const counters = document.querySelectorAll(".count[data-target]");
  const countObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 35));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 30);
        countObs.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  counters.forEach((c) => countObs.observe(c));
}

/* ==========================================================================
   7. PORTFOLIO GRID & 6 CATEGORY FILTERS
   ========================================================================== */
function initPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const loadWrap = document.getElementById("portfolio-load-wrap");
  const loadBtn = document.getElementById("portfolio-load-btn");

  if (!grid) return;

  let activeFilter = "all";
  let showAllInAllTab = false;
  const ALL_TAB_LIMIT = 12;

  function render() {
    let items = activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);
    const shouldTruncate = activeFilter === "all" && !showAllInAllTab && items.length > ALL_TAB_LIMIT;
    const visible = shouldTruncate ? items.slice(0, ALL_TAB_LIMIT) : items;

    if (loadWrap) {
      loadWrap.style.display = shouldTruncate ? "flex" : "none";
      if (loadBtn) loadBtn.textContent = `Load All ${items.length} Projects`;
    }

    grid.innerHTML = visible
      .map((p) => {
        const thumbSrc = p.thumb
          ? p.thumb
          : p.sourceType === "youtube"
            ? `https://i.ytimg.com/vi/${p.videoId}/hqdefault.jpg`
            : null;

        const mediaHtml = thumbSrc
          ? `<img src="${thumbSrc}" alt="${p.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
             <div class="portfolio-slate" style="display:none;">
               <div class="portfolio-slate-kicker">${p.categoryLabel}</div>
               <div class="portfolio-slate-name">${p.title}</div>
             </div>`
          : `<div class="portfolio-slate">
               <div class="portfolio-slate-kicker">${p.categoryLabel} · ${p.client}</div>
               <div class="portfolio-slate-name">${p.title}</div>
             </div>`;

        return `
          <article class="portfolio-item" role="button" tabindex="0" data-case-id="${p.id}">
            ${mediaHtml}
            <div class="portfolio-overlay">
              <div class="portfolio-cat">${p.categoryLabel}</div>
              <div class="portfolio-title">${p.title}</div>
              <div class="portfolio-case-hint">View Case Study &rarr;</div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-case-id]").forEach((card) => {
      const id = card.getAttribute("data-case-id");
      card.addEventListener("click", () => window.openCaseStudy(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.openCaseStudy(id);
        }
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      showAllInAllTab = false;
      render();
    });
  });

  if (loadBtn) {
    loadBtn.addEventListener("click", () => {
      showAllInAllTab = true;
      render();
    });
  }

  window.jumpToCategory = function (cat) {
    activeFilter = cat;
    filterBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-filter") === cat));
    render();
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  };

  render();
}

/* ==========================================================================
   8. CLIENTS & TEAM GRIDS
   ========================================================================== */
function initClients() {
  const grid = document.getElementById("clients-grid");
  if (!grid) return;
  grid.innerHTML = CLIENTS_LIST.map(
    (c) => `
      <div class="client-tile" title="${c.name}">
        <img src="${c.logo}" alt="${c.name} logo" loading="lazy" />
      </div>
    `
  ).join("");
}

function initTeam() {
  const grid = document.getElementById("team-grid");
  if (!grid) return;
  grid.innerHTML = TEAM_DATA.map(
    (m) => `
      <article class="team-card">
        <div class="team-photo-wrap">
          <img src="${m.photo}" alt="${m.name} — ${m.role}" loading="lazy" />
        </div>
        <div class="team-body">
          <div class="team-role">${m.role}</div>
          <h3 class="team-name">${m.name}</h3>
          <p class="team-excerpt">${m.summary}</p>
          <button type="button" class="team-bio-btn" data-bio-id="${m.id}">Read Full Bio &rarr;</button>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll("[data-bio-id]").forEach((btn) => {
    btn.addEventListener("click", () => window.openBioModal(btn.getAttribute("data-bio-id")));
  });
}

/* ==========================================================================
   9. DEDICATED CASE STUDY MODAL
   ========================================================================== */
function initCaseStudyModal() {
  const modal = document.getElementById("case-study-modal");
  const closeBtn = document.getElementById("cs-close-btn");
  const kickerEl = document.getElementById("cs-kicker");
  const titleEl = document.getElementById("cs-title");
  const descEl = document.getElementById("cs-desc");
  const extLinkEl = document.getElementById("cs-external-link");
  const iframeWrap = document.getElementById("cs-iframe-wrap");
  const metaList = document.getElementById("cs-meta-list");
  const relatedWrap = document.getElementById("cs-related-wrap");
  const relatedPills = document.getElementById("cs-related-pills");

  if (!modal) return;

  window.openCaseStudy = function (projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;

    kickerEl.textContent = `${p.categoryLabel} · Case Study`;
    titleEl.textContent = p.title;
    descEl.textContent = p.desc;
    extLinkEl.href = p.externalUrl;

    const embedSrc =
      p.sourceType === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${p.videoId}?autoplay=1&rel=0&modestbranding=1`
        : `https://drive.google.com/file/d/${p.driveId}/preview`;

    iframeWrap.innerHTML = `<iframe src="${embedSrc}" title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;

    // Build structured metadata list
    const metaRows = [
      { key: "Category", val: p.categoryLabel },
      { key: "Format", val: p.format },
      { key: "Client / Studio", val: p.client }
    ];
    if (p.director) metaRows.push({ key: "Director", val: p.director });
    if (p.distribution) metaRows.push({ key: "OTT & Theatrical", val: p.distribution });
    if (p.recognition) metaRows.push({ key: "Recognition", val: p.recognition });

    metaList.innerHTML = metaRows
      .map((r) => `<li><span class="meta-key">${r.key}</span><span class="meta-val">${r.val}</span></li>`)
      .join("");

    // Campaign sister projects switcher
    if (p.campaignGroup) {
      const sisters = PROJECTS.filter((item) => item.campaignGroup === p.campaignGroup);
      if (sisters.length > 1) {
        relatedWrap.style.display = "block";
        relatedPills.innerHTML = sisters
          .map(
            (s) =>
              `<button type="button" class="case-related-pill ${s.id === p.id ? "active" : ""}" data-switch-id="${s.id}">${s.title}</button>`
          )
          .join("");
        relatedPills.querySelectorAll("[data-switch-id]").forEach((btn) => {
          btn.addEventListener("click", () => window.openCaseStudy(btn.getAttribute("data-switch-id")));
        });
      } else {
        relatedWrap.style.display = "none";
      }
    } else {
      relatedWrap.style.display = "none";
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    iframeWrap.innerHTML = "";
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });
}

/* ==========================================================================
   10. TEAM BIO MODAL
   ========================================================================== */
function initBioModal() {
  const modal = document.getElementById("bio-modal");
  const closeBtn = document.getElementById("bio-close-btn");
  const avatarEl = document.getElementById("bio-modal-avatar");
  const roleEl = document.getElementById("bio-modal-role");
  const nameEl = document.getElementById("bio-modal-name");
  const bodyEl = document.getElementById("bio-modal-body");

  if (!modal) return;

  window.openBioModal = function (id) {
    const m = TEAM_DATA.find((t) => t.id === id);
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
   11. CONTACT FORM & WHATSAPP LAUNCHER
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

      const btn = form.querySelector('button[type="submit"]');
      const labelSpan = btn.querySelector("span");
      btn.disabled = true;
      if (labelSpan) labelSpan.textContent = "Sending...";

      setTimeout(() => {
        btn.disabled = false;
        if (labelSpan) labelSpan.textContent = "Send Message →";
        form.reset();
        statusBox.innerHTML = `Thank you, <strong>${name}</strong>. Your inquiry for <strong>${type}</strong> is ready. We will follow up via <strong>${email}</strong> or you can reach us directly at <a href="mailto:satoriientertainment@gmail.com" style="text-decoration:underline;">satoriientertainment@gmail.com</a>.`;
        statusBox.classList.add("visible");
      }, 500);
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(
        "Hello Karan, I would like to discuss a project with Satori Advertising & Entertainment."
      );
      window.open(`https://wa.me/918408800532?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }
}
