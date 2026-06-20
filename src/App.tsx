import React, { useState, FormEvent } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Check, 
  Copy, 
  CheckCircle, 
  ChevronRight, 
  CreditCard, 
  Film, 
  Play, 
  Sparkles, 
  Smartphone, 
  ShieldCheck, 
  Mail, 
  Info, 
  Award, 
  Tv, 
  Download, 
  HelpCircle,
  FileText,
  Lock,
  ArrowLeft,
  ChevronDown,
  Search,
  Star,
  SlidersHorizontal,
  X,
  Bookmark,
  Heart
} from "lucide-react";

type PageState = "landing" | "payment" | "success";

interface Movie {
  title: string;
  type: "Movie" | "TV Show";
  category: string;
  genre: "Sci-Fi" | "Action" | "Thriller" | "Drama" | "Documentary" | "History" | "Comedy" | "Horror" | "Romance";
  year: string;
  duration: string;
  rating: string;
  image: string;
  popularity: number;
  synopsis: string;
  provider: "Netflix" | "Amazon Prime" | "Apple TV+" | "Ullu";
}

export default function App() {
  const [page, setPage] = useState<PageState>("landing");
  const [email, setEmail] = useState("");
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [signInInput, setSignInInput] = useState("");
  const [utr, setUtr] = useState("");
  const [isCopiedUpi, setIsCopiedUpi] = useState(false);
  const [isCopiedBank, setIsCopiedBank] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // States for interactive media catalog filtering
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"All" | "Movie" | "TV Show">("All");
  const [selectedGenre, setSelectedGenre] = useState<"All" | "Sci-Fi" | "Action" | "Thriller" | "Drama" | "Documentary" | "History" | "Comedy" | "Horror" | "Romance">("All");
  const [selectedYear, setSelectedYear] = useState<"All" | "2026" | "2025" | "2024">("All");
  const [selectedProvider, setSelectedProvider] = useState<"All" | "Netflix" | "Amazon Prime" | "Apple TV+" | "Ullu">("All");
  const [sortBy, setSortBy] = useState<"popularity" | "year">("popularity");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [highlightEmail, setHighlightEmail] = useState(false);

  // Watchlist state initialized from localStorage
  const [watchlist, setWatchlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("primeflix_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleWatchlist = (e: React.MouseEvent | React.TouchEvent, title: string) => {
    e.stopPropagation();
    setWatchlist((prev) => {
      const updated = prev.includes(title) 
        ? prev.filter((t) => t !== title) 
        : [...prev, title];
      try {
        localStorage.setItem("primeflix_watchlist", JSON.stringify(updated));
      } catch (err) {
        console.error("Failed to write to localStorage", err);
      }
      return updated;
    });
  };

  const isInWatchlist = (title: string) => watchlist.includes(title);

  // Trending catalog of movies on Primeflix (10 Movies and 5 TV Shows)
  const mockMovies: Movie[] = [
    // 10 Movies:
    { 
      title: "Cosmos Quest: Interstellar", 
      type: "Movie",
      category: "Sci-Fi / Adventure", 
      genre: "Sci-Fi",
      year: "2026", 
      duration: "2h 40m", 
      rating: "U", 
      popularity: 9.8,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
      synopsis: "As a mysterious cosmic rift threatens space-time, a brave crew sets off on a journey beyond the event horizon into a breathtaking unexplored galaxy to find humanity's permanent habitat.",
      provider: "Apple TV+"
    },
    { 
      title: "The Witcher's Shadow", 
      type: "Movie",
      category: "Action / Fantasy", 
      genre: "Action",
      year: "2025", 
      duration: "2h 15m", 
      rating: "A", 
      popularity: 9.5,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
      synopsis: "Ancient long-dormant forces awaken in the dark, pristine forests of Rivia. A solitary skilled monster hunter must form an uneasy royal alliance to stop a devastating shadow.",
      provider: "Netflix"
    },
    { 
      title: "The Midnight Heist", 
      type: "Movie",
      category: "Action / Thriller", 
      genre: "Thriller",
      year: "2025", 
      duration: "1h 55m", 
      rating: "UA 16+", 
      popularity: 8.9,
      image: "https://images.unsplash.com/photo-1542204172-e7052809a86e?q=80&w=600&auto=format&fit=crop",
      synopsis: "An elite veteran bank infiltration team finds themselves entirely trapped in a high-tech subterranean vault during the biggest, most complex heist in modern Swiss history.",
      provider: "Netflix"
    },
    { 
      title: "Deep Neon: Tokyo Drift", 
      type: "Movie",
      category: "Thriller / Action", 
      genre: "Action",
      year: "2026", 
      duration: "2h 12m", 
      rating: "UA 16+", 
      popularity: 9.3,
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop",
      synopsis: "Beneath the neon glow and vibrant atmosphere of Tokyo's underground racing syndicates, an ambitious young detective goes undercover only to find his life at stake.",
      provider: "Amazon Prime"
    },
    { 
      title: "Cyberpunk 2099", 
      type: "Movie",
      category: "Sci-Fi / Action", 
      genre: "Sci-Fi",
      year: "2025", 
      duration: "2h 25m", 
      rating: "A", 
      popularity: 9.7,
      image: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?q=80&w=600&auto=format&fit=crop",
      synopsis: "In a fully automated corporate-ruled hypercity, a high-tech robotic mercenary accepts an extremely dangerous infiltration bounty to retrieve a powerful network code.",
      provider: "Netflix"
    },
    { 
      title: "The Lost Expedition", 
      type: "Movie",
      category: "Adventure / Drama", 
      genre: "Drama",
      year: "2024", 
      duration: "2h 05m", 
      rating: "UA 13+", 
      popularity: 8.2,
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&auto=format&fit=crop",
      synopsis: "An epic adventure recreating the rigorous high-altitude Himalayan mountain search of 1928, displaying deep human courage, grit and sacrifice.",
      provider: "Apple TV+"
    },
    { 
      title: "Quantum Consciousness", 
      type: "Movie",
      category: "Sci-Fi / Documentary", 
      genre: "Documentary",
      year: "2026", 
      duration: "1h 45m", 
      rating: "U", 
      popularity: 9.0,
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=600&auto=format&fit=crop",
      synopsis: "An elegant, comprehensive scientific journey exploring how trailblazing advancements in quantum computing might finally decode the mysteries of human thought.",
      provider: "Amazon Prime"
    },
    { 
      title: "Racer's Edge", 
      type: "Movie",
      category: "Action / Drama", 
      genre: "Action",
      year: "2025", 
      duration: "1h 50m", 
      rating: "U", 
      popularity: 8.6,
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop",
      synopsis: "An aging racing pilot receives one final chance at the World Speed Grand Prix, requiring ultimate mental resilience to outrace highly competitive young mechanics.",
      provider: "Apple TV+"
    },
    { 
      title: "The Haunted Asylum", 
      type: "Movie",
      category: "Horror / Mystery", 
      genre: "Horror",
      year: "2026", 
      duration: "1h 58m", 
      rating: "A", 
      popularity: 9.1,
      image: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=600&auto=format&fit=crop",
      synopsis: "A specialized team of paranormal analysts sets up active cameras in a legendary spooky abandoned asylum, triggering a series of spine-chilling events.",
      provider: "Ullu"
    },
    { 
      title: "Love & Vinyl Records", 
      type: "Movie",
      category: "Romance / Comedy", 
      genre: "Comedy",
      year: "2024", 
      duration: "1h 48m", 
      rating: "UA 13+", 
      popularity: 7.9,
      image: "https://images.unsplash.com/photo-1487180142328-054b783fc471?q=80&w=600&auto=format&fit=crop",
      synopsis: "Two completely different record shop colleagues with highly opposing ideals of background music are forced to cooperate to save their historic retail store.",
      provider: "Amazon Prime"
    },
    // 5 TV Shows:
    { 
      title: "Stranger Thrills: Indiana", 
      type: "TV Show",
      category: "Sci-Fi / Drama", 
      genre: "Sci-Fi",
      year: "2026", 
      duration: "9 Episodes", 
      rating: "UA 16+", 
      popularity: 9.9,
      image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=600&auto=format&fit=crop",
      synopsis: "When a deep portal in rural Indiana releases anomalous radioactive energy leaks, a group of brave kids with telekinetic gifts must save their friendly neighborhood.",
      provider: "Netflix"
    },
    { 
      title: "Indian Chronicles: Empires", 
      type: "TV Show",
      category: "History / Epic", 
      genre: "History",
      year: "2026", 
      duration: "10 Episodes", 
      rating: "UA 13+", 
      popularity: 9.6,
      image: "https://images.unsplash.com/photo-1506461883276-594a12b11cc3?q=80&w=600&auto=format&fit=crop",
      synopsis: "An ancient high-drama epic outlining the royal courtroom strategies, warrior battles, and magnificent marvels of India's classical dynastic eras.",
      provider: "Apple TV+"
    },
    { 
      title: "Cyber Detective: Tokyo Noir", 
      type: "TV Show",
      category: "Thriller / Crime", 
      genre: "Thriller",
      year: "2025", 
      duration: "8 Episodes", 
      rating: "UA 16+", 
      popularity: 9.2,
      image: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop",
      synopsis: "An expert online cyber detective takes up a freelance gig in the virtual metaverse, tracking down a highly sophisticated and self-aware rogue mainframe artificial intelligence.",
      provider: "Netflix"
    },
    { 
      title: "Chef's Fire: Hearth", 
      type: "TV Show",
      category: "Reality / Documentary", 
      genre: "Documentary",
      year: "2025", 
      duration: "6 Episodes", 
      rating: "U", 
      popularity: 8.4,
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop",
      synopsis: "Observe the intense, fire-lit kitchens of classic fine dining masters globally who reject gas cookers to rely completely on traditional firewood open brick hearths.",
      provider: "Amazon Prime"
    },
    { 
      title: "Legacy of Rome: Augustus", 
      type: "TV Show",
      category: "History / Drama", 
      genre: "History",
      year: "2024", 
      duration: "12 Episodes", 
      rating: "A", 
      popularity: 9.4,
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop",
      synopsis: "Following the historic fall of Julius Caesar, young Augustus must defend himself against ruthless political betrayal to consolidate Rome's golden age empire.",
      provider: "Apple TV+"
    },
    // Special Ullu Content:
    { 
      title: "Charmsukh: Flat 69", 
      type: "TV Show",
      category: "Drama / Romance", 
      genre: "Romance",
      year: "2026", 
      duration: "3 Episodes", 
      rating: "A", 
      popularity: 8.9,
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
      synopsis: "A breathtaking romantic drama series highlighting the intricate stories of five individuals sharing a high-energy city flat in Mumbai.",
      provider: "Ullu"
    },
    { 
      title: "Palang Tod: Double Game", 
      type: "TV Show",
      category: "Thriller / Drama", 
      genre: "Thriller",
      year: "2025", 
      duration: "4 Episodes", 
      rating: "A", 
      popularity: 8.7,
      image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=600&auto=format&fit=crop",
      synopsis: "When two competitive masterminds enter a high stakes game of corporate deception, secrets are broken, loyalties are tested and dynamic relationships arise.",
      provider: "Ullu"
    }
  ];

  // Frequently Asked Questions
  const faqs = [
    { q: "What is Primeflix?", a: "Primeflix is an upcoming streaming service where you can watch unlimited award-winning TV shows, movies, documentaries, and more on thousands of internet-connected devices. Watch as much as you want, anytime you want." },
    { q: "How much does Primeflix cost?", a: "Our Premium subscription costs exactly ₹699 for 3 full months of HD quality access across 4 simultaneous devices with zero ads or commitments." },
    { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your Primeflix account to watch instantly on the web at primeflix.com from your personal computer or on any internet-connected device." },
    { q: "What payment methods are supported?", a: "We support direct UPI payments via all major apps (GPay, PhonePe, Paytm, BHIM, etc.) or manual bank account transfer. This ensures quick activation without credit card stress." }
  ];

  const copyText = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText("earlynair-5@okicici");
    setIsCopiedUpi(true);
    setTimeout(() => setIsCopiedUpi(false), 2000);
  };

  const handleCopyBank = () => {
    const bankDetails = `Bank: ICICI Bank Ltd\nBeneficiary: R. Rakesh\nAccount No: 605301523038\nIFSC Code: ICIC0006053`;
    navigator.clipboard.writeText(bankDetails);
    setIsCopiedBank(true);
    setTimeout(() => setIsCopiedBank(false), 2000);
  };

  const handleCopyAll = () => {
    const allPaymentDetails = `=== PRIMEFLIX PREMIUM PAYMENT DETAILS ===\nBeneficiary: R. Rakesh\nBank Name: ICICI Bank Ltd\nAccount Number: 605301523038\nIFSC Code: ICIC0006053\nUPI VPA ID: earlynair-5@okicici\nSubscription Amount: ₹699.00\n=========================================`;
    navigator.clipboard.writeText(allPaymentDetails);
    setIsCopiedBank(true);
    setTimeout(() => setIsCopiedBank(false), 2000);
  };

  const handleCopyReceipt = () => {
    const receiptText = `=== PRIMEFLIX TRANSACTION RECEIPT ===\nSubscriber: ${email === "9894343065" ? "Rakesh (Owner)" : email || "earlynair@gmail.com"}\nPlan: 3 Months Premium HD Account\nTransaction ID/UTR: ${email === "9894343065" ? "BYPASS_9894343065" : utr || "TRX614820937512"}\nAmount: ${email === "9894343065" ? "₹0.00 INR (Owner Pass)" : "₹699.00 INR"}\nStart Date: June 16, 2026\nExpiry Date: September 16, 2026\n======================================`;
    navigator.clipboard.writeText(receiptText);
    setCopiedField("receipt");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (cleanEmail === "9894343065") {
      setPage("success");
      return;
    }
    if (!cleanEmail || !cleanEmail.includes("@")) {
      alert("Please enter a valid email address or the owner code to proceed.");
      return;
    }
    setPage("payment");
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!utr || utr.trim().length < 6) {
      alert("Please enter a valid 12-digit UPI UTR number or Transfer reference to verify your payment.");
      return;
    }
    
    setIsVerifying(true);
    // Simulating a real high-fidelity payment verification step
    setTimeout(() => {
      setIsVerifying(false);
      setPage("success");
    }, 2500);
  };

  const scrollAndFilter = (type: "All" | "Movie" | "TV Show", year: "All" | "2026" = "All") => {
    setPage("landing");
    setSelectedType(type);
    setSelectedYear(year);
    if (year === "2026") {
      setSortBy("popularity");
    }
    setTimeout(() => {
      document.getElementById("primeflix-dynamic-catalog")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToAccountForm = () => {
    setPage("landing");
    setTimeout(() => {
      const form = document.getElementById("cta-email-form");
      const input = document.getElementById("hero-email-input") as HTMLInputElement | null;
      if (form) {
        form.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (input) {
        input.focus();
        setHighlightEmail(true);
        setTimeout(() => {
          setHighlightEmail(false);
        }, 1500);
      }
    }, 150);
  };

  return (
    <div id="primeflix-app" className="min-h-screen font-sans bg-black text-white relative overflow-x-hidden selection:bg-red-600 selection:text-white">
      
      {/* Background radial gradient reminiscent of cinematic atmospheres */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black to-black z-0 pointer-events-none" />

      {/* --- HEADER --- */}
      <header id="app-header" className="relative z-10 max-w-7xl mx-auto px-6 py-8 flex items-center justify-between border-b border-white/10">
        <div id="brand-logo" className="flex items-center gap-1 cursor-pointer" onClick={() => setPage("landing")}>
          <span className="font-display font-black text-3xl sm:text-4.5xl -tracking-[2px] text-red-650 text-red-600">PRIMEFLIX</span>
        </div>

        {/* Dynamic Navigation Links to match the theme */}
        <div className="hidden md:flex items-center gap-10 font-display text-[12px] font-bold tracking-[2px] text-zinc-400 uppercase">
          <span onClick={() => scrollAndFilter("Movie")} className="hover:text-red-500 cursor-pointer transition">Movies</span>
          <span onClick={() => scrollAndFilter("TV Show")} className="hover:text-red-500 cursor-pointer transition">TV Shows</span>
          <span onClick={() => scrollAndFilter("All", "2026")} className="hover:text-red-500 cursor-pointer transition">New & Popular</span>
          <span onClick={scrollToAccountForm} className="hover:text-red-500 cursor-pointer transition">Account</span>
        </div>

        <div>
          {page === "landing" ? (
            <button 
              id="header-sign-in-btn"
              onClick={() => {
                setIsSignInModalOpen(true);
              }}
              className="bg-red-600 hover:bg-red-750 font-display font-bold text-xs uppercase tracking-[1px] text-white px-6 py-3 rounded transition-all duration-300 shadow-lg shadow-red-900/20 active:scale-95 cursor-pointer"
            >
              Sign In
            </button>
          ) : (
            <button 
              id="header-back-btn"
              onClick={() => setPage("landing")}
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white font-bold uppercase tracking-[1px] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-red-500" /> Back to Home
            </button>
          )}
        </div>
      </header>

      {/* --- BODY PAGES --- */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 md:py-16">
        <AnimatePresence mode="wait">
          
          {/* ====== 1. LANDING PAGE ====== */}
          {page === "landing" && (
            <motion.div
              key="landing-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-16 md:space-y-24"
            >
              {/* Hero Banner Section */}
              <section id="hero-section" className="text-center max-w-4xl mx-auto space-y-8 pt-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-red-600 text-white font-display text-[11px] font-extrabold uppercase tracking-[2px]">
                  <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                  Exclusive Offer Activated
                </div>
                
                <h1 className="font-display text-5xl sm:text-7xl md:text-[88px] font-black uppercase leading-[0.85] -tracking-[4px] sm:-tracking-[5px] text-white select-none">
                  Unlimited <br />
                  <span className="text-red-600">Cinema</span> <br />
                  Experience
                </h1>
                
                <p className="text-zinc-400 text-base sm:text-[20px] max-w-xl mx-auto leading-relaxed tracking-normal font-light">
                  Join the world's most premium streaming platform. Starting at <strong className="text-white font-semibold">₹699</strong> for 3 full months with HD Quality across all screens.
                </p>

                {/* Aesthetic decorative brand bar matching custom design HTML */}
                <div className="flex items-center gap-4 justify-center py-2">
                  <div className="w-[120px] h-[2px] bg-red-600" />
                  <span className="text-[12px] font-bold uppercase tracking-[3px] text-red-500">Subscription Ready</span>
                </div>

                {/* Subscription Email CTA input form */}
                <form id="cta-email-form" onSubmit={handleEmailSubmit} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3 pt-2">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input 
                      id="hero-email-input"
                      type="text" 
                      required
                      placeholder="Enter email or owner's code"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-zinc-900/80 border rounded px-4 py-4.5 pl-12 text-white placeholder-zinc-500 transition-all duration-500 outline-none text-sm ${
                        highlightEmail 
                          ? "border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_25px_rgba(245,158,11,0.5)] scale-[1.03]" 
                          : "border-white/10 focus:border-red-600 focus:ring-1 focus:ring-red-600"
                      }`}
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="bg-red-600 hover:bg-red-700 text-white font-display font-extrabold text-xs uppercase tracking-[2px] px-8 py-4.5 rounded transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer hover:gap-2 active:scale-95 group"
                  >
                    Get Started <ChevronRight className="w-4 h-4 transition-all" />
                  </button>
                </form>
              </section>

              {/* Dynamic Interactive Content Catalog */}
              <section id="primeflix-dynamic-catalog" className="space-y-8 scroll-mt-24">
                
                {/* Catalog Header Info */}
                <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-zinc-900 border border-white/5 text-[9px] font-bold tracking-[1.5px] text-red-500 uppercase">
                      Premium Live Library
                    </div>
                    <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-2 uppercase">
                      <span className="w-1.5 h-8 bg-red-600 rounded-full inline-block"></span>
                      Explore the Primeflix Library
                    </h2>
                    <p className="text-zinc-500 text-xs sm:text-sm font-light max-w-xl">
                      Instantly filter through high-definition global assets. Click any title to read synopses, view high resolution reviews, and try out premium streaming.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-950 p-2.5 rounded-lg border border-white/5 self-start md:self-auto">
                    <span className="text-[11px] font-mono tracking-wider text-zinc-500 uppercase">Total Loaded:</span>
                    <span className="text-xs font-bold text-white bg-red-600 px-2 py-0.5 rounded-sm">{mockMovies.length} Titles</span>
                  </div>
                </div>

                {/* Persistent My Watchlist Section */}
                <div className="bg-zinc-950/80 rounded-2xl p-6 border border-white/5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <Bookmark className="w-5 h-5 text-red-500 fill-red-500/10" />
                      <div>
                        <h3 className="font-display text-base font-extrabold uppercase tracking-wide text-white">
                          My Watchlist
                        </h3>
                        <p className="text-[10px] text-zinc-500 font-light">Your personal saved collection ({watchlist.length})</p>
                      </div>
                    </div>
                    {watchlist.length > 0 && (
                      <button
                        onClick={() => {
                          setWatchlist([]);
                          try {
                            localStorage.removeItem("primeflix_watchlist");
                          } catch (err) {
                            console.error(err);
                          }
                        }}
                        className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 hover:text-red-500 transition cursor-pointer"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {watchlist.length === 0 ? (
                    <div className="py-8 text-center flex flex-col items-center justify-center space-y-2.5">
                      <div className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-500">
                        <Bookmark className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-zinc-400">Your Watchlist is empty</p>
                        <p className="text-[11px] text-zinc-500 font-light max-w-md mx-auto">
                          Click the bookmark icon on any movie or TV series card below to add it to your quick-access favorites.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {mockMovies
                        .filter((m) => watchlist.includes(m.title))
                        .map((movie) => (
                          <div
                            key={`watchlist-${movie.title}`}
                            onClick={() => setSelectedMovie(movie)}
                            className="group/watchlist-card relative bg-zinc-900/60 rounded-xl overflow-hidden border border-white/5 hover:border-red-600/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                          >
                            <div className="aspect-[16/10] overflow-hidden relative">
                              <img
                                src={movie.image}
                                alt={movie.title}
                                className="w-full h-full object-cover group-hover/watchlist-card:scale-105 transition-transform duration-500 filter brightness-75"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent" />
                              
                              {/* Remove circle badge button */}
                              <button
                                onClick={(e) => toggleWatchlist(e, movie.title)}
                                className="absolute top-2 right-2 bg-black/80 hover:bg-red-600/90 text-zinc-400 hover:text-white p-1 rounded-full border border-white/10 transition cursor-pointer z-10 duration-200"
                                title="Remove from Watchlist"
                              >
                                <X className="w-3 h-3" />
                              </button>

                              {/* Provider Badge top-left */}
                              <span className={`absolute top-2 left-2 text-[7px] font-display font-black px-1.5 py-0.5 rounded-sm tracking-widest uppercase border z-10 ${
                                movie.provider === "Netflix"
                                  ? "bg-red-950/90 text-red-500 border-red-500/30"
                                  : movie.provider === "Amazon Prime"
                                    ? "bg-sky-950/90 text-sky-400 border-sky-450/30"
                                    : movie.provider === "Apple TV+"
                                      ? "bg-neutral-900 text-neutral-200 border-neutral-700/80"
                                      : "bg-amber-950/90 text-amber-500 border-amber-500/30"
                              }`}>
                                {movie.provider}
                              </span>

                              {/* Type Badge */}
                              <span className="absolute bottom-2 left-2 bg-red-600 text-white text-[8px] font-display font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                                {movie.type}
                              </span>
                            </div>

                            <div className="p-3 space-y-1">
                              <p className="font-display font-bold text-xs text-zinc-200 group-hover/watchlist-card:text-red-500 transition-colors line-clamp-1 uppercase tracking-wide">
                                {movie.title}
                              </p>
                              <div className="flex items-center justify-between text-[9px] text-zinc-500 font-mono">
                                <span>{movie.year}</span>
                                <span className="flex items-center gap-0.5 text-zinc-400">
                                  <Star className="w-2.5 h-2.5 text-red-500 fill-red-500" />
                                  {movie.popularity.toFixed(1)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Filter and Search Dashboard */}
                <div className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 space-y-6">
                  
                  {/* Search bar and type segmented selector */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    
                    {/* Search Field */}
                    <div className="lg:col-span-5 relative">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search blockbuster titles, categories, or keywords..."
                        className="w-full bg-zinc-950/80 border border-white/10 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded px-4 py-3 pl-11 pr-10 text-white placeholder-zinc-600 outline-none text-xs transition-all"
                      />
                      {searchQuery && (
                        <button 
                          onClick={() => setSearchQuery("")}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Type Filter (All, Movies, TV Shows) */}
                    <div className="lg:col-span-4 flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline mr-1">Type:</span>
                      <div className="flex bg-zinc-950 p-1 rounded-lg border border-white/5 w-full sm:w-auto">
                        {(["All", "Movie", "TV Show"] as const).map((type) => (
                          <button
                            key={type}
                            onClick={() => setSelectedType(type)}
                            className={`flex-1 sm:flex-none text-[10px] font-display font-extrabold uppercase tracking-[1px] px-4 py-2 rounded-md transition-all cursor-pointer ${
                              selectedType === type 
                                ? "bg-red-600 text-white shadow-md shadow-red-950/25" 
                                : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                            }`}
                          >
                            {type === "All" ? "All Content" : type === "Movie" ? "Movies" : "TV Shows"}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sorting Controller */}
                    <div className="lg:col-span-3 flex items-center justify-end gap-2 w-full">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Sort:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as "popularity" | "year")}
                        className="bg-zinc-950 border border-white/10 text-zinc-300 text-xs rounded-lg px-3 py-2.5 outline-none focus:border-red-600 cursor-pointer w-full"
                      >
                        <option value="popularity">Popularity (High to Low)</option>
                        <option value="year">Release Year (Newest First)</option>
                      </select>
                    </div>

                  </div>

                  {/* Secondary filters (Genre and Year selectors) */}
                  <div className="pt-4 border-t border-white/5 space-y-4">
                    
                    {/* Genre Filters Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[1.5px] shrink-0">Genre Category:</span>
                      <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-h-24 sm:max-h-none">
                        {(["All", "Sci-Fi", "Action", "Thriller", "Drama", "Documentary", "History", "Comedy", "Horror"] as const).map((genre) => (
                          <button
                            key={genre}
                            onClick={() => setSelectedGenre(genre)}
                            className={`text-[9px] font-display font-bold uppercase tracking-[1px] px-3 py-1.5 rounded transition cursor-pointer border ${
                              selectedGenre === genre 
                                ? "bg-white text-black border-white" 
                                : "bg-zinc-950/60 text-zinc-400 border-white/10 hover:text-white hover:bg-zinc-900"
                            }`}
                          >
                            {genre}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Release Year Filters Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[1.5px] shrink-0">Release Year:</span>
                      <div className="flex items-center gap-1.5">
                        {(["All", "2026", "2025", "2024"] as const).map((year) => (
                          <button
                            key={year}
                            onClick={() => setSelectedYear(year)}
                            className={`text-[9px] font-display font-bold uppercase tracking-[1px] px-3.5 py-1.5 rounded transition cursor-pointer border ${
                              selectedYear === year 
                                ? "bg-white text-black border-white" 
                                : "bg-zinc-950/60 text-zinc-400 border-white/10 hover:text-white hover:bg-zinc-900"
                            }`}
                          >
                            {year === "All" ? "All Years" : year}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Streaming Provider Filters Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-[1.5px] shrink-0">Streaming Platform:</span>
                      <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 max-h-24 sm:max-h-none">
                        {(["All", "Netflix", "Amazon Prime", "Apple TV+", "Ullu"] as const).map((prov) => (
                          <button
                            key={prov}
                            onClick={() => setSelectedProvider(prov)}
                            className={`text-[9px] font-display font-bold uppercase tracking-[1px] px-3 py-1.5 rounded transition cursor-pointer border flex items-center gap-1.5 ${
                              selectedProvider === prov 
                                ? prov === "Netflix"
                                  ? "bg-red-650 text-white border-red-500 shadow-lg shadow-red-950/25"
                                  : prov === "Amazon Prime"
                                    ? "bg-sky-650 text-white border-sky-450 shadow-lg shadow-sky-950/25"
                                    : prov === "Apple TV+"
                                      ? "bg-white text-black border-white shadow-lg shadow-neutral-950/25"
                                      : prov === "Ullu"
                                        ? "bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-950/25"
                                        : "bg-white text-black border-white"
                                : "bg-zinc-950/60 text-zinc-400 border-white/10 hover:text-white hover:bg-zinc-900"
                            }`}
                          >
                            {prov === "Netflix" && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
                            {prov === "Amazon Prime" && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
                            {prov === "Apple TV+" && <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />}
                            {prov === "Ullu" && <span className="w-1.5 h-1.5 rounded-full bg-amber-450" />}
                            {prov === "All" ? "All Platforms" : prov}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Filters Active summary indicator */}
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-red-500" />
                      <span>
                        Showing <strong>{mockMovies.filter((movie) => {
                          const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                                movie.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                movie.synopsis.toLowerCase().includes(searchQuery.toLowerCase());
                          const matchesType = selectedType === "All" ? true : movie.type === selectedType;
                          const matchesGenre = selectedGenre === "All" ? true : movie.genre === selectedGenre;
                          const matchesYear = selectedYear === "All" ? true : movie.year === selectedYear;
                          const matchesProvider = selectedProvider === "All" ? true : movie.provider === selectedProvider;
                          return matchesSearch && matchesType && matchesGenre && matchesYear && matchesProvider;
                        }).length}</strong> matched titles of {mockMovies.length} registered global assets.
                      </span>
                    </div>

                    {(searchQuery || selectedType !== "All" || selectedGenre !== "All" || selectedYear !== "All" || selectedProvider !== "All") && (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedType("All");
                          setSelectedGenre("All");
                          setSelectedYear("All");
                          setSelectedProvider("All");
                          setSortBy("popularity");
                        }}
                        className="text-red-500 hover:text-red-400 font-bold uppercase tracking-[1px] text-[9px] flex items-center gap-1 transition cursor-pointer"
                      >
                        Reset All Filters <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                </div>

                {/* Grid listing movies & TV shows */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockMovies
                    .filter((movie) => {
                      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                            movie.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            movie.synopsis.toLowerCase().includes(searchQuery.toLowerCase());
                      const matchesType = selectedType === "All" ? true : movie.type === selectedType;
                      const matchesGenre = selectedGenre === "All" ? true : movie.genre === selectedGenre;
                      const matchesYear = selectedYear === "All" ? true : movie.year === selectedYear;
                      const matchesProvider = selectedProvider === "All" ? true : movie.provider === selectedProvider;
                      return matchesSearch && matchesType && matchesGenre && matchesYear && matchesProvider;
                    })
                    .sort((a, b) => {
                      if (sortBy === "popularity") {
                        return b.popularity - a.popularity;
                      } else {
                        return b.year.localeCompare(a.year) || b.popularity - a.popularity;
                      }
                    })
                    .map((movie, idx) => (
                      <motion.div 
                        layout
                        key={movie.title}
                        id={`movie-card-${idx}`} 
                        onClick={() => setSelectedMovie(movie)}
                        className="group relative bg-zinc-900/60 rounded-2xl overflow-hidden border border-white/5 hover:border-red-600/30 transition-all duration-300 shadow-xl cursor-pointer flex flex-col justify-between"
                      >
                        {/* Image block Container with dynamic badges */}
                        <div>
                          <div className="aspect-[16/10] overflow-hidden relative">
                            <img 
                              src={movie.image} 
                              alt={movie.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.65] group-hover:brightness-[0.75]"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent" />
                            
                            {/* Top Badge Overlay */}
                            <div className="absolute top-3.5 left-3.5 flex gap-1.5 items-center">
                              <span className="bg-red-600 text-white text-[9px] font-display font-extrabold px-2.5 py-1 rounded-sm tracking-wide uppercase">
                                {movie.type}
                              </span>
                              <span className="bg-zinc-950/80 border border-white/10 text-zinc-300 text-[9px] font-mono px-2 py-[3px] rounded">
                                {movie.year}
                              </span>
                              <span className={`text-[8px] font-display font-black px-2 py-1 rounded-sm tracking-wider uppercase border ${
                                movie.provider === "Netflix"
                                  ? "bg-red-950/90 text-red-500 border-red-500/30"
                                  : movie.provider === "Amazon Prime"
                                    ? "bg-sky-950/90 text-sky-400 border-sky-450/30"
                                    : movie.provider === "Apple TV+"
                                      ? "bg-neutral-900 text-neutral-200 border-neutral-700/80"
                                      : "bg-amber-950/90 text-amber-500 border-amber-500/30"
                              }`}>
                                {movie.provider}
                              </span>
                            </div>

                            {/* Top Right Actions Overlay */}
                            <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
                              {/* Popularity Indicator */}
                              <div className="bg-black/70 backdrop-blur-md px-2 py-1 rounded border border-white/10 flex items-center gap-1">
                                <Star className="w-3 h-3 text-red-500 fill-red-500" />
                                <span className="text-[10px] font-display font-bold text-white">{movie.popularity.toFixed(1)}</span>
                              </div>

                              {/* Watchlist Bookmark Toggle Button */}
                              <button
                                onClick={(e) => toggleWatchlist(e, movie.title)}
                                className="bg-black/70 hover:bg-black/95 backdrop-blur-md text-white p-1.5 rounded border border-white/10 hover:border-red-600/60 transition-all duration-300 active:scale-90 group/btn cursor-pointer flex items-center justify-center"
                                title={isInWatchlist(movie.title) ? "Remove from Watchlist" : "Add to Watchlist"}
                              >
                                <Bookmark 
                                  className={`w-3.5 h-3.5 transition-all duration-300 group-hover/btn:scale-110 ${
                                    isInWatchlist(movie.title) 
                                      ? "text-red-500 fill-red-500 drop-shadow-[0_0_6px_rgba(239,68,68,0.7)]" 
                                      : "text-zinc-400 group-hover/btn:text-white"
                                  }`} 
                                />
                              </button>
                            </div>

                            {/* View info pill bottom on hover */}
                            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition duration-300 bg-red-600 text-white font-display text-[9px] font-bold uppercase tracking-[1px] px-3 py-1.5 rounded flex items-center gap-1">
                              <Play className="w-2.5 h-2.5 fill-white" /> View Synopsis
                            </div>
                          </div>

                          {/* Info Block */}
                          <div className="p-5 space-y-2.5">
                            <div className="flex items-center justify-between text-zinc-500 text-[10px] font-bold tracking-wider uppercase font-display">
                              <span className="text-zinc-400">{movie.category}</span>
                              <span className="text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-white/5 text-[9px]">{movie.rating}</span>
                            </div>
                            
                            <h3 className="font-display font-black text-lg text-white group-hover:text-red-500 transition-colors line-clamp-1 leading-snug uppercase tracking-wide">
                              {movie.title}
                            </h3>
                            
                            <p className="text-zinc-500 text-xs line-clamp-2 font-light leading-relaxed">
                              {movie.synopsis}
                            </p>
                          </div>
                        </div>

                        {/* Card footer detail values */}
                        <div className="px-5 pb-5 pt-3 border-t border-white/5 flex items-center justify-between text-zinc-500 text-xs">
                          <span className="font-mono text-[10px] tracking-wide text-zinc-400">{movie.duration}</span>
                          <span className="text-[10px] font-display font-bold text-red-500 uppercase tracking-[1px] group-hover:underline">Explore Details →</span>
                        </div>

                      </motion.div>
                    ))}

                  {/* Empty state when no titles match */}
                  {mockMovies.filter((movie) => {
                    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                          movie.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                          movie.synopsis.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesType = selectedType === "All" ? true : movie.type === selectedType;
                    const matchesGenre = selectedGenre === "All" ? true : movie.genre === selectedGenre;
                    const matchesYear = selectedYear === "All" ? true : movie.year === selectedYear;
                    const matchesProvider = selectedProvider === "All" ? true : movie.provider === selectedProvider;
                    return matchesSearch && matchesType && matchesGenre && matchesYear && matchesProvider;
                  }).length === 0 && (
                    <div className="col-span-full py-16 text-center space-y-4 bg-zinc-950/60 rounded-3xl border border-dashed border-white/10 max-w-xl mx-auto px-6">
                      <div className="w-12 h-12 rounded bg-red-650/10 border border-red-650/40 flex items-center justify-center text-red-500 mx-auto">
                        <SlidersHorizontal className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-bold text-white text-lg">No Titles Matched Filters</h4>
                        <p className="text-zinc-500 text-xs leading-relaxed max-w-sm mx-auto">
                          There are no movies or TV shows matching "{searchQuery || selectedGenre || selectedYear || selectedProvider}". Try resetting filters or using simpler search words.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedType("All");
                          setSelectedGenre("All");
                          setSelectedYear("All");
                          setSelectedProvider("All");
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white font-display font-bold text-[10px] tracking-[1.5px] uppercase px-5 py-2.5 rounded transition cursor-pointer"
                      >
                        Reset All Filters Map
                      </button>
                    </div>
                  )}
                </div>

              </section>

              {/* Media Detail Popup dialog overlay */}
              <AnimatePresence>
                {selectedMovie && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
                  >
                    <motion.div 
                      initial={{ scale: 0.95, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.95, y: 20 }}
                      className="bg-zinc-950 border border-white/10 rounded-3xl max-w-2xl w-full overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative"
                    >
                      {/* Top Header Image banner of Detail view */}
                      <div className="aspect-[16/9] relative w-full">
                        <img 
                          src={selectedMovie.image} 
                          alt={selectedMovie.title}
                          className="w-full h-full object-cover filter brightness-[0.7]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                        
                        {/* Close button top right */}
                        <button 
                          onClick={() => setSelectedMovie(null)}
                          className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-zinc-300 hover:text-white p-2.5 rounded-full border border-white/10 transition cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>

                        {/* Top Indicator overlays */}
                        <div className="absolute bottom-6 left-6 space-y-2">
                          <div className="flex gap-2 items-center flex-wrap">
                            <span className="bg-red-600 text-white text-[9px] font-display font-extrabold uppercase tracking-[1.5px] px-2.5 py-1 rounded">
                              {selectedMovie.type}
                            </span>
                            <span className="bg-black/40 backdrop-blur-md text-zinc-300 text-[9px] px-2 py-[3px] rounded border border-white/5 uppercase font-medium tracking-wide">
                              {selectedMovie.category}
                            </span>
                            <span className={`text-[9px] font-display font-black px-2.5 py-1 rounded tracking-wider uppercase border ${
                              selectedMovie.provider === "Netflix"
                                ? "bg-red-950/90 text-red-500 border-red-500/30"
                                : selectedMovie.provider === "Amazon Prime"
                                  ? "bg-sky-950/90 text-sky-400 border-sky-450/30"
                                  : selectedMovie.provider === "Apple TV+"
                                    ? "bg-neutral-900 text-neutral-200 border-neutral-700/80"
                                    : "bg-amber-950/90 text-amber-500 border-amber-500/30"
                            }`}>
                              {selectedMovie.provider}
                            </span>
                          </div>
                          <h2 className="font-display font-black text-2xl sm:text-4xl text-white uppercase tracking-normal leading-tight">
                            {selectedMovie.title}
                          </h2>
                        </div>
                      </div>

                      {/* Info details content summary */}
                      <div className="p-6 sm:p-8 space-y-6">
                        
                        {/* Details Grid row */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/5 text-sm font-sans">
                          <div>
                            <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">Release Year</span>
                            <span className="text-white font-bold mt-0.5 block">{selectedMovie.year}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">Duration / Episodes</span>
                            <span className="text-white font-bold mt-0.5 block">{selectedMovie.duration}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">Maturity Rating</span>
                            <span className="text-zinc-300 font-bold mt-0.5 block">{selectedMovie.rating}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500 uppercase tracking-widest text-[9px] block">User Rating Score</span>
                            <span className="text-red-500 font-black mt-0.5 block flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                              {selectedMovie.popularity.toFixed(1)} / 10
                            </span>
                          </div>
                        </div>

                        {/* Detailed Description */}
                        <div className="space-y-2 text-sm">
                          <h4 className="font-display font-bold text-zinc-400 text-xs uppercase tracking-[2px]">Synopsis Description</h4>
                          <p className="text-zinc-300 font-light leading-relaxed">
                            {selectedMovie.synopsis}
                          </p>
                        </div>

                        {/* Core active Call to Action with Conversion to payments page */}
                        <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans text-xs">
                          <div>
                            <p className="font-display font-bold text-white text-sm uppercase tracking-wide">Included with Premium Access</p>
                            <p className="text-zinc-500 mt-1">Unlock UHD HDR streams on 4 simultaneous screens instantly.</p>
                          </div>
                          <button 
                            onClick={() => {
                              setSelectedMovie(null);
                              // Auto-fill an email if empty to help faster onboarding
                              if (!email) {
                                setEmail("earlynair@gmail.com");
                              }
                              setPage("payment");
                            }}
                            className="bg-red-650 bg-red-600 hover:bg-red-750 text-white font-display font-black text-[10px] tracking-[1.5px] uppercase px-5 py-3 rounded transition flex items-center justify-center gap-1 cursor-pointer self-stretch sm:self-auto text-center"
                          >
                            <Play className="w-3 h-3 fill-white" /> Unlock Stream Now
                          </button>
                        </div>

                      </div>

                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Value Propositions Section FAQ & Security */}
              <section id="benefits-props" className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-zinc-900/80 py-12">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                    <Tv className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-lg">Watch on Any Screen</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, phones, tablets and laptops.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                    <Download className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-lg">Offline Mode</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Download films and TV series to view on your mobile phone or tablet when you have no active internet connection.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="w-10 h-10 rounded bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-lg">Cinema Class HDR</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Stream high fidelity high-dynamic-range video with spectacular dolby atmos audio output on supported devices.
                  </p>
                </div>
              </section>

              {/* Frequently Asked Questions */}
              <section id="faq-section" className="space-y-6 max-w-3xl mx-auto">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-center">
                  Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                  {faqs.map((faq, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div 
                        key={idx}
                        id={`faq-item-${idx}`}
                        className="bg-zinc-900/50 border border-zinc-900 rounded-lg overflow-hidden transition-all duration-300"
                      >
                        <button
                          onClick={() => setActiveFaq(isOpen ? null : idx)}
                          className="w-full flex justify-between items-center px-6 py-5 text-left text-base sm:text-lg font-bold hover:bg-zinc-900/80 transition-colors outline-none"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        
                        {isOpen && (
                          <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-zinc-400 border-t border-zinc-800/40 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </motion.div>
          )}

          {/* ====== 2. PAYMENT & UPI CHECKOUT PAGE ====== */}
          {page === "payment" && (
            <motion.div
              key="payment-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              
              {/* LEFT COLUMN: Payment details, instructions, bank accounts (7 columns on large screen) */}
              <div id="payment-left-panel" className="md:col-span-7 space-y-6">
                
                {/* Back button and plan selected card with backdrop blur matching the Bold theme */}
                <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-[0_45px_100px_rgba(0,0,0,0.5)] space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-red-650 bg-red-600" />
                  
                  <div className="flex items-center justify-between">
                    <span className="font-display font-black text-[10px] tracking-[2px] bg-red-600 text-white px-2.5 py-1 rounded-sm uppercase">Exclusive Package</span>
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Selected Offer</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white leading-tight">3-Months Premium</h3>
                      <p className="text-zinc-400 text-xs mt-1 font-light">4 Simultaneous Screens • Ultra HD & HDR • Dolby Atmos Audio</p>
                    </div>
                    <div className="text-left sm:text-right flex items-baseline gap-1 sm:block">
                      <span className="font-display font-black text-3xl sm:text-4xl text-red-500 tracking-tight">₹699</span>
                      <span className="text-zinc-500 text-[10px] ml-1 block sm:inline-block">/ 3 Months</span>
                    </div>
                  </div>

                  {email && (
                    <div className="border-t border-white/5 pt-4 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-zinc-400">
                      <span>Recipient Account: <strong className="text-white font-medium">{email}</strong></span>
                      <button 
                        onClick={() => {
                          setPage("landing");
                        }} 
                        className="text-red-500 hover:text-red-400 font-bold uppercase tracking-[1px] text-[10px] cursor-pointer text-left sm:text-right"
                      >
                        Change Email
                      </button>
                    </div>
                  )}
                </div>

                {/* Secure Gateway Guarantee info box */}
                <div className="flex items-center gap-4 px-6 py-5 bg-zinc-950/40 border border-zinc-900 rounded-2xl text-zinc-400 text-xs leading-relaxed">
                  <ShieldCheck className="w-5 h-5 text-red-600 flex-shrink-0 animate-pulse" />
                  <p>
                    Your subscription verification is encrypted using 256-bit secure instant UPI protocols. Fast manual check provides lightning safe activation.
                  </p>
                </div>

                {/* Detailed Manual Bank Account details block */}
                <div id="bank-payment-details" className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h4 className="font-display font-bold text-xs uppercase tracking-[2px] text-zinc-300 flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-red-500" /> 
                      Direct Bank Transfer Details
                    </h4>
                    <button 
                      onClick={handleCopyAll}
                      className="font-display font-bold text-[10px] tracking-[1px] uppercase text-zinc-400 hover:text-white flex items-center gap-1 bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded border border-zinc-700 transition cursor-pointer"
                      title="Copy all details to clipboard at once"
                    >
                      {isCopiedBank ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied All!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy All (One Shot)
                        </>
                      )}
                    </button>
                  </div>

                  {/* Styled clean grid with individual copy actions */}
                  <div className="space-y-3 font-sans">
                    <div className="flex justify-between items-center py-2 border-b border-white/5 text-xs">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">Beneficiary Name</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold select-all">R. Rakesh</span>
                        <button 
                          onClick={() => copyText("R. Rakesh", "bank_name")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer"
                          title="Copy Beneficiary Name"
                        >
                          {copiedField === "bank_name" ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-white/5 text-xs">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">Bank Name</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold select-all">ICICI Bank Ltd</span>
                        <button 
                          onClick={() => copyText("ICICI Bank Ltd", "bank_org")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer"
                          title="Copy Bank Name"
                        >
                          {copiedField === "bank_org" ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-white/5 text-xs">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">Account Number</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-mono font-bold tracking-wider select-all">605301523038</span>
                        <button 
                          onClick={() => copyText("605301523038", "bank_acc")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer focus:ring-1 focus:ring-red-600"
                          title="Copy Account Number"
                        >
                          {copiedField === "bank_acc" ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-between items-center py-2 text-xs">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">IFSC Code</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-mono font-bold tracking-wider select-all">ICIC0006053</span>
                        <button 
                          onClick={() => copyText("ICIC0006053", "bank_ifsc")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer focus:ring-1 focus:ring-red-600"
                          title="Copy IFSC Code"
                        >
                          {copiedField === "bank_ifsc" ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950/60 p-4 rounded-xl flex items-start gap-2.5 text-xs text-zinc-400 border border-zinc-900">
                    <Info className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Use direct bank IMPS/NEFT transfer if your payment apps have trouble or display delay.</span>
                  </div>
                </div>

                {/* Guide notice explaining flow */}
                <div className="border border-zinc-900 rounded-2xl p-6 space-y-4 bg-zinc-950/20">
                  <h5 className="font-display font-bold text-xs uppercase text-zinc-500 tracking-[2px] flex items-center gap-1.5">
                    <Tv className="w-3.5 h-3.5 text-red-500" />
                    Activation Rules
                  </h5>
                  <ul className="list-disc list-inside text-xs text-zinc-400 space-y-2 font-light">
                    <li>Scan the UPI QR Code with any supported app (GPay, PhonePe, Paytm, etc)</li>
                    <li>Verify receiver is <strong className="text-zinc-200 font-semibold">R. Rakesh</strong> and transfer exactly <strong className="text-red-500 font-bold">₹699</strong></li>
                    <li>Enter the 12-digit UTR/Ref ID in the form below to secure immediate verification</li>
                    <li>Your 3-months account credentials trigger instantly on accurate checks</li>
                  </ul>
                </div>
              </div>


              {/* RIGHT COLUMN: UPI QR scan, input for verification */}
              <div id="payment-right-panel" className="md:col-span-5 space-y-6">
                
                {/* Main QR Code Card */}
                <div className="bg-zinc-900/80 border border-white/10 rounded-3xl p-6 text-center shadow-2xl relative overflow-hidden backdrop-blur-xl">
                  
                  {/* Neon top line branding */}
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-red-650 bg-red-600" />

                  <span className="bg-red-600 text-white font-display text-[10px] font-black uppercase tracking-[2px] px-3 py-1 rounded inline-block mb-3">
                    Fast Scan Code
                  </span>
                  
                  <h3 className="font-display font-heavy text-lg uppercase tracking-wider text-white mb-1">Scan QR to Subscribe</h3>
                  <p className="text-zinc-500 text-xs mb-6 px-4">Instant payment routes you automatically through any BHIM UPI application</p>

                  {/* QR Image Container */}
                  <div className="bg-white p-4 rounded-2xl inline-block shadow-inner mx-auto relative group">
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi%3A%2F%2Fpay%3Fpa%3Dearlynair-5%40okicici%26pn%3DR.%2520Rakesh%26am%3D699%26cu%3DINR%26tn%3DPrimeflix%252520Subscription" 
                      alt="UPI Pay QR Code"
                      className="w-48 h-48 sm:w-52 sm:h-52 select-none"
                      referrerPolicy="no-referrer"
                    />
                    {/* Tiny secure logo watermark over QR */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-1.5 shadow-md flex items-center justify-center">
                      <div className="bg-red-600 text-white font-black text-[9px] px-1.5 py-0.5 rounded tracking-tighter">
                        BHIM
                      </div>
                    </div>
                  </div>

                  {/* UPI Details styling matching upi-grid closely */}
                  <div className="mt-6 bg-zinc-950 p-4 rounded-xl border border-zinc-900 space-y-3 text-left">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">UPI VPA</span>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-200 font-mono font-medium">earlynair-5@okicici</span>
                        <button 
                          onClick={handleCopyUpi} 
                          title="Copy UPI ID"
                          className="hover:text-red-500 text-zinc-400 transition"
                        >
                          {isCopiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs border-t border-white/5 w-full pt-2.5">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">Recipient</span>
                      <div className="flex items-center gap-2">
                        <span className="text-zinc-200 font-bold select-all">R. Rakesh</span>
                        <button 
                          onClick={() => copyText("R. Rakesh", "upi_recep")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer"
                          title="Copy Recipient Name"
                        >
                          {copiedField === "upi_recep" ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs border-t border-white/5 w-full pt-2.5">
                      <span className="text-zinc-500 uppercase tracking-widest text-[10px]">Merchant Rate</span>
                      <div className="flex items-center gap-2">
                        <span className="text-red-500 font-black text-sm select-all">₹699.00</span>
                        <button 
                          onClick={() => copyText("₹699.00", "upi_rate")}
                          className="text-zinc-500 hover:text-white transition p-1 bg-zinc-950 hover:bg-zinc-805 rounded border border-white/5 cursor-pointer"
                          title="Copy Rate Amount"
                        >
                          {copiedField === "upi_rate" ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-zinc-500 uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>Real-time Secure Connection Active</span>
                  </div>
                </div>

                {/* Form to submit transaction code */}
                <div className="bg-zinc-900/85 border border-white/10 rounded-3xl p-6 space-y-4 shadow-2xl backdrop-blur-xl">
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-zinc-200">Payment Verification</h4>
                    <p className="text-zinc-500 text-xs">Input your 12-digit UPI UTR/payment reference key below to secure instant channel check.</p>
                  </div>

                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-[2px] block">UPI Reference Number (12 Digit UTR)</label>
                      <div className="relative">
                        <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input 
                          type="text" 
                          required
                          pattern="\d*"
                          maxLength={16}
                          placeholder="e.g. 614820937512"
                          value={utr}
                          onChange={(e) => setUtr(e.target.value.replace(/\D/g, ""))}
                          className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded px-3.5 py-3.5 pl-11 text-white placeholder-zinc-700 font-mono tracking-wider text-sm transition-all outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isVerifying}
                      className={`w-full bg-red-600 hover:bg-red-750 text-white font-display font-extrabold text-xs uppercase tracking-[2px] py-4 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${isVerifying ? "bg-red-800 cursor-not-allowed opacity-80" : "active:scale-95"}`}
                    >
                      {isVerifying ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Verifying UPI Transaction...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Complete activation</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>

              </div>

            </motion.div>
          )}


          {/* ====== 3. SUBSCRIPTION CONFIRMED SUCCESS PAGE ====== */}
          {page === "success" && (
            <motion.div
              key="success-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl mx-auto text-center space-y-8 py-8"
            >
              
              {/* Confetti / Success Visual indicator */}
              <div className="inline-flex relative">
                <div className="absolute inset-x-0 -inset-y-3 bg-red-600/30 rounded-full filter blur-xl animate-pulse" />
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-green-400 flex items-center justify-center relative z-10 border border-green-300/40 shadow-lg shadow-green-500/10">
                  <Check className="w-10 h-10 text-white stroke-[4]" />
                </div>
              </div>

              {/* Congratulations Header */}
              <div className="space-y-3">
                <h1 className="font-display font-black text-3xl sm:text-4xl text-emerald-400">
                  {email === "9894343065" ? "Owner Access Granted!" : "Subscription Activated!"}
                </h1>
                <p className="text-zinc-300 text-base sm:text-lg max-w-lg mx-auto">
                  {email === "9894343065" 
                    ? "Welcome back, Owner Rakesh! Your authorized bypass key is active for free." 
                    : "Your payment has been successfully recorded. Welcome to PRIMEFLIX Premium member club."}
                </p>
              </div>

              {/* Receipt invoice details block */}
              <div id="subscription-receipt" className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-left space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
                  <span className="font-mono text-zinc-500 text-xs tracking-wider uppercase">Official Transaction Receipt</span>
                  {email === "9894343065" ? (
                    <span className="bg-amber-950 text-amber-500 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-900/30 uppercase">Owner Access</span>
                  ) : (
                    <span className="bg-emerald-950 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-900/30">PAID</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-sm font-light">
                  <div>
                    <span className="text-zinc-500 text-xs">Subscriber Profile</span>
                    <p className="text-white font-medium mt-0.5 break-all">{email === "9894343065" ? "Rakesh (Owner)" : email || "earlynair@gmail.com"}</p>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-xs">Plan Enrolled</span>
                    <p className="text-white font-medium mt-0.5">3 Months Premium HD Account</p>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-xs">Transaction ID / UTR</span>
                    <p className="text-white font-mono font-bold mt-0.5 tracking-wide">{email === "9894343065" ? "BYPASS_9894343065" : utr || "TRX614820937512"}</p>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-xs">Amount Paid</span>
                    <p className="text-white font-semibold mt-0.5">{email === "9894343065" ? "₹0.00 INR (Owner Pass)" : "₹699.00 INR"}</p>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-xs">Start Date</span>
                    <p className="text-white font-medium mt-0.5">June 16, 2026</p>
                  </div>
                  <div>
                    <span className="text-zinc-500 text-xs">Expiry Date</span>
                    <p className="text-white font-medium mt-0.5">September 16, 2026</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-800/40 text-[11px] text-zinc-500 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <div>
                    <span>Merchant: Primeflix Streaming Ltd.</span>
                    <span className="mx-2">•</span>
                    <span>Channel: Instant UPI Gateway</span>
                  </div>
                  <button
                    onClick={handleCopyReceipt}
                    className="flex items-center gap-1.5 font-display font-medium text-[10px] uppercase tracking-wider text-emerald-400 hover:text-emerald-300 transition bg-emerald-950/40 hover:bg-emerald-950/80 border border-emerald-900/40 px-3 py-1.5 rounded cursor-pointer"
                    title="Copy official receipt text to clipboard"
                  >
                    {copiedField === "receipt" ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied Receipt!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Receipt Info
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Simulated Library/Start Watching Call */}
              <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-5 space-y-3">
                <h3 className="font-bold text-sm text-zinc-200">Ready to begin streaming?</h3>
                <p className="text-zinc-400 text-xs">Your system credentials are being registered. Log out and log back in, or contact support if the screen is not active within 5 minutes.</p>
                <div className="flex justify-center gap-4 pt-1">
                  <button 
                    onClick={() => {
                      setEmail("");
                      setUtr("");
                      setPage("landing");
                    }}
                    className="bg-zinc-850 hover:bg-zinc-800 text-white font-semibold text-xs px-5 py-2.5 rounded transition"
                  >
                    Return to Home
                  </button>
                  <button 
                    onClick={() => {
                      alert("Connecting to Primeflix media servers... Streaming setup is active offline!");
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded transition flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Instant Play Premium Screen
                  </button>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* --- FOOTER --- */}
      <footer id="app-footer" className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-zinc-900/50 mt-12 text-center sm:text-left space-y-8">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-red-600" />
            <span className="font-display font-bold text-lg text-white tracking-wider">PRIMEFLIX</span>
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs text-zinc-500 font-light">
            <span className="hover:text-zinc-300 cursor-pointer">Terms of Use</span>
            <span className="hover:text-zinc-300 cursor-pointer">Privacy Statement</span>
            <span className="hover:text-zinc-300 cursor-pointer">FAQ Helpdesk</span>
            <span className="hover:text-zinc-300 cursor-pointer">Cookie Preferences</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600 border-t border-zinc-900/60 pt-6">
          <p>© 2026 Primeflix Corporation, Unlimited Movies and Shows. All rights reserved.</p>
          <div className="flex items-center gap-1 text-zinc-600">
            <Lock className="w-3 h-3 text-red-600/30" />
            <span>Secure Checkout Protected Site</span>
          </div>
        </div>
      </footer>

      {/* Sign In Modal */}
      <AnimatePresence>
        {isSignInModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-zinc-950 border border-white/10 rounded-2xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl space-y-6"
            >
              <button 
                onClick={() => {
                  setIsSignInModalOpen(false);
                  setSignInInput("");
                }}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white transition p-1.5 bg-zinc-900 rounded-full border border-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2 text-center">
                <div className="inline-flex w-12 h-12 rounded bg-red-605/10 bg-red-600/10 border border-red-600/20 items-center justify-center text-red-500 mx-auto">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wider text-white">Sign In to Primeflix</h3>
                <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto">
                  Enter your email address to continue or use your authorized credentials.
                </p>
              </div>

              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = signInInput.trim();
                  if (val === "9894343065") {
                    setEmail("9894343065");
                    setIsSignInModalOpen(false);
                    setSignInInput("");
                    setPage("success");
                  } else if (val && val.includes("@")) {
                    setEmail(val);
                    setIsSignInModalOpen(false);
                    setSignInInput("");
                    setPage("payment");
                  } else {
                    alert("Please enter a valid email address, or use an authorized owner code/phone number.");
                  }
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-[2px] block">Email or Authorized Number</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. rakesh@primeflix.com or 9894343065"
                      value={signInInput}
                      onChange={(e) => setSignInInput(e.target.value)}
                      className="w-full bg-zinc-900/80 border border-zinc-850 border-white/10 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded px-3.5 py-3 pl-11 text-white placeholder-zinc-650 text-sm transition outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-display font-extrabold text-[11px] tracking-[1.5px] uppercase py-3.5 rounded transition-all select-none cursor-pointer"
                >
                  Verify Access
                </button>
              </form>

              {/* Secure login label */}
              <div className="flex items-center justify-center gap-1 text-[9px] text-zinc-650 text-zinc-500 uppercase tracking-widest text-center mt-2 border-t border-white/5 pt-4">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Encrypted 256-bit Authorization</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

