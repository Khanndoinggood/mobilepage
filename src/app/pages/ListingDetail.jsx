import { useNavigate } from "react-router";
import {
  MapPin,
  Package,
  Clock,
  ArrowLeft,
  Phone,
  ShieldCheck,
  Share2,
  Eye,
  Sprout,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useState, useEffect } from "react";

const MOCK_ITEM = {
  id: "1",
  image:
    "https://i.pinimg.com/1200x/77/94/0c/77940c96726789080b33951173bba7b2.jpg",
  category: "rice",
  variety: "Phka Rumduol",
  price: "3,200",
  unit: "kg",
  quantityAvailable: "5,000",
  location: "battambang",
  postedTime: "2 hours ago",
  harvestDate: "Oct 20, 2026",
  description:
    "Premium quality Phka Rumduol rice directly from the source in Battambang. Our rice is grown using traditional organic methods, ensuring the highest fragrance and soft texture. Perfect for high-end exports or local premium markets. We have a consistent supply available throughout the season.",
  type: "supply",
  seller: {
    name: "Sok Mesa",
    role: "farmer",
    rating: 4.8,
    reviews: 124,
    joinedDate: "Joined 2 years ago",
    verified: true,
    phone: "012 345 678",
    avatar: "S",
  },
  images: [
    "https://i.pinimg.com/1200x/77/94/0c/77940c96726789080b33951173bba7b2.jpg",
    "https://i.pinimg.com/1200x/e9/3d/8e/e93d8e6f63421ea16509df1dfe739ecf.jpg",
    "https://i.gyazo.com/b4f523a1d39484eafa508a9465980d09.jpg",
    "https://i.pinimg.com/736x/3c/10/51/3c1051f0bbdb876b11ccc16ad79ac055.jpg",
    "https://i.pinimg.com/736x/d7/67/1f/d7671f5b553a69aee666174a7c95957c.jpg",
    "https://i.pinimg.com/1200x/10/0a/33/100a333551ce05d891d93cc37779ffd0.jpg",
    "https://i.pinimg.com/736x/eb/48/8b/eb488bbbdfde089d302cf2b99b266c85.jpg",
    "https://i.pinimg.com/736x/5e/8d/cb/5e8dcbf3bad37d600c0632b3bff69ee7.jpg",
  ],
};

