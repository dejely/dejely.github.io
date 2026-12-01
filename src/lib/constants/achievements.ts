export type AchievementTone = 'primary' | 'accent' | 'success' | 'warning'

export type Achievement = {
  name: string
  year: number
  result: string
  category: string
  highlights: readonly string[]
  tone: AchievementTone
}

export const ACHIEVEMENTS: readonly Achievement[] = [
  {
    name: 'HackForGov 2026 - Western Visayas Regionals',
    year: 2026,
    result: '1st Runner-Up (Team) · Top Individual Performer',
    category: 'CTF - Jeopardy',
    highlights: [
      'Placed 1st runner-up with Popcorn Prophets, representing UP Visayas.',
      'Recognized by CERT-PH as a top individual performer.',
    ],
    tone: 'warning',
  },
  {
    name: 'Hack Iloilo 2026 - Sackto',
    year: 2026,
    result: '1st Place',
    category: 'Hackathon',
    highlights: [
      'Won 1st place with Popcorn Prophets for Sackto, a rice mill management prototype built in 48 hours.',
      'Co-developed a system for Hiligaynon SMS booking and price inquiries, harvest forecasting, and batch tracking.',
    ],
    tone: 'success',
  },
  {
    name: 'AI SUMMIT Reed Elsevier PH Hackathon',
    year: 2026,
    result: '1st Runner-Up',
    category: 'Hackathon',
    highlights: [
      'Placed 1st runner-up with team Popcorn Prophets in the Reed Elsevier Philippines AI Summit hackathon.',
      'Led DevOps and deployment, shipping the project to production within a 4-hour development window.',
    ],
    tone: 'primary',
  },
  {
    name: 'Quantum Computing and Cybersecurity Hackathon',
    year: 2026,
    result: 'Champion',
    category: 'CTF - Jeopardy',
    highlights: [
      'Won the Visayas leg with Popcorn Prophets in a Jeopardy-style cybersecurity CTF at UP Visayas.',
      'Solved challenges involving quantum computing concepts, cryptography, cybersecurity, and circuit-based problem solving.',
    ],
    tone: 'accent',
  },
  {
    name: 'CSS TrackTech Hackathon',
    year: 2026,
    result: 'Champion',
    category: 'Hackathon',
    highlights: [
      'Developed Manobela, a real-time driver monitoring system focused on detecting drowsiness and distraction through computer-vision signals.',
      'Designed and implemented a mobile-to-cloud monitoring pipeline using lightweight telemetry transmission and cloud-assisted processing.',
    ],
    tone: 'success',
  },
  {
    name: 'Hack4Gov',
    year: 2025,
    result: '1st Runner-Up',
    category: 'CTF - Jeopardy',
    highlights: [
      'Earned 1st runner-up and top-performing participant recognition in the Hack4Gov 2025 cybersecurity competition.',
      'Competed in network analysis, digital forensics, cryptography, web exploitation, and Linux-based investigation challenges.',
    ],
    tone: 'primary',
  },
] as const
