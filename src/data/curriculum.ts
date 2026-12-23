export interface ProgramLevel {
  level: number;
  title: string;
  focus: string;
  outcome: string;
}

export const ABACUS_LEVELS: ProgramLevel[] = [
  {
    level: 1,
    title: 'Bead Sense & Finger Rhythm',
    focus: 'Soroban grip, sitting posture, direct 1-digit addition & subtraction, and listening drills.',
    outcome: '15-minute uninterrupted focus block',
  },
  {
    level: 2,
    title: 'Small Friends (Base 5)',
    focus: 'Complementary bead movements for 5-combinations across single and double-digit rows.',
    outcome: 'Confident 2-digit bead fluency',
  },
  {
    level: 3,
    title: 'Big Friends (Base 10)',
    focus: 'Carry-over and borrow mechanics with 10-complements; first introduction to mental bead imaging.',
    outcome: 'First Anzan (mental) calculations',
  },
  {
    level: 4,
    title: 'Mixed Combinations & Flash Cards',
    focus: 'Combined 5 & 10 formulas with rapid visual flash-card recognition to sharpen photographic memory.',
    outcome: 'Solves 2-digit chains mentally',
  },
  {
    level: 5,
    title: 'Multiplication Foundations',
    focus: '2-digit × 1-digit and 3-digit × 1-digit multiplication on abacus and mental visualization.',
    outcome: 'Strong working-memory retention',
  },
  {
    level: 6,
    title: 'Division & Multi-Digit Speed',
    focus: 'Division up to 4 digits by 1 digit alongside timed 3-digit mental addition sprints.',
    outcome: 'Olympiad-ready arithmetic speed',
  },
  {
    level: 7,
    title: 'Decimals & Complex Multiplication',
    focus: '2-digit × 2-digit multiplication, decimal place value, and sustained audio-mental dictation.',
    outcome: '40-minute deep concentration span',
  },
  {
    level: 8,
    title: 'Grand Master Mental Arithmetic',
    focus: 'Full mental calculation of multi-digit mixed operations, squares, and exam-timed accuracy drills.',
    outcome: 'Independent human-calculator confidence',
  },
];

export const VEDIC_LEVELS: ProgramLevel[] = [
  {
    level: 1,
    title: 'Core Sutras & Base Multiplication',
    focus: 'Nikhilam and Ekadhikena Purvena sutras for near-base multiplication and instant squaring.',
    outcome: 'Cuts rough-work time in half',
  },
  {
    level: 2,
    title: 'Criss-Cross & Rapid Division',
    focus: 'Urdhva-Tiryagbhyam for any 2×2 and 3×3 multiplication, plus Paravartya division shortcuts.',
    outcome: '1-line mental multiplication',
  },
  {
    level: 3,
    title: 'Squares, Cubes & Roots',
    focus: 'Duplex method for squares, fast cube roots, and exact/approximate square roots without a calculator.',
    outcome: 'Ideal for Class 8–12 & NTSE',
  },
  {
    level: 4,
    title: 'Fractions, Percentages & Ratios',
    focus: 'Instant fraction-to-percentage conversions, ratio comparisons, and compound growth shortcuts.',
    outcome: 'High-speed Data Interpretation',
  },
  {
    level: 5,
    title: 'Algebraic Sutras & Linear Equations',
    focus: 'Mental factorization, simultaneous equations, and quadratic checks using Vedic identities.',
    outcome: 'Faster JEE / Boards / SSC solving',
  },
  {
    level: 6,
    title: 'Competitive Exam Speed Mastery',
    focus: 'Digit-sum verification (Beejank), option elimination, and timed quantitative aptitude drills.',
    outcome: 'Exam-ready for CAT, SSC, Banking & Olympiads',
  },
];

export interface WeekendBatch {
  day: string;
  subtitle: string;
  slots: {
    time: string;
    program: string;
    group: string;
  }[];
}

export const WEEKEND_BATCHES: WeekendBatch[] = [
  {
    day: 'Saturday Batches',
    subtitle: 'Structured weekly instruction + supervised mental drills',
    slots: [
      { time: '09:30 AM – 11:00 AM', program: 'Abacus (Levels 1–4)', group: 'Ages 5–8' },
      { time: '11:15 AM – 12:45 PM', program: 'Abacus (Levels 5–8)', group: 'Ages 7–10' },
      { time: '04:00 PM – 05:30 PM', program: 'Vedic Maths (Levels 1–3)', group: 'Ages 12+' },
      { time: '05:45 PM – 07:15 PM', program: 'Vedic Maths (Levels 4–6)', group: 'Competitive Exams' },
    ],
  },
  {
    day: 'Sunday Batches',
    subtitle: 'Ideal for families preferring Sunday mornings & afternoons',
    slots: [
      { time: '09:30 AM – 11:00 AM', program: 'Abacus (Levels 1–4)', group: 'Ages 5–8' },
      { time: '11:15 AM – 12:45 PM', program: 'Abacus (Levels 5–8)', group: 'Ages 7–10' },
      { time: '04:00 PM – 05:30 PM', program: 'Vedic Maths (All Levels)', group: 'Ages 12+ & Exams' },
      { time: '05:45 PM – 06:30 PM', program: 'Free Parent Demo & Assessment', group: 'By WhatsApp Booking' },
    ],
  },
];

export interface StudentStory {
  quote: string;
  name: string;
  role: string;
  tag: string;
}

export const STUDENT_STORIES: StudentStory[] = [
  {
    quote:
      'Before joining Sankhya, my 7-year-old could not sit through a single page of homework without asking for YouTube Shorts. After Level 4, he sits calmly for 30 minutes and finishes his school maths first in class.',
    name: 'Meenakshi Deshmukh',
    role: 'Parent of Aarav (Age 7, Abacus Level 5)',
    tag: 'Attention & Homework Focus',
  },
  {
    quote:
      'I joined the weekend Vedic Maths batch in Class 11. The digit-sum checks and criss-cross multiplication saved me 15–20 minutes in quantitative aptitude mock tests and helped me clear my entrance exam comfortably.',
    name: 'Rohan Kulkarni',
    role: 'Completed all 6 Vedic Maths levels',
    tag: 'Competitive Exam Speed',
  },
  {
    quote:
      'Because classes are only on Saturdays and Sundays, there is zero weekday stress. Our daughter completed all 8 Abacus levels and won a Gold Medal in her school Maths Olympiad without extra tuition.',
    name: 'Suresh & Kavita Nair',
    role: 'Parents of Diya (Age 10, Abacus Graduate)',
    tag: '8-Level Graduate · Olympiad',
  },
];
