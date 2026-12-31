import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight, Layers, Hammer } from 'lucide-react';
import './OfferStickerModal.css';

export default function OfferStickerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  // Show on every page load / refresh
  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setIsOpen(true);
    }, 450);

    return () => clearTimeout(initialTimer);
  }, []);

  // Re-show / animate every 10 seconds while user is inside the website
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOpen(true);
      setPulseKey((k) => k + 1);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleGetQuote = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('toggle-quote-modal', { detail: { open: true } }));
  };

  if (!isOpen) return null;

  return (
    <aside
      key={pulseKey}
      className="offer-sticker-side-dock"
      role="region"
      aria-label="Royal Signs Specialty Works"
    >
      <div className="offer-sticker-wrapper">
        {/* Tilted Top Ribbon Badge */}
        <div className="sticker-top-ribbon">
          <Sparkles size={12} />
          <span>NEW SERVICES</span>
          <Sparkles size={12} />
        </div>

        {/* Close Button */}
        <button
          type="button"
          className="offer-sticker-close"
          onClick={handleClose}
          aria-label="Close services popup"
        >
          <X size={16} />
        </button>

        {/* Die-Cut Sticker Card */}
        <div className="offer-sticker-card">
          <div className="sticker-pattern-bg" aria-hidden="true" />

          {/* Header */}
          <div className="sticker-header">
            <span className="sticker-brand-pill">ROYAL SIGNS</span>
            <h2 className="sticker-title">
              Custom Fabrication &amp; <span className="silver-shimmer-text">Interiors</span>
            </h2>
          </div>

          {/* Two Featured Services */}
          <div className="sticker-tiers">
            {/* Service 1: SS Railings & Staircases */}
            <div className="sticker-tier-card tier-silver-10">
              <div className="service-icon-badge service-badge-ss">
                <Layers size={22} />
              </div>
              <div className="tier-details">
                <div className="service-card-title">SS Railings &amp; Staircases</div>
                <span className="service-card-sub">Modern Steel &amp; Glass</span>
              </div>
            </div>

            {/* Service 2: Wood Works */}
            <div className="sticker-tier-card tier-silver-22">
              <div className="service-icon-badge service-badge-wood">
                <Hammer size={22} />
              </div>
              <div className="tier-details">
                <div className="service-card-title">Wood Works</div>
                <span className="service-card-sub">Custom Interiors &amp; Finish</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button type="button" className="sticker-cta-btn" onClick={handleGetQuote}>
            <span>Get Free Quote</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