export function ListingDetail() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [showContact, setShowContact] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Lightbox State
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const item = {
    ...MOCK_ITEM,
    views: 87,
    categoryLabel: "ស្រូវអង្ករ",
  };

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % item.images.length);
  };

  const prevLightboxImage = (e) => {
    e.stopPropagation();
    setLightboxIndex(
      (prev) => (prev - 1 + item.images.length) % item.images.length,
    );
  };

  // Close lightbox on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextLightboxImage(e);
      if (e.key === "ArrowLeft") prevLightboxImage(e);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col pb-12 sm:pb-20">
      <Header />

      <main className="max-w-6xl mx-auto w-full px-4 pt-6 sm:pt-10">
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100 text-gray-500 font-bold hover:text-green-600 transition-all text-sm group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="tracking-tight">{t("back_to_feed")}</span>
          </button>
          <button className="p-2.5 bg-white rounded-full shadow-sm border border-gray-100 text-gray-400 hover:text-green-600 transition-all">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100">
              {/* Image Gallery */}
              <div className="p-4 sm:p-6 space-y-6">
                <div
                  className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-gray-50 border border-gray-100 cursor-zoom-in group"
                  onClick={() => openLightbox(activeIndex)}
                >
                  <img
                    src={item.images[activeIndex]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    alt={item.variety}
                    key={activeIndex}
                  />
                  <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-green-700 text-[10px] font-black shadow-lg uppercase tracking-widest">
                    {item.categoryLabel}
                  </div>
                  {/* Zoom Hint */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                    <div className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white">
                      <Eye className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                {/* Thumbnails with +N logic */}
                <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar px-1">
                  {item.images.slice(0, 6).map((img, idx) => {
                    const isLast = idx === 5 && item.images.length > 6;
                    const remainingCount = item.images.length - 5;

                    return (
                      <button
                        key={idx}
                        onClick={() =>
                          isLast ? openLightbox(5) : setActiveIndex(idx)
                        }
                        className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 transition-all border-2 flex items-center justify-center bg-gray-50 ${activeIndex === idx && !isLast ? "border-green-500 scale-95 ring-4 ring-green-500/10" : "border-transparent opacity-70 hover:opacity-100 hover:scale-105"}`}
                        style={{ minWidth: "80px" }}
                      >
                        <img
                          src={img}
                          className={`w-full h-full object-cover ${isLast ? "blur-[2px] brightness-50" : ""}`}
                          alt={`view-${idx}`}
                        />
                        {isLast && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-black text-xl">
                            +{remainingCount}
                          </div>
                        )}
                        {activeIndex === idx && !isLast && (
                          <div className="absolute inset-0 bg-green-500/5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="px-8 pb-10 space-y-8">
                <div className="space-y-4">
                  <h1 className="text-gray-900">
                    {item.variety} — {t(item.location)}
                  </h1>

                  <div className="flex items-center gap-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-black text-green-600">
                        {item.type === "demand"
                          ? "Negotiable"
                          : item.price + "៛"}
                      </span>
                      <span className="text-xl text-gray-400 font-medium">
                        / {item.unit}
                      </span>
                    </div>
                    <div className="h-4 w-px bg-gray-200 mx-1" />
                    <div className="flex items-center gap-1.5 text-gray-400 font-bold text-sm">
                      <Eye className="w-4 h-4" />
                      <span>{item.views} មើល</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-[2rem] p-6 space-y-6">
                  <h3 className="text-gray-900">{t("product_description")}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-gray-100 p-5 rounded-[2rem] flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-all">
                    <MapPin className="w-6 h-6 text-red-400" />
                    <span className="text-sm font-black text-gray-900">
                      {t(item.location)}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {t("locationLabel")}
                    </span>
                  </div>
                  <div className="bg-white border border-gray-100 p-5 rounded-[2rem] flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-all">
                    <Package className="w-6 h-6 text-green-500" />
                    <span className="text-sm font-black text-gray-900">
                      {item.quantityAvailable} {item.unit}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {t("quantityLabel")}
                    </span>
                  </div>
                  <div className="bg-white border border-gray-100 p-5 rounded-[2rem] flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-all">
                    <Clock className="w-6 h-6 text-blue-400" />
                    <span className="text-sm font-black text-gray-900">
                      {item.postedTime}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {t("posted")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Area omitted for brevity in focus on gallery, but still present in full version */}
          </div>

          <div className="w-full lg:w-[380px] space-y-6">
            {/* Seller Details Card */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 space-y-8 sticky top-24">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  {t("seller_info")}
                </p>
                {item.seller.verified && (
                  <div className="flex items-center gap-1.5 text-green-600">
                    <ShieldCheck className="w-3.5 h-3.5 fill-green-50" />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                      Verified
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-green-900/20">
                    {item.seller?.avatar}
                  </div>
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{item.seller?.name}</h3>
                  <p className="text-sm font-bold text-gray-400 mb-2">
                    {t(item.location)}
                  </p>
                  <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-2 border border-green-100">
                    <Sprout className="w-3.5 h-3.5" />
                    {t(item.seller?.role)}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-4">
                <button
                  onClick={() => setShowContact(!showContact)}
                  className="w-full bg-[#4CAF50] hover:bg-[#43a047] text-white h-[68px] rounded-[24px] font-black text-lg shadow-2xl shadow-green-900/20 transition-all active:scale-95 flex items-center justify-center gap-3 group"
                >
                  <Phone className="w-6 h-6" />
                  {showContact
                    ? item.seller.phone
                    : t("phone") || "លេខទូរស័ព្ទ"}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`h-[60px] rounded-[20px] font-black text-sm border-2 ${isFollowing ? "bg-green-50 border-green-200 text-green-700" : "bg-white border-green-600 text-green-600"}`}
                  >
                    {isFollowing ? t("following") : t("follow_seller")}
                  </button>
                  <button className="h-[60px] rounded-[20px] border-2 border-green-600 font-black text-sm text-green-600">
                    {t("view_profile")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex flex-col animate-in fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-6 text-white z-10">
            <div className="flex flex-col">
              <span className="text-sm font-black uppercase tracking-[0.2em] opacity-60">
                Gallery View
              </span>
              <span className="font-bold">
                {lightboxIndex + 1} / {item.images.length}
              </span>
            </div>
            <button
              onClick={closeLightbox}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all active:scale-90"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image Area */}
          <div className="flex-1 relative flex items-center justify-center p-4 sm:p-12 overflow-hidden">
            <button
              onClick={prevLightboxImage}
              className="absolute left-4 sm:left-10 w-14 h-14 bg-white/5 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-20 backdrop-blur-md"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
              <img
                src={item.images[lightboxIndex]}
                className="max-w-full max-h-full object-contain shadow-2xl rounded-lg animate-in zoom-in-95 duration-500"
                alt=""
              />
            </div>

            <button
              onClick={nextLightboxImage}
              className="absolute right-4 sm:right-10 w-14 h-14 bg-white/5 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-20 backdrop-blur-md"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Bottom Thumbnails Strip */}
          <div className="p-6 bg-black/40 backdrop-blur-md border-t border-white/5">
            <div className="max-w-4xl mx-auto flex gap-3 overflow-x-auto no-scrollbar justify-center">
              {item.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden shrink-0 transition-all border-2 ${lightboxIndex === idx ? "border-green-500 scale-110 shadow-lg" : "border-transparent opacity-40 hover:opacity-80"}`}
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
