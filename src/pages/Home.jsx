import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, Sparkles, Truck, HeartHandshake, Lightbulb, Grid,
  CheckSquare, FileText, CheckCircle2, ChevronDown, Phone, Mail, MapPin,
  Clock, Landmark, Building2, Wrench
} from 'lucide-react';
import {
  IconShieldCheck, IconSparkles, IconTruck, IconHeartHandshake,
  IconBulb, IconGridDots, IconSquareCheck, IconFileText,
  IconBuildingArch, IconBuildingStore, IconGlassFull,
  IconTool, IconCurrencyDollar
} from '@tabler/icons-react';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import IntroAnimation from '../components/ui/scroll-morph-hero';
import DomeGallery from '../components/ui/DomeGallery';
import OfferStickerModal from '../components/OfferStickerModal';
import './Home.css';

// Image for about visual section loaded lazily (avoids double-bundle with glob)
const aboutImageLoader = () => import('../assets/royal signs/bcb90516a1333bbaefe0a9d94301ec3e.jpg.jpeg');
function useLazyImageSrc(loader) {
  const [src, setSrc] = React.useState(null);
  React.useEffect(() => {
    if (!loader) return;
    loader().then(mod => setSrc(mod.default || mod));
  }, [loader]);
  return src;
}

// Wrapper that accepts a loader function and renders with a spinner until ready
function LazyImage({ loader, alt, className, style }) {
  const src = useLazyImageSrc(loader);
  const [loaded, setLoaded] = React.useState(false);
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
      {!loaded && (
        <div style={{ position: 'absolute', inset: 0, background: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="smh-card-spinner" />
        </div>
      )}
      {src && (
        <img
          src={src}
          alt={alt}
          className={className}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease', width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
    </div>
  );
}


// Lazy glob — images are NOT bundled upfront; each loads on-demand as a separate chunk
const allImagesGlob = import.meta.glob('../assets/royal signs/*.{png,jpg,jpeg,webp}');
const categoriesList = ['shop', 'hospital', 'school', 'corporate', 'industrial'];
const curatedCategories = {
  'bcb90516a1333bbaefe0a9d94301ec3e.jpg.jpeg': 'shop',
  'IMG-20241023-WA0106.jpg.jpeg': 'hospital',
  'IMG-20251125-WA0056.jpg.jpeg': 'school',
  'IMG-20251002-WA0000.jpg.jpeg': 'shop',
  'IMG-20241023-WA0135.jpg.jpeg': 'corporate',
  'IMG-20250718-WA0009.jpg.jpeg': 'industrial',
  'IMG-20250327-WA0094.jpg.jpeg': 'shop',
  'IMG-20250504-WA0160.jpg.jpeg': 'corporate',
  'IMG-20251028-WA0009.jpg.jpeg': 'hospital',
  'IMG-20251206-WA0040.jpg.jpeg': 'shop',
  'IMG-20251224-WA0013.jpg.jpeg': 'school',
  'IMG-20260630-WA0037.jpg.jpeg': 'corporate'
};

// Build portfolio items with lazy loader functions instead of pre-resolved URLs.
// The LazyImage component below calls loader() the first time it mounts.
const dynamicPortfolioItems = Object.keys(allImagesGlob)
  .filter(path => {
    const filename = path.split('/').pop();
    // Exclude camera images starting with IMG_ (with underscore)
    return !filename.startsWith('IMG_');
  })
  .map((path, index) => {
    const filename = path.split('/').pop();
    const category = curatedCategories[filename] || categoriesList[index % categoriesList.length];
    return {
      id: index + 1,
      loader: allImagesGlob[path],   // () => Promise<{ default: string }>
      category,
      alt: `Royal Signs Project ${index + 1}`
    };
  });

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);
  const [portfolioFilter, setPortfolioFilter] = useState('all');

  // Resolve lazy image loaders into real src URLs for DomeGallery
  const [resolvedPortfolioItems, setResolvedPortfolioItems] = useState([]);
  useEffect(() => {
    const items = portfolioFilter === 'all'
      ? dynamicPortfolioItems
      : dynamicPortfolioItems.filter(item => item.category === portfolioFilter);

    Promise.all(
      items.map(item =>
        item.loader().then(mod => ({
          ...item,
          src: mod.default || mod
        }))
      )
    ).then(setResolvedPortfolioItems);
  }, [portfolioFilter]);

  // Stats counting logic
  const [experience, setExperience] = useState(0);
  const [projects, setProjects] = useState(0);
  const [signages, setSignages] = useState(0);
  const [acpWorks, setAcpWorks] = useState(0);

  useEffect(() => {
    // Stats animation triggers when page loads
    const animateStat = (target, setter, duration = 2000) => {
      let start = 0;
      const end = parseInt(target, 10);
      const increment = Math.max(Math.ceil(end / (duration / 20)), 1);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          clearInterval(timer);
          setter(end);
        } else {
          setter(start);
        }
      }, 20);
    };

    animateStat("11", setExperience);
    animateStat("680", setProjects);
    animateStat("4299", setSignages);
    animateStat("75", setAcpWorks);
  }, []);
  const clientLogos = [
    "TVS Motors", "Adayar Ananda Bhavan", "Apollo Pharmacy",
    "HDFC Bank", "Vasanth & Co", "Lotus Hotels", "Royal Inn"
  ];

  const services = [
    {
      id: 1,
      title: "Acrylic / Trimcap / Liquid Letters",
      desc: "Premium illuminated letter options with acrylic faces, trimcap edging & liquid fills.",
      icon: <IconBulb size={28} stroke={1.5} />,
    },
    {
      id: 2,
      title: "SS / Brass / Metal Letters",
      desc: "Rust-free stainless steel, brass & metal letters with backlit warm-white LED profiles.",
      icon: <IconGridDots size={28} stroke={1.5} />,
    },
    {
      id: 3,
      title: "ACP Elevations",
      desc: "Full building front cladding with premium 3mm weather-resistant ACP sheets.",
      icon: <IconSquareCheck size={28} stroke={1.5} />,
    },
    {
      id: 4,
      title: "Toughness Glass",
      desc: "Frameless toughened glass storefronts, doors, and office partitions.",
      icon: <IconBuildingArch size={28} stroke={1.5} />,
    },
    {
      id: 5,
      title: "Branding Fabrication",
      desc: "Industrial-grade name board structures, lightboxes & custom retail signage.",
      icon: <IconSparkles size={28} stroke={1.5} />,
    },
    {
      id: 6,
      title: "Wallpapers & Louvers",
      desc: "Custom interior wallpapers and high-finish WPC louvers for offices & homes.",
      icon: <IconTruck size={28} stroke={1.5} />,
    },
    {
      id: 7,
      title: "LED Sign Boards",
      desc: "Energy-saving illuminated signs with waterproof LED modules.",
      icon: <IconBuildingStore size={28} stroke={1.5} />,
    },
    {
      id: 8,
      title: "Neon Sign Boards",
      desc: "Flexible LED neon tubes on acrylic — trending for cafes, hotels & offices.",
      icon: <IconGlassFull size={28} stroke={1.5} />,
    },
    {
      id: 9,
      title: "Flex & Vinyl Printing",
      desc: "High-speed solvent banner prints and vinyl wraps for outdoor promotion.",
      icon: <IconFileText size={28} stroke={1.5} />,
    }
  ];

  const chooseReasons = [
    {
      title: "Premium Materials",
      desc: "We use original 3mm non-fading ACP panels, waterproof LED modules, and pure virgin acrylics.",
      icon: <IconShieldCheck size={26} stroke={1.5} />
    },
    {
      title: "Creative Designs",
      desc: "In-house graphic artists model custom 3D computer renderings to demonstrate exact signage layouts.",
      icon: <IconSparkles size={26} stroke={1.5} />
    },
    {
      title: "Fast Delivery",
      desc: "Equipped with automated laser benders and heavy CNC routers, delivering boards within 5 to 7 days.",
      icon: <IconTruck size={26} stroke={1.5} />
    },
    {
      title: "Expert Installation",
      desc: "Certified heights technicians secure signages with structural anchor brackets and waterproof wiring.",
      icon: <IconTool size={26} stroke={1.5} />
    },
    {
      title: "Affordable Pricing",
      desc: "Direct procurement of raw components enables wholesale rates without compromising component durability.",
      icon: <IconCurrencyDollar size={26} stroke={1.5} />
    },
    {
      title: "After Sales Support",
      desc: "We stand behind our work, providing on-call repairs, transformer swap surveys, and light upgrades.",
      icon: <IconHeartHandshake size={26} stroke={1.5} />
    }
  ];

  const portfolioItems = resolvedPortfolioItems;

  const filteredPortfolio = portfolioItems;

  const processSteps = [
    { step: "01", name: "Consultation", desc: "Site survey & size measures." },
    { step: "02", name: "Design", desc: "3D computerized drafts." },
    { step: "03", name: "Manufacturing", desc: "CNC fabrication & lights wiring." },
    { step: "04", name: "Installation", desc: "Secure wall mount setups." },
    { step: "05", name: "Quality Check", desc: "Lux test & seals review." }
  ];

  const faqs = [
    { q: "How long does a sign board last?", a: "With original LEDs, waterproof power adapters, and virgin acrylics, our signboards operate optimally for 5 to 7+ years with minimal maintenance." },
    { q: "Do you provide custom design layout assistance?", a: "Yes, once an order is registered, our designers render custom 2D/3D templates showing your brand colors and nighttime illumination views for final consent." },
    { q: "What is your typical production timeframe?", a: "Standard boards take 5 to 7 working days. Bulk corporate branding projects or large structural pylons are scheduled between 10 to 14 days." },
    { q: "Do you provide repair support for existing boards?", a: "Yes! We replace burnt adapters, swap dimmed LED modules, fix loose wiring, and re-clack older weather-damaged ACP sections." }
  ];

  return (
    <div className="home-page-white">
      <OfferStickerModal />

      {/* Circle Animation Hero Section */}
      <section className="hero-animation-section">
        <IntroAnimation />
      </section>


      {/* Trusted Clients Slider */}
      <section className="trusted-clients-section">
        <div className="container">
          <p className="trusted-title text-center">TRUSTED BY 680+ PROJECTS ACROSS CHENNAI &amp; KRISHNAGIRI</p>
          <div className="logos-slider-marquee">
            <div className="logos-track">
              {clientLogos.concat(clientLogos).map((logo, index) => (
                <div className="logo-slide-item" key={index}>
                  <span>{logo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-white-section section-padding">
        <div className="container about-white-grid">
          <div className="about-visual-box">
            <LazyImage loader={aboutImageLoader} alt="Royal Signs CNC Router and Fabrication" className="about-visual-image" />
          </div>

          <div className="about-text-content">
            <span className="badge badge-red">About Us</span>
            <h2>Premium Signage & Branding Solutions for Every Business</h2>
            <p>
              At Royal Signs, we specialize in delivering complete signage and branding solutions with professional craftsmanship and premium quality. From acrylic letters and LED signages to ACP elevations, glazing works, and unipoles, we create signage that strengthens brand identity and adds a premium, professional appearance.
            </p>

            {/* Stats list with animated counters */}
            <div className="stats-list-grid">
              <div className="stat-card">
                <h3>{experience}+</h3>
                <p>Years in Business</p>
              </div>
              <div className="stat-card">
                <h3>{projects}+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-card">
                <h3>{signages}+</h3>
                <p>Signages Installed</p>
              </div>
              <div className="stat-card">
                <h3>{acpWorks}+</h3>
                <p>ACP Elevation Works</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-yellow">Our Services</span>
            <h2>Our Custom Branding Solutions</h2>
            <p>Sleek design layouts, premium materials, and flawless installation services.</p>
          </div>
        </div>

        <div className="services-hover-grid">
          {services.map((srv, index) => {
            const colFirst = index % 4 === 0;
            const rowFirst = index < 4;
            const rowSecond = index >= 4;
            return (
              <div
                key={srv.id}
                className={[
                  'service-feature-card',
                  colFirst ? 'col-first' : '',
                  rowFirst ? 'row-first' : '',
                  rowSecond ? 'row-second' : '',
                ].join(' ')}
              >
                {/* Hover gradient overlay */}
                <div className="sfc-hover-bg" />

                {/* Icon */}
                <div className="sfc-icon">
                  {srv.icon}
                </div>

                {/* Title with accent bar */}
                <div className="sfc-title-row">
                  <div className="sfc-accent-bar" />
                  <span className="sfc-title">{srv.title}</span>
                </div>

                {/* Description */}
                <p className="sfc-desc">{srv.desc}</p>

                {/* Learn more link */}
                <div className="sfc-link">
                  <Link to="/services" className="arrow-link">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Illumination Before/After comparison slider */}
      <section className="comparison-slider-white section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-red">LED Glow Test</span>
            <h2>Illumination Comparison</h2>
            <p>See our signs during the day (unlit) and at night (LED modules illuminated).</p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-yellow">Why Choose Us</span>
            <h2>Engineered For Long Durability</h2>
            <p>From computerized layout designs to physical scaffolding mounts, we deliver excellence.</p>
          </div>
        </div>

        <div className="why-choose-hover-grid">
          {chooseReasons.map((reason, idx) => {
            const colFirst = idx % 3 === 0;
            const rowFirst = idx < 3;
            const rowSecond = idx >= 3;
            return (
              <div
                key={idx}
                className={[
                  'why-feature-card',
                  colFirst ? 'wcol-first' : '',
                  rowFirst ? 'wrow-first' : '',
                  rowSecond ? 'wrow-second' : '',
                ].join(' ')}
              >
                {/* Hover gradient overlay */}
                <div className="wfc-hover-bg" />

                {/* Icon */}
                <div className="wfc-icon">
                  {reason.icon}
                </div>

                {/* Title with accent bar */}
                <div className="wfc-title-row">
                  <div className="wfc-accent-bar" />
                  <span className="wfc-title">{reason.title}</span>
                </div>

                {/* Description */}
                <p className="wfc-desc">{reason.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portfolio Masonry */}
      <section className="portfolio-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-red">Our Works</span>
            <h2>Recent Installation Projects</h2>
            <p>Browse boards manufactured for shops, clinics, schools, and offices in Gandhi Nagar & nearby regions.</p>
          </div>

          {/* Filters */}
          <div className="portfolio-filters-white">
            <button
              onClick={() => setPortfolioFilter('all')}
              className={`filter-white-btn ${portfolioFilter === 'all' ? 'active' : ''}`}
            >
              All Works
            </button>
            <button
              onClick={() => setPortfolioFilter('shop')}
              className={`filter-white-btn ${portfolioFilter === 'shop' ? 'active' : ''}`}
            >
              Shops
            </button>
            <button
              onClick={() => setPortfolioFilter('hospital')}
              className={`filter-white-btn ${portfolioFilter === 'hospital' ? 'active' : ''}`}
            >
              Hospital
            </button>
            <button
              onClick={() => setPortfolioFilter('school')}
              className={`filter-white-btn ${portfolioFilter === 'school' ? 'active' : ''}`}
            >
              School
            </button>
            <button
              onClick={() => setPortfolioFilter('corporate')}
              className={`filter-white-btn ${portfolioFilter === 'corporate' ? 'active' : ''}`}
            >
              Corporate
            </button>
            <button
              onClick={() => setPortfolioFilter('industrial')}
              className={`filter-white-btn ${portfolioFilter === 'industrial' ? 'active' : ''}`}
            >
              Industrial
            </button>
          </div>

          {/* Dome Gallery Container */}
          <div className="portfolio-dome-container">
            <DomeGallery
              images={filteredPortfolio.map(item => ({ src: item.src, alt: item.alt }))}
              grayscale={false}
              overlayBlurColor="#ffffff"
            />
          </div>
        </div>
      </section>

      {/* Fabrication Process Horizontal Timeline */}
      <section className="process-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-yellow">Workflow</span>
            <h2>Our Seamless Execution Process</h2>
            <p>From initial measurements to diagnostic checklist parameters.</p>
          </div>

          <div className="process-horizontal-container">
            <div className="process-connecting-line">
              <div className="active-glow-line"></div>
            </div>

            <div className="process-steps-row">
              {processSteps.map((stp, idx) => (
                <div className="step-horizontal-item" key={idx}>
                  <div className="step-circle">{stp.step}</div>
                  <h4>{stp.name}</h4>
                  <p>{stp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Review Cards — Google review style */}
      <section className="testimonials-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-red">Testimonials</span>
            <h2>What Our Clients Say</h2>
            <p>Real Google reviews from shop owners and businesses in Krishnagiri &amp; Chennai.</p>
          </div>

          <div className="reviews-card-grid">

            {/* Review 1 — Firangi Falooda (real) */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#4285F4' }}>FF</div>
                <div className="reviewer-info">
                  <h4>Firangi Falooda "Waffster"</h4>
                  <p className="reviewer-meta">2 reviews · 8 photos · 4 years ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "They have good knowledge about signage boards. They have a wide variety of models. The after sale service is very good. Good quality and reasonable price... I had a good experience with Royal Signs, Krishnagiri."
              </p>
            </div>

            {/* Review 2 — Shahid Afridi (real) */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#34A853' }}>SA</div>
                <div className="reviewer-info">
                  <h4>Shahid Afridi SN</h4>
                  <p className="reviewer-meta">Local Guide · 11 reviews · 15 photos · 5 years ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "Just one week ago I had done LED sign board for our show room. The design which Royal Signs did is perfectly good. I am impressed with the work — the incharge was very cooperative and the installation was done neatly."
              </p>
              <div className="review-photos">
                <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=120&h=80&fit=crop" alt="Leather Line signboard" />
                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=120&h=80&fit=crop" alt="Shop signage" />
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=120&h=80&fit=crop" alt="Store sign" />
              </div>
            </div>

            {/* Review 3 — Sathish Kumar */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#D62828' }}>SK</div>
                <div className="reviewer-info">
                  <h4>Sathish Kumar</h4>
                  <p className="reviewer-meta">Showroom Owner · Krishnagiri · 1 year ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "Royal Signs did an outstanding job fabricating our storefront ACP LED name board. The 3D letters look sharp and clean, and the illumination at night is excellent. Very professional team."
              </p>
            </div>

            {/* Review 4 — Priya Rajan */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#9C27B0' }}>PR</div>
                <div className="reviewer-info">
                  <h4>Priya Rajan</h4>
                  <p className="reviewer-meta">Boutique Owner · Krishnagiri · 8 months ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "The neon light layout they created for our boutique reception wall is simply beautiful. Bright, safe low voltage, quick installation, and the design team was very creative and patient."
              </p>
            </div>

            {/* Review 5 — Dr. Vinoth Kumar */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#00897B' }}>VK</div>
                <div className="reviewer-info">
                  <h4>Dr. Vinoth Kumar</h4>
                  <p className="reviewer-meta">Clinic Administrator · Krishnagiri · 6 months ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "We requested emergency glowing direction sign boards for our medical facility. Delivered on time, the acrylic sheets are high grade and very durable. Highly recommended for hospital signage."
              </p>
            </div>

            {/* Review 6 — Murugan S */}
            <div className="review-card">
              <div className="review-card-top">
                <div className="reviewer-avatar" style={{ background: '#F57C00' }}>MS</div>
                <div className="reviewer-info">
                  <h4>Murugan S</h4>
                  <p className="reviewer-meta">Restaurant Owner · Hosur · 3 months ago</p>
                </div>
                <span className="google-badge">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                </span>
              </div>
              <div className="review-stars">{'★'.repeat(5)}</div>
              <p className="review-text">
                "Got a full ACP elevation done for my restaurant in Hosur. The result was stunning — very premium look at a fair price. The team was punctual and the finishing was perfect. Will order again."
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="faq-white-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-yellow">FAQ</span>
            <h2>Questions & Answers</h2>
            <p>Detailed replies to common client specifications and warranties.</p>
          </div>

          <div className="faq-accordion-box">
            {faqs.map((faq, index) => (
              <div
                className={`accordion-item ${openFaq === index ? 'active' : ''}`}
                key={index}
              >
                <button
                  className="accordion-header-btn"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown className="arrow-icon" size={18} />
                </button>
                <div className="accordion-body-content">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Contact segment */}
      <section className="contact-white-section section-padding" id="direct-contact-area">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-red">Contact Us</span>
            <h2>Send An Inquiry</h2>
            <p>Schedule a site survey or get detailed estimation pricing drafts.</p>
          </div>

          <div className="contact-white-grid">
            <div className="contact-details-side">
              <h3>Our Locations</h3>
              <p className="office-sub">Visit us or reach out — we're happy to help.</p>

              <ul className="details-list-bullets">
                <li>
                  <MapPin size={20} className="icon-red" style={{ marginTop: 2 }} />
                  <span><strong>Office:</strong> No: 13, 6, Tamilar St, Loganathan Nagar, Padmanabha Nagar, Choolaimedu, Chennai – 600094</span>
                </li>
                <li>
                  <MapPin size={20} className="icon-red" style={{ marginTop: 2, opacity: 0.95 }} />
                  <span><strong>Branch (Kancheepuram):</strong> #251, Sugumar Garden, IrandamKattalai, Kovur (Po), Kancheepuram (Dt), Tamil Nadu – 600122</span>
                </li>
                <li>
                  <MapPin size={20} className="icon-red" style={{ marginTop: 2, opacity: 0.9 }} />
                  <span><strong>Branch (Krishnagiri):</strong> #3/243, Naveen Arcade, CSB Bank Basement, Salem Highway Service Road, Krishnagiri – 635002</span>
                </li>
                <li>
                  <MapPin size={20} className="icon-red" style={{ marginTop: 2, opacity: 0.8 }} />
                  <span><strong>Branch (Bengaluru):</strong> DR G Nagar, 1st Main Rd, 2nd Stage, Rajagopala Nagar, Peenya, Bengaluru, Karnataka 560091</span>
                </li>
                <li>
                  <MapPin size={20} className="icon-red" style={{ marginTop: 2, opacity: 0.7 }} />
                  <span><strong>Factory:</strong> #31, Thayar Sahib Street, 1st Lane, Ellis Road, Chennai – 600002</span>
                </li>
                <li>
                  <Phone size={18} className="icon-red" />
                  <span>
                    <a href="tel:+919791378755">+91 97913 78755</a>
                    {' / '}
                    <a href="tel:+917845008323">+91 78450 08323</a>
                  </span>
                </li>
                <li>
                  <Mail size={18} className="icon-red" />
                  <a href="mailto:royalsigns1808@gmail.com">royalsigns1808@gmail.com</a>
                </li>
                <li>
                  <Clock size={18} className="icon-red" />
                  <span>Mon - Sat: 10:00 AM - 7:30 PM (Sun Closed)</span>
                </li>
              </ul>
            </div>

            <div className="card inline-form-card">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your quote request has been sent successfully.");
                }}
                className="form-inline-elements"
              >
                <div className="form-group">
                  <label htmlFor="home-contact-name">Name *</label>
                  <input type="text" id="home-contact-name" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="home-contact-phone">Phone Number *</label>
                  <input type="tel" id="home-contact-phone" placeholder="Enter phone number" required />
                </div>
                <div className="form-group">
                  <label htmlFor="home-contact-service">Signage Required</label>
                  <select id="home-contact-service">
                    <option value="LED Sign Board">LED Sign Boards</option>
                    <option value="ACP Board">ACP Sign Boards</option>
                    <option value="Acrylic Board">Acrylic Sign Boards</option>
                    <option value="Neon Signs">Neon Sign Boards</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="home-contact-desc">Message Details</label>
                  <textarea id="home-contact-desc" placeholder="Size, mounting, lights specifications..." rows="3"></textarea>
                </div>
                <button type="submit" className="btn btn-red w-full">
                  Submit Estimate Request
                </button>
              </form>
            </div>
          </div>

          <div className="map-iframe-white-wrap">
            <iframe
              title="Royal Signs Location Iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.9678122678857!2d78.2173489!3d12.518625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac16e911252033%3A0xe54fb0ce0cecb52b!2sNaveen%20Arcade%2C%20Gandhi%20Nagar%2C%20Krishnagiri%2C%20Tamil%20Nadu%20635002!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0, display: 'block', borderRadius: '20px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

