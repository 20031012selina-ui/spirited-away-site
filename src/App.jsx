import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Monitor,
  Smartphone,
  Film,
  Users,
  Images,
  Info,
  Play,
  X,
  ChevronRight,
  Compass,
  Heart,
  Star,
} from "lucide-react";

const CHARACTERS = [
  {
    id: "chihiro",
    name: "荻野千尋（Chihiro）",
    role: "在油屋中成長的勇敢少女",
    tag: "主角",
    accent: "from-rose-400/30 to-amber-300/20",
    border: "border-rose-300/40",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
    quote: "「我不能忘記自己的名字。」",
    description:
      "原本有些任性怕生的十歲女孩，在誤入神靈世界與父母變成豬之後，為了救出雙親而在湯婆婆的油屋工作，逐漸學會堅強、責任與善良。",
  },
  {
    id: "haku",
    name: "白龍（Haku / 賑早見琥珀主）",
    role: "油屋少年與琥珀川神明",
    tag: "守護者",
    accent: "from-emerald-400/30 to-teal-300/20",
    border: "border-emerald-300/40",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    quote: "「只要記住自己的名字，就一定找得到回家的路。」",
    description:
      "表面上是湯婆婆冷靜能幹的弟子，實則是過去流經此地、卻因河川遭填平而失去歸處的琥珀川河神。他多次在暗中指引並保護千尋。",
  },
  {
    id: "yubaba-zeniba",
    name: "湯婆婆＆錢婆婆（Yubaba & Zeniba）",
    role: "油屋支配者與溫柔雙生姊妹",
    tag: "雙生魔女",
    accent: "from-fuchsia-400/30 to-purple-300/20",
    border: "border-fuchsia-300/40",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    quote: "「契約一旦成立，就不能隨意反悔。」",
    description:
      "湯婆婆經營油屋、擅長奪走他人名字加以控制；錢婆婆雖然外表相似，卻住在沼澤小屋裡親手織布、製作髮圈，性格溫暖而率直。",
  },
  {
    id: "no-face",
    name: "無臉男（No-Face / カオナシ）",
    role: "渴望陪伴的透明靈魂",
    tag: "神靈",
    accent: "from-slate-300/30 to-indigo-300/20",
    border: "border-slate-300/40",
    image:
      "https://images.unsplash.com/photo-1500964757637-c85e8a162699?auto=format&fit=crop&w=800&q=80",
    quote: "「啊……啊……」",
    description:
      "戴著白色面具的神秘神靈，原本安靜孤獨，在油屋吸收周遭的貪婪後一度失控暴食；唯有千尋不求回報的善意，讓他找回平靜並隨錢婆婆同行。",
  },
  {
    id: "kamaji",
    name: "鍋爐爺爺（Kamaji）",
    role: "掌管鍋爐與藥材的六手長者",
    tag: "幕後助力",
    accent: "from-amber-400/30 to-orange-300/20",
    border: "border-amber-300/40",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
    quote: "「這世上只有愛，才是最強的魔法。」",
    description:
      "在油屋底層日夜照料鍋爐運作與煤灰精靈，看似嘴硬挑剔，其實比誰都關心千尋與白龍，並提供車票協助千尋前往錢婆婆處。",
  },
  {
    id: "lin",
    name: "小玲（Lin）",
    role: "油屋直爽熱心的前輩",
    tag: "夥伴",
    accent: "from-sky-400/30 to-cyan-300/20",
    border: "border-sky-300/40",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    quote: "「走吧，我帶你去見鍋爐爺爺！」",
    description:
      "負責照顧千尋起居與工作的前輩，說話爽快、講義氣，在千尋剛踏入油屋最無助的時候給予實質幫助與陪伴。",
  },
  {
    id: "boh",
    name: "坊（Boh）",
    role: "湯婆婆被寵壞的巨型寶寶",
    tag: "同行者",
    accent: "from-pink-400/30 to-rose-300/20",
    border: "border-pink-300/40",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    quote: "「不陪我玩我就哭給你看！」",
    description:
      "湯婆婆極為疼愛的巨嬰，被錢婆婆變成小老鼠後與「小鳥（錢婆婆分身）」、無臉男一起陪千尋踏上旅程，也在冒險中學會獨立。",
  },
  {
    id: "river-spirit",
    name: "河神（River Spirit / 腐爛神）",
    role: "洗淨塵埃後重現光輝的水神",
    tag: "經典橋段",
    accent: "from-cyan-400/30 to-blue-300/20",
    border: "border-cyan-300/40",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    quote: "「哦——！！！」",
    description:
      "初登場時全身汙泥與異物、被誤認為「腐爛神」，在千尋細心拔除體內木刺與垃圾後恢復原本潔淨高貴的河神樣貌，並留下苦丸子作為謝禮。",
  },
];

