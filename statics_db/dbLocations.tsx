export type Cafe = {
  id: number;
  name: {
    fa: string;
    en: string;
  };
  logo: string;
  images: string;
  advertising?: string;
  neighborhoods?: string;
  vibes?: any[];
  features?: any[];
  bestFor?: any[];
  media?: {
    images: [];
    video: [];
  };
};

export type Locations = {
  id?: number;
  advertising?: string;
  count?: number;
  neighborhoods?: {
    fa: string;
    en: string;
  };
  cafes?: Cafe[];
  isAd?: boolean;
};

export const dbLocations: Locations[] = [
  {
    id: 1,
    count: 45,
    neighborhoods: {
      fa: "انقلاب",
      en: "enghelab",
    },
    cafes: [
      {
        id: 1,
        name: {
          fa: "وی کافه",
          en: "V-coffee",
        },
        logo: "/Enghelab/VCaffee/logo.jpg",
        images: "/Enghelab/VCaffee/1.jpg",
      },
      {
        id: 2,
        name: {
          fa: "همان کافه",
          en: "Haman Cafe",
        },
        logo: "/Enghelab/HamanCafe/logo.jpg",
        images: "/Enghelab/HamanCafe/1.jpg",
      },
      {
        id: 3,
        name: {
          fa: "کافه آشپزخانه نعلبکی",
          en: "Nalbakie",
        },
        logo: "/Enghelab/Nalbakie/logo.jpg",
        images: "/Enghelab/Nalbakie/1.jpg",
      },
      {
        id: 4,
        name: {
          fa: "کافه اتاق",
          en: "Cafe Otagh",
        },
        logo: "/Enghelab/CafeOtagh/logo.jpg",
        images: "/Enghelab/CafeOtagh/2.jpg",
      },
      {
        id: 5,
        name: {
          fa: "کافه عمارت حنا",
          en: "Cafe Otagh",
        },
        logo: "/Enghelab/Emarate_Hana/logo.jpg",
        images: "/Enghelab/Emarate_Hana/1.heic",
      },
    ],
  },
  {
    id: 1.5,
    isAd: true,
    advertising: "pos-article-display-card-111793",
  },
  {
    id: 2,
    count: 45,
    neighborhoods: {
      fa: "سنایی",
      en: "Snaei Street",
    },
    cafes: [],
  },
  {
    id: 3,
    isAd: true,
    advertising: "pos-article-display-card-111742",
  },
  {
    id: 4,
    count: 15,
    neighborhoods: {
      fa: "کریم خان",
      en: "Karimkhan Street",
    },
    cafes: [],
  },
  {
    id: 5,
    isAd: true,
    advertising: "pos-article-display-card-111953",
  },
  {
    id: 6,
    count: 45,
    neighborhoods: {
      fa: "ایرانشهر",
      en: "Iranshahr Street",
    },
    cafes: [],
  },
  {
    id: 7,
    isAd: true,
    advertising: "pos-article-display-card-111952",
  },
  {
    id: 8,
    count: 45,
    neighborhoods: {
      fa: "شهرک غرب",
      en: "Shahrak Gharb",
    },
    cafes: [],
  },
];

