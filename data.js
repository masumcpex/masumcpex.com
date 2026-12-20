/* ==========================================================================
   data.js
   এখানে সাইটের সব কনটেন্ট (বই, জার্নাল, আর্টিকেল, প্রজেক্ট) থাকবে।
   ========================================================================== */

const SITE_DATA = {

  /* ---------------- হিরো সেকশন ---------------- */
  hero: {
    photo: "/masum.webp",
    name: "Masum Billah",
    role: "Writer • Learner • Builder",
    tagline: "Learning never stops. Build something meaningful every day.",
    ctaText: "আমার বইসমূহ দেখুন",
    ctaLink: "#library"
  },

  /* ---------------- About সেকশন ---------------- */
  about: {
    title: "আমি মাসুম",
    photo: "/masum.png",
    paragraphs: [
      "আমি মাসুম। বই লিখতে ভালোবাসি, অনুভূতি ও জীবনের ছোট ছোট শিক্ষা ছড়িয়ে দিতে পছন্দ করি — একই সাথে স্মার্ট ওয়েব টুলস তৈরি করি।",
      "লেখালেখি আমার কাছে অনুভূতি প্রকাশের একটি অন্যতম মাধ্যম। পাশাপাশি প্রোডাক্টিভ কোডিং সলিউশন তৈরি করে জীবনকে সহজ করতে আমি পছন্দ করি।"
    ],
    stats: [
      { number: "৬টি", label: "সংরক্ষিত ই-বুক" },
      { number: "১টি", label: "কাজের ঘণ্টা ট্র্যাকার" },
      { number: "১০০%", label: "স্মার্ট ডিজাইন" }
    ]
  },

  /* ---------------- Library ---------------- */
  books: [
    {
      id: "book1",
      cover: "/book1.webp",
      title: "যার জন্যে কাঁদি সে কাঁদার যোগ্য নয়",
      category: "অনুপ্রেরণা ও জীবন",
      description: "হৃদয়ের গল্প ও আত্মোপলব্ধির সাবলীল সমন্বয়।",
      readingTime: "31 মিনিট",
      pdfUrl: "https://drive.google.com/file/d/1ciB-tX7PDKU8ytY1Ja22iqE5_gydopoE/view?usp=drivesdk",
      readMoreUrl: "https://drive.google.com/file/d/1ciB-tX7PDKU8ytY1Ja22iqE5_gydopoE/view?usp=drivesdk",
      downloadUrl: "https://drive.google.com/uc?export=download&id=1ciB-tX7PDKU8ytY1Ja22iqE5_gydopoE",
      locked: false
    },
    {
      id: "book2",
      cover: "/eka.webp",
      title: "একাকিত্বের নোটবুক",
      category: "ভাবনা ও ডায়েরি",
      description: "নিঃসঙ্গতার প্রহরে ডায়েরির পাতায় আঁকা কিছু অনুভূতি।",
      readingTime: "29 মিনিট",
      pdfUrl: "https://drive.google.com/file/d/10q4PqYsGaV97mrpzry8J0h4mw94kcdlF/view?usp=drivesdk",
      readMoreUrl: "https://drive.google.com/file/d/10q4PqYsGaV97mrpzry8J0h4mw94kcdlF/view?usp=drivesdk",
      downloadUrl: "https://drive.google.com/uc?export=download&id=10q4PqYsGaV97mrpzry8J0h4mw94kcdlF",
      locked: false
    },
    {
      id: "book3",
      cover: "/book3.webp",
      title: "ইংলিশ শেখার সহজ রোডম্যাপ",
      category: "শিক্ষা ও ক্যারিয়ার",
      description: "সহজ গাইডলাইনে ইংরেজি শেখার সম্পূর্ণ পথ রেখা।",
      readingTime: "40 মিনিট",
      pdfUrl: "https://drive.google.com/file/d/1R3BcEq1E3dPNwdVMxgIpnYkqWNMHRncv/view?usp=drivesdk",
      readMoreUrl: "https://drive.google.com/file/d/1R3BcEq1E3dPNwdVMxgIpnYkqWNMHRncv/view?usp=drivesdk",
      downloadUrl: "https://drive.google.com/uc?export=download&id=1R3BcEq1E3dPNwdVMxgIpnYkqWNMHRncv",
      locked: false
    },
    {
      id: "book4",
      cover: "/enhlishsmart.webp",
      title: "Smart Spoken English",
      category: "ভাষা ও স্কিল",
      description: "স্মার্টলি ও অনর্গল ইংরেজি বলার প্র্যাক্টিক্যাল বই।",
      readingTime: "32 মিনিট",
      pdfUrl: "https://drive.google.com/file/d/1jCStUE4-T6l50Y1jKDI0_tAzqX-f8JZE/view?usp=drivesdk",
      readMoreUrl: "https://drive.google.com/file/d/1jCStUE4-T6l50Y1jKDI0_tAzqX-f8JZE/view?usp=drivesdk",
      downloadUrl: "https://drive.google.com/uc?export=download&id=1jCStUE4-T6l50Y1jKDI0_tAzqX-f8JZE",
      locked: false
    },
    {
      id: "book5",
      cover: "/bookb.webp",
      title: "Easy English Mastery",
      category: "ভাষা ও স্কিল",
      description: "সহজ নিয়মে ইংরেজি গ্রামার ও স্পোকেন আয়ত্ত করার গাইড।",
      readingTime: "38 মিনিট",
      pdfUrl: "https://drive.google.com/file/d/1BydwswVhKcKPrW7EPScfCyUEs6LXakN-/view?usp=drivesdk",
      readMoreUrl: "https://drive.google.com/file/d/1BydwswVhKcKPrW7EPScfCyUEs6LXakN-/view?usp=drivesdk",
      downloadUrl: "https://drive.google.com/uc?export=download&id=1BydwswVhKcKPrW7EPScfCyUEs6LXakN-",
      locked: false
    },
    {
      id: "book6",
      cover: "/cpex.webp",
      title: "চলার পথে আমার গল্প",
      category: "ব্যক্তিগত / সংগ্রহ",
      description: "এই বইটি সবার জন্য উন্মুক্ত নয়। এটি একটি বিশেষ ব্যক্তিগত সংস্করণ।",
      readingTime: "—",
      pdfUrl: "#",
      readMoreUrl: "#",
      downloadUrl: "#",
      locked: true
    }
  ],

  /* ---------------- Journal ---------------- */
  journalCategories: ["সব", "ব্যক্তিগত গল্প", "অনুভূতি", "Daily Notes", "শেখার জার্নাল", "Life Lessons", "ভ্রমণ", "জীবন ও মানসিকতা"],

  journal: [
    {
      id: "j1",
      title: "আজকের একটি সাধারণ বিকেল",
      category: "Daily Notes",
      date: "2025-03-24",
      image: "",
      excerpt: "কিছু বিকেল থাকে যা বিশেষ কিছু না করেই মনে থেকে যায়...",
      content: "কিছু বিকেল থাকে যা বিশেষ কিছু না করেই মনে থেকে যায়। আজকের বিকেলটাও তেমন — চা, জানালার পাশে বসে থাকা, আর কিছু এলোমেলো চিন্তা।"
    },
    {
      id: "j4",
      title: "Attention Economy: কেন ইনফ্লুয়েন্সারদের যুগে আমরা নিজেদের জীবনকে ব্যর্থ মনে করি?",
      category: "জীবন ও মানসিকতা",
      date: "2025-06-29",
      readingTime: "২২ মিনিট",
      image: "",
      excerpt: "মনোযোগই আজকের বিশ্বের সবচেয়ে দামি পণ্য। ইনফ্লুয়েন্সার কালচার, অ্যালগরিদম আর সোশ্যাল কম্পারিজন কীভাবে আমাদের নিজেদের ব্যর্থ মনে করাচ্ছে — একটি গভীর বিশ্লেষণ।",
      url: "attention-economy.html",
      content: ""
    },
    {
      id: "j6",
      title: "Social Media Honey Trap: অনলাইন যৌন প্রতারণা ও ব্ল্যাকমেইলের নেপথ্য কাহিনি",
      category: "জীবন ও মানসিকতা",
      date: "2025-01-22",
      readingTime: "13 মিনিট",
      image: "",
      excerpt: "Facebook, IMO, Bigo Live-এ ছড়িয়ে থাকা ভুয়া প্রোফাইল, হানি ট্র্যাপ কৌশল, ব্ল্যাকমেইল আর প্রবাসীদের টার্গেট করার পদ্ধতি নিয়ে একটি অনুসন্ধানী প্রতিবেদন — সাথে নিরাপত্তা টিপস।",
      url: "honeytrap.html",
      content: ""
    },
    {
      id: "j7",
      title: `<svg class="title-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 20.2s-7.2-4.4-9.6-8.7C.7 7.9 2.3 4.3 5.9 4.3c2 0 3.6 1.2 4.6 2.9 1-1.7 2.6-2.9 4.6-2.9 3.6 0 5.2 3.6 3.5 7.2-2.4 4.3-9.6 8.7-9.6 8.7z"/><path d="M13 5.5l-2.2 4 2.4 3-2.2 4"/></svg> আমার ব্যর্থ ভালোবাসার গল্প`,
      category: "ব্যক্তিগত গল্প",
      date: "2023-03-17",
      readingTime: "8-10 মিনিট",
      image: "",
      excerpt: "একটি নীরব ভালোবাসা, কিছু অপূর্ণ অপেক্ষা, আর নিজের ভেতরে লুকিয়ে রাখা অনুভূতির গল্প।",
      url: "broken-love.html",
      content: ""
    },
    {
      id: "j9",
      title: "আজকের অনুভূতি",
      category: "অনুভূতি",
      date: "2025-05-28",
      readingTime: "2 মিনিট",
      image: "",
      excerpt: "যখন তোমাকে দেখি, তার চেয়েও বেশি দেখি — যখন তোমাকে দেখি না।",
      url: "",
      content: "যখন তোমাকে দেখি,\nতার চেয়েও বেশি দেখি—\nযখন তোমাকে দেখি না।\n\nশুকনো ফুলের মালা জানে,\nকেউ একদিন এসেছিল।\nচড়ুই পাখিরা জানে,\nআমি এখনও প্রতীক্ষায় বসে আছি।\nএলাচের দানা জানে,\nকোনো একদিন ঠোঁট আবার গন্ধময় হবে।\n\nতুমি ব্যস্ত,\nতুমি একা,\nতুমি অন্তরালে।\nতবুও ভালোবাসা\nসন্ন্যাসীর মন্ত্রের মতো\nনীরবে আমাকে ডাকে।\n\nতুমি যেখানেই থাকো,\nআমিও অপেক্ষার ঠিক সেখানেই আছি।"
    },
    {
      id: "j14",
      title: "অশ্রু ঝরার পর বুঝেছি",
      category: "Daily Notes",
      date: "2025-06-02",
      readingTime: "৪ মিনিট",
      image: "",
      excerpt: "চোখের জল, ভাঙা বিশ্বাস আর নীরবে বয়ে যাওয়া ব্যথা থেকে ভালোবাসার আসল অর্থ খুঁজে পাওয়ার একটি উপলব্ধি।",
      url: "journal-osru-jhorar-por-bujhechi.html",
      content: `
        <div class="lyric-section lyric-section--soft">
          <p>চোখ থেকে অশ্রু ঝরার পর বুঝেছি,
প্রেম যখন হৃদয়ে ব্যথা জাগায়—
তখনই বুঝেছি ভালোবাসার আসল অর্থ।</p>
          <p>আমার কষ্টটা বোঝার জন্য
কেউ যেন প্রস্তুত নয়,
সবাই যেন নিজের স্বার্থের পূজারি—
আপন বলে ডাকার মতো
সত্যিকারের মানুষ কোথায়?</p>
          <p>এই দুনিয়ায় কে আপন,
আর কে-ই বা পর—
তা বুঝতে পারিনি আগে।
যেদিন বিপদের সময়
কাউকে পাশে থাকার জন্য ডাকলাম,
সেদিনই সব বুঝে গেলাম।</p>
        </div>

        <div class="lyric-section">
          <p>ভালোবাসার পাতায়
আমি ঢেলে দিয়েছি হৃদয়ের রক্ত,
মনের গভীরে জমে থাকা অনুভূতিগুলোকে
শব্দের মালায় গেঁথেছি।</p>
          <p>দীর্ঘদিনের ভালোবাসাকে
কীভাবে বিসর্জন দিতে হয়—
তা সেদিন বুঝলাম,
যেদিন নিজের হাতে
ভালোবাসার চিঠিটাই পুড়িয়ে ফেললাম।</p>
        </div>

        <div class="lyric-section">
          <p>হয়তো হৃদয়ের সব ব্যথা
লুকিয়ে রাখাই ভালো ছিল,
হয়তো মনের গোপন কথাগুলো
কাউকে না বলাই ভালো ছিল।</p>
          <p>কারণ হৃদয়ের যন্ত্রণা
শব্দে প্রকাশ করা কত কঠিন!</p>
          <p>যেদিন নিজের দুঃখের কথা
কারও কাছে খুলে বললাম,
সেদিনই বুঝলাম—
কিছু ব্যথা নীরবে বয়ে যাওয়াই সহজ।</p>
        </div>

        <div class="lyric-section">
          <p>মানুষ কত অকারণেই
ভালোবাসার পথে হারিয়ে থাকে,
কত মানুষ আবার
অকারণে নিজের জীবনটাকেও
বাজি রেখে দেয়।</p>
          <p>কিন্তু প্রেমের সব স্বপ্নের
সবসময় কোনো বাস্তব পরিণতি থাকে না।</p>
          <p>নিজের চোখে যখন
ভালোবাসার একটি স্বপ্ন সাজালাম,
তারপর সেই স্বপ্নের অর্থ খুঁজতে গিয়ে—
তখনই বুঝলাম
স্বপ্ন আর বাস্তবতা কত আলাদা।</p>
        </div>

        <div class="lyric-section lyric-section--bridge">
          <p>ভালোবাসার পথকে
কখনো সহজ ভেবো না।</p>
          <p>এই প্রেমের পথ
রাজাদের হাতেও ভিক্ষার পাত্র তুলে দিতে পারে,
ক্ষমতাবান মানুষকেও
অসহায় করে দিতে পারে।</p>
          <p>ভালোবাসার পথ কখনোই সহজ নয়।</p>
          <p>এই পথের কঠিন সত্যগুলো
একজন পথিক এসে আমাকে বলেছিল—
আর তখনই বুঝলাম,
ভালোবাসার পথ আসলে কেমন।</p>
        </div>

        <div class="lyric-section lyric-section--chorus">
          <p>চোখ থেকে অশ্রু ঝরার পর বুঝেছি,
প্রেম যখন হৃদয়ে ব্যথা জাগায়—
তখনই বুঝেছি।</p>
          <p>ভালোবাসার সত্যিকারের ব্যথা
নিজের হৃদয়ে অনুভব করার পরই
তার অর্থ বোঝা যায়।</p>
        </div>
      `
    },
    {
      id: "j19",
      title: `<svg class="title-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.6L12 16.9l-5.9 3.6 1.6-6.6-5.2-4.5 6.8-.6z"/></svg> আমি হারিয়ে যাব পৃথিবীর চোখে`,
      category: "Daily Notes",
      date: "2024-08-30",
      readingTime: "৫ মিনিট",
      image: "",
      excerpt: "দুনিয়ার চোখে হারিয়ে যাওয়া, কিন্তু রবের কাছে কখনো না হারানোর এক নীরব প্রতিজ্ঞা।",
      url: "journal-ami-hariye-jabo.html",
      content: `
        <div class="lyric-section lyric-section--soft">
          <p>যদি খুঁজতে চাও আমাকে,
হয়তো কোনো চিহ্ন পাবে না—
ছড়িয়ে থাকা স্মৃতিগুলো
এক করে আমায় গড়তে পারবে না।</p>
        </div>

        <div class="lyric-section">
          <p>যদি আমার দেহ মিশে যায়
ধূলি আর রক্তের স্রোতে,
কেউ হয়তো কাফন দেবে না,
কেউ দাঁড়াবে না জানাজার পংক্তিতে।</p>
          <p>কবরের মাটিও হয়তো
আমার নামে কথা বলবে না—
তবু আমার রব জানবেন,
আমি কোথায় হারিয়ে গেলাম।</p>
        </div>

        <div class="lyric-section lyric-section--chorus">
          <p>খুঁজে পাবে না আমাকে,
পৃথিবীর কোনো পথে;
আমি রেখে যাব শুধু
আমার রবের কাছে যাওয়ার স্মৃতি।</p>
        </div>

        <div class="lyric-section lyric-section--bridge">
          <p>কিয়ামতের সেই প্রভাতে
যখন আমার রব ডাকবেন,
নিঃশেষ দেহটাকে আবার
তাঁর হুকুমে পূর্ণ করবেন।</p>
          <p>জিজ্ঞেস করবেন—
"কেন এমন হলো তোমার পরিণতি?"
সেদিন হয়তো মাথা নত হবে,
কিন্তু মুখে কোনো উত্তর থাকবে না;
আমার নীরবতাই বলে দেবে
আমার পথের সব কাহিনি।</p>
        </div>

        <div class="lyric-section">
          <p>তারপর আমার রব যদি বলেন,
"ওঠো, হে আমার বান্দা—
তোমার ত্যাগ আমি কবুল করেছি।"
তবে সিজদায় ঝুঁকে থাকা কপাল
আনন্দে আবার উঠবে।</p>
          <p>রহমতের দরজা খুলে যাবে,
সঙ্গী হবে প্রিয়জনেরা,
আর জান্নাতের পথে
ভয় কিংবা মৃত্যুর কোনো স্থান থাকবে না।</p>
          <p>যে মৃত্যু মানুষকে শেষ করে,
রবের পথে সে মৃত্যু শেষ নয়;
কখনো কখনো একটি বিদায়ই
অনন্ত জীবনের শুরু হয়।</p>
        </div>

        <div class="lyric-section">
          <p>জান্নাতের বাগানে পৌঁছে
যদি আমার রব জিজ্ঞেস করেন,
"আজ তোমার কী চাওয়া?"
আমি বলব—
"আমার জন্য যা উত্তম,
সেটিই দাও, হে আমার রব।"</p>
          <p>তবু যদি হৃদয় ফিরে চায়
সেই ত্যাগের দিনগুলোর কাছে,
তবে বলব—
"আমাকে আবার পাঠিয়ে দাও
সেই পথে, যেখানে তোমার সন্তুষ্টি;
কারণ তোমার জন্য বিসর্জনের যে স্বাদ,
দুনিয়ার কোনো সুখে
তার তুলনা খুঁজে পাইনি।"</p>
        </div>

        <div class="lyric-section lyric-section--soft">
          <p>আমি হারিয়ে যাব পৃথিবীর চোখে,
কিন্তু আমার রবের কাছে হারাব না কখনো।</p>
        </div>

        <div class="story-socials">
          <p>আমার সাথে যুক্ত থাকুন</p>
          <a href="https://www.facebook.com/share/1HM1rZJg3a/" target="_blank" rel="noopener">Facebook</a>
          <a href="https://www.instagram.com/masum.171" target="_blank" rel="noopener">Instagram</a>
          <a href="https://www.tiktok.com/@masum__171" target="_blank" rel="noopener">TikTok</a>
          <a href="https://t.me/masum171" target="_blank" rel="noopener">Telegram</a>
          <a href="https://masum171.blogspot.com/" target="_blank" rel="noopener">Blogger</a>
        </div>
      `
    }
  ],
  articleCategories: ["সব", "বাংলাদেশের শিক্ষাব্যবস্থা", "ইংরেজি শেখা", "AI", "Programming", "Construction", "Productivity", "স্কিল ডেভেলপমেন্ট", "জীবন ও মানসিকতা", "সাইবার নিরাপত্তা", "Leadership", "ব্যবসা ও জীবন", "ইসলামিক শিক্ষা", "মানবাধিকার"],

  articles: [
    {
      id: "a16",
      title: "ডিজিটাল যুগের ক্রীতদাস প্রথা: কুয়েতের গৃহকর্মী ও কাফালা সিস্টেমের ভেতরের গল্প",
      category: "মানবাধিকার",
      date: "2026-08-22",
      readingTime: "14 মিনিট",
      image: "",
      excerpt: "অ্যাপ আর সোশ্যাল মিডিয়ায় গৃহকর্মী কেনাবেচা, কাফালা সিস্টেম আর আধুনিক দাসত্বের নথিভুক্ত বাস্তবতা নিয়ে একটি মানবাধিকার-কেন্দ্রিক অনুসন্ধানী প্রতিবেদন।",
      url: "kafala.html",
      content: ""
    },
    {
      id: "a15",
      title: "দুবাইয়ের ঝলমলে জীবনের আড়ালে: ইনস্টাগ্রাম, অর্থ আর শোষণের অন্ধকার গল্প",
      category: "জীবন ও মানসিকতা",
      date: "2023-04-22",
      readingTime: "13 মিনিট",
      image: "",
      excerpt: "ইনস্টাগ্রামের ঝলমলে জীবন, দুবাইয়ের বিলাসিতা আর তার আড়ালে থাকা অর্থনৈতিক ও সামাজিক বাস্তবতা—কোথায় সত্য, কোথায় ভাইরাল গল্প?",
      url: "dubai.html",
      content: ""
    },
    {
      id: "a10",
      title: "📚 বাংলাদেশের মাদ্রাসা শিক্ষা: ইতিহাস, বর্তমান সংকট ও আধুনিকায়নের ভাবধারা",
      category: "বাংলাদেশের শিক্ষাব্যবস্থা",
      date: "2025-03-29",
      readingTime: "12–15 মিনিট",
      image: "education-banner.jpg.png",
      excerpt: "বাংলাদেশের মাদ্রাসা শিক্ষার ইতিহাস, বর্তমান বাস্তবতা, কাঠামোগত সীমাবদ্ধতা এবং আধুনিকায়নের সম্ভাবনা নিয়ে একটি গবেষণাধর্মী বিশ্লেষণ।",
      url: "madrasa.html",
      content: ""
    },
    {
      id: "a3",
      title: "99% মানুষের চেয়ে এগিয়ে যেতে চাইলে যে 6টি অভ্যাস আজ থেকেই শুরু করা উচিত",
      category: "Productivity",
      date: "2025-05-29",
      readingTime: "12 মিনিট",
      image: "",
      excerpt: "প্রতিভা গুরুত্বপূর্ণ, কিন্তু ধারাবাহিকতা তার চেয়েও বেশি গুরুত্বপূর্ণ। ছয়টি বাস্তবসম্মত অভ্যাস, যা আপনার জীবনে সত্যিকারের পার্থক্য তৈরি করতে পারে।",
      url: "daily-habits.html",
      content: ""
    },
    {
      id: "a4",
      title: "স্কুল-কলেজে পড়ার সময় যে ১০টি স্কিল শেখা উচিত",
      category: "স্কিল ডেভেলপমেন্ট",
      date: "2025-09-19",
      readingTime: "14 মিনিট",
      image: "",
      excerpt: "ভালো রেজাল্ট আপনাকে একটি চাকরির দরজা পর্যন্ত নিয়ে যেতে পারে, কিন্তু দক্ষতাই আপনাকে জীবনে অনেক দূর এগিয়ে নিয়ে যায় — কমিউনিকেশন থেকে শুরু করে সেলফ ডিসিপ্লিন পর্যন্ত ১০টি জরুরি স্কিল।",
      url: "10-skills.html",
      content: "<p>স্কুল-কলেজ জীবনে যে ১০টি স্কিল রপ্ত করা উচিত তার সম্পূর্ণ গাইড।</p>"
    },
    {
      id: "a5",
      title: "র‍্যাট রেস: যে দৌড়ের কোনো ফিনিশ লাইন নেই",
      category: "জীবন ও মানসিকতা",
      date: "2025-09-23",
      readingTime: "10 মিনিট",
      image: "",
      excerpt: "সফল হয়েও আমরা কেন সুখী নই? একটি লক্ষ্য পূরণ হলেই কেন সামনে চলে আসে আরেকটি — আর কীভাবে থামা যায় এই না-শেষ-হওয়া দৌড়ে।",
      url: "rat-race.html",
      content: ""
    },
    {
      id: "a6",
      title: "Attention Economy: কেন ইনফ্লুয়েন্সারদের যুগে আমরা নিজেদের জীবনকে ব্যর্থ মনে করি?",
      category: "জীবন ও মানসিকতা",
      date: "2025-07-28",
      readingTime: "22 মিনিট",
      image: "",
      excerpt: "মনোযোগই আজকের বিশ্বের সবচেয়ে দামি পণ্য। ইনফ্লুয়েন্সার কালচার, অ্যালগরিদম, Dunning-Kruger Effect আর সোশ্যাল কম্পারিজনের গভীর বিশ্লেষণ — গবেষণা ও সোর্স-সহ।",
      url: "attention-economy.html",
      content: ""
    },
    {
      id: "a8",
      title: "Social Media Honey Trap: অনলাইন যৌন প্রতারণা ও ব্ল্যাকমেইলের নেপথ্য কাহিনি",
      category: "সাইবার নিরাপত্তা",
      date: "2024-01-03",
      readingTime: "13 মিনিট",
      image: "",
      excerpt: "Facebook, IMO, Bigo Live-এ ছড়িয়ে থাকা ভুয়া প্রোফাইল, হানি ট্র্যাপ কৌশল, ব্ল্যাকমেইল আর প্রবাসীদের টার্গেট করার পদ্ধতি নিয়ে একটি অনুসন্ধানী প্রতিবেদন — সাথে নিরাপত্তা টিপস ও যাচাইযোগ্য সোর্স।",
      url: "honeytrap.html",
      content: ""
    },
    {
      id: "a11",
      title: "বর্তমান বিশ্বে মুসলিম সমাজ ও আমাদের আত্মোপলব্ধি",
      category: "জীবন ও মানসিকতা",
      date: "2024-08-26",
      readingTime: "14 মিনিট",
      image: "",
      excerpt: "বিশ্বজুড়ে মুসলিম সমাজের শিক্ষা, পেশা ও মানসিকতার একটি বিশ্লেষণাত্মক পর্যালোচনা — প্রবাসজীবন, জ্ঞানচর্চা এবং বাংলাদেশের অর্থনৈতিক বাস্তবতার আলোকে।",
      url: "muslim-somaj.html",
      content: ""
    },
    {
      id: "a12",
      title: "বিশ্বাস, মূল্য ও ব্যক্তিগত উন্নয়নের 16টি বাস্তব শিক্ষা",
      category: "ব্যবসা ও জীবন",
      date: "2025-07-29",
      readingTime: "11 মিনিট",
      image: "",
      excerpt: "শান্তি নিজের থেকে শুরু হয়, বিক্রির আগে বিক্রি হয় বিশ্বাস — ব্যবসা, ব্র্যান্ডিং আর জীবনের কিছু বাস্তব উপলব্ধি।",
      url: "life-lessons.html",
      content: ""
    },
  ],

  /* ---------------- Projects ---------------- */
  projects: [
    {
      id: "p0",
      title: "WorkTrack",
      icon: "",
      description: "টিমের দৈনিক হাজিরা ও কাজের ঘণ্টা লিখে রাখার ডিজিটাল খাতা — সদস্য যোগ/বাদ দেওয়া, সামারি ও রেজিস্টারসহ।",
      status: "লাইভ",
      url: "attendance.html"
    },
    {
      id: "p1",
      title: "Masum Notes",
      icon: "",
      description: "ব্যক্তিগত নোট রাখার এবং সাজিয়ে রাখার একটি ছোট্ট টুল।",
      status: "চলছে",
      url: "#"
    },
    {
      id: "p3",
      title: "Mystery Game",
      icon: "",
      description: "CICADA 3301 ধাঁচের জটিল ধাঁধা ও বুদ্ধিমত্তার খেলা।",
      status: "লাইভ",
      url: "https://docs.google.com/forms/d/e/1FAIpQLSeUXTUT5i4McPtrl27yQj3L3BYl_wGWjVKEDpnMpLnD8Sn3YQ/viewform"
    },
    {
      id: "p5",
      title: "Personal Finance Tracker",
      subtitle: "ব্যক্তিগত আয়-ব্যয়, মাসিক হিসাব ও পরিবারকে পাঠানো টাকার সম্পূর্ণ হিসাব।",
      icon: "<svg xmlns='http://www.w3.org/2000/svg' width='34' height='34' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' focusable='false' style='display:block;color:var(--teal)'><path d='M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1'/><path d='M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4'/></svg>",
      description: "মালয়েশিয়ায় অর্জিত আয়, নিজের খরচ এবং বাংলাদেশে পরিবারকে পাঠানো টাকার মাসিক ও আজীবনের হিসাব রাখার ব্যক্তিগত অ্যাপ।",
      status: "পরিকল্পনাধীন",
      buttonText: "অ্যাপ দেখুন",
      url: "Finance.html"
    }
  ],

  /* ---------------- Mystery সেকশন ---------------- */
  mystery: {
    title: "⚠️ CICADA 3301 MYSTERY PUZZLE ⚠️",
    notice: "[SYSTEM NOTICE]: একটি অত্যন্ত জটিল ধাঁধা এবং বুদ্ধিমত্তার খেলা আপনার জন্য অপেক্ষা করছে। আপনি কি চ্যালেঞ্জটি নিতে প্রস্তুত?",
    qrImage: "",
    buttonText: "মিশনে প্রবেশ করুন",
    buttonUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeUXTUT5i4McPtrl27yQj3L3BYl_wGWjVKEDpnMpLnD8Sn3YQ/viewform"
  },

  /* ---------------- Contact সেকশন ---------------- */
  contact: {
    phone: "01133192963",
    emails: ["admin@masumcpex.com", "masumcpex@yahoo.com"],
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/share/1HM1rZJg3a/" },
      { name: "Instagram", url: "https://www.instagram.com/masum.171" },
      { name: "TikTok", url: "https://www.tiktok.com/@masum__171" },
      { name: "Telegram", url: "https://t.me/masum171" },
      { name: "Medium", url: "https://medium.com/@masumcpex" },
      { name: "Tumblr", url: "https://www.tumblr.com/masum171" },
      { name: "Blogger", url: "https://masum171.blogspot.com/" },
      { name: "Gmail", url: "mailto:masumcpex@gmail.com" }
    ]
  }
};
