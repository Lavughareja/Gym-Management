import React, { useEffect } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { featuresData } from '@/features/marketing/data/featuresData';
import { Navbar, Footer } from '@/features/marketing/pages/Home/Home';

// ─────────────────────────────────────────────────────────────────────────────
// FeatureDetail — reads featureId from URL params
// ─────────────────────────────────────────────────────────────────────────────
export interface FeatureDetailProps {
  /** Optional fallback prop — if not provided, reads from useParams */
  featureId?: string;
  onBack?: () => void;
}
export const FeatureDetail: React.FC<FeatureDetailProps> = ({
  featureId: propFeatureId,
  onBack
}) => {
  const navigate = useNavigate();
  const params = useParams<{
    featureId: string;
  }>();
  const featureId = propFeatureId || params.featureId || '';
  const feature = featuresData[featureId];
  const handleBack = onBack || (() => navigate(-1));
  useEffect(() => {
    if (!feature) {
      handleBack();
    }
    window.scrollTo(0, 0);
  }, [feature]);
  if (!feature) return null;
  return <>
      <Navbar onLogin={() => navigate('/login')} />

      <section className="gc-hero min-h-screen pt-45 pb-30 flex items-center">
        <div className="gc-hero-glow"></div>
        <div className="gc-container">

          <div className="gc-hero-inner">
            <div>
              <div className="gc-hero-badge">
                <span className="gc-hero-badge-dot"></span>
                Feature Spotlight
              </div>
              <h1 className="gc-hero-title">
                {feature.title}
              </h1>
              <p className="gc-hero-desc mb-10">
                {feature.longDesc || feature.desc}
              </p>

              <div className="gc-hero-btns">
                <button className="gc-hero-btn-main">
                  Start Free Trial <ArrowRight className="w-[18px] h-[18px]" />
                </button>
                <button className="gc-btn-ghost py-3 px-6 [border:1px_solid_var(--gc-border)]">
                  View Pricing
                </button>
              </div>

              <div className="gc-hero-checks">
                <span className="gc-hero-check-item">
                  <CheckCircle2 size={18} color="var(--gc-success)" /> No credit card
                </span>
                <span className="gc-hero-check-item">
                  <CheckCircle2 size={18} color="var(--gc-success)" /> 14-day free trial
                </span>
                <span className="gc-hero-check-item">
                  <CheckCircle2 size={18} color="var(--gc-success)" /> Cancel anytime
                </span>
              </div>
            </div>

            {/* Right Visual */}
            <div className="gc-hero-visual">
               <div className="[background:white] rounded-3xl [box-shadow:0_24px_48px_-12px_rgba(17,24,39,0.15)] py-12 px-8 [border:1px_solid_var(--gc-border)] flex flex-col items-center text-center relative overflow-hidden">
                 <div className="w-[64px] h-[64px] rounded-2xl [background:var(--gc-primary-light)] text-[color:var(--gc-primary)] flex items-center justify-center mb-6">
                   <CheckCircle2 size={32} />
                 </div>
                 <h3 className="text-[1.5rem] font-extrabold text-[color:var(--gc-dark)] mb-3">
                   {feature.title} Module
                 </h3>
                 <p className="text-[color:var(--gc-text-muted)] leading-[1.6] mb-8">
                   Manage everything seamlessly within the GymInvite dashboard. No more spreadsheets.
                 </p>
                 <div className="w-full max-w-[280px] flex flex-col gap-3">
                   <div className="h-[12px] w-full [background:var(--gc-border)] rounded-[100px]"></div>
                   <div className="h-[12px] w-[80%] [background:var(--gc-border)] rounded-[100px] my-0 mx-auto"></div>
                   <div className="h-[12px] w-[60%] [background:var(--gc-border)] rounded-[100px] my-0 mx-auto"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>;
};
export default FeatureDetail;