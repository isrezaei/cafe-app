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
  vibes?: [];
  features?: [];
  bestFor?: [];
  mediaImages: [];
  mediaVideos: [];
  hours: [];
  location?: {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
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

    location: {
      name: "همان کافه",
      address:
        "استان تهران، شهر تهران، خیابان انقلاب، بعد از تقاطع ولی‌عصر، خیابان برادران مظفر شمالی، نبش بن‌بست اول",
      latitude: 35.702066668816556,
      longitude: 51.40410436921992,
    },

    mediaImages: {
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
        {
          id: 2,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/%21%40TEHR~1.MP4",
        },
        {
          id: 3,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/AQO01Z0VrfsdYZZHW8qI4YOXOVGZI7khf4GkMd3O-4ktKWG_4RlleGdI3ZpYzAe5RkseuUKGCLGo1RjH2mkzcZDT2Du_U0hJR8hkpQo.mp4",
        },
        {
          id: 4,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/AQPYH6esD8kg1xUVQYxqgYHbUUqDC1NqdJDewpNSktJvWwIujFMnlAh8jF5sZQpUddYeoGX3zMDUvohpfsE-f_ePnzlQEd6Y-6agu4Y.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=6b96162b-d379-44a7-ae3f-e3cd178bbf19%2F20251115%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251115T084659Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=f82b650219cb3e7538d174afd718f9e8db6495827a026cf3044c92736abd9152",
        },
        {
          id: 5,
          url: "https://pedantic-elion-l6oabgj46.storage.c2.liara.space/coffee/haman_coffee/AQPuF8BR_OX2v9mb1f_7Ioz6jb4l412G7MZpoHco66fjlpyKNVUZPO7g7RXPq3sG3w2Njk5BQi8SdCtccy3N1IPZ0-s4VXvfEv8l8AE.mp4",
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
