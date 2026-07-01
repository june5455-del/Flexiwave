/* =========================================================================
   FlexiWave Portfolio — mock data (stands in for Firestore later)
   `window.PROJECTS` so it works even from file://  (no fetch/CORS needed).
   NOTE: years / role / scope / intro are representative placeholders —
   to be finalized by the designer (later editable in the admin CMS).
   ========================================================================= */
window.PROJECTS = [

  /* ---------- featured ---------- */
  {
    id:"rayface", title:"RAYFACE", subtitle:"Face 3D Scanner",
    category:"Industrial Design", year:2021, group:"award", featured:true,
    ar:"4 / 3", img:"assets/img/hero-rayface.jpg",
    client:"RAY", role:"Product Design · CMF",
    scope:"Concept · Design · Engineering review · Mass production",
    tags:["Medical","Mass Production"],
    intro:"A facial 3D scanner for digital dentistry and aesthetics. The form pairs a calm, clinical white body with a single illuminated ring that guides the patient's gaze and signals capture — reducing perceived intimidation of a medical device.",
    gallery:["assets/img/hero-rayface.jpg","assets/img/rayface-01.jpg"]
  },
  {
    id:"k6", title:"K6", subtitle:"Banknote Sorter",
    category:"Industrial Design", year:2019, group:"award", featured:true,
    award:"Red Dot 2019", ar:"4 / 3", img:"assets/img/k6.jpg",
    client:"KISAN Electronics", role:"Lead Industrial Designer",
    scope:"Concept · Design · Structure · Mass production",
    tags:["Finance","Mass Production"],
    intro:"A high-capacity multi-pocket banknote sorter for banks and cash centers. A low, confident stance and a continuous blue accent line organize an inherently complex machine into a clear, trustworthy whole. Red Dot Award 2019 winner.",
    gallery:["assets/img/k6.jpg"]
  },
  {
    id:"dualsonic", title:"DUAL SONIC", subtitle:"HIFU Skincare Device",
    category:"Industrial Design", year:2020, group:"award", featured:true,
    award:"Good Design Korea", ar:"3 / 4", img:"assets/img/dualsonic-01.jpg",
    client:"Consumer Beauty", role:"Product Design · CMF",
    scope:"Concept · Design · Mass production",
    tags:["Consumer","Mass Production"],
    intro:"A home-care HIFU device that brings clinic-grade ultrasound into a handheld object. A slender, balanced grip and warm metallic CMF make a powerful device feel safe and premium in the hand.",
    gallery:["assets/img/dualsonic-01.jpg"]
  },

  /* ---------- product · award ---------- */
  {
    id:"rayface-200", title:"RAYFACE 200", subtitle:"Face 3D Scanner",
    category:"Industrial Design", year:2022, group:"award",
    ar:"3 / 4", img:"assets/img/rayface-200.jpg",
    client:"RAY", role:"Product Design",
    scope:"Concept · Design · Engineering review",
    tags:["Medical"],
    intro:"Second-generation face scanner — a wider capture arm and refined proportions, evolving the RAYFACE language toward a more compact clinical footprint.",
    gallery:["assets/img/rayface-200.jpg"]
  },
  {
    id:"k5", title:"K5", subtitle:"Banknote Sorter",
    category:"Industrial Design", year:2020, group:"award",
    award:"Good Design Korea", ar:"4 / 3", img:"assets/img/k5.jpg",
    client:"KISAN Electronics", role:"Industrial Design",
    scope:"Concept · Design · Mass production",
    tags:["Finance","Mass Production"],
    intro:"A compact desktop sorter with a detachable touch display. The two-tone body separates the working mechanism from the user interface for an approachable counter-top presence.",
    gallery:["assets/img/k5.jpg"]
  },
  {
    id:"k2", title:"K2", subtitle:"Banknote Sorter",
    category:"Industrial Design", year:2017, group:"award",
    award:"Good Design Korea", ar:"3 / 4", img:"assets/img/k2.jpg",
    client:"KISAN Electronics", role:"Industrial Design",
    scope:"Concept · Design · Mass production",
    tags:["Finance","Mass Production"],
    intro:"A small two-pocket sorter for tellers and retail. A clean white shell over a dark base keeps the desk footprint quiet while the angled face invites interaction.",
    gallery:["assets/img/k2.jpg"]
  },
  {
    id:"rayface-100", title:"RAYFACE 100", subtitle:"3D Face Scanner",
    category:"Industrial Design", year:2019, group:"award",
    award:"Good Design Korea", ar:"4 / 3", img:"assets/img/rayface-100.jpg",
    client:"RAY", role:"Product Design · CMF",
    scope:"Concept · Design · Mass production",
    tags:["Medical","Mass Production"],
    intro:"The original RAYFACE — establishing the soft, seamless white capture ring that became the line's signature. Good Design Korea selection.",
    gallery:["assets/img/rayface-100.jpg"]
  },
  {
    id:"viewi", title:"VIEW-i", subtitle:"2CH Dashboard Camera",
    category:"Industrial Design", year:2010, group:"award",
    award:"IDEA 2010", ar:"4 / 3", img:"assets/img/viewi.jpg",
    client:"Consumer Electronics", role:"Product Design",
    scope:"Concept · Design · Mass production",
    tags:["Consumer"],
    intro:"A two-channel dashboard camera with a rotating GPS module. A precise, instrument-like aluminium body — recognized by the IDEA (International Design Excellence Awards) 2010.",
    gallery:["assets/img/viewi.jpg"]
  },

  /* ---------- product · mass / concept ---------- */
  {
    id:"r2studioq", title:"R2 STUDIO Q", subtitle:"Dental Cone-beam CT",
    category:"Industrial Design", year:2018, group:"product",
    ar:"3 / 4", img:"assets/img/r2studioq.jpg",
    client:"Dental Imaging", role:"Industrial Design",
    scope:"Concept · Design · Mass production",
    tags:["Medical","Mass Production"],
    intro:"A dental cone-beam CT scanner. Generous radii and a calm white volume soften a large clinical apparatus, helping it sit comfortably in a patient-facing room.",
    gallery:["assets/img/r2studioq.jpg"]
  },
  {
    id:"kds", title:"KDS · KDL Series", subtitle:"Retail Deposit Machine",
    category:"Industrial Design", year:2016, group:"product",
    ar:"4 / 3", img:"assets/img/kds.jpg",
    client:"KISAN Electronics", role:"Industrial Design · Lineup",
    scope:"Concept · Design · Product family",
    tags:["Finance","Kiosk"],
    intro:"A family of retail cash-deposit machines (KDS200 / KDL100 / KDS200S) scaled across formats. A shared design language keeps a diverse lineup visually coherent.",
    gallery:["assets/img/kds.jpg"]
  },
  {
    id:"k9000", title:"K9000", subtitle:"Fanless POS",
    category:"Industrial Design", year:2015, group:"product",
    ar:"4 / 3", img:"assets/img/k9000.jpg",
    client:"OKPOS", role:"Product Design",
    scope:"Concept · Design · Mass production",
    tags:["Kiosk","Consumer"],
    intro:"A fanless point-of-sale terminal. A cantilevered display on a slim hinge keeps the counter open and the silhouette light, while the sealed body runs silent.",
    gallery:["assets/img/k9000.jpg"]
  },
  {
    id:"washbasin", title:"Wash Basin", subtitle:"Sanitary Ware",
    category:"Industrial Design", year:2014, group:"product",
    ar:"4 / 3", img:"assets/img/washbasin.jpg",
    client:"Saturn Bath", role:"Product Design",
    scope:"Concept · Design",
    tags:["Living"],
    intro:"A series of wash basins exploring soft-edged minimal volumes — translating an industrial-design sensibility into sanitary ware and bathroom space.",
    gallery:["assets/img/washbasin.jpg"]
  },
  {
    id:"rangehood", title:"Range Hood", subtitle:"Kitchen Ventilation",
    category:"Industrial Design", year:2013, group:"product",
    ar:"4 / 3", img:"assets/img/rangehood.jpg",
    client:"POSCO The#", role:"Product Design",
    scope:"Concept · Design",
    tags:["Living"],
    intro:"A slim glass-and-steel range hood for a premium apartment brand. A thin illuminated shelf-edge integrates lighting and control into a single refined gesture.",
    gallery:["assets/img/rangehood.jpg"]
  },
  {
    id:"camping-table", title:"Camping Table", subtitle:"Folding + Induction (Concept)",
    category:"Industrial Design", year:2019, group:"product",
    ar:"4 / 3", img:"assets/img/camping.jpg",
    client:"BLACK YAK", role:"Concept Design",
    scope:"Concept · Visualization",
    tags:["Consumer","Concept"],
    intro:"A folding camping table concept with an integrated induction surface — collapsing cooking and dining into one packable object for the outdoors.",
    gallery:["assets/img/camping.jpg"]
  },
  {
    id:"dualsonic-concept", title:"DUAL SONIC — Concept", subtitle:"HIFU Home-care Studies",
    category:"Industrial Design", year:2021, group:"product",
    ar:"3 / 4", img:"assets/img/dualsonic-02.jpg",
    client:"Consumer Beauty", role:"Concept · CMF Studies",
    scope:"Concept · Form studies",
    tags:["Consumer","Concept"],
    intro:"Form and CMF explorations behind DUAL SONIC — a study of grips, silhouettes and finishes searching for the balance of clinical credibility and everyday warmth.",
    gallery:["assets/img/dualsonic-02.jpg"]
  },

  /* ---------- etc ---------- */
  {
    id:"ray-animation", title:"RAY · 3D Animation", subtitle:"Product Animation / Directing",
    category:"Video Directing", year:2021, group:"etc",
    ar:"4 / 3", img:"assets/img/video-directing.jpg",
    client:"RAY", role:"Direction · 3D",
    scope:"Outsourcing direction · 3D animation",
    tags:["Video Directing"],
    intro:"Direction of product 3D animations for RAY's digital solutions (RAYSCAN, RAYiOS, RAYFace) — bridging industrial design intent and motion / marketing visuals.",
    gallery:["assets/img/video-directing.jpg"]
  },
  {
    id:"calendar", title:"Calendar for RAY", subtitle:"3D Visual / Print",
    category:"Visual Design", year:2020, group:"etc",
    ar:"4 / 3", img:"assets/img/calendar.jpg",
    client:"RAY", role:"3D Visual · Print Managing",
    scope:"3D visual · Print production",
    tags:["Visual Design"],
    intro:"A corporate calendar built from playful 3D renders of the product portfolio — visual design and print production managed end to end.",
    gallery:["assets/img/calendar.jpg"]
  },
  {
    id:"kisan-profile", title:"KISAN Company Profile", subtitle:"Editorial / Print",
    category:"Visual Design", year:2019, group:"etc",
    ar:"4 / 3", img:"assets/img/kisan-profile.jpg",
    client:"KISAN Electronics", role:"Editorial · Print Managing",
    scope:"Layout · Visual · Print production",
    tags:["Visual Design"],
    intro:"A company profile brochure — editorial layout, product visuals and print production for a global cash-handling manufacturer.",
    gallery:["assets/img/kisan-profile.jpg"]
  }
];

/* 6 대표작 — Main(랜딩) 와이드 블록 순서. (later: a `featured` flag in the CMS) */
window.MAIN_FEATURED = ["rayface","k6","dualsonic","r2studioq","viewi","k5"];

/* Awards 페이지 진열 순서 (id). 관리자에서 편집·저장. 없으면 award 보유 항목의 PROJECTS 순서 사용. */
window.AWARD_ORDER = ["k6","dualsonic","k5","k2","rayface-100","viewi"];
