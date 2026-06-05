export type DemoCategory =
  | "all"
  | "new"
  | "popular"
  | "portfolio"
  | "photography"
  | "agency"
  | "architecture"
  | "business"
  | "freelancer"
  | "one-page"
  | "shop";

export interface Demo {
  id: string;
  title: string;
  categories: DemoCategory[];
  image: string;
  isNew?: boolean;
}

export const navLinks = [
  { label: "Demos", href: "#demos" },
  { label: "Page Builder", href: "#tatsu" },
  { label: "Features", href: "#features" },
  { label: "Reviews", href: "#reviews" },
  { label: "Showcase", href: "#showcase" },
];

export const filterCategories: { id: DemoCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "new", label: "New" },
  { id: "popular", label: "Popular" },
  { id: "portfolio", label: "Portfolio" },
  { id: "photography", label: "Photography" },
  { id: "agency", label: "Agency" },
  { id: "architecture", label: "Architecture" },
  { id: "business", label: "Business" },
  { id: "freelancer", label: "Freelancer" },
  { id: "one-page", label: "One Page" },
  { id: "shop", label: "Shop" },
];

export const demos: Demo[] = [
  {
    id: "v61",
    title: "v61 Oshine Bright Agency",
    categories: ["all", "new", "agency"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    isNew: true,
  },
  {
    id: "v29",
    title: "v29 – Minimal Portfolio",
    categories: ["all", "popular", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
  },
  {
    id: "v22",
    title: "v22 – Fullscreen Photography",
    categories: ["all", "photography"],
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
  },
  {
    id: "v44",
    title: "V44 – Modern Creative Agency",
    categories: ["all", "new", "agency"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    isNew: true,
  },
  {
    id: "v17",
    title: "v17 – New Photography",
    categories: ["all", "photography"],
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
  },
  {
    id: "v21",
    title: "v21 – Designer Portfolio",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
  {
    id: "v50",
    title: "v50 – Carousel Portfolio",
    categories: ["all", "popular", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
  },
  {
    id: "v20",
    title: "v20 – Video Agency",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
  },
  {
    id: "v49",
    title: "v49 – Split Screen Portfolio",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    id: "v48",
    title: "v48 – Modern Photography",
    categories: ["all", "photography"],
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
  },
  {
    id: "v23",
    title: "V23 – Modern Business",
    categories: ["all", "business"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: "v33",
    title: "v33 – Web Design Agency",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
  {
    id: "v35",
    title: "v35 – Interior Design Studio",
    categories: ["all", "architecture"],
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    id: "v43",
    title: "v43 – Modern Landing",
    categories: ["all", "one-page"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: "v45",
    title: "v45 – Film Studio / Videographer",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
  },
  {
    id: "v38",
    title: "V38 – Vibrant Portfolio",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: "v47",
    title: "v47 – Modern Agency",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
  },
  {
    id: "v41",
    title: "v41 – Model Agency",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
  },
  {
    id: "v36",
    title: "v36 – Product Design",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
  },
  {
    id: "v7",
    title: "V7 – Dark Photography",
    categories: ["all", "photography"],
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
  },
  {
    id: "v28",
    title: "v28 – Dark Portfolio",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
  },
  {
    id: "v8",
    title: "V8 – Digital Agency",
    categories: ["all", "agency", "popular"],
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  },
  {
    id: "v32",
    title: "v32 – Coworking Space",
    categories: ["all", "business"],
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
  },
  {
    id: "v51",
    title: "v51 – Modern Coworking Space",
    categories: ["all", "business", "new"],
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
    isNew: true,
  },
  {
    id: "v39",
    title: "V39 – Wedding Photography",
    categories: ["all", "photography"],
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    id: "v40",
    title: "v40 – Cafe / Bistro",
    categories: ["all", "shop", "business"],
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
  },
  {
    id: "v42",
    title: "v42 – Salon / Barber Shop",
    categories: ["all", "business"],
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=80",
  },
  {
    id: "v3",
    title: "V3 – Modern Portfolio",
    categories: ["all", "portfolio", "popular"],
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
  },
  {
    id: "v25",
    title: "V25 – Creative Agency",
    categories: ["all", "agency", "popular"],
    image:
      "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80",
  },
  {
    id: "v14",
    title: "V14 – Single Page",
    categories: ["all", "one-page"],
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
  },
  {
    id: "v27",
    title: "v27 – Apartment/ Villa",
    categories: ["all", "architecture"],
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: "v19",
    title: "v19 – Digital Agency",
    categories: ["all", "agency"],
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
  },
  {
    id: "v34",
    title: "v34 – Gym / Fitness",
    categories: ["all", "business"],
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
  },
  {
    id: "v13",
    title: "V13 – Full Screen Sections",
    categories: ["all", "one-page"],
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
  },
  {
    id: "v5",
    title: "V5 – Boxed Minimal",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
  },
  {
    id: "v10",
    title: "V10 – Dual Carousel",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&q=80",
  },
  {
    id: "v15",
    title: "V15 – Scroll Parallax Portfolio",
    categories: ["all", "portfolio"],
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  },
  {
    id: "v16",
    title: "V16 – App Landing Page",
    categories: ["all", "one-page"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  },
  {
    id: "v52",
    title: "V52 – Writer / Author",
    categories: ["all", "freelancer"],
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
  },
];

export const tatsuFeatures = [
  {
    title: "Live Text Editor",
    description:
      "Format your text, change alignment & colors, edit typography settings like font size, line height, etc all using a nifty little floating editor.",
    icon: "type",
  },
  {
    title: "50+ Styling Modules",
    description:
      "Oshine comes with 50+ shortcode styling modules which are easily customizable via Tatsu and unlike other page builders, see instant results as you edit.",
    icon: "layers",
  },
  {
    title: "Keyboard Shortcuts",
    description:
      "Tatsu comes with time saving keyboard shortcuts to perform various repetitive actions like save, cut, copy, paste, delete, duplicate, undo & redo.",
    icon: "keyboard",
  },
];

export const moreFeatures = [
  {
    title: "6 Blog Styles",
    description:
      "Choose between masonry, medium or large thumbnail layouts and play with title & meta variations to arrive at the best way to present your blog.",
    icon: "book-open",
  },
  {
    title: "One Page Website",
    description:
      "Oshine & Tatsu make it so easy to create a single page website where each menu link scrolls to a different section within the same page.",
    icon: "file-text",
  },
  {
    title: "One Click Import",
    description:
      "Oshine comes with a truly one click import feature to help you get started with the theme instantly. You can mix and match layouts and pages.",
    icon: "download",
  },
  {
    title: "Video Backgrounds",
    description:
      "If a picture is worth a 1000 words, then what about a video? Communicate to your visitors quickly and efficiently using subtle background videos.",
    icon: "video",
  },
  {
    title: "Parallax & Full Screen Sections",
    description:
      "Easily add parallax sections to enhance the visual appeal or create full screen parallax sections to build stunning web pages.",
    icon: "maximize",
  },
  {
    title: "Superior Performance",
    description:
      "Javascript plugins are loaded in parallel and if & only required by your site, leading to superior performance and is great for SEO.",
    icon: "zap",
  },
];

export const andMoreFeatures = [
  "Sticky Header",
  "Transparent Header",
  "Semi Transparent Header",
  "Mega Menu",
  "Full Screen Sections",
  "Secondary Right Sliding Menu",
  "Unlimited Sidebars",
  "Child Theme Support",
  "Comprehensive Knowledgebase",
  "600+ Google Fonts",
  "800+ Font Icons",
  "Mobile Visibility Controls",
  "Instagram & Flickr Galleries",
  "Black & White Hover Effects",
  "Internationalized & Localization Ready",
  "Seo friendly Clean Code",
  "3 / 4 Footer Column Layout",
  "4 Menu Locations",
  "Column Parallax",
  "Dozen+ CSS animations",
  "Adaptive Image sizes",
  "Constant Updates",
  "Developer Friendly",
  "Tested with a number of popular plugins",
];

export const testimonials = [
  {
    name: "Matt",
    quote:
      "Great theme and efficient support! So much choice for design layout and functionality backed up with very knowledgable support staff.",
  },
  {
    name: "Noruyo",
    quote:
      "I love how flexible this theme is. It has helped me get from a basic WordPress site to an elevated and premium look for my business site. Thanks, BE!",
  },
  {
    name: "Amarkina",
    quote:
      "I would like to say that I found the oshin theme really easy to manipulate, you can make a lot of beautiful things even if you don't know how to code! It is really intuitive.",
  },
  {
    name: "Tarvardian",
    quote:
      "This Oshine WordPress theme is insanely flexible and amazingly easy to use. On top of a great tool is even better customer support.",
  },
  {
    name: "Superfein Creative Studio",
    quote:
      "This is a truly spectacular theme! The custom page builder is definitely one of the most intuitive and user-friendly page builders I've ever used.",
  },
  {
    name: "Rylam",
    quote:
      "Would give these guys 6 stars if I could, theme is flexible and once I figured out how the visual editor works is super easy to use.",
  },
];

export const showcaseSites = [
  {
    title: "v61 Oshine Bright Agency",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
  },
  {
    title: "V25 – Creative Agency",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
  },
  {
    title: "v22 – Fullscreen Photography",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=80",
  },
];
