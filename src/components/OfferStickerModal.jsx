import React, { useState, useEffect } from 'react';
import { X, Sparkles, Gift, ArrowRight, Award } from 'lucide-react';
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

  const handleClaimOffer = () => {
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('toggle-quote-modal', { detail: { open: true } }));
  };

  if (!isOpen) return null;

  return (
    <aside
      key={pulseKey}
      className="offer-sticker-side-dock"
      role="region"
      aria-label="Special Silver Offer"
    >
      <div className="offer-sticker-wrapper">
        {/* Tilted Top Ribbon Badge */}
        <div className="sticker-top-ribbon">
          <Sparkles size={12} />
          <span>SILVER OFFER</span>
          <Sparkles size={12} />
        </div>

        {/* Close Button */}
        <button
          type="button"
          className="offer-sticker-close"
          onClick={handleClose}
          aria-label="Close offer popup"
        >
          <X size={16} />
        </button>

        {/* Die-Cut Sticker Card */}
        <div className="offer-sticker-card">
          <div className="sticker-pattern-bg" aria-hidden="true" />

          {/* Header */}
          <div className="sticker-header">
            <span className="sticker-brand-pill">ROYAL SIGNS SPECIAL</span>
            <h2 className="sticker-title">
              Bill More, Win <span className="silver-shimmer-text">Pure Silver!</span>
            </h2>
          </div>

          {/* Two Silver Reward Tiers */}
          <div className="sticker-tiers">
            {/* Tier 1: Above 3 Lakhs -> 10g Silver Free */}
            <div className="sticker-tier-card tier-silver-10">
              <div className="silver-coin">
                <span className="coin-weight">10g</span>
                <span className="coin-metal">SILVER</span>
              </div>
              <div className="tier-details">
                <span className="tier-bill-label">Bill Above</span>
                <div className="tier-bill-amount">₹3 Lakhs</div>
                <div className="tier-reward-pill">
                  <Gift size={12} />
                  <span>10g Free</span>
                </div>
              </div>
            </div>

            {/* Tier 2: Above 6 Lakhs -> 22g Silver Free */}
            <div className="sticker-tier-card tier-silver-22">
              <div className="best-value-tag">
                <Award size={10} />
                <span>MEGA</span>
              </div>
              <div className="silver-coin silver-coin-premium">
                <span className="coin-weight">22g</span>
                <span className="coin-metal">SILVER</span>
              </div>
              <div className="tier-details">
                <span className="tier-bill-label">Bill Above</span>
                <div className="tier-bill-amount">₹6 Lakhs</div>
                <div className="tier-reward-pill reward-pill-gold">
                  <Gift size={12} />
                  <span>22g Free</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button type="button" className="sticker-cta-btn" onClick={handleClaimOffer}>
            <span>Claim Offer Now</span>
            <ArrowRight size={16} />
          </button>

          <p className="sticker-tnc">*Valid on qualifying orders. T&amp;C apply.</p>
        </div>
      </div>
    </aside>
  );
}