const GALLERY_ITEMS = [
  {
    id: "g1",
    title: "黃昏神隱小鎮",
    caption: "天色漸暗、燈籠亮起的奇幻街道入口",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g2",
    title: "油屋夜燈與橋樑",
    caption: "木造建築倒映在水面上，充滿神靈氣息",
    image:
      "https://images.unsplash.com/photo-1500964757637-c85e8a162699?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g3",
    title: "海上鐵道之旅",
    caption: "行駛在澄澈水面上的列車，象徵成長與前行",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g4",
    title: "山谷與靈氣森林",
    caption: "自然與神話交織的靜謐風景",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g5",
    title: "星夜幻想光影",
    caption: "如夢似幻的夜空與奇幻色彩",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g6",
    title: "湖畔靜謐時光",
    caption: "洗滌疲憊與迷惘的寧靜時刻",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
  },
];

const MOVIE_FACTS = [
  { label: "片名", value: "神隱少女（千と千尋の神隠し / Spirited Away）" },
  { label: "導演 / 原作", value: "宮崎駿" },
  { label: "製作工作室", value: "吉卜力工作室（Studio Ghibli）" },
  { label: "日本上映年份", value: "2001 年" },
  { label: "音樂製作", value: "久石讓" },
  { label: "重要榮譽", value: "第75屆奧斯卡最佳動畫片、柏林影展金熊獎" },
];

