export interface GymFacility {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
  areaMetric: string;
}

export interface TrainingProgram {
  id: string;
  index: string;
  name: string;
  focus: string;
  duration: string;
  intensity: string;
  description: string;
  outcomes: string[];
  image: string;
  imageAlt: string;
  scheduleSummary: string;
}

export interface PersonalTrainer {
  id: string;
  name: string;
  role: string;
  credentials: string;
  experienceYears: number;
  specialty: string;
  bio: string;
  image?: string;
  imageAlt: string;
  initials: string;
  accentNote: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
  accessWindow: string;
}

export interface WhyChoosePillar {
  index: string;
  title: string;
  metric: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  tenure: string;
  outcomeMetric: string;
  quote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Strength Floor' | 'Conditioning' | 'Recovery';
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface GymConfig {
  brand: {
    name: string;
    shortMark: string;
    established: string;
    cityLabel: string;
    tagline: string;
    legalName: string;
  };
  contact: {
    phone: string;
    email: string;
    addressLine1: string;
    addressLine2: string;
    coordinatesLabel: string;
    mapsUrl: string;
    hours: { days: string; time: string }[];
    socials: { label: string; href: string }[];
  };
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    slides: { image: string; alt: string; caption: string }[];
    keyMetrics: { value: string; label: string }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    body: string;
    pillars: { value: string; label: string }[];
    image: string;
    imageAlt: string;
  };
  facilities: GymFacility[];
  programs: TrainingProgram[];
  trainers: PersonalTrainer[];
  memberships: MembershipTier[];
  whyChooseUs: WhyChoosePillar[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  finalCta: {
    eyebrow: string;
    heading: string;
    subtext: string;
    ctaLabel: string;
  };
}

/**
 * Centralized Club Configuration
 * Update any brand name, contact detail, pricing, trainer, or media path below
 * to customize this entire experience for a specific gym.
 */
export const GYM_CONFIG: GymConfig = {
  brand: {
    name: 'YOUR GYM NAME',
    shortMark: 'YGN',
    established: 'Est. 2019',
    cityLabel: 'Downtown Performance District',
    tagline: 'Architectural Strength, Conditioning & Athletic Recovery',
    legalName: 'YOUR GYM NAME Performance Holdings LLC',
  },
  contact: {
    phone: '+1 (555) 284-9100',
    email: 'concierge@yourgymname.com',
    addressLine1: '740 Mercer Industrial Way',
    addressLine2: 'Suite 100, Metro District, NY 10013',
    coordinatesLabel: '40.7219° N, 74.0005° W',
    mapsUrl: 'https://maps.google.com/?q=740+Mercer+Street+New+York',
    hours: [
      { days: 'Monday – Friday', time: '05:00 – 23:00' },
      { days: 'Saturday', time: '06:00 – 21:00' },
      { days: 'Sunday', time: '07:00 – 20:00' },
      { days: 'Keycard Member Floor', time: '24/7 Access' },
    ],
    socials: [
      { label: 'Instagram', href: '#contact' },
      { label: 'YouTube', href: '#contact' },
      { label: 'Strava Club', href: '#contact' },
    ],
  },
  hero: {
    eyebrow: 'Calibrated Strength & Performance Club',
    headlineLines: ['BUILT IN', 'HEAVY IRON.', 'REFINED DAILY.'],
    subheadline:
      '28,000 square feet of competition-grade strength platforms, turf conditioning lanes, coach-led small-group blocks, and contrast recovery suites.',
    primaryCta: 'Claim 7-Day Pass',
    secondaryCta: 'Explore Facilities',
    slides: [
      {
        image: '/src/assets/images/hero_gym_interior_1796388742737.jpg',
        alt: 'Main dark architectural strength training floor with matte black power racks',
        caption: 'Main Competition Rack Bay',
      },
      {
        image: '/src/assets/images/facility_strength_floor_1796388741952.jpg',
        alt: 'Olympic lifting platforms with calibrated steel barbells',
        caption: 'Olympic Platform Wing',
      },
      {
        image: '/src/assets/images/facility_recovery_suite_1796388743975.jpg',
        alt: 'Contrast therapy recovery lounge with cold plunge and cedar sauna',
        caption: 'Thermal Contrast Suite',
      },
    ],
    keyMetrics: [
      { value: '28,000', label: 'Square Feet' },
      { value: '14', label: 'Olympic Platforms' },
      { value: '450', label: 'Member Capacity Cap' },
      { value: '5°C / 90°C', label: 'Contrast Recovery' },
    ],
  },
  about: {
    eyebrow: 'The Standard',
    heading: 'An environment engineered to eliminate distractions and demand real output.',
    lead: 'Commercial gyms are built around volume and treadmills. YOUR GYM NAME is built around structural strength, coaching precision, and purposeful recovery.',
    body: 'Every square foot of our floor was designed alongside strength coaches and biomechanics specialists—from 32mm shock-absorbing vulcanized subfloors and competition-spec Eleiko and Rogue steel to dedicated acoustic zoning and capped membership capacity so you never wait for a rack.',
    pillars: [
      { value: '0 min', label: 'Average Rack Wait' },
      { value: '1:8', label: 'Coach-to-Athlete Ratio' },
      { value: '100%', label: 'Calibrated Competition Plates' },
      { value: '365', label: 'Days Open Annually' },
    ],
    image: '/src/assets/images/facility_strength_floor_1796388741952.jpg',
    imageAlt: 'Oak Olympic lifting platforms inside YOUR GYM NAME',
  },
  facilities: [
    {
      id: 'olympic-floor',
      index: '01',
      title: 'Olympic & Powerlifting Floor',
      subtitle: 'Competition-Spec Steel & Oak Platforms',
      description:
        'Fourteen custom inset oak-and-rubber lifting platforms outfitted with calibrated kilo and pound steel plates, competition benches, monolift attachments, and specialty bars.',
      specs: ['14 Custom Oak Platforms', 'Calibrated Steel to 500 kg', 'Specialty Squat & Trap Bars'],
      image: '/src/assets/images/facility_strength_floor_1796388741952.jpg',
      imageAlt: 'Olympic lifting platforms and calibrated barbells',
      areaMetric: '11,500 sq ft',
    },
    {
      id: 'conditioning-turf',
      index: '02',
      title: 'Speed & Conditioning Turf',
      subtitle: '45-Meter Sprint Track & Sled Lanes',
      description:
        'High-density non-infill athletic turf designed for heavy prowler pushes, farmer carries, plyometric testing, and anaerobic threshold intervals under directional studio lighting.',
      specs: ['45m Dual Sprint Lanes', 'Weighted Prowlers & Yokes', 'Concept2 Ergometer Fleet'],
      image: '/src/assets/images/program_conditioning_1796388742361.jpg',
      imageAlt: 'Athlete driving a weighted sled across dark indoor turf',
      areaMetric: '6,800 sq ft',
    },
    {
      id: 'biomechanics-zone',
      index: '03',
      title: 'Precision Hypertrophy Wing',
      subtitle: 'Plate-Loaded & Dual-Stack Machines',
      description:
        'Curated prime-mover isolation machines selected for optimal strength curves, paired with custom knurled dumbbells ascending to 160 lb in 2.5 lb micro-increments.',
      specs: ['Dumbbells to 160 lb', 'Belt Squat & Pendulum', 'Custom Cable Pulley Towers'],
      image: '/src/assets/images/hero_gym_interior_1796388742737.jpg',
      imageAlt: 'Dark luxury strength floor with racks and dumbbell rows',
      areaMetric: '5,900 sq ft',
    },
    {
      id: 'contrast-recovery',
      index: '04',
      title: 'Thermal Contrast & Recovery Suite',
      subtitle: 'Cold Plunge, Finnish Sauna & Normatec',
      description:
        'Accelerate nervous system downregulation and tissue repair immediately post-session inside our private slate stone cold plunges, dry cedar saunas, and compression lounges.',
      specs: ['5°C Dual Cold Plunges', '90°C Dry Cedar Sauna', 'Compression & Mobility Lounge'],
      image: '/src/assets/images/facility_recovery_suite_1796388743975.jpg',
      imageAlt: 'Slate cold plunge pool and cedar sauna cabin',
      areaMetric: '3,800 sq ft',
    },
  ],
  programs: [
    {
      id: 'foundation-strength',
      index: '01',
      name: 'Foundations of Iron',
      focus: 'Barbell Mechanics & Hypertrophy',
      duration: '60 Min Sessions',
      intensity: 'Progressive Load',
      description:
        'Twelve-week periodized mesocycles centered on squat, hinge, press, and pull mastery with velocity tracking and accessory volume tailored to structural balance.',
      outcomes: ['Measured 1RM progression', 'Joint integrity & bracing', '4-day or 5-day splits'],
      image: '/src/assets/images/facility_strength_floor_1796388741952.jpg',
      imageAlt: 'Barbell training platforms prepared for Foundations of Iron',
      scheduleSummary: 'Mon / Tue / Thu / Fri · 06:00, 12:00, 17:30',
    },
    {
      id: 'engine-conditioning',
      index: '02',
      name: 'Metabolic Engine',
      focus: 'Threshold Capacity & Work Output',
      duration: '50 Min Sessions',
      intensity: 'High Output',
      description:
        'Structured anaerobic power intervals combining heavy sled drives, kettlebell ballistics, and ergometer pacing blocks to elevate VO2 max without burning muscle tissue.',
      outcomes: ['Heart-rate zone calibration', 'Lactate clearance capacity', 'Sled & erg benchmarks'],
      image: '/src/assets/images/program_conditioning_1796388742361.jpg',
      imageAlt: 'Athlete pushing weighted sled during Metabolic Engine session',
      scheduleSummary: 'Mon – Sat · 07:00, 12:30, 18:30',
    },
    {
      id: 'olympic-club',
      index: '03',
      name: 'Olympic Lifting Collective',
      focus: 'Snatch & Clean & Jerk Technique',
      duration: '75 Min Sessions',
      intensity: 'Technical Power',
      description:
        'Coach-supervised platform sessions refining bar path, triple extension, and overhead stability with real-time video review and positional complexes.',
      outcomes: ['Technical bar-path feedback', 'Positional pull strength', 'Competition prep blocks'],
      image: '/src/assets/images/hero_gym_interior_1796388742737.jpg',
      imageAlt: 'Competition rack and platform bay for Olympic lifting',
      scheduleSummary: 'Tue / Thu / Sat · 08:30, 18:00',
    },
    {
      id: 'kinetic-mobility',
      index: '04',
      name: 'Kinetic Longevity',
      focus: 'End-Range Strength & Recovery',
      duration: '45 Min Sessions',
      intensity: 'Controlled Tension',
      description:
        'Loaded articular rotations, thoracic decompression, and eccentric tendon remodeling followed by guided sauna and cold-plunge contrast protocols.',
      outcomes: ['Hip & shoulder capsule range', 'Tendon load resilience', 'Guided breathwork'],
      image: '/src/assets/images/facility_recovery_suite_1796388743975.jpg',
      imageAlt: 'Thermal recovery lounge for Kinetic Longevity',
      scheduleSummary: 'Wed / Sat / Sun · 09:30, 16:30',
    },
    {
      id: 'private-performance',
      index: '05',
      name: '1-on-1 Performance Lab',
      focus: 'Bespoke Coaching & Diagnostics',
      duration: '60 Min Custom',
      intensity: 'Fully Individualized',
      description:
        'Comprehensive movement screen, force-plate asymmetry testing, custom nutrition targets, and dedicated private coaching built around your exact schedule and goals.',
      outcomes: ['Force-plate baseline audit', 'Custom weekly programming', 'Direct coach messaging'],
      image: '/src/assets/images/trainer_portrait_one_1796388743181.jpg',
      imageAlt: 'Head strength coach inside the private training bay',
      scheduleSummary: 'By Private Appointment · 05:30 – 21:00',
    },
  ],
  trainers: [
    {
      id: 'marcus-vance',
      name: 'Marcus Vance',
      role: 'Director of Strength & Programming',
      credentials: 'CSCS · USAW Level 2 · 14 Years',
      experienceYears: 14,
      specialty: 'Powerlifting, Barbell Biomechanics & Athletic Return-to-Load',
      bio: 'Former collegiate strength coordinator who has coached national-level powerlifters and executives alike through sustainable, measurable strength cycles.',
      image: '/src/assets/images/trainer_portrait_one_1796388743181.jpg',
      imageAlt: 'Portrait of Coach Marcus Vance on the strength floor',
      initials: 'MV',
      accentNote: 'Leads Foundations of Iron & Private Lab',
    },
    {
      id: 'elena-rostova',
      name: 'Elena Rostova',
      role: 'Head of Conditioning & Hybrid Athletics',
      credentials: 'EXOS-XPS · Precision Nutrition L2 · 10 Years',
      experienceYears: 10,
      specialty: 'Metabolic Threshold, Hyrox Prep & Body Recomposition',
      bio: 'Combines energy-system science with uncompromising technical standards so athletes build lean power and durable aerobic capacity simultaneously.',
      image: '/src/assets/images/trainer_portrait_two_1796388743824.jpg',
      imageAlt: 'Portrait of Coach Elena Rostova on the conditioning floor',
      initials: 'ER',
      accentNote: 'Leads Metabolic Engine & Hybrid Prep',
    },
    {
      id: 'devon-brooks',
      name: 'Devon Brooks',
      role: 'Olympic Lifting & Velocity Specialist',
      credentials: 'USAW National Coach · MS Kinesiology · 9 Years',
      experienceYears: 9,
      specialty: 'Explosive Power, Bar Speed Profiling & Mobility Under Load',
      bio: 'Specializes in teaching crisp barbell mechanics to dedicated lifters, translating complex Olympic pulls into effortless athletic explosiveness.',
      image: '/src/assets/images/program_conditioning_1796388742361.jpg',
      imageAlt: 'Coach Devon Brooks overseeing conditioning and power blocks',
      initials: 'DB',
      accentNote: 'Leads Olympic Collective & Speed Lab',
    },
    {
      id: 'soren-lindqvist',
      name: 'Soren Lindqvist',
      role: 'Recovery & Structural Longevity Lead',
      credentials: 'FRCms · DPT · 11 Years',
      experienceYears: 11,
      specialty: 'Joint Capsule Remodeling, Contrast Protocols & Spine Care',
      bio: 'Doctor of Physical Therapy bridging clinical rehabilitation with heavy barbell training so high-performing members train pain-free year-round.',
      image: '/src/assets/images/facility_recovery_suite_1796388743975.jpg',
      imageAlt: 'Recovery suite directed by Soren Lindqvist',
      initials: 'SL',
      accentNote: 'Leads Kinetic Longevity & Force Audits',
    },
  ],
  memberships: [
    {
      id: 'foundation',
      name: 'Foundation',
      tagline: 'Full open-floor access to all strength, turf, and machine bays.',
      monthlyPrice: 145,
      annualMonthlyPrice: 124,
      ctaLabel: 'Select Foundation',
      accessWindow: '24/7 Keycard Floor Access',
      features: [
        'Unlimited open-floor access 365 days a year',
        '14 Olympic lifting platforms & calibrated plates',
        '45-meter indoor turf & prowler conditioning track',
        'Initial 45-minute equipment & movement orientation',
        'Private locker rooms, towel service & rain showers',
      ],
    },
    {
      id: 'performance',
      name: 'Performance',
      tagline: 'Open floor plus unlimited coach-led classes and thermal contrast recovery.',
      monthlyPrice: 225,
      annualMonthlyPrice: 192,
      featured: true,
      ctaLabel: 'Select Performance',
      accessWindow: 'Floor + Unlimited Classes + Recovery',
      features: [
        'Everything in Foundation open-floor membership',
        'Unlimited Foundations, Engine & Mobility classes',
        'Unlimited cold plunge (5°C) & Finnish cedar sauna',
        'Quarterly force-plate & body composition re-testing',
        '2 monthly guest passes for training partners',
      ],
    },
    {
      id: 'black-card',
      name: 'Black Card',
      tagline: 'Dedicated private coaching integration, laundry service, and reserved locker.',
      monthlyPrice: 440,
      annualMonthlyPrice: 375,
      ctaLabel: 'Apply for Black Card',
      accessWindow: 'All-Access + 4 Monthly 1-on-1 Sessions',
      features: [
        'Everything in Performance & Recovery Suite',
        '4 private 60-minute 1-on-1 coaching sessions monthly',
        'Custom periodized programming in member app',
        'Dedicated personal locker & overnight kit laundry',
        'Priority booking & unlimited weekend guest privileges',
      ],
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Capped Floor Membership',
      metric: '450 Max Members',
      description:
        'We cap active memberships tightly so prime evening hours feel spacious, focused, and completely free of waitlists for platforms or squat racks.',
    },
    {
      index: '02',
      title: 'Calibrated Competition Iron',
      metric: '±10g Tolerance',
      description:
        'Every barbell, kilo plate, and specialty attachment is maintained weekly by staff technicians—no bent sleeves, loose collars, or worn turf.',
    },
    {
      index: '03',
      title: 'Integrated Thermal Recovery',
      metric: '5°C & 90°C Suites',
      description:
        'Contrast therapy sits steps away from the lifting floor, allowing you to transition straight from heavy compound work into structured recovery.',
    },
    {
      index: '04',
      title: 'Evidence-Led Coaching',
      metric: '100% Credentialed Staff',
      description:
        'Every coach holds nationally accredited strength or clinical credentials and tracks real load progression rather than random daily workouts.',
    },
  ],
  testimonials: [
    {
      id: 't1',
      name: 'Daniel Kowalski',
      role: 'Managing Partner, Architecture Studio',
      tenure: 'Member 22 Months',
      outcomeMetric: '+85 lb Deadlift in 16 Weeks',
      quote:
        'Before joining YOUR GYM NAME, I wasted forty minutes every evening waiting for racks at a crowded chain club. With structured 06:00 programming and zero equipment bottlenecks, my deadlift jumped 85 pounds while my lower-back stiffness disappeared.',
    },
    {
      id: 't2',
      name: 'Nadia Al-Mansoor',
      role: 'Endurance Triathlete & Surgeon',
      tenure: 'Member 14 Months',
      outcomeMetric: '-6.2% Body Fat · +14% Watt Threshold',
      quote:
        'Coach Elena rebuilt my off-season strength block around posterior chain durability and anaerobic pacing. I dropped 6.2% body fat without sacrificing power, and finishing every heavy block in the 5°C cold plunge cut my soreness in half.',
    },
    {
      id: 't3',
      name: 'Trevor Halvorsen',
      role: 'Former D1 Rower & Software Lead',
      tenure: 'Member 31 Months',
      outcomeMetric: '315 lb Clean Pull · Zero Missed Sessions',
      quote:
        'The atmosphere here quietly raises your standard the second you walk through the doors. Calibrated plates, quiet focus, and coaches who actually adjust your bar path in real time make this the best training investment I have ever made.',
    },
  ],
  gallery: [
    {
      id: 'g1',
      title: 'Main Competition Rack Bay',
      category: 'Strength Floor',
      caption: 'Fourteen heavy-gauge matte black racks under linear architectural lighting.',
      image: '/src/assets/images/hero_gym_interior_1796388742737.jpg',
      imageAlt: 'Wide view of the main rack bay at YOUR GYM NAME',
      aspect: 'wide',
    },
    {
      id: 'g2',
      title: 'Oak Lifting Platforms',
      category: 'Strength Floor',
      caption: 'Shock-isolated oak centers paired with calibrated competition steel.',
      image: '/src/assets/images/facility_strength_floor_1796388741952.jpg',
      imageAlt: 'Oak weightlifting platforms and loaded barbell',
      aspect: 'square',
    },
    {
      id: 'g3',
      title: 'Prowler Turf Lanes',
      category: 'Conditioning',
      caption: '45-meter weighted sled tracks engineered for maximal horizontal drive.',
      image: '/src/assets/images/program_conditioning_1796388742361.jpg',
      imageAlt: 'Athlete pushing heavy weighted sled on indoor turf',
      aspect: 'tall',
    },
    {
      id: 'g4',
      title: 'Contrast Recovery Lounge',
      category: 'Recovery',
      caption: 'Slate stone cold plunge and dry thermo-wood sauna.',
      image: '/src/assets/images/facility_recovery_suite_1796388743975.jpg',
      imageAlt: 'Dark luxury cold plunge pool and sauna suite',
      aspect: 'wide',
    },
    {
      id: 'g5',
      title: 'Private Assessment Bay',
      category: 'Strength Floor',
      caption: 'Dedicated coaching zone for velocity profiling and technique review.',
      image: '/src/assets/images/trainer_portrait_one_1796388743181.jpg',
      imageAlt: 'Head strength coach in the private performance bay',
      aspect: 'tall',
    },
    {
      id: 'g6',
      title: 'Hybrid Conditioning Studio',
      category: 'Conditioning',
      caption: 'Coach-guided anaerobic threshold and hybrid race preparation.',
      image: '/src/assets/images/trainer_portrait_two_1796388743824.jpg',
      imageAlt: 'Conditioning coach standing inside the turf studio',
      aspect: 'square',
    },
  ],
  finalCta: {
    eyebrow: 'Limited Monthly Intake',
    heading: 'Experience the floor for seven days.',
    subtext:
      'Tour the facility, train on calibrated platforms, test the recovery suite, and meet a coach—no pressure, no long-term lock-in.',
    ctaLabel: 'Claim 7-Day Pass',
  },
};
