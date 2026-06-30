import { useState, useEffect, useRef, useCallback } from "react";
import {
  Heart, MessageCircle, Share2, Bookmark,
  Play, Pause, Volume2, VolumeX,
  Wallet, Home, Gift, X, Check,
  ChevronRight, Coins, Zap, Star, ArrowUpRight, Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── Data ────────────────────────────────────────────────────────────────────

const DRAMAS = [
  {
    id: 1,
    title: "Forbidden Heart",
    episode: "Ep. 3 — The Confrontation",
    creator: "@dramaticworld",
    description: "She never expected to fall for her sworn enemy... but destiny had other plans. 💔",
    bg: "from-rose-950 via-purple-950 to-slate-950",
    overlay: "from-rose-600/30 to-purple-900/60",
    img: "https://images.unsplash.com/photo-1518895312237-a9e23508077d?w=450&h=800&fit=crop&auto=format",
    likes: "24.5K",
    comments: "3.2K",
    saves: "8.1K",
    duration: 38,
    type: "drama" as const,
  },
  {
    id: 2,
    title: "CEO's Secret Wife",
    episode: "Ep. 12 — Revealed",
    creator: "@short_drama_hq",
    description: "\"You were never supposed to find out.\" He whispered, eyes dark with secrets. 🖤",
    bg: "from-slate-950 via-indigo-950 to-blue-950",
    overlay: "from-indigo-600/30 to-blue-900/60",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=450&h=800&fit=crop&auto=format",
    likes: "61.2K",
    comments: "9.7K",
    saves: "22.4K",
    duration: 42,
    type: "drama" as const,
  },
  {
    id: "ad1",
    title: "Advertisement",
    episode: "",
    creator: "@sponsored",
    description: "Watch this short ad to earn bonus coins! 🪙",
    bg: "from-amber-950 via-orange-950 to-red-950",
    overlay: "from-amber-600/30 to-orange-900/60",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=450&h=800&fit=crop&auto=format",
    likes: "",
    comments: "",
    saves: "",
    duration: 15,
    type: "ad" as const,
    adBrand: "ShopNow",
    adReward: 10,
  },
  {
    id: 3,
    title: "My Billionaire Roommate",
    episode: "Ep. 7 — Midnight Confession",
    creator: "@romanceclips",
    description: "Living with the most annoying man alive turns into something she never expected. 🌙",
    bg: "from-violet-950 via-fuchsia-950 to-pink-950",
    overlay: "from-violet-600/30 to-pink-900/60",
    img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=450&h=800&fit=crop&auto=format",
    likes: "41.9K",
    comments: "6.1K",
    saves: "14.3K",
    duration: 35,
    type: "drama" as const,
  },
  {
    id: 4,
    title: "Dangerous Love",
    episode: "Ep. 1 — First Meeting",
    creator: "@dramaticworld",
    description: "What happens when two worlds collide? Pure chaos — and undeniable attraction. ⚡",
    bg: "from-emerald-950 via-teal-950 to-cyan-950",
    overlay: "from-emerald-600/30 to-teal-900/60",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=450&h=800&fit=crop&auto=format",
    likes: "18.7K",
    comments: "2.4K",
    saves: "5.9K",
    duration: 44,
    type: "drama" as const,
  },
  {
    id: "ad2",
    title: "Advertisement",
    episode: "",
    creator: "@sponsored",
    description: "Exclusive offer just for you! Watch to unlock bonus coins. 🎁",
    bg: "from-sky-950 via-blue-950 to-indigo-950",
    overlay: "from-sky-600/30 to-blue-900/60",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=450&h=800&fit=crop&auto=format",
    likes: "",
    comments: "",
    saves: "",
    duration: 15,
    type: "ad" as const,
    adBrand: "FashionHub",
    adReward: 15,
  },
];

const TRANSACTIONS = [
  { id: 1, type: "earn", label: "Watched Forbidden Heart Ep.3", amount: 5, time: "2 min ago" },
  { id: 2, type: "ad", label: "Ad reward — ShopNow", amount: 10, time: "15 min ago" },
  { id: 3, type: "earn", label: "Watched CEO's Secret Wife Ep.12", amount: 5, time: "1 hr ago" },
  { id: 4, type: "earn", label: "Watched My Billionaire Roommate Ep.7", amount: 5, time: "3 hr ago" },
  { id: 5, type: "spend", label: "Unlocked Episode Pack — Dangerous Love", amount: -50, time: "Yesterday" },
  { id: 6, type: "ad", label: "Ad reward — FashionHub", amount: 15, time: "Yesterday" },
  { id: 7, type: "earn", label: "Daily login bonus", amount: 20, time: "2 days ago" },
  { id: 8, type: "spend", label: "Premium subscription — 1 month", amount: -200, time: "3 days ago" },
];

// ─── Circular Timer ───────────────────────────────────────────────────────────

function CircularTimer({
  progress,
  seconds,
  total,
  earned,
}: {
  progress: number;
  seconds: number;
  total: number;
  earned: boolean;
}) {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <div className="relative flex items-center justify-center w-14 h-14">
      <svg className="absolute inset-0 -rotate-90" width="56" height="56">
        <circle cx="28" cy="28" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
        <circle
          cx="28" cy="28" r={r}
          fill="none"
          stroke={earned ? "#f5c842" : "#a855f7"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.3s ease, stroke 0.4s ease" }}
        />
      </svg>
      <div className="flex flex-col items-center">
        {earned ? (
          <Check size={16} className="text-yellow-400" strokeWidth={2.5} />
        ) : (
          <>
            <span className="text-white text-[11px] font-bold leading-none">{Math.ceil(total - (progress / 100) * total)}</span>
            <span className="text-white/50 text-[8px] leading-none mt-0.5">sec</span>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Coin Burst ───────────────────────────────────────────────────────────────

function CoinBurst({ amount, onDone }: { amount: number; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="flex flex-col items-center gap-2"
        initial={{ scale: 0.5, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
      >
        <motion.div
          className="text-6xl"
          animate={{ rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 0.6 }}
        >
          🪙
        </motion.div>
        <motion.div
          className="px-5 py-2 rounded-full font-bold text-lg"
          style={{ background: "linear-gradient(135deg, #f5c842, #e8a800)", color: "#0a0a14" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          +{amount} Koin
        </motion.div>
        <motion.p
          className="text-white/70 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          Terus nonton untuk lebih banyak!
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

// ─── Ad Overlay ───────────────────────────────────────────────────────────────

function AdOverlay({
  brand,
  reward,
  secondsLeft,
  canSkip,
  onSkip,
  onWatched,
  watched,
}: {
  brand: string;
  reward: number;
  secondsLeft: number;
  canSkip: boolean;
  onSkip: () => void;
  onWatched: () => void;
  watched: boolean;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {/* top ad label */}
      <div className="absolute top-14 left-4 flex items-center gap-2 pointer-events-auto">
        <span className="bg-yellow-400/90 text-black text-[10px] font-bold px-2 py-0.5 rounded">IKLAN</span>
        <span className="text-white/70 text-xs">{brand}</span>
      </div>

      {/* reward chip */}
      <div className="absolute top-14 right-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1.5 pointer-events-auto">
        <span className="text-yellow-400 text-xs font-bold">+{reward} 🪙</span>
      </div>

      {/* bottom controls */}
      <div className="absolute bottom-32 right-4 flex flex-col items-end gap-2 pointer-events-auto">
        {watched ? (
          <motion.button
            onClick={onWatched}
            className="flex items-center gap-1.5 bg-yellow-400 text-black text-sm font-bold px-4 py-2 rounded-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Check size={14} strokeWidth={2.5} />
            Klaim Koin
          </motion.button>
        ) : canSkip ? (
          <button
            onClick={onSkip}
            className="flex items-center gap-1.5 bg-black/60 text-white text-sm font-medium px-4 py-2 rounded-full backdrop-blur-sm border border-white/20"
          >
            Lewati <ChevronRight size={14} />
          </button>
        ) : (
          <div className="bg-black/60 text-white/70 text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
            Lewati dalam {secondsLeft}s
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Video Card ───────────────────────────────────────────────────────────────

function VideoCard({
  drama,
  isActive,
  onCoinEarned,
}: {
  drama: (typeof DRAMAS)[number];
  isActive: boolean;
  onCoinEarned: (amount: number) => void;
}) {
  const REWARD_DURATION = drama.type === "ad" ? 15 : 15;
  const COIN_REWARD = drama.type === "ad" ? (drama as any).adReward ?? 10 : 5;

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [earned, setEarned] = useState(false);
  const [showBurst, setShowBurst] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [adWatched, setAdWatched] = useState(false);
  const [adSkipped, setAdSkipped] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const progress = Math.min((elapsed / REWARD_DURATION) * 100, 100);
  const canSkipAd = elapsed >= 5;

  // auto-play when active
  useEffect(() => {
    if (isActive) {
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  }, [isActive]);

  // reset when leaving
  useEffect(() => {
    if (!isActive) {
      setElapsed(0);
      setEarned(false);
      setShowBurst(false);
      setAdWatched(false);
      setAdSkipped(false);
    }
  }, [isActive]);

  // tick timer — only updates elapsed; side-effects handled in separate effect below
  useEffect(() => {
    if (playing && !earned) {
      timerRef.current = setInterval(() => {
        setElapsed((e) => {
          const next = e + 0.1;
          if (next >= REWARD_DURATION) {
            clearInterval(timerRef.current!);
            return REWARD_DURATION;
          }
          return next;
        });
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing, earned, REWARD_DURATION]);

  // handle reward when timer completes
  useEffect(() => {
    if (elapsed >= REWARD_DURATION && !earned) {
      setEarned(true);
      if (drama.type === "ad") {
        setAdWatched(true);
      } else {
        setShowBurst(true);
        onCoinEarned(COIN_REWARD);
      }
    }
  }, [elapsed, earned, REWARD_DURATION, drama.type, COIN_REWARD, onCoinEarned]);

  const handleAdClaim = () => {
    setShowBurst(true);
    onCoinEarned(COIN_REWARD);
  };

  const handleAdSkip = () => {
    setAdSkipped(true);
    setEarned(true);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      {/* Background image */}
      <div className={`absolute inset-0 bg-gradient-to-b ${drama.bg}`}>
        <img
          src={drama.img}
          alt={drama.title}
          className="w-full h-full object-cover opacity-60"
          draggable={false}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${drama.overlay}`} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      {/* Tap to play/pause */}
      <button
        className="absolute inset-0 z-10"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause" : "Play"}
      />

      {/* Pause indicator */}
      <AnimatePresence>
        {!playing && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
          >
            <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center">
              <Play size={28} className="text-white ml-1" fill="white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ad overlay */}
      {drama.type === "ad" && !adSkipped && (
        <AdOverlay
          brand={(drama as any).adBrand}
          reward={COIN_REWARD}
          secondsLeft={Math.ceil(5 - elapsed)}
          canSkip={canSkipAd && !adWatched}
          onSkip={handleAdSkip}
          onWatched={handleAdClaim}
          watched={adWatched}
        />
      )}

      {/* Top bar — mute + timer */}
      {(drama.type !== "ad" || adSkipped) && (
        <div className="absolute top-14 right-4 z-20 flex flex-col items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); }}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
          >
            {muted ? <VolumeX size={16} className="text-white" /> : <Volume2 size={16} className="text-white" />}
          </button>
          <div onClick={(e) => e.stopPropagation()}>
            <CircularTimer progress={progress} seconds={elapsed} total={REWARD_DURATION} earned={earned} />
          </div>
        </div>
      )}

      {/* Right actions */}
      {drama.type !== "ad" && (
        <div className="absolute right-4 bottom-36 z-20 flex flex-col items-center gap-5">
          <ActionBtn
            icon={<Heart size={26} fill={liked ? "#f43f5e" : "none"} className={liked ? "text-rose-500" : "text-white"} />}
            label={drama.likes}
            onClick={() => setLiked((l) => !l)}
          />
          <ActionBtn icon={<MessageCircle size={26} className="text-white" />} label={drama.comments} />
          <ActionBtn icon={<Share2 size={24} className="text-white" />} label="Bagikan" />
          <ActionBtn
            icon={<Bookmark size={24} fill={saved ? "#f5c842" : "none"} className={saved ? "text-yellow-400" : "text-white"} />}
            label={drama.saves}
            onClick={() => setSaved((s) => !s)}
          />
        </div>
      )}

      {/* Bottom info */}
      <div className="absolute bottom-24 left-4 right-20 z-20">
        {drama.type === "ad" ? (
          <div className="flex flex-col gap-1">
            <span className="text-yellow-400 text-xs font-semibold tracking-widest uppercase">Konten Sponsor</span>
            <p className="text-white text-base font-semibold leading-snug">{drama.description}</p>
            <button className="mt-2 self-start flex items-center gap-1.5 bg-white text-black text-sm font-bold px-4 py-2 rounded-full">
              Pelajari Lebih <ArrowUpRight size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="bg-purple-500/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide">DRAMA</span>
              <span className="text-white/60 text-xs">{drama.episode}</span>
            </div>
            <h2 className="text-white text-xl font-bold leading-tight">{drama.title}</h2>
            <p className="text-white/80 text-sm leading-relaxed">{drama.description}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
              <span className="text-white/80 text-xs font-medium">{drama.creator}</span>
              <button className="ml-1 border border-white/40 text-white text-xs px-3 py-0.5 rounded-full">Ikuti</button>
            </div>
          </div>
        )}
      </div>

      {/* Progress bar (playback simulation) */}
      <div className="absolute bottom-[88px] left-0 right-0 h-[2px] bg-white/10 z-20">
        <div
          className="h-full bg-purple-400 transition-all duration-100"
          style={{ width: `${Math.min((elapsed / drama.duration) * 100, 100)}%` }}
        />
      </div>

      {/* Coin burst */}
      <AnimatePresence>
        {showBurst && (
          <CoinBurst amount={COIN_REWARD} onDone={() => setShowBurst(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionBtn({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <button
      className="flex flex-col items-center gap-1 z-20"
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
    >
      <div className="w-11 h-11 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
        {icon}
      </div>
      {label && <span className="text-white/80 text-[11px] font-medium">{label}</span>}
    </button>
  );
}

// ─── Feed Page ────────────────────────────────────────────────────────────────

function FeedPage({ onCoinEarned, totalCoins }: { onCoinEarned: (n: number) => void; totalCoins: number }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startY = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
    isDragging.current = true;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const dy = startY.current - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) {
      if (dy > 0 && activeIndex < DRAMAS.length - 1) setActiveIndex((i) => i + 1);
      if (dy < 0 && activeIndex > 0) setActiveIndex((i) => i - 1);
    }
    isDragging.current = false;
  };

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    if (e.deltaY > 40) setActiveIndex((i) => Math.min(i + 1, DRAMAS.length - 1));
    if (e.deltaY < -40) setActiveIndex((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-4 pt-10 pb-3 bg-gradient-to-b from-black/60 to-transparent">
        <div>
          <span className="text-white font-bold text-lg tracking-tight">DramaFeed</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
          <span className="text-base">🪙</span>
          <span className="text-yellow-400 font-bold text-sm">{totalCoins.toLocaleString()}</span>
        </div>
      </div>

      {/* Slides */}
      <motion.div
        className="w-full"
        animate={{ y: `-${activeIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 300, damping: 35 }}
        style={{ height: `${DRAMAS.length * 100}%` }}
      >
        {DRAMAS.map((drama, i) => (
          <div key={drama.id} className="w-full" style={{ height: `${100 / DRAMAS.length}%` }}>
            <VideoCard
              drama={drama}
              isActive={i === activeIndex}
              onCoinEarned={onCoinEarned}
            />
          </div>
        ))}
      </motion.div>

      {/* Scroll dots */}
      <div className="absolute right-1.5 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-1.5">
        {DRAMAS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`rounded-full transition-all ${i === activeIndex ? "w-1.5 h-4 bg-purple-400" : "w-1.5 h-1.5 bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Wallet Page ──────────────────────────────────────────────────────────────

function WalletPage({ coins }: { coins: number }) {
  const [tab, setTab] = useState<"history" | "redeem">("history");

  const REDEEM_OPTIONS = [
    { label: "Pulsa Rp 10.000", cost: 500, icon: "📱" },
    { label: "Voucher GoPay 15K", cost: 750, icon: "💳" },
    { label: "Voucher OVO 20K", cost: 1000, icon: "💰" },
    { label: "Unlock 10 Episode", cost: 200, icon: "🎬" },
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-background" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Header */}
      <div
        className="relative px-6 pt-14 pb-8"
        style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0d0d1f 60%, #0a1020 100%)" }}
      >
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                width: `${80 + i * 40}px`,
                height: `${80 + i * 40}px`,
                background: i % 2 === 0 ? "#a855f7" : "#f5c842",
                left: `${-20 + i * 60}px`,
                top: `${-20 + i * 15}px`,
                filter: "blur(40px)",
              }}
            />
          ))}
        </div>
        <div className="relative">
          <p className="text-white/50 text-sm font-medium mb-1">Saldo Koin Kamu</p>
          <div className="flex items-end gap-3 mb-2">
            <span className="text-5xl font-black" style={{ color: "#f5c842" }}>
              {coins.toLocaleString()}
            </span>
            <span className="text-yellow-400/70 text-lg mb-1">koin</span>
          </div>
          <div className="flex gap-3 mt-5">
            <button className="flex-1 bg-yellow-400 text-black font-bold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2">
              <Gift size={16} /> Tukar Hadiah
            </button>
            <button className="flex-1 bg-white/10 backdrop-blur text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 border border-white/10">
              <Zap size={16} /> Riwayat
            </button>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 px-4 -mt-4 relative z-10">
        {[
          { label: "Ditonton", value: "12", icon: "🎬" },
          { label: "Dari Iklan", value: "45", icon: "📢" },
          { label: "Digunakan", value: "250", icon: "💸" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-3 flex flex-col items-center gap-1">
            <span className="text-lg">{s.icon}</span>
            <span className="text-foreground font-bold text-base">{s.value}</span>
            <span className="text-muted-foreground text-[10px]">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 mx-4 mt-5 p-1 bg-secondary rounded-xl">
        {(["history", "redeem"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? "bg-card text-foreground shadow" : "text-muted-foreground"}`}
          >
            {t === "history" ? "Riwayat" : "Tukar Koin"}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-4 mt-4 pb-24">
        {tab === "history" ? (
          <div className="flex flex-col gap-2">
            {TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-base"
                  style={{
                    background:
                      tx.type === "earn" ? "rgba(168,85,247,0.15)" :
                      tx.type === "ad" ? "rgba(245,200,66,0.15)" :
                      "rgba(229,62,62,0.15)",
                  }}
                >
                  {tx.type === "earn" ? "🎬" : tx.type === "ad" ? "📢" : "💸"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground text-sm font-medium truncate">{tx.label}</p>
                  <p className="text-muted-foreground text-xs flex items-center gap-1 mt-0.5">
                    <Clock size={10} /> {tx.time}
                  </p>
                </div>
                <span
                  className="font-bold text-sm flex-shrink-0"
                  style={{ color: tx.amount > 0 ? "#f5c842" : "#e53e3e" }}
                >
                  {tx.amount > 0 ? "+" : ""}{tx.amount} 🪙
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-muted-foreground text-sm">Tukar koinmu dengan hadiah menarik:</p>
            {REDEEM_OPTIONS.map((opt) => (
              <div key={opt.label} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-4">
                <span className="text-2xl">{opt.icon}</span>
                <div className="flex-1">
                  <p className="text-foreground font-semibold text-sm">{opt.label}</p>
                  <p className="text-yellow-400 text-xs font-medium mt-0.5">{opt.cost} koin</p>
                </div>
                <button
                  disabled={coins < opt.cost}
                  className="px-4 py-1.5 rounded-lg text-sm font-bold transition-all"
                  style={{
                    background: coins >= opt.cost ? "#f5c842" : "rgba(255,255,255,0.08)",
                    color: coins >= opt.cost ? "#0a0a14" : "#555",
                  }}
                >
                  Tukar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

function BottomNav({ active, onChange }: { active: string; onChange: (s: string) => void }) {
  const tabs = [
    { id: "feed", icon: Home, label: "Beranda" },
    { id: "wallet", icon: Wallet, label: "Dompet" },
  ];

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-50 flex items-stretch"
      style={{
        background: "linear-gradient(to top, rgba(8,8,16,0.98) 60%, rgba(8,8,16,0) 100%)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div className="flex w-full border-t border-purple-900/30 pt-2 pb-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className="flex-1 flex flex-col items-center gap-1 py-1 transition-all"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
                style={{ background: isActive ? "rgba(168,85,247,0.2)" : "transparent" }}
              >
                <Icon
                  size={22}
                  className="transition-colors"
                  style={{ color: isActive ? "#a855f7" : "rgba(255,255,255,0.4)" }}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
              </div>
              <span
                className="text-[10px] font-semibold transition-colors"
                style={{ color: isActive ? "#a855f7" : "rgba(255,255,255,0.35)" }}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("feed");
  const [coins, setCoins] = useState(125);

  const handleCoinEarned = useCallback((amount: number) => {
    setCoins((c) => c + amount);
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-background"
      style={{ fontFamily: "'Outfit', sans-serif", maxWidth: "430px", margin: "0 auto" }}
    >
      <div className="w-full h-full relative">
        {/* Page content */}
        <div className="absolute inset-0 pb-[72px]">
          {page === "feed" ? (
            <FeedPage onCoinEarned={handleCoinEarned} totalCoins={coins} />
          ) : (
            <WalletPage coins={coins} />
          )}
        </div>

        {/* Bottom nav */}
        <BottomNav active={page} onChange={setPage} />
      </div>
    </div>
  );
}