export default function App() {
  const [viewMode, setViewMode] = useState("desktop");
  const [selectedChar, setSelectedChar] = useState(CHARACTERS[0]);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c111d] text-slate-100 selection:bg-rose-400/30 selection:text-rose-200">
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#0c111d]/90 backdrop-blur-md border-white/10 shadow-lg"
            : "bg-[#0c111d]/75 backdrop-blur-sm border-white/5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 text-left group"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 via-amber-300 to-teal-300 text-slate-950 shadow-md group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <p className="font-bold tracking-wide text-sm sm:text-base text-white">
                神隱少女 SPIRIT AWAY
              </p>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                React × Tailwind × Magic UI 奇幻展示站
              </p>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-5 text-sm text-slate-300">
            <button onClick={() => scrollToSection("story")} className="hover:text-rose-300 transition">
              劇情介紹
            </button>
            <button onClick={() => scrollToSection("info")} className="hover:text-rose-300 transition">
              作品資訊
            </button>
            <button onClick={() => scrollToSection("trailer")} className="hover:text-rose-300 transition">
              預告片
            </button>
            <button onClick={() => scrollToSection("characters")} className="hover:text-rose-300 transition">
              角色介紹
            </button>
            <button onClick={() => scrollToSection("gallery")} className="hover:text-rose-300 transition">
              奇幻畫廊
            </button>
          </nav>

          <div className="flex items-center gap-1 rounded-full bg-white/5 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("desktop")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                viewMode === "desktop"
                  ? "bg-rose-400 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
              aria-label="切換桌機預覽"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>桌機</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("mobile")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                viewMode === "mobile"
                  ? "bg-rose-400 text-slate-950 shadow"
                  : "text-slate-300 hover:text-white"
              }`}
              aria-label="切換手機預覽"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>手機</span>
            </button>
          </div>
        </div>
      </header>

      <main className="py-6 px-4 flex justify-center">
        <div
          className={`transition-all duration-500 ${
            viewMode === "mobile"
              ? "w-full max-w-[410px] rounded-[2.25rem] border-[6px] border-slate-700/90 bg-[#0e1526] shadow-2xl overflow-hidden px-4 py-6"
              : "w-full max-w-6xl space-y-20"
          }`}
        >
          <section
            id="hero"
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#19243d] via-[#121a2f] to-[#0b101d] p-6 sm:p-12 shadow-2xl"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl animate-pulse" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1 text-xs text-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>吉卜力經典奇幻動畫導覽</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-r from-white via-rose-100 to-amber-200 bg-clip-text text-transparent">
                  神隱少女
                  <span className="block text-lg sm:text-2xl font-medium text-teal-200/90 mt-2">
                    穿越燈火通明的神靈小鎮，找回屬於自己的名字
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  跟隨十歲的千尋踏入神秘的神靈世界，在油屋的忙碌與考驗中遇見白龍、無臉男與鍋爐爺爺，展開一段關於勇氣、記憶與成長的奇幻旅程。
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection("characters")}
                    className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg hover:brightness-105 transition"
                  >
                    <Users className="w-4 h-4" />
                    <span>探索 8 位角色</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection("trailer")}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
                  >
                    <Film className="w-4 h-4 text-rose-300" />
                    <span>觀看預告導覽</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[4/3] group">
                  <img
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80"
                    alt="神隱少女奇幻夜色主視覺"
                    className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c111d] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200 bg-black/45 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10">
                    <span className="flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-amber-300" />
                      油屋與神靈世界
                    </span>
                    <span className="text-rose-200">2001 經典</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-8 lg:mt-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] py-3 px-4">
            <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-rose-200/90">
              <span className="flex items-center gap-2 shrink-0 font-semibold text-amber-300">
                <Heart className="w-4 h-4 fill-amber-300" />
                故事亮點
              </span>
              <p className="truncate text-slate-300">
                千尋的勇氣與名字契約 · 白龍與琥珀川的約定 · 無臉男的陪伴 · 海上鐵道的靜謐時刻
              </p>
            </div>
          </div>

          <section id="story" className="mt-12 lg:mt-0 space-y-6">
            <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Story Overview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">劇情介紹</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2 hover:border-rose-300/30 transition">
                <span className="text-xs font-bold text-rose-300">01 · 誤入神靈小鎮</span>
                <h3 className="text-lg font-semibold text-white">禁地與變身</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  搬家途中，千尋與父母誤闖隧道來到看似空無一人的小鎮。父母因忍不住享用神靈的食物而變成豬，夜幕降臨後，千尋在白龍協助下才得以生存。
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2 hover:border-amber-300/30 transition">
                <span className="text-xs font-bold text-amber-300">02 · 油屋的試煉</span>
                <h3 className="text-lg font-semibold text-white">守住名字與初心</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  為了救回父母，千尋向湯婆婆爭取工作，名字卻被改為「千」。在雜務與接待各式神靈的挑戰中，她用真誠贏得夥伴信任，也一步步找回內心的力量。
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2 hover:border-teal-300/30 transition">
                <span className="text-xs font-bold text-teal-300">03 · 記憶與歸途</span>
                <h3 className="text-lg font-semibold text-white">找回真正的自己</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  搭上海上鐵道前往錢婆婆處後，千尋與白龍相互扶持、喚醒彼此被遺忘的記憶。通過湯婆婆的最終考驗後，她帶著成長與祝福踏上回家的路。
                </p>
              </div>
            </div>
          </section>

          <section id="info" className="mt-12 lg:mt-0 space-y-6">
            <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold uppercase tracking-wider">
              <Info className="w-4 h-4" />
              <span>Film Information</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">作品資訊</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MOVIE_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-4 hover:border-teal-300/30 transition"
                >
                  <p className="text-xs text-slate-400">{fact.label}</p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="trailer" className="mt-12 lg:mt-0 space-y-6">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Film className="w-4 h-4" />
              <span>Official Trailer & Preview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">預告片</h2>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#131c31] p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden aspect-video border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
                    alt="神隱少女預告片畫面預覽"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setTrailerOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-rose-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-xl hover:scale-105 transition"
                    >
                      <Play className="w-4 h-4 fill-slate-950" />
                      <span>開啟預告導覽視窗</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <h3 className="text-xl font-bold text-white">
                    電影預告重點與配樂氛圍
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    搭配久石讓充滿空靈與溫度的旋律，預告片帶出千尋從驚慌逃離到堅定前行的轉折，呈現神靈小鎮的華麗與奇幻。
                  </p>
                  <a
                    href="https://www.youtube.com/results?search_query=Spirited+Away+trailer"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-300 hover:underline pt-1"
                  >
                    <span>前往 YouTube 搜尋官方預告片</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="characters" className="mt-12 lg:mt-0 space-y-6">
            <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>8 Core Characters</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">角色介紹</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                點擊下方任一角色卡片，查看詳細設定與經典台詞
              </p>
            </div>

            <div
              className={`rounded-3xl border ${selectedChar.border} bg-gradient-to-br ${selectedChar.accent} p-5 sm:p-7 backdrop-blur-sm`}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4">
                  <div className="aspect-square rounded-2xl overflow-hidden border border-white/15 shadow-lg">
                    <img
                      src={selectedChar.image}
                      alt={selectedChar.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="md:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-white">
                      {selectedChar.tag}
                    </span>
                    <span className="text-xs text-slate-300">
                      {selectedChar.role}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {selectedChar.name}
                  </h3>
                  <blockquote className="border-l-2 border-amber-300 pl-3 text-sm sm:text-base italic text-amber-100">
                    {selectedChar.quote}
                  </blockquote>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {selectedChar.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {CHARACTERS.map((char) => {
                const active = selectedChar.id === char.id;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => setSelectedChar(char)}
                    className={`text-left rounded-2xl border p-3 transition group ${
                      active
                        ? "border-rose-300 bg-white/10 shadow-lg"
                        : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2.5">
                      <img
                        src={char.image}
                        alt={char.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <p className="font-bold text-sm text-white truncate">
                      {char.name}
                    </p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {char.role}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          <section id="gallery" className="mt-12 lg:mt-0 space-y-6">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Images className="w-4 h-4" />
              <span>Visual Gallery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              奇幻畫廊（點擊放大檢視）
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GALLERY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left focus:outline-none focus:ring-2 focus:ring-rose-300"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="font-semibold text-sm text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <footer className="mt-14 lg:mt-0 pt-8 border-t border-white/10 text-center text-xs text-slate-400 space-y-1">
            <p>《神隱少女》電影介紹網站 · React + Tailwind CSS + Magic UI 風格展示</p>
            <p>課程作業展示用途，角色與作品設定歸原創作者所有。</p>
          </footer>
        </div>
      </main>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl border border-white/15 bg-[#121a2f] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition"
              aria-label="關閉放大檢視"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-bold text-white">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {trailerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="relative max-w-xl w-full rounded-3xl border border-white/15 bg-[#121a2f] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                《神隱少女》預告導覽說明
              </h3>
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                className="rounded-full bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
                aria-label="關閉預告視窗"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              本展示站透過互動導覽呈現《神隱少女》的世界觀與 8 位核心角色。你可以直接點擊下方連結前往 YouTube 觀看相關預告片段，或回到頁面瀏覽角色與奇幻畫廊。
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-slate-200 hover:bg-white/5"
              >
                關閉
              </button>
              <a
                href="https://www.youtube.com/results?search_query=Spirited+Away+trailer"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-rose-400 px-5 py-2 text-xs font-bold text-slate-950 hover:brightness-105"
              >
                開啟 YouTube 搜尋
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
