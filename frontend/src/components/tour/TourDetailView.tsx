"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import PackageCard from "@/components/ui/PackageCard";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";
import { getImageUrl } from "@/lib/image";
import { PublicTourPackage } from "@/types/tour-package";
import "@/styles/tour-detail.css";
import {
  Star, MapPin, Clock, Users, Globe, Car, Shield, Mountain,
  Sun, ChevronDown, Check, X, ArrowRight, Calendar, Compass,
  Sparkles, XIcon, Images,
} from "lucide-react";

interface RelatedPackage {
  id: number; name: string; slug: string; price: string;
  duration: number; duration_type?: string; thumbnail: string; category: string;
}

interface Props {
  pkg: PublicTourPackage;
  related: RelatedPackage[];
}

const KEY_STATS = (pkg: PublicTourPackage) => [
  { icon: Clock, label: "Duration", value: `${pkg.duration} ${pkg.duration_type === "hours" ? "Hours" : "Days"}` },
  { icon: Compass, label: "Tour Type", value: (pkg.tour_type || "group").replace(/_/g, " ") },
  { icon: Mountain, label: "Difficulty", value: pkg.difficulty || "Easy" },
  { icon: Shield, label: "Cancellation", value: pkg.cancellation_policy ? "Flexible" : "Free cancel" },
];

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="tour-section-head">
      <span className="tour-kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default function TourDetailView({ pkg, related }: Props) {
  const [openDay, setOpenDay] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  const displayPrice = pkg.effective_price || pkg.price;
  const hasDiscount = Boolean(pkg.discount_type && pkg.discount_value);
  const galleryUrls = [pkg.thumbnail, ...(pkg.gallery || []).map(g => g.url)].filter(Boolean);
  const heroImage = getImageUrl(galleryUrls[0] || pkg.thumbnail);
  const stripPhotos = galleryUrls.slice(0, 6);
  const extraPhotos = Math.max(0, galleryUrls.length - 6);

  return (
    <div className="tour-detail">
      {/* Cinematic hero */}
      <section className="tour-cinematic">
        <div className="tour-cinematic__bg">
          <img src={heroImage} alt={pkg.name} />
          <div className="tour-cinematic__overlay" />
        </div>

        <div className="tour-cinematic__inner">
          <nav className="tour-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/packages">Tours</Link>
            <span>/</span>
            <span className="tour-breadcrumb__current">{pkg.name}</span>
          </nav>

          <div className="tour-cinematic__grid">
            <FadeInUp>
              <div className="tour-hero-badges">
                <span className="tour-badge tour-badge--category">{pkg.category}</span>
                {pkg.average_rating != null && pkg.average_rating > 0 && (
                  <span className="tour-badge tour-badge--rating">
                    <Star size={12} fill="currentColor" />
                    {pkg.average_rating.toFixed(1)} rating
                  </span>
                )}
                {pkg.featured && (
                  <span className="tour-badge tour-badge--featured">
                    <Sparkles size={12} />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="tour-title">{pkg.name}</h1>

              <div className="tour-meta">
                <span className="tour-meta-item">
                  <MapPin size={17} />
                  {pkg.destination}, {pkg.country}
                </span>
                <span className="tour-meta-item">
                  <Users size={17} />
                  {pkg.group_size_max ? `Up to ${pkg.group_size_max} guests` : "Flexible group size"}
                </span>
              </div>

              {(pkg.short_description || pkg.overview) && (
                <p className="tour-lead">{pkg.short_description || pkg.overview}</p>
              )}
            </FadeInUp>

            {/* Booking in hero — desktop only */}
            <FadeInUp delay={0.12} className="hidden lg:block">
              <BookingPanel
                pkg={pkg}
                displayPrice={displayPrice}
                hasDiscount={hasDiscount}
                variant="hero"
              />
            </FadeInUp>
          </div>
        </div>

        {/* Photo strip */}
        {stripPhotos.length > 1 && (
          <div className="tour-photo-strip">
            <div className="tour-photo-strip__inner">
              {stripPhotos.map((url, i) => (
                <button
                  key={url}
                  type="button"
                  className={`tour-photo-thumb ${i === stripPhotos.length - 1 && extraPhotos > 0 ? "tour-photo-thumb--more" : ""}`}
                  data-count={extraPhotos > 0 && i === stripPhotos.length - 1 ? `+${extraPhotos} more` : undefined}
                  onClick={() => setLightbox(url)}
                >
                  <img src={getImageUrl(url)} alt="" />
                </button>
              ))}
              <button
                type="button"
                className="tour-photo-thumb"
                onClick={() => setLightbox(galleryUrls[0])}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.7)" }}
                aria-label="View all photos"
              >
                <Images size={22} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Stats ribbon */}
      <div className="tour-stats-ribbon">
        <StaggerContainer className="tour-stats-ribbon__inner">
          {KEY_STATS(pkg).map((stat) => (
            <StaggerItem key={stat.label} className="tour-stat">
              <div className="tour-stat__icon">
                <stat.icon size={20} />
              </div>
              <div>
                <div className="tour-stat__label">{stat.label}</div>
                <div className="tour-stat__value">{stat.value}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Mobile booking below stats */}
      <div className="tour-detail__container lg:hidden" style={{ paddingTop: "1.5rem" }}>
        <BookingPanel pkg={pkg} displayPrice={displayPrice} hasDiscount={hasDiscount} />
      </div>

      {/* Body */}
      <div className="tour-detail__container tour-body">
        <div className="tour-main">
          <FadeInUp>
            <SectionHead kicker="Discover" title="The Experience" />
            <div className="tour-overview-grid">
              <div>
                <p className="tour-prose whitespace-pre-line">
                  {pkg.long_description || pkg.overview || "Embark on a curated journey crafted by Nexus Doha travel experts."}
                </p>
                {pkg.highlights?.length > 0 && (
                  <div className="tour-highlights">
                    {pkg.highlights.map((h, i) => (
                      <span key={i} className="tour-highlight-chip">{h}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="tour-facts-box space-y-6">
                {pkg.inclusions?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-primary-800)] mb-3 flex items-center gap-2">
                      <Check size={16} className="text-green-600" /> Included
                    </h3>
                    <ul className="tour-checklist tour-checklist--include">
                      {pkg.inclusions.map((item, i) => (
                        <li key={i}><Check size={16} className="shrink-0 mt-0.5" />{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.exclusions?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-primary-800)] mb-3 flex items-center gap-2">
                      <X size={16} className="text-red-500" /> Not Included
                    </h3>
                    <ul className="tour-checklist tour-checklist--exclude">
                      {pkg.exclusions.map((item, i) => (
                        <li key={i}><X size={16} className="shrink-0 mt-0.5" />{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {pkg.perfect_for && pkg.perfect_for.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-primary-800)] mb-3">Perfect For</h3>
                    <div className="tour-highlights">
                      {pkg.perfect_for.map((p, i) => (
                        <span key={i} className="tour-highlight-chip">{p}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </FadeInUp>

          {/* Extra details row */}
          <FadeInUp>
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { icon: Globe, label: "Languages", value: (pkg.languages || ["English"]).join(", ") },
                { icon: Car, label: "Pickup", value: pkg.pickup_location || "Hotel pickup" },
                { icon: Sun, label: "Best Time", value: pkg.best_time || "Year-round" },
                { icon: Users, label: "Group Size", value: pkg.group_size_max ? `Up to ${pkg.group_size_max}` : "Flexible" },
              ].map((item) => (
                <StaggerItem key={item.label} className="tour-info-card">
                  <item.icon size={18} className="text-[var(--color-primary-600)] mb-2" />
                  <p className="tour-info-card__label">{item.label}</p>
                  <p className="tour-info-card__value">{item.value}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeInUp>

          {pkg.itinerary?.length > 0 && (
            <FadeInUp>
              <SectionHead kicker="Itinerary" title="Your Journey" />
              <div className="tour-timeline">
                {pkg.itinerary.map((day, i) => (
                  <motion.div
                    key={day.day_number}
                    className="tour-timeline-item"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <button
                      type="button"
                      className={`tour-day-card ${openDay === i ? "is-open" : ""}`}
                      onClick={() => setOpenDay(openDay === i ? null : i)}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="tour-day-card__badge">
                            Day {day.day_number}
                            {day.time && ` · ${day.time}`}
                          </span>
                          <h3 className="tour-day-card__title">{day.title}</h3>
                          {day.location && (
                            <p className="text-xs text-[var(--color-primary-600)] mt-1 flex items-center gap-1">
                              <MapPin size={12} /> {day.location}
                            </p>
                          )}
                        </div>
                        <ChevronDown
                          size={20}
                          className="text-[var(--color-primary-500)] shrink-0 transition-transform"
                          style={{ transform: openDay === i ? "rotate(180deg)" : undefined }}
                        />
                      </div>
                      <AnimatePresence>
                        {openDay === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-[var(--color-primary-800)] mt-4 leading-relaxed border-t border-[var(--color-primary-100)] pt-4 font-medium">
                              {day.description}
                            </p>
                            {day.gallery && day.gallery.length > 0 && (
                              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                                {day.gallery.map((img) => (
                                  <button
                                    key={img.id}
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setLightbox(img.url); }}
                                    className="shrink-0 w-28 h-20 rounded-xl overflow-hidden border border-[var(--color-gray-200)]"
                                  >
                                    <img src={getImageUrl(img.url)} alt="" className="w-full h-full object-cover" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                ))}
              </div>
            </FadeInUp>
          )}

          {pkg.map_lat && pkg.map_lng && (
            <FadeInUp>
              <SectionHead kicker="Location" title="Tour Route" />
              <div className="tour-card" style={{ height: 320 }}>
                <iframe
                  title="Tour map"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${pkg.map_lat},${pkg.map_lng}&z=12&output=embed`}
                />
              </div>
            </FadeInUp>
          )}

          {pkg.gallery && pkg.gallery.length > 0 && (
            <FadeInUp>
              <SectionHead kicker="Visuals" title="Gallery" />
              <div className="tour-gallery-grid">
                {pkg.gallery.map((img, i) => (
                  <motion.button
                    key={img.id}
                    type="button"
                    className="tour-gallery-item"
                    onClick={() => setLightbox(img.url)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <img src={getImageUrl(img.url)} alt={img.name || pkg.name} />
                    <span className="tour-gallery-item__zoom">View</span>
                  </motion.button>
                ))}
              </div>
            </FadeInUp>
          )}

          <FadeInUp>
            <SectionHead kicker="Testimonials" title="Guest Reviews" />
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { text: "An unforgettable experience — perfectly organized from start to finish. The guides were knowledgeable and the itinerary was flawless.", name: "Sarah M." },
                { text: "Exceeded every expectation. Nexus Doha made our trip seamless and truly memorable. Highly recommend!", name: "Ahmed K." },
              ].map((review, i) => (
                <div key={i} className="tour-review">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={14} fill="var(--color-accent-500)" color="var(--color-accent-500)" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed relative z-10">{review.text}</p>
                  <p className="text-xs font-bold text-[var(--color-primary-700)] mt-4">{review.name}</p>
                </div>
              ))}
            </div>
          </FadeInUp>

          {pkg.faqs && pkg.faqs.length > 0 && (
            <FadeInUp>
              <SectionHead kicker="Questions" title="FAQs" />
              {pkg.faqs.map((faq, i) => (
                <div key={faq.id || i} className={`tour-faq-item ${openFaq === i ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="tour-faq-trigger"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.question}
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[var(--color-primary-500)] transition-transform"
                      style={{ transform: openFaq === i ? "rotate(180deg)" : undefined }}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="tour-faq-answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </FadeInUp>
          )}
        </div>

        {/* Desktop sticky sidebar — duplicate for scroll */}
        <aside className="hidden lg:block">
          <BookingPanel
            pkg={pkg}
            displayPrice={displayPrice}
            hasDiscount={hasDiscount}
            variant="sidebar"
          />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="tour-related">
          <div className="tour-detail__container">
            <SectionHead kicker="Explore More" title="You May Also Like" />
            <div className="tour-related__scroll">
              {related.map((r) => (
                <PackageCard
                  key={r.id}
                  slug={r.slug}
                  name={r.name}
                  price={r.price}
                  duration={r.duration}
                  duration_type={r.duration_type}
                  thumbnail={r.thumbnail}
                  category={r.category}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="tour-mobile-bar">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-[var(--color-accent-700)] font-bold">From</p>
          <p className="text-xl font-bold text-[var(--color-primary-900)]">
            {displayPrice} <span className="text-sm font-semibold text-[var(--color-primary-700)]">{pkg.currency || "QAR"}</span>
          </p>
        </div>
        <Link href={`/packages/${pkg.slug}/book`} className="tour-booking__cta" style={{ width: "auto", margin: 0, padding: "0.75rem 1.5rem" }}>
          Book Now <ArrowRight size={16} />
        </Link>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="tour-lightbox"
            onClick={() => setLightbox(null)}
          >
            <button type="button" className="tour-lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">
              <XIcon size={22} />
            </button>
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              src={getImageUrl(lightbox)}
              alt=""
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BookingPanel({
  pkg,
  displayPrice,
  hasDiscount,
  variant = "sidebar",
}: {
  pkg: PublicTourPackage;
  displayPrice: string;
  hasDiscount: boolean;
  variant?: "hero" | "sidebar";
}) {
  return (
    <motion.div
      className={`tour-booking ${variant === "hero" ? "tour-booking--hero" : "tour-booking--sidebar"}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="tour-booking__header">
        <p className="text-xs uppercase tracking-widest text-[var(--color-accent-200)] font-bold mb-1">Starting from</p>
        <div className="tour-booking__price">
          {hasDiscount && (
            <span className="tour-booking__price-old">{pkg.price}</span>
          )}
          {displayPrice}
          <span className="text-base font-semibold text-white/90 ml-1">{pkg.currency || "QAR"}</span>
        </div>
        <p className="text-xs text-white/80 mt-1 font-medium">per person · taxes included</p>
      </div>
      <div className="tour-booking__body">
        <div className="tour-booking__row">
          <Clock size={18} />
          <span>{pkg.duration} {pkg.duration_type === "hours" ? "Hours" : "Days"}</span>
        </div>
        <div className="tour-booking__row">
          <Calendar size={18} />
          <span>Flexible dates · Year-round</span>
        </div>
        <div className="tour-booking__row">
          <Shield size={18} />
          <span>{pkg.cancellation_policy ? "See cancellation policy" : "Free cancellation available"}</span>
        </div>
        <Link href={`/packages/${pkg.slug}/book`} className="tour-booking__cta">
          Book This Tour <ArrowRight size={18} />
        </Link>
        <p className="tour-booking__note">No payment required today · Reserve your spot</p>
      </div>
    </motion.div>
  );
}