export const dbCafes: Cafe[] = [
  {
    id: 1,
    name: {
      fa: "وی کافه",
      en: "V-coffee",
    },
    logo: "/Enghelab/VCaffee/logo.jpg",
    images: "/Enghelab/VCaffee/1.jpg",
    neighborhoods: "enghelab",
  },
  {
    id: 2,
    name: {
      fa: "همان کافه",
      en: "Haman Cafe",
    },
    logo: "/Enghelab/HamanCafe/logo.jpg",
    images: "/Enghelab/HamanCafe/1.jpg",
    neighborhoods: "enghelab",
    vibes: [
      { name: "وینتیج", icon: "GiVintageRobot", isActive: false },
      { name: "کــوزی", icon: "FaCouch", isActive: true },
      { name: "خیابونی", icon: "GiModernCity", isActive: true },
      { name: "مینیمال", icon: "FaHome", isActive: true }, // عکس‌ها فضای ساده، تم روشن دارند
      { name: "Fancy", icon: "FaHeart", isActive: false },
      { name: "آرت گالری", icon: "FaPaintBrush", isActive: false },
      { name: "دانشجویی", icon: "FaGraduationCap", isActive: true },
    ],

    features: [
      { name: "WC", icon: "MdOutlineWc", isActive: true },
      { name: "Welcome Tea", icon: "FaMugHot", isActive: false }, // عکس‌ها نوشیدنی‌های ویژه نشان می‌دهند
      { name: "Wifi", icon: "FaWifi", isActive: true }, // فضای دانشجویی + مطالعه => احتمال زیاد وای‌فای موجود است
      { name: "Social Table", icon: "FaUserFriends", isActive: true }, // عکس‌ها گروهی دیده شده‌اند
      { name: "Puzzle & Game", icon: "FaGamepad", isActive: false },
      { name: "Book Café", icon: "FaBookOpen", isActive: true }, // فضای مطالعه و دانشجویی دیده شده
      { name: "پت فرندلی", icon: "FaDog", isActive: false },
      { name: "روف تاپ", icon: "MdRoofing", isActive: false },
      { name: "Live Music", icon: "FaMusic", isActive: false },
    ],

    bestFor: [
      { name: "تنهایی", icon: "FaCoffee", isActive: true },
      { name: "کار و مطالعه", icon: "FaLaptop", isActive: true },
      { name: "عکاسی", icon: "FaCameraRetro", isActive: true }, // عکس‌ها اینستاگرام نشان می‌دهند فضا برای عکس گرفتن دارد
      { name: "قرار کاری", icon: "FaUserTie", isActive: true },
      { name: "Making Love", icon: "GiLoveMystery", isActive: false },
    ],

    hours: [
      { day: "شنبه", open: "06:30", close: "23:00" },
      { day: "یکشنبه", open: "06:30", close: "23:00" },
      { day: "دوشنبه", open: "06:30", close: "23:00" },
      { day: "سه‌شنبه", open: "06:30", close: "23:00" },
      { day: "چهارشنبه", open: "06:30", close: "23:00" },
      { day: "پنجشنبه", open: "06:30", close: "23:00" },
      { day: "جمعه", open: "07:00", close: "22:00" },
    ],

    media: {
      images: [
        {
          id: 1,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/1.jpg",
        },
        {
          id: 2,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/2.jpg",
        },
        {
          id: 3,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/3.jpg",
        },
        {
          id: 4,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/4.jpg",
        },
        {
          id: 5,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/5.jpg",
        },
      ],
      videos: [
        {
          id: 1,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/6.mp4",
        },
      ],
    },
  },

  {
    id: 3,
    name: {
      fa: "کافه آشپزخانه نعلبکی",
      en: "Nalbakie",
    },
    logo: "/Enghelab/Nalbakie/logo.jpg",
    images: "/Enghelab/Nalbakie/1.jpg",
    neighborhoods: "enghelab",
    advertising: "pos-article-display-111792",
  },
  {
    id: 4,
    name: {
      fa: "کافه اتاق",
      en: "Cafe Otagh",
    },
    logo: "/Enghelab/CafeOtagh/logo.jpg",
    images: "/Enghelab/CafeOtagh/2.jpg",
    neighborhoods: "enghelab",
    advertising: "pos-article-display-111915",
  },
  {
    id: 5,
    name: {
      fa: "کافه عمارت حنا",
      en: "Emarate Hana",
    },
    logo: "/Enghelab/Emarate_Hana/logo.jpg",
    images: "/Enghelab/Emarate_Hana/1.heic",
    neighborhoods: "enghelab",
    advertising: "pos-article-display-111743",
  },
];
