import React, { useState } from 'react';
import { Award, Compass, Users, Calendar, Dumbbell } from 'lucide-react';
interface GymZone {
  name: string;
  size: string;
  gear: string;
  capacity: string;
  description: string;
}
interface Trainer {
  name: string;
  role: string;
  bio: string;
  initials: string;
  color: string;
}
export const About: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('Powerlifting Deck');
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const zones: Record<string, GymZone> = {
    'Powerlifting Deck': {
      name: 'Powerlifting Deck',
      size: '2,400 sq.ft.',
      gear: 'Eleiko Plates, 8x Olympic Platforms, Competition Benches',
      capacity: '45 Athletes max',
      description: 'Our premier strength zone engineered for heavy lifting. Fully equipped with competition-grade barbells, calibrated steel plates, and safety drop-zones.'
    },
    'Cardio Theater': {
      name: 'Cardio Theater',
      size: '1,800 sq.ft.',
      gear: 'Matrix Treadmills, Concept2 Rowers, Assault AirBikes',
      capacity: '30 Runners max',
      description: 'An immersive training environment featuring high-fidelity audio, customizable training simulators, and digital metrics sync for wearable devices.'
    },
    'Yoga & Mind Studio': {
      name: 'Yoga & Mind Studio',
      size: '1,200 sq.ft.',
      gear: 'Eco-mats, Resistance bands, Reformers, Infrared heaters',
      capacity: '20 Members max',
      description: 'A serene sanctuary featuring temperature-controlled infrared heating panels. Ideal for Vinyasa Flow, core alignment, and stretching workshops.'
    },
    'Recovery & Wet Spa': {
      name: 'Recovery & Wet Spa',
      size: '1,500 sq.ft.',
      gear: 'Dry Sauna, Cold plunge tubs, Hydromassage chairs',
      capacity: '15 Members max',
      description: 'Optimize post-workout repair. Features state-of-the-art cold-shock tubs at 8°C and high-temp Finnish saunas for thermal recovery.'
    }
  };
  const trainers: Trainer[] = [{
    name: 'Coach Arnold S.',
    role: 'Head Strength Trainer',
    bio: 'Former bodybuilding competitor. Specializes in hyper-trophy planning, biomechanics correction, and peak performance prep.',
    initials: 'AS',
    color: 'linear-gradient(135deg, #ef4444, #b91c1c)'
  }, {
    name: 'Coach Serena W.',
    role: 'Cardio & HIIT Director',
    bio: 'Ultra-marathoner and high-octane spin coach. Passionate about metabolic optimization and cardiovascular longevity programming.',
    initials: 'SW',
    color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
  }, {
    name: 'Coach Ronnie C.',
    role: 'Powerlifting Specialist',
    bio: 'National powerlifting champion. Focuses on squat/bench/deadlift form critique, central nervous system loading, and strength plateaus.',
    initials: 'RC',
    color: 'linear-gradient(135deg, #10b981, #047857)'
  }, {
    name: 'Coach Linda K.',
    role: 'Mobility & Yoga Lead',
    bio: 'Vinyasa Flow practitioner and sports injury physical therapist. Combines dynamic alignment with core stability techniques.',
    initials: 'LK',
    color: 'linear-gradient(135deg, #a855f7, #7e22ce)'
  }];
  const handleBookTrainer = (trainerName: string) => {
    setBookingSuccess(`Consultation booked with ${trainerName}! Check your email for scheduler verification.`);
    setTimeout(() => {
      setBookingSuccess(null);
    }, 4000);
  };
  return <div className="page-container">
      {/* Toast */}
      {bookingSuccess && <div className="alert-success fixed top-5 right-5 z-9999 [box-shadow:var(--shadow-lg)]">
          <Award size={18} />
          <span>{bookingSuccess}</span>
        </div>}

      {/* Header */}
      <header className="page-header">
        <h2 className="page-title">About Our Gym</h2>
        <p className="page-subtitle">Built by athletes, for athletes. Learn about our facility zones, history, and professional coaches.</p>
      </header>

      {/* Philosophy and Facility Info */}
      <div className="about-grid">
        <div className="about-content">
          <h3>The GymInvite Philosophy</h3>
          <p>
            Established in 2018, GymInvite was founded on the idea that high-quality fitness coaching should be supported by professional-grade equipment. We strip away the gimmicks of corporate clubs to focus entirely on results-driven strength, cardiovascular endurance, and recovery.
          </p>
          
          <div className="grid [grid-template-columns:1fr_1fr] gap-4 my-6 mx-0">
            <div className="flex gap-3 items-center">
              <Compass size={20} className="text-[color:var(--primary)]" />
              <div>
                <h4 className="text-[0.85rem] font-semibold">Pure Focus</h4>
                <p className="text-[0.75rem] text-[color:var(--text-secondary)] m-0">Calibrated gear only</p>
              </div>
            </div>
            
            <div className="flex gap-3 items-center">
              <Users size={20} className="text-[color:var(--primary)]" />
              <div>
                <h4 className="text-[0.85rem] font-semibold">Elite Community</h4>
                <p className="text-[0.75rem] text-[color:var(--text-secondary)] m-0">Driven environment</p>
              </div>
            </div>
          </div>
          
          <p className="text-[0.9rem]">
            Whether you are preparing for a local meet, training for endurance, or looking to build functional longevity, we provide the clean, modern tools required to push limits safely.
          </p>
        </div>

        {/* Interactive Zone Visualizer */}
        <div className="gym-card">
          <h3 className="text-[1.1rem] font-semibold mb-3">Explore Facility Layout</h3>
          <p className="text-[0.8rem] text-[color:var(--text-secondary)] mb-4">Click a sector to view active details and equipment lists.</p>
          
          {/* Layout Map grid */}
          <div className="grid [grid-template-columns:1fr_1fr] gap-2.5 mb-5">
            {Object.keys(zones).map(zoneName => <button key={zoneName} onClick={() => setSelectedZone(zoneName)} className="btn-blue-outline p-3 text-[0.8rem] justify-center" style={{
            backgroundColor: selectedZone === zoneName ? 'var(--primary-light)' : 'transparent',
            borderColor: selectedZone === zoneName ? 'var(--primary)' : 'var(--border-color)',
            color: selectedZone === zoneName ? 'var(--primary)' : 'var(--text-secondary)'
          }}>
                <Dumbbell size={14} className="mr-1.5" />
                {zoneName}
              </button>)}
          </div>

          {/* Zone Details */}
          <div className="p-4 rounded-lg bg-[color:var(--accent-light)] [border-left:4px_solid_var(--primary)]">
            <h4 className="text-[0.95rem] font-bold text-[color:var(--text-primary)]">{zones[selectedZone].name}</h4>
            <div className="flex justify-between my-2 mx-0 text-[0.8rem] text-[color:var(--text-secondary)]">
              <span><strong>Zone Size:</strong> {zones[selectedZone].size}</span>
              <span><strong>Capacity:</strong> {zones[selectedZone].capacity}</span>
            </div>
            <p className="text-[0.8rem] text-[color:var(--text-secondary)] leading-[1.5] mt-2 mr-0 mb-0 ml-0">
              {zones[selectedZone].description}
            </p>
            <div className="text-[0.8rem] text-[color:var(--text-primary)] mt-2 [border-top:1px_solid_var(--border-color)] pt-2">
              <strong>Key Gear:</strong> {zones[selectedZone].gear}
            </div>
          </div>
        </div>
      </div>

      {/* Trainer Team Section */}
      <section className="trainer-section">
        <h3 className="text-[1.3rem] font-bold text-center text-[color:var(--text-primary)]">Our Elite Coaching Team</h3>
        <p className="text-[0.9rem] text-[color:var(--text-secondary)] text-center max-w-[600px] mt-1.5 mr-auto mb-0 ml-auto">
          Schedule 1-on-1 consultations with our certified staff to audit your form, design programming, and maximize results.
        </p>

        <div className="trainer-grid">
          {trainers.map((trainer, idx) => <div key={idx} className="gym-card trainer-card">
              <div className="trainer-photo" style={{
            background: trainer.color
          }}>
                {trainer.initials}
              </div>
              <h4 className="trainer-name">{trainer.name}</h4>
              <span className="trainer-role">{trainer.role}</span>
              <p className="trainer-bio">{trainer.bio}</p>
              
              <button className="btn-blue-outline mt-4 w-full justify-center text-[0.8rem] py-1.5 px-3" onClick={() => handleBookTrainer(trainer.name)}>
                <Calendar size={14} /> Book Session
              </button>
            </div>)}
        </div>
      </section>
    </div>;
};