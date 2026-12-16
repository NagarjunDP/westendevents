import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SEOPageData } from "@/data/seo/types";
import { buildPageSchemas, getBreadcrumbsForPage } from "@/lib/seo-utils";
import { LandingPageForm } from "./LandingPageForm";
import { LandingPageFaq } from "./LandingPageFaq";
import {
  MapPin,
  Phone,
  Users,
  CheckCircle2,
  Star,
  ShieldCheck,
  MessageCircle,
  Building2,
  Navigation,
  ArrowRight,
  Sparkles,
  Clock,
  Calendar,
  AlertTriangle,
  FileText
} from "lucide-react";

interface LandingPageLayoutProps {
  data: SEOPageData;
}

export function LandingPageLayout({ data }: LandingPageLayoutProps) {
  const schemas = buildPageSchemas(data);
  const breadcrumbs = getBreadcrumbsForPage(data);

  // Normalize dual schemas into unified local variables
  const serviceItems = data.serviceBreakdown ?? data.serviceFeatures ?? [];
  const galleryItems = (data.galleryImages ?? []).map((g) => ({
    src: g.url,
    alt: g.alt,
    caption: g.category,
  })).concat(
    (data.gallery ?? []).map((g) => ({
      src: g.src,
      alt: g.alt,
      caption: g.caption,
    }))
  );
  const pricingItems = (data.pricingPackages ?? []).map((p) => ({
    name: p.name,
    startingPrice: p.startingPrice,
    guestCount: p.guestCount,
    deliverables: p.deliverables,
    isPopular: p.isPopular ?? false,
  })).concat(
    (data.pricingSignal?.packages ?? []).map((p) => ({
      name: p.tierName,
      startingPrice: p.startingPrice,
      guestCount: p.bestFor,
      deliverables: p.inclusions,
      isPopular: false,
    }))
  );
  const faqItems = (data.faqs ?? []).map((f) => ({
    question: f.question,
    answer: f.answer ?? [f.directAnswer, f.detailedAnswer].filter(Boolean).join(" "),
  }));


  return (
    <div className="bg-[#0A0705] text-[#FAF6EF] min-h-screen font-sans selection:bg-[var(--color-brand-gold)] selection:text-black">
      {/* 1. Structured Data Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumbSchema) }}
      />
      {schemas.faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.serviceSchema) }}
      />

      {/* 2. Top Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="pt-24 sm:pt-28 pb-4 border-b border-[#241B12] bg-[#0E0A07]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-400 font-mono">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.url} className="flex items-center gap-2">
                {idx > 0 && <span className="text-[var(--color-brand-gold)]/50">/</span>}
                {idx === breadcrumbs.length - 1 ? (
                  <span className="text-[var(--color-brand-gold)] font-medium truncate max-w-[200px] sm:max-w-none">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    href={crumb.url.replace("https://www.westendevent.com", "") || "/"}
                    className="hover:text-[var(--color-brand-gold)] transition-colors"
                  >
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* 3. Hero Section with Inquiry Form */}
      <header className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-[#22180F]">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[var(--color-brand-gold)]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-20 right-10 w-[400px] h-[300px] bg-[#B28A32]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Heading & Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-brand-gold)]/15 border border-[var(--color-brand-gold)]/40 text-[var(--color-brand-gold)] text-xs font-mono uppercase tracking-widest font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{data.heroBadge}</span>
              </div>

              {/* Main H1 */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15]">
                {data.h1}
              </h1>

              {/* Author Byline & Freshness */}
              {(data.authorByline || data.lastUpdated) && (
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-400">
                  {data.authorByline && (
                    <span>
                      Editorial Planner: <strong className="text-white">{data.authorByline.name}</strong> ({data.authorByline.role})
                    </span>
                  )}
                  {data.lastUpdated && (
                    <span className="inline-flex items-center gap-1 text-[var(--color-brand-gold)]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Last Updated: {data.lastUpdated}</span>
                    </span>
                  )}
                </div>
              )}

              {/* Verified Authority Bar */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-1.5 text-[#F5B041]">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-white ml-1">4.9 / 5.0</span>
                  <span className="text-gray-400">(142+ Verified Reviews)</span>
                </div>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <div className="flex items-center gap-1 text-[var(--color-brand-gold)]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% In-House Production</span>
                </div>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <div className="flex items-center gap-1 text-gray-400">
                  <MapPin className="w-4 h-4 text-[var(--color-brand-gold)]" />
                  <span>{data.location}, Maharashtra</span>
                </div>
              </div>

              {/* Direct Answer Block (AEO / Answer Engines) */}
              {data.directAnswer && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#17100B] border-l-4 border-[var(--color-brand-gold)] border border-[#2B1D12] text-xs sm:text-sm text-gray-200 leading-relaxed shadow-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-[var(--color-brand-gold)]" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-brand-gold)] font-bold">
                      Direct Answer &amp; Quick Takeaways
                    </span>
                  </div>
                  <p className="font-light">{data.directAnswer}</p>
                </div>
              )}

              {/* Comprehensive Local Intro Copy */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                {data.heroIntro}
              </p>

              {/* Quick Metrics Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {data.quickMetrics.map((metric, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#140E0A] border border-[var(--color-brand-gold)]/20 text-center hover:border-[var(--color-brand-gold)]/40 transition-colors"
                  >
                    <span className="font-serif text-lg sm:text-xl font-bold text-[var(--color-brand-gold)] block">
                      {metric.value}
                    </span>
                    <span className="text-[11px] font-mono uppercase text-gray-400 tracking-wider">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Instant Call & WhatsApp Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+919923590038"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-brand-gold)] text-black font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-white hover:shadow-[0_0_25px_rgba(201,168,76,0.6)] transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Director: +91 99235 90038</span>
                </a>
                <a
                  href={`https://wa.me/919923590038?text=Hello%20Westend%20Events!%20I'm%20planning%20an%20event%20in%20${encodeURIComponent(data.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-[#25D366] hover:text-white transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Right Column: High-Intent Instant Inquiry Card */}
            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#130D08] border border-[var(--color-brand-gold)]/40 shadow-[0_10px_40px_rgba(0,0,0,0.6)] relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-gold)]/10 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-1 mb-5">
                  <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block">
                    FAST TRACK ESTIMATE
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    Request a Customized Proposal
                  </h3>
                  <p className="text-xs text-gray-400 font-light">
                    Direct callback from our senior event director in {data.location} within 30 minutes.
                  </p>
                </div>

                <LandingPageForm
                  targetKeyword={data.targetKeyword}
                  location={data.location}
                  serviceCategory={data.serviceCategory}
                />
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* 4. Distance & Transit Practical Info Strip */}
      <section className="py-8 bg-[#0D0906] border-b border-[#1F160E]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#140E0A] border border-[#22180F]">
              <div className="w-8 h-8 rounded-full bg-[var(--color-brand-gold)]/15 border border-[var(--color-brand-gold)]/30 flex items-center justify-center shrink-0 text-[var(--color-brand-gold)]">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A8937D] font-bold block">
                  Transit from Mumbai
                </span>
                <p className="text-xs text-gray-200 mt-0.5">{data.distanceInfo.fromMumbai}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#140E0A] border border-[#22180F]">
              <div className="w-8 h-8 rounded-full bg-[var(--color-brand-gold)]/15 border border-[var(--color-brand-gold)]/30 flex items-center justify-center shrink-0 text-[var(--color-brand-gold)]">
                <Navigation className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A8937D] font-bold block">
                  Transit from Pune
                </span>
                <p className="text-xs text-gray-200 mt-0.5">{data.distanceInfo.fromPune}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#140E0A] border border-[#22180F]">
              <div className="w-8 h-8 rounded-full bg-[var(--color-brand-gold)]/15 border border-[var(--color-brand-gold)]/30 flex items-center justify-center shrink-0 text-[var(--color-brand-gold)]">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-[#A8937D] font-bold block">
                  Nearest Transit Hubs
                </span>
                <p className="text-xs text-gray-200 mt-0.5">{data.distanceInfo.nearestTransit}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Empanelled Venues Section */}
      <section className="py-16 md:py-24 border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              EXCLUSIVE PARTNERSHIPS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Empanelled Venues & Resorts in {data.location}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
              We coordinate directly with property general managers to secure complimentary upgrades, flexible curfews, and exclusive Maharaj kitchen rights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.empanelledVenues.map((venue, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#120D09] border border-[var(--color-brand-gold)]/25 hover:border-[var(--color-brand-gold)]/70 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:-translate-y-1"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] text-[10px] font-mono uppercase font-bold tracking-wider mb-3">
                    <Building2 className="w-3 h-3" />
                    <span>{venue.type}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[var(--color-brand-gold)] transition-colors mb-2">
                    {venue.name}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light mb-4">
                    {venue.highlight}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#231A12] flex items-center justify-between text-xs font-mono text-gray-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[var(--color-brand-gold)]" />
                    <span>{venue.guestCapacity}</span>
                  </span>
                  <a
                    href={`https://wa.me/919923590038?text=I%20am%20interested%20in%20booking%20${encodeURIComponent(venue.name)}%20for%20an%20event`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-brand-gold)] hover:underline text-[11px]"
                  >
                    Check Availability →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. Venue Comparison Matrix (Phase 2) */}
      {data.venueComparison && data.venueComparison.length > 0 && (
        <section className="py-16 md:py-24 border-b border-[#22180F] bg-[#0C0805]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
                COMPARATIVE VENUE MATRIX
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {data.venueComparisonTitle || `Venue Comparison & Honest Pros & Cons in ${data.location}`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
                Objective on-ground evaluation by Westend Events production engineers. No sponsored listings.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#271C12]">
              <table className="w-full text-left text-xs sm:text-sm text-gray-300">
                <thead className="bg-[#17100B] text-[var(--color-brand-gold)] font-mono text-[11px] uppercase tracking-wider border-b border-[#271C12]">
                  <tr>
                    <th className="p-4 sm:p-5">Venue Property</th>
                    <th className="p-4 sm:p-5">Capacity</th>
                    <th className="p-4 sm:p-5">Best Suited For</th>
                    <th className="p-4 sm:p-5">Key Advantages (Pros)</th>
                    <th className="p-4 sm:p-5">Constraints (Cons)</th>
                    <th className="p-4 sm:p-5">Estimated Budget</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#20160E] bg-[#100B07]">
                  {data.venueComparison.map((v, i) => (
                    <tr key={i} className="hover:bg-[#150F0A] transition-colors">
                      <td className="p-4 sm:p-5 font-serif font-bold text-white whitespace-nowrap">
                        {v.venue}
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-xs">{v.capacity}</td>
                      <td className="p-4 sm:p-5 font-light text-gray-300">{v.bestFor}</td>
                      <td className="p-4 sm:p-5">
                        <ul className="space-y-1">
                          {v.pros.map((pro, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-1.5 text-xs text-gray-300">
                              <span className="text-[#25D366] font-bold">✓</span>
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 sm:p-5">
                        <ul className="space-y-1">
                          {v.cons.map((con, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-1.5 text-xs text-gray-400">
                              <span className="text-red-400 font-bold">✕</span>
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="p-4 sm:p-5 font-mono text-[var(--color-brand-gold)] font-bold whitespace-nowrap">
                        {v.estimatedCost}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 5C. Practical Logistics, Curfews & Permissions Guide (Phase 2) */}
      {data.logisticsGuide && (
        <section className="py-16 md:py-24 border-b border-[#22180F] bg-[#0E0A07]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
                REGULATORY &amp; LOGISTICAL CHECKLIST
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Practical Event Regulations in {data.location}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
                Mandatory municipal permits, outdoor noise cutoffs, weather contingencies, and transit advice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.logisticsGuide.noiseCurfew && (
                <div className="p-6 rounded-2xl bg-[#140E0A] border border-[#271C12]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] flex items-center justify-center mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white mb-2">Noise &amp; Music Curfew</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{data.logisticsGuide.noiseCurfew}</p>
                </div>
              )}

              {data.logisticsGuide.monsoonNotes && (
                <div className="p-6 rounded-2xl bg-[#140E0A] border border-[#271C12]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] flex items-center justify-center mb-4">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white mb-2">Weather &amp; Monsoon Advice</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{data.logisticsGuide.monsoonNotes}</p>
                </div>
              )}

              {data.logisticsGuide.permits && data.logisticsGuide.permits.length > 0 && (
                <div className="p-6 rounded-2xl bg-[#140E0A] border border-[#271C12]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] flex items-center justify-center mb-4">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white mb-2">Required Licenses &amp; Permits</h3>
                  <ul className="space-y-1.5 text-xs text-gray-300 font-light">
                    {data.logisticsGuide.permits.map((p, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[var(--color-brand-gold)] font-bold">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {data.logisticsGuide.travelAdvice && (
                <div className="p-6 rounded-2xl bg-[#140E0A] border border-[#271C12]">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-gold)]/10 text-[var(--color-brand-gold)] flex items-center justify-center mb-4">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white mb-2">Transit &amp; Expressway Guide</h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">{data.logisticsGuide.travelAdvice}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. Deep Service Breakdown (4 Pillars) */}
      <section className="py-16 md:py-24 bg-[#0B0805] border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              COMPREHENSIVE EXECUTION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              End-to-End Production Scope in {data.location}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
              From our local warehouse and fabrication workshops, we manage every layer of your celebration with zero third-party markups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceItems.map((service, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl bg-[#140E0A] border border-[var(--color-brand-gold)]/30 hover:border-[var(--color-brand-gold)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[var(--color-brand-gold)]/15 border border-[var(--color-brand-gold)]/40 flex items-center justify-center font-mono font-bold text-sm text-[var(--color-brand-gold)]">
                    0{i + 1}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Curated Image Gallery */}
      <section className="py-16 md:py-24 border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              VISUAL EXCELLENCE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Recent Production Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
              Real high-resolution photographs from our luxury weddings, concerts, and enterprise conferences.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((img, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden border border-[#2B2014] bg-[#120D09] aspect-[4/3] shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--color-brand-gold)]/90 text-black text-[10px] font-mono uppercase font-bold tracking-wider mb-1">
                    {img.caption}
                  </span>
                  <p className="text-xs text-white font-medium line-clamp-1">
                    {img.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transparent Pricing Packages */}
      <section className="py-16 md:py-24 bg-[#0A0704] border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              TRANSPARENT ESTIMATES
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Event Planning Packages in {data.location}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
              Clear itemized pricing reflecting complete turnkey production. Custom packages available upon consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {pricingItems.map((pkg, i) => (
              <div
                key={i}
                className={`p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 relative ${
                  pkg.isPopular
                    ? "bg-gradient-to-b from-[#1E160D] via-[#161009] to-[#120D08] border-2 border-[var(--color-brand-gold)] shadow-[0_0_35px_rgba(201,168,76,0.25)] md:-translate-y-2"
                    : "bg-[#130E0A] border border-[#261C12] hover:border-[var(--color-brand-gold)]/50"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[var(--color-brand-gold)] text-black text-[10px] font-mono uppercase font-bold tracking-widest shadow-md">
                    MOST REQUESTED
                  </div>
                )}

                <div>
                  <span className="text-[11px] font-mono uppercase text-gray-400 block mb-1">
                    {pkg.guestCount}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-[#291F15]">
                    <span className="text-xs font-mono text-gray-400">Starting from</span>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-brand-gold)]">
                      {pkg.startingPrice}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-gold)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/919923590038?text=I%20am%20interested%20in%20the%20${encodeURIComponent(pkg.name)}%20package%20for%20${encodeURIComponent(data.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all duration-300 flex items-center justify-center gap-2 ${
                    pkg.isPopular
                      ? "bg-[var(--color-brand-gold)] text-black hover:bg-white hover:shadow-[0_0_20px_rgba(201,168,76,0.5)]"
                      : "bg-[#1E1710] text-gray-200 border border-[var(--color-brand-gold)]/40 hover:bg-[var(--color-brand-gold)] hover:text-black"
                  }`}
                >
                  <span>Book This Package</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8B. Sample 3-Day Event Itinerary (Phase 2) */}
      {data.itinerary && data.itinerary.length > 0 && (
        <section className="py-16 md:py-24 border-b border-[#22180F] bg-[#0A0704]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
                PRODUCTION RUN-SHEET
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {data.itineraryTitle || `Sample 3-Day Wedding Itinerary in ${data.location}`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
                Battle-tested celebration flow designed to maximize guest enjoyment and seamless transition between ceremonies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.itinerary.map((dayItem, dIdx) => (
                <div
                  key={dIdx}
                  className="p-6 sm:p-8 rounded-3xl bg-[#130D08] border border-[var(--color-brand-gold)]/30 hover:border-[var(--color-brand-gold)] transition-colors shadow-lg"
                >
                  <div className="inline-block px-3 py-1 rounded-full bg-[var(--color-brand-gold)]/15 text-[var(--color-brand-gold)] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                    {dayItem.day}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white mb-5">{dayItem.title}</h3>
                  <div className="space-y-4">
                    {dayItem.schedule.map((slot, sIdx) => (
                      <div key={sIdx} className="border-l-2 border-[var(--color-brand-gold)]/40 pl-3.5 space-y-1">
                        <span className="font-mono text-xs text-[var(--color-brand-gold)] font-bold block">
                          {slot.time} — {slot.activity || slot.event}
                        </span>
                        <p className="text-xs text-gray-300 font-light leading-relaxed">{slot.details || slot.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8C. Real Cost Drivers & Savings Breakdown (Phase 2) */}
      {data.costDrivers && data.costDrivers.length > 0 && (
        <section className="py-16 md:py-24 border-b border-[#22180F] bg-[#0E0A07]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
                FINANCIAL TRANSPARENCY
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {data.costDriversTitle || `What Drives Wedding Costs in ${data.location}?`}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
                Understand where your budget goes and how in-house production saves ₹3 Lakhs to ₹8 Lakhs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.costDrivers.map((driver, idx) => {
                const title = driver.factor || driver.category || "Cost Factor";
                const desc = driver.impact || driver.impactFactors || "";
                const tip = driver.savingsTip || (driver.typicalRange ? `Estimated Range: ${driver.typicalRange}` : undefined);
                return (
                  <div key={idx} className="p-6 rounded-2xl bg-[#140E0A] border border-[#271C12] space-y-3">
                    <h3 className="font-serif text-base font-bold text-white">{title}</h3>
                    {desc && <p className="text-xs text-gray-300 font-light leading-relaxed">{desc}</p>}
                    {tip && (
                      <div className="p-3 rounded-xl bg-[#090604] border border-[var(--color-brand-gold)]/20 text-xs">
                        <span className="text-[var(--color-brand-gold)] font-bold block mb-0.5">
                          {driver.typicalRange ? "💰 Investment Range:" : "💰 Planner Savings Tip:"}
                        </span>
                        <span className="text-gray-300 font-light">{tip}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 9. Real Case Study Spotlight */}
      {data.caseStudy && (
        <section className="py-16 md:py-24 border-b border-[#22180F]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#17110B] via-[#1C140D] to-[#17110B] border border-[var(--color-brand-gold)]/40 shadow-xl relative overflow-hidden">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-brand-gold)]/15 text-[var(--color-brand-gold)] text-[10px] font-mono uppercase font-bold tracking-widest mb-4">
                <span>LOCAL CASE STUDY SPOTLIGHT</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                {data.caseStudy.headline || (typeof data.caseStudy.testimonial === "object" ? data.caseStudy.testimonial?.clientName : "Local Success Story")}
              </h2>
              
              {typeof data.caseStudy.testimonial === "object" && (
                <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400 mb-6">
                  <span className="text-[var(--color-brand-gold)]">{data.caseStudy.testimonial.venueName}</span>
                  <span>•</span>
                  <span>{data.caseStudy.testimonial.clientRoleOrEvent}</span>
                </div>
              )}

              <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                <p>{data.caseStudy.story}</p>
                {typeof data.caseStudy.testimonial === "object" && data.caseStudy.testimonial.quote && (
                  <blockquote className="pt-4 mt-4 border-t border-[#2F2317] italic text-[var(--color-brand-gold)] font-serif text-base sm:text-lg">
                    "{data.caseStudy.testimonial.quote}"
                  </blockquote>
                )}
                {typeof data.caseStudy.testimonial === "string" && (
                  <blockquote className="pt-4 mt-4 border-t border-[#2F2317] italic text-[var(--color-brand-gold)] font-serif text-base sm:text-lg">
                    "{data.caseStudy.testimonial}"
                  </blockquote>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. Interactive FAQ Accordion (Targeted for Google AI Overviews & Snippets) */}
      <section className="py-16 md:py-24 bg-[#0A0704] border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              EXPERT ANSWERS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Frequently Asked Questions: {data.targetKeyword}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light">
              Clear, practical advice regarding venues, weather contingencies, noise laws, and logistics.
            </p>
          </div>

          <LandingPageFaq faqs={faqItems} />
        </div>
      </section>

      {/* 11. Hub-and-Spoke Internal Mesh Links */}
      <section className="py-16 md:py-24 border-b border-[#22180F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[10px] font-mono text-[var(--color-brand-gold)] uppercase tracking-[0.25em] font-bold block mb-2">
              EXPLORE MORE DESTINATIONS & SERVICES
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Related Event Guides & Nearby Hubs
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[...(data.relatedServiceSlugs ?? []), ...(data.nearbyLocationSlugs ?? [])].map((slug) => {
              const formattedName = slug
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  className="px-4 py-2.5 rounded-xl bg-[#140E0A] border border-[var(--color-brand-gold)]/30 text-xs text-gray-200 hover:text-[var(--color-brand-gold)] hover:border-[var(--color-brand-gold)] transition-all duration-300 flex items-center gap-1.5 shadow-sm"
                >
                  <span>{formattedName}</span>
                  <ArrowRight className="w-3 h-3 text-[var(--color-brand-gold)]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Sticky Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0E0A07]/95 backdrop-blur-md border-t border-[var(--color-brand-gold)]/30 p-3 sm:hidden flex items-center gap-2">
        <a
          href="tel:+919923590038"
          className="flex-1 py-3 rounded-xl bg-[#1E1710] border border-[var(--color-brand-gold)]/40 text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <Phone className="w-3.5 h-3.5 text-[var(--color-brand-gold)]" />
          <span>Call Now</span>
        </a>
        <a
          href={`https://wa.me/919923590038?text=Hello%20Westend%20Events!%20Inquiring%20about%20${encodeURIComponent(data.targetKeyword)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 rounded-xl bg-[var(--color-brand-gold)] text-black font-bold text-xs flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
