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
      type="button"
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-amber-300/40 bg-gradient-to-r from-rose-700 via-amber-600 to-rose-700 bg-[length:200%_auto] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide text-white shadow-[0_0_30px_rgba(225,29,72,0.35)] transition-all duration-500 hover:bg-right hover:scale-105 hover:shadow-[0_0_40px_rgba(251,191,36,0.45)] active:scale-95 ${className}`}
    >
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
const MagicCard = ({ children, className = "", onClick }) => {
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
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-stone-900/50 backdrop-blur-md transition-all duration-300 hover:border-amber-400/40 ${className}`}
    >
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
          <span className="font-semibold text-amber
