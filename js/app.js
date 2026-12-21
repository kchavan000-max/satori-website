/**
 * TRIVA PRODUCTIONS PVT. LTD. — STUDIO APPLICATION
 * Domain: https://trivaproduction.com/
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
   1. PROJECTS CATALOGUE
   Categories:
   - feature       (Feature Films)
   - ai            (AI Cinema)
   - live-action   (Live Action Commercials & Brand Films)
   - ai-commercial (AI Corporate Works — exact curated sequence of 24 items)
   - hybrid        (Hybrid Productions)
   ========================================================================== */
const PROJECTS = [
  // --- FEATURE FILMS (4) ---
  {
    id: "imago",
    title: "Imago (2018)",
    category: "feature",
    categoryLabel: "Feature Film",
    client: "Triva Productions",
    director: "Karan S. Chavan",
    format: "Marathi Feature Film",
    thumb: "assets/thumbnails/imago-netflix.jpg",
    distribution: "Netflix (126 Countries, 2019–2022) · Waves OTT",
    recognition: "Jio MAMI (Official Selection & Oxfam Nominee), NFDC Film Bazaar Goa, KIFF (Best Director, Audience Choice & Best Actress), Dadasaheb Phalke Jury Mention, Jagran Film Festival, Chicago International Film Festival",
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
    client: "Triva Productions",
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
    client: "Co-Producer: Triva Productions",
    director: "Rajendra Bagate",
    format: "Marathi Feature Film",
    distribution: "Theatrical Release in India",
    recognition: "Co-Produced by Triva Productions & Sid Vinchurkar",
    desc: "A Marathi feature film directed by Rajendra Bagate and co-produced by Triva Productions. A tender coming-of-age story told through the curious eyes of a young boy and his dreams of a world beyond his own.",
    sourceType: "youtube",
    videoId: "1x1MXE2awhw",
    externalUrl: "https://youtu.be/1x1MXE2awhw?si=vf75KUhlcz_3Y4oR"
  },

  // --- HYBRID PRODUCTIONS (1) ---
  {
    id: "ai-hybrid-test",
    title: "AI + Live-Action Hybrid Test",
    category: "hybrid",
    categoryLabel: "Hybrid Production",
    client: "Triva Hybrid Lab",
    director: "Triva Productions Pvt. Ltd.",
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
    client: "Triva Productions",
    director: "Karan S. Chavan",
    format: "AI Short Film",
    recognition: "Best AI Film Award — Nagpur IFF (2026) · AI Summit, New Delhi",
    desc: "Showcased at the AI Summit in New Delhi and awarded Best AI Film at the Nagpur International Film Festival in 2026, highlighting Triva Productions' integration of artificial intelligence with cinematic craft.",
    sourceType: "youtube",
    videoId: "rz29KnNttIU",
    externalUrl: "https://youtu.be/rz29KnNttIU"
  },
  {
    id: "maun",
    title: "Maun",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
    format: "AI Short Film",
    desc: "AI-powered character short film from Triva Productions.",
    sourceType: "youtube",
    videoId: "qOpPHM4Ii7s",
    externalUrl: "https://youtu.be/qOpPHM4Ii7s?si=q4wSdOXUGRTKcPhk"
  },
  {
    id: "bunny",
    title: "Bunny",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Triva Productions",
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
    client: "Triva Productions",
    format: "AI Short Film (Drive Screening)",
    desc: "AI-powered short film from Triva Productions, available for direct screening.",
    sourceType: "drive",
    driveId: "1ZovvVHNrf2gw2VvPmzLy0bsN5we8hw_b",
    externalUrl: "https://drive.google.com/file/d/1ZovvVHNrf2gw2VvPmzLy0bsN5we8hw_b/view?usp=sharing"
  },
  {
    id: "radheya",
    title: "Radheya",
    category: "ai",
    categoryLabel: "AI Cinema",
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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
    client: "Triva Productions",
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

  // --- AI CORPORATE WORKS (24 — EXACT REQUESTED SEQUENCE) ---
  // 1. EVERIQ
  {
    id: "everiq-pour",
    title: "EVERIQ | Make Every Pour A Moment | Lifestyle AI Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "EVERIQ",
    format: "Lifestyle AI Brand Film",
    desc: "A lifestyle film created for EVERIQ, capturing the spirit of modern living, spontaneous moments and everyday celebrations. From everyday escapes to unforgettable experiences, this film brings EVERIQ's brand philosophy to life.",
    sourceType: "youtube",
    videoId: "ji7AiBec8Q4",
    externalUrl: "https://youtu.be/ji7AiBec8Q4"
  },
  // 2. RISING SPACES
  {
    id: "rising-spaces",
    title: "Rising Spaces | Corporate Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Rising Spaces",
    format: "AI Corporate Brand Film",
    desc: "A cinematic corporate film created for Rising Spaces, presenting modern architecture, thoughtful design, and contemporary living through elevated visual storytelling.",
    sourceType: "youtube",
    videoId: "v9WOW4nyfDo",
    externalUrl: "https://youtu.be/v9WOW4nyfDo"
  },
  // 3. Revive (1)
  {
    id: "revive-ai-intro",
    title: "Revive Wellness & Gym | AI Intro Promo",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "AI-Generated Promotional Film",
    campaignGroup: "Revive",
    desc: "An AI-generated promotional film introducing Revive Wellness & Gym, bringing the brand's identity and fitness experience to life through AI-powered visual storytelling.",
    sourceType: "youtube",
    videoId: "9Up9YRW0BjU",
    externalUrl: "https://youtu.be/9Up9YRW0BjU"
  },
  // 4. Revive (2)
  {
    id: "revive-brand-film",
    title: "Revive Wellness & Gym | Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Brand Film",
    campaignGroup: "Revive",
    desc: "A brand film capturing Revive's identity, wellness philosophy and approach to fitness, movement and lifestyle.",
    sourceType: "youtube",
    videoId: "moIM3p2CQlY",
    externalUrl: "https://youtu.be/moIM3p2CQlY"
  },
  // 5. Davakhar Infrastructure (1)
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
  // 6. Davakhar Infrastructure (2)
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
  // 7. Davakhar Infrastructure (3)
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
  // 8. Davakhar Infrastructure (4)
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
  // 9. CeaseFire
  {
    id: "ceasefire-brand",
    title: "CeaseFire | Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "CeaseFire",
    format: "Brand Film",
    desc: "A brand film showcasing CeaseFire's fire safety solutions, bringing the importance of safety and protection into everyday spaces.",
    sourceType: "youtube",
    videoId: "yHOhlKpfbXc",
    externalUrl: "https://youtu.be/yHOhlKpfbXc"
  },
  // 10. Bloomfield
  {
    id: "bloomfield-pawna",
    title: "Bloomfield Hills of Pawna | Promotional Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Bloomfield Hills of Pawna",
    format: "Promotional Film",
    desc: "A cinematic promotional film capturing the landscape, lifestyle and experience of Bloomfield Hills of Pawna.",
    sourceType: "youtube",
    videoId: "yXhADfjh4mk",
    externalUrl: "https://youtu.be/yXhADfjh4mk"
  },
  // 11. MedTransGo (1)
  {
    id: "medtransgo-sample",
    title: "MedTransGo",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "MedTransGo",
    format: "Brand Film",
    campaignGroup: "MedTransGo",
    desc: "A quick sample video created for MedTransGo, exploring the brand's communication and visual storytelling approach.",
    sourceType: "youtube",
    videoId: "3ilkX766-wg",
    externalUrl: "https://youtu.be/3ilkX766-wg"
  },
  // 12. MedTransGo (2)
  {
    id: "medtransgo-access",
    title: "ACCESS | Independence, with Care | Christmas Brand Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "MedTransGo",
    format: "Christmas Brand Film",
    campaignGroup: "MedTransGo",
    desc: "Some journeys bring us closer to what matters most. This Christmas, celebrate care, dignity, and the freedom to stay connected. ACCESS. Independence, with care.",
    sourceType: "youtube",
    videoId: "2YVHdmSl4k0",
    externalUrl: "https://youtu.be/2YVHdmSl4k0"
  },
  // 13. RBI BANK
  {
    id: "rbi-bank",
    title: "RBI Bank | Corporate Campaign Film",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "RBI Bank",
    format: "AI Corporate Campaign",
    desc: "An AI-crafted corporate campaign film developed for RBI Bank, translating institutional trust and banking communication into crisp, accessible visual storytelling.",
    sourceType: "youtube",
    videoId: "gJPHlJQCdLk",
    externalUrl: "https://youtu.be/gJPHlJQCdLk"
  },
  // 14. IDFC BANK
  {
    id: "idfc-bank",
    title: "IDFC Bank | Digital Campaign Short",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "IDFC Bank",
    format: "Digital Short",
    desc: "A concise digital-first campaign short created for IDFC Bank, designed to capture attention across mobile and social platforms.",
    sourceType: "youtube",
    videoId: "gS-pwfA13dg",
    externalUrl: "https://youtube.com/shorts/gS-pwfA13dg"
  },
  // 15. GOKUL ADS (1)
  {
    id: "gokul-1",
    title: "Gokul Ads | Brand Film 01",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Gokul",
    format: "Brand Advertisement",
    campaignGroup: "Gokul",
    desc: "An AI-powered brand advertisement crafted for Gokul, spotlighting everyday freshness, family warmth, and trusted dairy heritage.",
    sourceType: "youtube",
    videoId: "2WK3taobHg4",
    externalUrl: "https://youtu.be/2WK3taobHg4"
  },
  // 16. GOKUL ADS (2)
  {
    id: "gokul-2",
    title: "Gokul Ads | Brand Film 02",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Gokul",
    format: "Brand Advertisement",
    campaignGroup: "Gokul",
    desc: "A companion brand advertisement produced for Gokul, pairing vibrant visual storytelling with crisp product-led messaging.",
    sourceType: "youtube",
    videoId: "9ICf4lOubfo",
    externalUrl: "https://youtu.be/9ICf4lOubfo"
  },
  // 17. REVIVE | HYROX Feature 01
  {
    id: "revive-hyrox-1",
    title: "Revive | HYROX Feature 01",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A dynamic feature reel showcasing the HYROX training experience at Revive, capturing the intensity, movement and energy of functional fitness.",
    sourceType: "youtube",
    videoId: "n_ZlOSjFOoI",
    externalUrl: "https://youtube.com/shorts/n_ZlOSjFOoI"
  },
  // 18. Revive | Promotional Reel
  {
    id: "revive-promo-reel",
    title: "Revive | Promotional Reel",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Promotional Reel",
    campaignGroup: "Revive",
    desc: "A promotional reel capturing the facilities, fitness offerings and overall experience at Revive Wellness & Gym.",
    sourceType: "youtube",
    videoId: "aM95MS3eDUk",
    externalUrl: "https://youtube.com/shorts/aM95MS3eDUk"
  },
  // 19. Revive | Ice Bath Experience
  {
    id: "revive-ice-bath",
    title: "Revive | Ice Bath Experience",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A feature reel showcasing Revive's ice bath facility, capturing the experience and recovery-focused wellness offering.",
    sourceType: "youtube",
    videoId: "iB2HrITBIbg",
    externalUrl: "https://youtube.com/shorts/iB2HrITBIbg?feature=share"
  },
  // 20. Revive | Spa & Steam Bath
  {
    id: "revive-spa",
    title: "Revive | Spa & Steam Bath",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Visual Feature",
    campaignGroup: "Revive",
    desc: "A visual feature highlighting Revive's spa and steam bath facilities, focusing on relaxation, wellness and the overall experience.",
    sourceType: "youtube",
    videoId: "lL7zhWcE5Fc",
    externalUrl: "https://youtube.com/shorts/lL7zhWcE5Fc"
  },
  // 21. Revive | Pilates
  {
    id: "revive-pilates",
    title: "Revive | Pilates",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Feature Reel",
    campaignGroup: "Revive",
    desc: "A feature reel capturing the Pilates experience at Revive, highlighting movement, practice and mindful fitness.",
    sourceType: "youtube",
    videoId: "Cqofs-Tcx3A",
    externalUrl: "https://youtube.com/shorts/Cqofs-Tcx3A"
  },
  // 22. Revive | Gym Equipment Showcase 01
  {
    id: "revive-equipment-1",
    title: "Revive | Gym Equipment Showcase 01",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Visual Showcase",
    campaignGroup: "Revive",
    desc: "A visual showcase of Revive's gym equipment and training facilities, highlighting the space, machines and fitness experience.",
    sourceType: "youtube",
    videoId: "HKE08PQPf1w",
    externalUrl: "https://youtube.com/shorts/HKE08PQPf1w"
  },
  // 23. Revive | Gym Equipment Showcase 02
  {
    id: "revive-equipment-2",
    title: "Revive | Gym Equipment Showcase 02",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
    client: "Revive Wellness & Gym",
    format: "Dynamic Showcase",
    campaignGroup: "Revive",
    desc: "A dynamic showcase of fitness machines and workout equipment, capturing the energy and details of Revive's training environment.",
    sourceType: "youtube",
    videoId: "0x6QBcV9CJQ",
    externalUrl: "https://youtube.com/shorts/0x6QBcV9CJQ"
  },
  // 24. Revive | HYROX Feature 02
  {
    id: "revive-hyrox-2",
    title: "Revive | HYROX Feature 02",
    category: "ai-commercial",
    categoryLabel: "AI Corporate Work",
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
   2. TEAM DATA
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
      "Sid Vinchurkar is a creative entrepreneur and filmmaker with over two decades of experience spanning digital media, technology, gaming, advertising, and cinema. His career sits at the intersection of creative vision, strategic leadership, and storytelling.",
      "He began his journey in the gaming industry with Gameloft, Mobile2win, Hungama, and Digital Chocolate, where he built creative teams, established production studios, and drove international collaborations. In 2010, he joined Wunderman Thompson as Managing Director and Partner, leading its India operations for more than eight years across business strategy, digital production, technology consulting, and organisational growth.",
      "Currently, Sid leads UMAIN and New Zealand Motion Pictures while actively pursuing filmmaking. His credits include directing the Marathi feature Bol Bol Rani and co-producing Chikeezing, alongside other independent projects. His agency-produced ad films have won at Cannes, and his produced films have earned awards and official selections at over 16 national and international festivals—including a spot as one of only two Marathi films selected at IFFI Goa 2026.",
      "At Triva Productions, Sid unites his entrepreneurial background with creative leadership to develop compelling stories, nurture talent, and produce meaningful cinema that resonates across cultures and generations."
    ]
  },
  {
    id: "harish",
    name: "Harish Kulkarni",
    role: "Creative Strategist",
    photo: "assets/team/harish-kulkarni.jpg",
    summary: "Creative Strategist with a cinematographer's eye, 15+ years across wildlife, brand films, and documentaries, uniting science, human psychology, and storytelling.",
    paragraphs: [
      "Harish Kulkarni is a Creative Strategist with a cinematographer’s eye and a storyteller’s mind. Built on a foundation in science, his fascination with the mechanics behind commercial art led him to build a career as a creative professional.",
      "With over 15 years of experience spanning wildlife films, brand films, and documentaries, Harish spent his first decade leading end-to-end productions. His visual storytelling has earned awards for cinematography and screenings at renowned platforms. Today, he channels a grounded analytical perspective and a keen interest in human psychology into his role as a Creative Strategist—bridging science and creativity to shape raw concepts into impactful stories."
    ],
    highlightsTitle: "Selected Screenings & Awards",
    highlights: [
      "Screened: Radhanagari – Land of the Gaur at the Pune International Film Festival",
      "Featured: Migration Magic on Nat Geo Traveller India (web)",
      "Best Cinematographer: Past Present Nature (Short Film) at the My Mumbai Short Film Festival",
      "Best Cinematographer: Mendhpal Ani Mi (Documentary) at the National Short Film Festival 2016, organised by Pune University"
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
      "At Triva Productions, he leads creative development across film, advertising and AI-driven productions, overseeing concepts, scripts, visual direction and execution."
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
   4. INTRODUCTORY LOGO ANIMATION -> HERO REVEAL
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const skipBtn = document.getElementById("preloader-skip");

  const revealHero = () => {
    if (preloader) preloader.classList.add("hidden");
    document.body.classList.remove("intro-active");
    document.body.classList.add("hero-ready");
  };

  if (!preloader || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealHero();
    return;
  }

  let finished = false;
  const finishIntro = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    revealHero();
  };

  const timer = setTimeout(finishIntro, 2450);

  if (skipBtn) {
    skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      finishIntro();
    });
  }

  preloader.addEventListener("click", finishIntro);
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

    let html = m.paragraphs.map((p) => `<p>${p}</p>`).join("");
    if (m.highlights && m.highlights.length) {
      html += `
        <div class="bio-highlights">
          <div class="bio-highlights-title">${m.highlightsTitle || "Highlights"}</div>
          <ul>${m.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
      `;
    }
    bodyEl.innerHTML = html;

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
  const form = document.getElementById("triva-contact-form");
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
        statusBox.innerHTML = `Thank you, <strong>${name}</strong>. Your inquiry for <strong>${type}</strong> is ready. We will follow up via <strong>${email}</strong> or you can reach us directly at <a href="mailto:trivaaproductions@gmail.com" style="text-decoration:underline;">trivaaproductions@gmail.com</a>.`;
        statusBox.classList.add("visible");
      }, 500);
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(
        "Hello Karan, I would like to discuss a project with Triva Productions Pvt. Ltd."
      );
      window.open(`https://wa.me/918408800532?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }
}
