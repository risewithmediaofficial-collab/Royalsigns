import React, { useState, useEffect } from 'react';
import { X, Sparkles, Gift, ArrowRight, Award } from 'lucide-react';
import './OfferStickerModal.css';

const SESSION_KEY = 'royal_signs_silver_offer_dismissed';

export default function OfferStickerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup when user opens the home screen (once per browser session)
    const alreadyDismissed = sessionStorage.getItem(SESSION_KEY);
    if (alreadyDismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll while popup is visible
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem(SESSION_KEY, '1');
  };

  const handleClaimOffer = () => {
    handleClose();
    window.dispatchEvent(new CustomEvent('toggle-quote-modal', { detail: { open: true } }));
  };

  if (!isOpen) return null;

  return (
    <div
      className="offer-sticker-overlay"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-sticker-title"
    >
      <div className="offer-sticker-wrapper" onClick={(e) => e.stopPropagation()}>
        {/* Tilted Top Ribbon Badge */}
        <div className="sticker-top-ribbon">
          <Sparkles size={14} />
          <span>EXCLUSIVE SILVER OFFER</span>
          <Sparkles size={14} />
        </div>

        {/* Close Button */}
        <button
          type="button"
          className="offer-sticker-close"
          onClick={handleClose}
          aria-label="Close offer popup"
        >
          <X size={20} />
        </button>

        {/* Die-Cut Sticker Card */}
        <div className="offer-sticker-card">
          <div className="sticker-pattern-bg" aria-hidden="true" />

          {/* Header */}
          <div className="sticker-header">
            <span className="sticker-brand-pill">ROYAL SIGNS SPECIAL</span>
            <h2 id="offer-sticker-title" className="sticker-title">
              Bill More, Win <span className="silver-shimmer-text">Pure Silver!</span>
            </h2>
            <p className="sticker-subtitle">
              Book your signage project today &amp; take home guaranteed silver rewards
            </p>
          </div>

          {/* Two Silver Reward Tiers */}
          <div className="sticker-tiers">
            {/* Tier 1: Above 3 Lakhs -> 10g Silver Free */}
            <div className="sticker-tier-card tier-silver-10">
              <div className="tier-coin-badge">
                <div className="silver-coin">
                  <span className="coin-weight">10g</span>
                  <span className="coin-metal">SILVER</span>
                </div>
              </div>
              <div className="tier-details">
                <span className="tier-bill-label">Bill Above</span>
                <div className="tier-bill-amount">₹3 Lakhs</div>
                <div className="tier-reward-pill">
                  <Gift size={14} />
                  <span>10g Silver Free</span>
                </div>
              </div>
            </div>

            {/* Tier 2: Above 6 Lakhs -> 22g Silver Free */}
            <div className="sticker-tier-card tier-silver-22">
              <div className="best-value-tag">
                <Award size={12} />
                <span>MEGA REWARD</span>
              </div>
              <div className="tier-coin-badge">
                <div className="silver-coin silver-coin-premium">
                  <span className="coin-weight">22g</span>
                  <span className="coin-metal">SILVER</span>
                </div>
              </div>
              <div className="tier-details">
                <span className="tier-bill-label">Bill Above</span>
                <div className="tier-bill-amount">₹6 Lakhs</div>
                <div className="tier-reward-pill reward-pill-gold">
                  <Gift size={14} />
                  <span>22g Silver Free</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA & Footer */}
          <div className="sticker-actions">
            <button type="button" className="sticker-cta-btn" onClick={handleClaimOffer}>
              <span>Claim Offer &amp; Get Free Quote</span>
              <ArrowRight size={18} />
            </button>
            <button type="button" className="sticker-dismiss-link" onClick={handleClose}>
              Maybe later, continue browsing
            </button>
          </div>

          <p className="sticker-tnc">*Offer valid on qualifying signage orders. T&amp;C apply.</p>
        </div>
      </div>
    </div>
  );
}
