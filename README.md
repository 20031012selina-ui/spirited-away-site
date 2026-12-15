import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Calendar,
  Clock,
  Film,
  Globe,
  User,
  Sparkles,
  X,
  ExternalLink,
  Menu,
  Monitor,
  Smartphone,
  Info,
  Image as ImageIcon,
  Users,
  Award,
  Star
} from 'lucide-react';

// ==========================================
// 1. 進階 Magic UI 動態元件實作
// ==========================================

/**
 * [Magic UI: Particles]
 * 營造油屋夜空與神靈世界漂浮的微光粒子氛圍
 */
const Particles = ({ count = 28 }) => {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2,
    }))
  ).current;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.8)]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `magic-float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
};

/**
 * [Magic UI: Text Animate]
 * 電影標題逐字由模糊轉為清晰、帶微光浮現
 */
const TextAnimate = ({ text, className = "", delay = 0 }) => {
  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block opacity-0"
          style={{
            animation: `magic-text-reveal 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
            animationDelay: `${delay + index * 0.08}s`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
};

/**
 * [Magic UI: Shimmer Button]
 * 奢華流光高光按鈕，具備玻璃擬態與光束掃過效果
 */
const ShimmerButton = ({ children, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-amber-300/40 bg-gradient-to-r from-rose-700 via-amber-600 to-rose-700 bg-[length:200%_auto] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-white shadow-[0_0_30px_rgba(225,29,72,0.35)] transition-all duration-500 hover:bg-right hover:scale-105 hover:shadow-[0_0_40px_rgba(251,191,36,0.45)] active:scale-95 ${className}`}
    >
      {/* 流動高光 */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </button>
  );
};

/**
 * [Magic UI: Border Beam]
 * 沿著卡片或播放器邊緣流動的金色光束特效
 */
const BorderBeam = ({ className = "" }) => {
  return (
    <div className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}>
      <div
        className="absolute -inset-[100%] animate-magic-spin opacity-60"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0 310deg, #f59e0b 335deg, #f43f5e 350deg, transparent 360deg)',
        }}
      />
      <div className="absolute inset-[1.5px] rounded-[inherit] bg-[#0c0a09]" />
    </div>
  );
};

/**
 * [Magic UI: Magic Card (Spotlight Hover)]
 * 滑鼠移動時在卡片表面產生細膩的琉璃金色聚光燈追蹤效果
 */
const MagicCard = ({ children, className = "" }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-stone-900/50 backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 ${className}`}
    >
      {/* 動態聚光燈光暈 */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(251, 191, 36, 0.14), transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/**
 * [Magic UI: Number Ticker]
 * 進入視窗時數字由 0 平滑跳動至目標數值
 */
const NumberTicker = ({ value, suffix = "", duration = 1500 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setDisplayValue(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
            else setDisplayValue(value);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

/**
 * [Magic UI: Blur Fade]
 * 視窗捲動偵測模糊淡入效果
 */
const BlurFade = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-md translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * [Magic UI: Marquee]
 * 無縫水平滾動跑馬燈
 */
const Marquee = ({ children, pauseOnHover = true }) => {
  return (
    <div className="group relative flex overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 justify-around gap-5 animate-magic-marquee ${
          pauseOnHover ? 'group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]' : ''
        }`}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={`flex shrink-0 justify-around gap-5 animate-magic-marquee ml-5 ${
          pauseOnHover ? 'group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]' : ''
        }`}
      >
        {children}
      </div>
    </div>
  );
};

// ==========================================
// 2. 已查證之電影資料：《神隱少女》
// ==========================================
const MOVIE_DATA = {
  titleZh: "神隱少女",
  titleEn: "SPIRITED AWAY • 千と千尋の神隠し",
  tagline: "曾經發生過的事情不可能忘記，只不過是想不起來而已。",
  synopsis:
    "10歲的少女荻野千尋與父母在搬家途中誤闖神靈異世界，父母因貪吃神明食物而變成豬。為了拯救父母並重返人類世界，千尋在神秘少年白龍的協助下，進入湯婆婆掌管的「油屋」工作，並被奪走名字改名為「千」。在與無臉男、鍋爐爺爺等各路神明相處與歷練中，千尋逐漸找回勇氣、善良與真正的自我。",
  stats: [
    { label: "首映年份", number: 2001, suffix: " 年", desc: "日本影史現象級經典" },
    { label: "完整片長", number: 125, suffix: " 分鐘", desc: "手繪動畫工藝巔峰" },
    { label: "奧斯卡榮譽", number: 75, suffix: " 屆", desc: "最佳動畫長片得主" },
  ],
  highlights: [
    {
      num: "I",
      title: "世界級影展最高榮譽",
      desc: "榮獲第75屆奧斯卡金像獎最佳動畫長片與第52屆柏林影展金熊獎肯定。"
    },
    {
      num: "II",
      title: "東方神話美學世界觀",
      desc: "宮崎駿親手勾勒八百萬神明歇息的「油屋」，融合傳統神道文化與現代成長寓言。"
    },
    {
      num: "III",
      title: "久石讓永恆傳世配樂",
      desc: "〈那個夏天〉與〈永遠常在〉以純粹鋼琴與交響樂章，織就觸動靈魂的記憶旋律。"
    }
  ],
  info: [
    { label: "日本首映日期", value: "2001 年 7 月 20 日", sub: "東寶株式會社發行", icon: Calendar, desktopSpan: "col-span-2" },
    { label: "片長規格", value: "125 分鐘", sub: "杜比數位立體聲", icon: Clock, desktopSpan: "col-span-1" },
    { label: "作品類型", value: "奇幻 / 冒險 / 動畫", sub: "全年齡經典巨作", icon: Film, desktopSpan: "col-span-1" },
    { label: "導演與原著劇本", value: "宮崎駿 (Hayao Miyazaki)", sub: "吉卜力工作室靈魂人物", icon: User, desktopSpan: "col-span-1" },
    { label: "製作國家 / 工作室", value: "日本 / 吉卜力工作室", sub: "Studio Ghibli", icon: Globe, desktopSpan: "col-span-1" },
  ],
  trailerEmbedUrl: "https://www.youtube.com/embed/ByXuk9QqQkk",
  trailerWatchUrl: "https://www.youtube.com/watch?v=ByXuk9QqQkk",
  cast: [
    {
      name: "柊瑠美",
      role: "荻野千尋 / 小千",
      enName: "Chihiro Ogino",
      image: "https://www.ghibli.jp/gallery/chihiro014.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro014.jpg",
        "https://www.ghibli.jp/gallery/chihiro016.jpg",
        "https://www.ghibli.jp/gallery/chihiro005.jpg"
      ],
      quote: "「我絕對不要變成豬！我要救出爸爸媽媽！」",
      desc: "故事的主角，原本是個怕生、容易抱怨的10歲小學四年級生。誤闖神靈世界並被湯婆婆奪走名字改叫「小千」後，她在油屋的工作歷練中展現出善良、堅毅與同理心，不僅救回父母，也找回屬於自己的勇氣。",
      accent: "border-rose-500/40 from-rose-950/60 to-stone-900/90"
    },
    {
      name: "入野自由",
      role: "白龍 (賑早見琥珀主)",
      enName: "Haku / Kohakunushi",
      image: "https://www.ghibli.jp/gallery/chihiro048.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro048.jpg",
        "https://www.ghibli.jp/gallery/chihiro046.jpg",
        "https://www.ghibli.jp/gallery/chihiro013.jpg"
      ],
      quote: "「名字一旦被奪走了，就會找不到回家的路。」",
      desc: "外表是冷靜早熟的12歲少年，本體為一條白鱗青鬃的巨龍。他在油屋擔任湯婆婆的得力助手，暗中處處保護千尋；真實身分其實是因人類填河蓋大樓而失去歸處的「琥珀川」河神。",
      accent: "border-teal-500/40 from-teal-950/60 to-stone-900/90"
    },
    {
      name: "夏木麻里",
      role: "湯婆婆與錢婆婆",
      enName: "Yubaba & Zeniba",
      image: "https://www.ghibli.jp/gallery/chihiro043.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro043.jpg",
        "https://www.ghibli.jp/gallery/chihiro015.jpg",
        "https://www.ghibli.jp/gallery/chihiro044.jpg"
      ],
      quote: "「在這裡不工作的人，就會被我變成動物！」",
      desc: "兩人是外貌幾乎一模一樣的雙胞胎魔女，性格卻是極端對比。掌管油屋的湯婆婆強勢精明、靠奪走員工名字來控制他人；住在郊外的姊姊錢婆婆則溫和慈祥、生活簡樸，象徵回歸純粹與初心。",
      accent: "border-purple-500/40 from-purple-950/60 to-stone-900/90"
    },
    {
      name: "中村彰男",
      role: "無臉男",
      enName: "No-Face (Kaonashi)",
      image: "https://www.ghibli.jp/gallery/chihiro021.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro021.jpg",
        "https://www.ghibli.jp/gallery/chihiro039.jpg",
        "https://www.ghibli.jp/gallery/chihiro041.jpg"
      ],
      quote: "「啊……啊……（渴望被接納的無聲呼喚）」",
      desc: "戴著白色面具、全身漆黑的神秘靈體，沉默寡言且內心極度孤獨。他會反映並放大周遭人的慾望，一度在油屋失控暴食，直到遇見不為黃金所動的小千，最後跟隨錢婆婆在郊外找到平靜的歸宿。",
      accent: "border-amber-500/40 from-amber-950/50 to-stone-900/90"
    },
    {
      name: "菅原文太",
      role: "鍋爐爺爺",
      enName: "Kamaji",
      image: "https://www.ghibli.jp/gallery/chihiro011.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro011.jpg",
        "https://www.ghibli.jp/gallery/chihiro012.jpg",
        "https://www.ghibli.jp/gallery/chihiro037.jpg"
      ],
      quote: "「這是我孫女！快給我好好照顧她！」",
      desc: "掌管油屋底層鍋爐房的主管，擁有能自由伸縮的六條手臂，負責調配澡堂所需的藥草與熱水。他外表嚴肅、講話直率，實際上非常重情義，不僅收留剛進油屋的小千，還在關鍵時刻拿出珍藏的海原電鐵車票助她救回白龍。",
      accent: "border-orange-500/40 from-orange-950/60 to-stone-900/90"
    },
    {
      name: "玉井夕海",
      role: "小玲",
      enName: "Lin",
      image: "https://www.ghibli.jp/gallery/chihiro017.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro017.jpg",
        "https://www.ghibli.jp/gallery/chihiro018.jpg",
        "https://www.ghibli.jp/gallery/chihiro032.jpg"
      ],
      quote: "「既然來到這裡，就好好跟著我學吧！」",
      desc: "油屋的資深女員工，個性爽朗豪邁、典型的「刀子嘴豆腐心」。雖然一開始被迫接下照顧千尋的差事而滿口抱怨，但後來處處教她工作訣竅、替她打抱不平，是千尋在陌生職場裡最溫暖可靠的姊姊。",
      accent: "border-red-500/40 from-red-950/60 to-stone-900/90"
    },
    {
      name: "神木隆之介",
      role: "坊寶寶",
      enName: "Boh",
      image: "https://www.ghibli.jp/gallery/chihiro038.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro038.jpg",
        "https://www.ghibli.jp/gallery/chihiro035.jpg",
        "https://www.ghibli.jp/gallery/chihiro042.jpg"
      ],
      quote: "「不陪我玩的話，我就要哭囉！」",
      desc: "湯婆婆的獨生子，原本是體型比媽媽還龐大、被過度保護在無菌房裡的愛哭巨嬰。被錢婆婆變成圓滾滾的小老鼠（常與湯婆婆的烏鴉隨從一起行動）後，他跟著千尋踏出房間、經歷冒險，逐漸學會獨立與勇敢。",
      accent: "border-pink-500/40 from-pink-950/60 to-stone-900/90"
    },
    {
      name: "林彰太郎",
      role: "河神（腐爛神）",
      enName: "River Spirit",
      image: "https://www.ghibli.jp/gallery/chihiro026.jpg",
      gallery: [
        "https://www.ghibli.jp/gallery/chihiro026.jpg",
        "https://www.ghibli.jp/gallery/chihiro024.jpg",
        "https://www.ghibli.jp/gallery/chihiro025.jpg"
      ],
      quote: "「真是舒暢啊……（留下淨化污穢的苦丸子）」",
      desc: "剛登場時全身覆滿污泥、散發惡臭，被油屋上下誤以為是棘手的「腐爛神」。在小千細心刷洗並拔出卡在身上的腳踏車與人類垃圾後，他恢復成莊嚴慈祥的河神真身，並留下能淨化污穢的「苦丸子」作為謝禮。",
      accent: "border-emerald-500/40 from-emerald-950/60 to-stone-900/90"
    }
  ],
  gallery: [
    {
      id: 1,
      tag: "ACT I • 名字的契約",
      title: "名字的契約與白龍的叮嚀",
      caption: "湯婆婆透過奪走「荻野千尋」的名字只留下「千」字來控制員工；白龍警告她：「名字一旦被奪走了，就會找不到回家的路。」",
      url: "https://www.ghibli.jp/gallery/chihiro015.jpg"
    },
    {
      id: 2,
      tag: "ACT II • 溫柔的安慰",
      title: "含淚吞下白龍的魔法飯糰",
      caption: "對未來感到絕望的千尋，吃下白龍遞給她施了魔法的飯糰，一邊大口吃飯糰、一邊崩潰大哭，象徵接納脆弱並重新獲得勇氣。",
      url: "https://www.ghibli.jp/gallery/chihiro013.jpg"
    },
    {
      id: 3,
      tag: "ACT III • 海上列車",
      title: "海上列車的靜謐時刻",
      caption: "千尋、無臉男與變成小老鼠的坊寶寶搭上單程水上電車，駛向平靜而遼闊的沼底。",
      url: "https://www.ghibli.jp/gallery/chihiro041.jpg"
    },
    {
      id: 4,
      tag: "WORLD • 湯屋夜宴",
      title: "華燈初上的神秘湯屋",
      caption: "每當夜幕降臨，八百萬神明前來泡湯歇息的繁華澡堂「油屋」。",
      url: "https://www.ghibli.jp/gallery/chihiro006.jpg"
    },
    {
      id: 5,
      tag: "CLIMAX • 尋回真名",
      title: "翱翔夜空的白龍真身",
      caption: "當千尋喊出「你的名字是賑早見琥珀主！」時，兩人破除了魔法控制，找回真正的自我。",
      url: "https://www.ghibli.jp/gallery/chihiro046.jpg"
    },
    {
      id: 6,
      tag: "FINALE • 約定歸途",
      title: "繁花盛開的告別小徑",
      caption: "白龍叮囑千尋「絕對不要回頭」的草原歸途，帶著成長後的勇氣重返人類世界。",
      url: "https://www.ghibli.jp/gallery/chihiro049.jpg"
    }
  ]
};

// ==========================================
// 3. 主應用程式（典藏電影質感 + 桌機/手機切換）
// ==========================================
export default function App() {
  const [viewMode, setViewMode] = useState('desktop');
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [activeCharImgIdx, setActiveCharImgIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setViewMode('mobile');
    }
  }, []);

  const isMobileSimulated = viewMode === 'mobile';

  const navLinks = [
    { name: "劇情介紹", href: "#synopsis", icon: Sparkles },
    { name: "作品資訊", href: "#info", icon: Info },
    { name: "官方預告", href: "#trailer", icon: Play },
    { name: "聲優陣容", href: "#cast", icon: Users },
    { name: "劇照藝廊", href: "#gallery", icon: ImageIcon },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060505] text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* 引入優雅的襯線體字型與 Magic UI 動畫 keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@500;700;900&display=swap');

        .font-cinema {
          font-family: 'Noto Serif TC', Georgia, serif;
        }

        @keyframes magic-text-reveal {
          0% { opacity: 0; transform: translateY(22px) scale(0.95); filter: blur(8px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }

        @keyframes magic-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-magic-marquee {
          animation: magic-marquee 32s linear infinite;
        }

        @keyframes magic-float {
          0% { transform: translateY(0px) translateX(0px); }
          100% { transform: translateY(-28px) translateX(12px); }
        }

        @keyframes magic-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-magic-spin {
          animation: magic-spin 8s linear infinite;
        }

        .mobile-frame-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .mobile-frame-scroll::-webkit-scrollbar-thumb {
          background: rgba(251, 191, 36, 0.25);
          border-radius: 9999px;
        }
      `}</style>

      {/* ========================================================
          頂部「桌機 / 手機 裝置切換控制列」
         ======================================================== */}
      <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#090808]/95 px-4 py-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-300">
          <span className="inline-block h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] animate-pulse" />
          <span>響應式預覽：</span>
          <span className="font-semibold text-amber-300">
            {isMobileSimulated ? '手機版 (Mobile 395px)' : '桌機版 (Desktop Full)'}
          </span>
        </div>

        <div className="flex items-center rounded-full border border-white/15 bg-stone-900/90 p-1 shadow-inner">
          <button
            onClick={() => {
              setViewMode('desktop');
              setMobileMenuOpen(false);
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
              !isMobileSimulated
                ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 shadow-md'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>桌機版</span>
          </button>
          <button
            onClick={() => {
              setViewMode('mobile');
              setMobileMenuOpen(false);
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
              isMobileSimulated
                ? 'bg-gradient-to-r from-rose-500 to-amber-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>手機版</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          網站主容器：依據 viewMode 動態切換全幅桌機或擬真手機外框
         ======================================================== */}
      <div className={isMobileSimulated ? 'py-6 px-3 flex justify-center bg-[#040303]' : ''}>
        <div
          className={
            isMobileSimulated
              ? 'relative w-full max-w-[395px] h-[812px] overflow-y-auto overflow-x-hidden rounded-[44px] border-[8px] border-stone-800/90 bg-[#0a0808] shadow-[0_0_80px_rgba(245,158,11,0.15)] mobile-frame-scroll'
              : 'relative w-full bg-[#0a0808] overflow-x-hidden'
          }
        >
          {/* 細膩膠片雜訊質感疊加層 */}
          <div
            className="pointer-events-none fixed inset-0 z-20 opacity-[0.025]"
            style={{
              backgroundImage: `radial-gradient(#ffffff 0.75px, transparent 0.75px)`,
              backgroundSize: '16px 16px',
            }}
          />

          {/* 手機模擬器頂部動態島裝飾 */}
          {isMobileSimulated && (
            <div className="sticky top-0 z-40 flex justify-center bg-[#0a0808]/90 pt-2 pb-1 backdrop-blur-md">
              <div className="h-5 w-28 rounded-full bg-black border border-white/10" />
            </div>
          )}

          {/* 01. Header 導覽列 */}
          <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0a0808]/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
              <a
                href="#top"
                onClick={(e) => scrollToSection(e, '#top')}
                className="flex items-center gap-2.5 text-sm sm:text-base font-bold tracking-[0.2em] text-amber-300"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-400/40 bg-amber-500/10">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                </span>
                <span>GHIBLI ARCHIVE</span>
              </a>

              {/* 桌機版導覽 */}
              {!isMobileSimulated && (
                <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-widest text-stone-300">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="relative py-1 transition-colors hover:text-amber-300 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-amber-400 after:transition-all hover:after:w-full"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              )}

              {/* 手機版漢堡選單按鈕 */}
              <button
                className={`${isMobileSimulated ? 'flex' : 'flex md:hidden'} items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5 text-stone-200 hover:bg-white/10 active:scale-95`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="切換導覽選單"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

            {/* 手機版展開選單 */}
            {mobileMenuOpen && (
              <nav className="border-t border-white/10 bg-[#120f0e]/95 px-5 py-3 space-y-1 backdrop-blur-xl">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-300"
                    >
                      <Icon className="h-4 w-4 text-amber-400" />
                      <span>{link.name}</span>
                    </a>
                  );
                })}
              </nav>
            )}
          </header>

          {/* 02. Hero 主視覺（含 Particles 粒子與 Text Animate） */}
          <section
            id="top"
            className={`relative flex items-center justify-center overflow-hidden ${
              isMobileSimulated ? 'min-h-[580px] py-14 px-5' : 'min-h-[90vh] py-24 px-6'
            }`}
          >
            {/* 背景情境圖與暗色電影級漸層 */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-transform duration-1000"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1600&q=80')`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0808]/80 via-[#0a0808]/55 to-[#0a0808]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#0a0808_95%)]" />

            {/* Magic UI: 金色靈光漂浮微粒 */}
            <Particles count={isMobileSimulated ? 16 : 32} />

            {/* 中央琉璃光暈 */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-amber-500/15 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-4xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.15)]">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span>ACADEMY AWARD WINNER • 2001</span>
              </div>

              <h1
                className={`font-cinema mb-4 font-black tracking-[0.12em] text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-50 to-amber-200/80 drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)] ${
                  isMobileSimulated ? 'text-4xl' : 'text-6xl sm:text-8xl'
                }`}
              >
                <TextAnimate text={MOVIE_DATA.titleZh} />
              </h1>

              <p
                className={`mb-6 font-medium tracking-[0.28em] text-amber-200/70 ${
                  isMobileSimulated ? 'text-[11px]' : 'text-sm sm:text-lg'
                }`}
              >
                {MOVIE_DATA.titleEn}
              </p>

              {/* 細緻金色分隔線 */}
              <div className="mx-auto mb-6 flex items-center justify-center gap-3">
                <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-400/60" />
                <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-400/60" />
              </div>

              <p
                className={`font-cinema mx-auto mb-10 max-w-2xl leading-relaxed text-stone-200/90 ${
                  isMobileSimulated ? 'text-sm px-2' : 'text-lg sm:text-xl'
                }`}
              >
                「{MOVIE_DATA.tagline}」
              </p>

              {/* 雙按鈕行動區 */}
              <div
                className={`flex items-center justify-center gap-4 ${
                  isMobileSimulated ? 'flex-col w-full' : 'flex-col sm:flex-row'
                }`}
              >
                <ShimmerButton
                  onClick={(e) => scrollToSection(e, '#trailer')}
                  className={isMobileSimulated ? 'w-full' : ''}
                >
                  <Play className="h-4 w-4 fill-current" />
                  觀看官方預告片
                </ShimmerButton>
                <a
                  href="#synopsis"
                  onClick={(e) => scrollToSection(e, '#synopsis')}
                  className={`rounded-full border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-medium tracking-wider text-stone-200 backdrop-blur-md transition hover:border-amber-400/40 hover:bg-white/10 text-center ${
                    isMobileSimulated ? 'w-full' : ''
                  }`}
                >
                  探索故事世界
                </a>
              </div>

              {/* Magic UI: Number Ticker 關鍵數據列 */}
              <div
                className={`mt-14 grid border-t border-white/10 pt-8 ${
                  isMobileSimulated ? 'grid-cols-3 gap-2' : 'grid-cols-3 gap-8 max-w-2xl mx-auto'
                }`}
              >
                {MOVIE_DATA.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-[10px] sm:text-xs tracking-widest text-stone-400 mb-1">
                      {stat.label}
                    </div>
                    <div
                      className={`font-cinema font-bold text-amber-300 ${
                        isMobileSimulated ? 'text-lg' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      <NumberTicker value={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1 text-[10px] sm:text-xs text-stone-500">{stat.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 03. Synopsis 劇情介紹（結合 Border Beam 流光邊框） */}
          <section
            id="synopsis"
            className={`mx-auto max-w-5xl ${isMobileSimulated ? 'px-4 py-10' : 'px-6 py-20'}`}
          >
            <BlurFade>
              <div className="relative rounded-3xl p-[1px]">
                {/* Magic UI: 流動金色光束邊框 */}
                <BorderBeam />

                <div
                  className={`relative z-10 rounded-3xl bg-gradient-to-b from-stone-900/90 to-[#0d0b0b]/95 backdrop-blur-xl ${
                    isMobileSimulated ? 'p-6' : 'p-10 sm:p-14'
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                    <span className="h-[1px] w-6 bg-rose-400" />
                    <span>SYNOPSIS / 劇情簡介</span>
                  </div>
                  <h2
                    className={`font-cinema mb-6 font-bold text-white ${
                      isMobileSimulated ? 'text-xl' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    迷失在神明澡堂的成長試煉
                  </h2>
                  <p
                    className={`mb-9 text-stone-300/95 ${
                      isMobileSimulated ? 'text-sm leading-7' : 'text-base sm:text-lg leading-9'
                    }`}
                  >
                    {MOVIE_DATA.synopsis}
                  </p>

                  <div className="border-t border-white/10 pt-7">
                    <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-amber-300">
                      作品核心亮點
                    </h3>
                    <div
                      className={`grid gap-4 ${
                        isMobileSimulated ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {MOVIE_DATA.highlights.map((item, idx) => (
                        <MagicCard key={idx} className="p-5">
                          <span className="font-cinema mb-2 inline-block text-lg font-bold text-amber-400">
                            {item.num}.
                          </span>
                          <h4 className="mb-1.5 text-sm font-bold text-stone-100">{item.title}</h4>
                          <p className="text-xs leading-relaxed text-stone-400">{item.desc}</p>
                        </MagicCard>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </BlurFade>
          </section>

          {/* 04. Movie Info 作品資訊 (Magic UI: Bento Grid + Magic Card Spotlight) */}
          <section
            id="info"
            className={`mx-auto max-w-5xl ${isMobileSimulated ? 'px-4 py-10' : 'px-6 py-16'}`}
          >
            <BlurFade>
              <div className="mb-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
                  <span className="h-[1px] w-6 bg-amber-400" />
                  <span>MOVIE ARCHIVE / 作品檔案</span>
                </div>
                <h2
                  className={`font-cinema mt-2 font-bold text-white ${
                    isMobileSimulated ? 'text-xl' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  基本與上映資訊
                </h2>
              </div>

              <div
                className={`grid gap-4 ${
                  isMobileSimulated ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
                }`}
              >
                {MOVIE_DATA.info.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <MagicCard
                      key={index}
                      className={`p-6 ${isMobileSimulated ? 'col-span-1' : `md:${item.desktopSpan}`}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="mb-4 inline-flex rounded-xl border border-amber-400/20 bg-amber-500/10 p-3 text-amber-300">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <span className="text-[10px] font-mono tracking-widest text-stone-600">
                          0{index + 1}
                        </span>
                      </div>
                      <div className="text-xs font-medium tracking-wider text-stone-400">
                        {item.label}
                      </div>
                      <div className="mt-1 text-lg sm:text-xl font-bold text-stone-100">
                        {item.value}
                      </div>
                      <div className="mt-1.5 text-xs text-stone-500">{item.sub}</div>
                    </MagicCard>
                  );
                })}
              </div>
            </BlurFade>
          </section>

          {/* 05. Trailer 預告片（影院級流光外框） */}
          <section
            id="trailer"
            className={`mx-auto max-w-5xl ${isMobileSimulated ? 'px-4 py-10' : 'px-6 py-16'}`}
          >
            <BlurFade>
              <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                    <span className="h-[1px] w-6 bg-rose-400" />
                    <span>OFFICIAL TRAILER / 預告片</span>
                  </div>
                  <h2
                    className={`font-cinema mt-2 font-bold text-white ${
                      isMobileSimulated ? 'text-xl' : 'text-3xl sm:text-4xl'
                    }`}
                  >
                    重返奇幻異世界
                  </h2>
                </div>
                <a
                  href={MOVIE_DATA.trailerWatchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-stone-300 hover:border-amber-400/40 hover:text-amber-300 transition"
                >
                  於 YouTube 開啟原片 <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="relative rounded-3xl p-[1.5px] shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
                <BorderBeam />
                <div className="relative z-10 aspect-video w-full overflow-hidden rounded-[22px] bg-stone-950">
                  <iframe
                    className="h-full w-full"
                    src={MOVIE_DATA.trailerEmbedUrl}
                    title="神隱少女官方預告片"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </BlurFade>
          </section>

          {/* 06. Cast 聲優與角色介紹 (Magic UI: Marquee 跑馬燈 + 玻璃擬態卡片) */}
          <section id="cast" className={isMobileSimulated ? 'py-10' : 'py-20'}>
            <div className={`mx-auto max-w-5xl mb-7 ${isMobileSimulated ? 'px-4' : 'px-6'}`}>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
                <span className="h-[1px] w-6 bg-amber-400" />
                <span>VOICE CAST / 主要聲優陣容</span>
              </div>
              <h2
                className={`font-cinema mt-2 font-bold text-white ${
                  isMobileSimulated ? 'text-xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                賦予角色靈魂的聲音
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-400">
                {isMobileSimulated ? '按住卡片可暫停輪播檢視細節' : '滑鼠懸停於卡片上可暫停輪播閱讀'}
              </p>
            </div>

            <Marquee pauseOnHover={true}>
              {MOVIE_DATA.cast.map((actor, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedCharacter(actor);
                    setActiveCharImgIdx(0);
                  }}
                  className={`group/card cursor-pointer shrink-0 overflow-hidden rounded-2xl border bg-gradient-to-br backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(251,191,36,0.18)] ${
                    actor.accent
                  } ${isMobileSimulated ? 'w-[280px]' : 'w-80'}`}
                >
                  {/* 角色專屬視覺圖片區 */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={actor.image}
                      alt={actor.role}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = `https://placehold.co/600x400/1c1917/fbbf24?text=${encodeURIComponent(actor.role)}`;
                      }}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/card:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/25 to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full border border-amber-400/30 bg-black/65 px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-300 backdrop-blur-md">
                      {actor.role}
                    </span>
                    <span className="absolute bottom-2.5 right-3 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-stone-200 backdrop-blur-md opacity-0 transition-opacity duration-300 group-hover/card:opacity-100">
                      點擊查看角色劇照
                    </span>
                  </div>

                  {/* 角色與聲優文字介紹 */}
                  <div className={isMobileSimulated ? 'p-4' : 'p-6'}>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-cinema text-xl font-bold text-white">
                        {actor.name}
                      </h3>
                      <span className="text-[11px] font-medium tracking-wider text-amber-200/60">
                        {actor.enName}
                      </span>
                    </div>
                    <p className="mb-2.5 text-xs italic text-amber-300/80 line-clamp-1">
                      {actor.quote}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-300/90 line-clamp-3">
                      {actor.desc}
                    </p>
                  </div>
                </div>
              ))}
            </Marquee>
          </section>

          {/* 07. Gallery 劇照藝廊 (Magic UI: Blur Fade + 典藏畫框質感) */}
          <section
            id="gallery"
            className={`mx-auto max-w-5xl ${isMobileSimulated ? 'px-4 py-10' : 'px-6 py-16'}`}
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
                <span className="h-[1px] w-6 bg-rose-400" />
                <span>VISUAL GALLERY / 場景意象藝廊</span>
              </div>
              <h2
                className={`font-cinema mt-2 font-bold text-white ${
                  isMobileSimulated ? 'text-xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                神隱世界的經典畫面意象
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-400">
                點擊任一張劇照可開啟高畫質典藏檢視
              </p>
            </div>

            <div
              className={`grid gap-5 sm:gap-6 ${
                isMobileSimulated ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
              }`}
            >
              {MOVIE_DATA.gallery.map((photo, idx) => (
                <BlurFade key={photo.id} delay={idx * 0.07}>
                  <button
                    onClick={() => setSelectedImage(photo)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-stone-900/60 text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/50 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = `https://placehold.co/800x600/1c1917/fbbf24?text=${encodeURIComponent(photo.title)}`;
                        }}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-70" />
                      <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-amber-300 backdrop-blur-md">
                        {photo.tag}
                      </span>
                    </div>
                    <div className="p-4.5 p-4">
                      <h3 className="font-cinema text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                        {photo.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-stone-400">{photo.caption}</p>
                    </div>
                  </button>
                </BlurFade>
              ))}
            </div>
          </section>

          {/* 08. Footer 頁尾與素材來源宣告 */}
          <footer className="mt-16 border-t border-white/10 bg-[#060505] py-12 px-5 text-center text-stone-400">
            <div className="mx-auto max-w-5xl space-y-3">
              <div className="flex items-center justify-center gap-2 text-amber-300/80">
                <Sparkles className="h-4 w-4" />
                <span className="font-cinema text-sm font-bold tracking-widest">
                  《神隱少女》SPIRITED AWAY
                </span>
              </div>
              <p className="text-[11px] sm:text-xs leading-relaxed text-stone-500">
                作品資料參考：吉卜力工作室 (Studio Ghibli) 官方公開資訊與維基百科條目。
                <br />
                預告片來源：YouTube 官方預告片嵌入；劇照圖源：吉卜力工作室（Studio Ghibli）官方公開劇照庫（僅供學術作業展示使用）。
              </p>
              <p className="pt-2 text-[11px] tracking-wider text-stone-600">
                Designed with React, Tailwind CSS & Magic UI Motion Effects
              </p>
            </div>
          </footer>
        </div>
      </div>

      {/* 圖片放大檢視 Modal (Lightbox) */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-2xl w-full overflow-hidden rounded-3xl border border-amber-400/30 bg-stone-950 shadow-[0_0_60px_rgba(251,191,36,0.15)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3.5 right-3.5 z-10 rounded-full border border-white/15 bg-black/70 p-2.5 text-white hover:bg-rose-600 transition"
              aria-label="關閉預覽"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="max-h-[65vh] w-full object-cover"
            />
            <div className="p-6">
              <div className="text-[11px] font-semibold tracking-widest text-amber-400 mb-1">
                {selectedImage.tag}
              </div>
              <h3 className="font-cinema text-xl sm:text-2xl font-bold text-white">
                {selectedImage.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">
                {selectedImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 角色詳細小卡 Modal */}
      {selectedCharacter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setSelectedCharacter(null)}
        >
          <div
            className="relative max-w-lg w-full overflow-hidden rounded-3xl border border-amber-400/40 bg-stone-950 shadow-[0_0_60px_rgba(251,191,36,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCharacter(null)}
              className="absolute top-3.5 right-3.5 z-10 rounded-full border border-white/15 bg-black/70 p-2.5 text-white hover:bg-rose-600 transition"
              aria-label="關閉角色小卡"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-64 w-full bg-stone-900">
              <img
                src={selectedCharacter.gallery?.[activeCharImgIdx] || selectedCharacter.image}
                alt={selectedCharacter.role}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = `https://placehold.co/600x400/1c1917/fbbf24?text=${encodeURIComponent(selectedCharacter.role)}`;
                }}
                className="h-full w-full object-cover object-top transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 mb-2">
                  {selectedCharacter.role}
                </span>
                <h3 className="font-cinema text-2xl sm:text-3xl font-bold text-white">
                  {selectedCharacter.name}
                  <span className="ml-2 text-sm font-normal text-stone-400">
                    ({selectedCharacter.enName})
                  </span>
                </h3>
              </div>
            </div>

            {/* 角色多張劇照縮圖切換列 */}
            {selectedCharacter.gallery && selectedCharacter.gallery.length > 1 && (
              <div className="flex items-center gap-2.5 px-6 pt-4">
                {selectedCharacter.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveCharImgIdx(idx)}
                    className={`relative h-14 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                      activeCharImgIdx === idx
                        ? 'border-amber-400 scale-105 shadow-[0_0_12px_rgba(251,191,36,0.4)]'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${selectedCharacter.role} 劇照 ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 pt-4 space-y-4">
              <div className="rounded-2xl border border-amber-400/20 bg-amber-500/5 p-3.5">
                <p className="font-cinema text-sm italic text-amber-200">
                  {selectedCharacter.quote}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-stone-300">
                {selectedCharacter.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}