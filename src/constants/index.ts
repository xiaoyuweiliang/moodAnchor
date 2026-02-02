import { MoodType, MoodConfig, Affirmation } from '@/types';

export const MOODS: MoodConfig[] = [
  { type: MoodType.GROUNDING, label: 'Grounding', color: '#D4D4D8', textColor: '#3F3F46', description: 'Find your center' },
  { type: MoodType.SOFTNESS, label: 'Softness', color: '#FECACA', textColor: '#9F1239', description: 'Gentle touch' },
  { type: MoodType.CONNECTION, label: 'Connection', color: '#BAE6FD', textColor: '#0369A1', description: 'Reach out' },
  { type: MoodType.RELEASE, label: 'Release', color: '#FED7AA', textColor: '#9A3412', description: 'Let go' },
  { type: MoodType.COURAGE, label: 'Courage', color: '#FDE047', textColor: '#854D0E', description: 'Step forward' },
];

export const MOOD_SCENARIOS: Record<MoodType, string[]> = {
  [MoodType.GROUNDING]: ['Feeling overwhelmed', "Can't focus", 'Restless energy', 'Feeling lost', 'Just woke up', 'Need a pause'],
  [MoodType.SOFTNESS]: ['Self-critical thoughts', 'Feeling hurt', 'Exhausted', 'Made a mistake', 'Feeling vulnerable', 'Need a hug'],
  [MoodType.CONNECTION]: ['Feeling lonely', 'Misunderstood', 'Missing someone', 'Social battery low', 'Want to share joy', 'Feeling isolated'],
  [MoodType.RELEASE]: ['Work stress', 'Anger / Frustration', 'Recurring thought', 'A heavy secret', 'Tense body', 'Too much noise'],
  [MoodType.COURAGE]: ['Facing a challenge', 'Imposter syndrome', 'Big decision', 'Procrastinating', 'Speaking up', 'Stepping out'],
};

export const MOOD_REFLECTION_QUESTIONS: Record<MoodType, string[]> = {
  [MoodType.GROUNDING]: ['Are you holding tension in your jaw or shoulders?', 'Can you feel the weight of your body right now?', "Is it okay to stop 'doing' for just a moment?"],
  [MoodType.SOFTNESS]: ['Are you being as kind to yourself as you would a friend?', 'Can you forgive yourself for not being perfect?', 'Is it safe to let your guard down slightly?'],
  [MoodType.CONNECTION]: ['Do you truly need to solve this alone?', 'Is your heart open to receiving support?', 'Can you imagine a thread connecting you to others?'],
  [MoodType.RELEASE]: ['Is this worry actually under your control?', 'If you let this go, will you be okay?', 'Can you exhale longer than you inhale right now?'],
  [MoodType.COURAGE]: ['Is the fear trying to protect you from something?', 'Do you trust your ability to figure things out?', 'Are you ready to take just one small step?'],
};

export const AFFIRMATIONS: Affirmation[] = [
  { id: 'g1', category: MoodType.GROUNDING, text: 'You are here. You are solid.' },
  { id: 'g2', category: MoodType.GROUNDING, text: 'The earth supports you fully.' },
  { id: 's1', category: MoodType.SOFTNESS, text: 'Gentleness is a strength.' },
  { id: 's2', category: MoodType.SOFTNESS, text: 'It is safe to be soft.' },
  { id: 'c1', category: MoodType.CONNECTION, text: 'You are never truly alone.' },
  { id: 'c2', category: MoodType.CONNECTION, text: 'Your heart is open to receive.' },
  { id: 'r1', category: MoodType.RELEASE, text: 'Let it go. It is done.' },
  { id: 'r2', category: MoodType.RELEASE, text: 'Space is being made for better things.' },
  { id: 'cr1', category: MoodType.COURAGE, text: 'You are stronger than you know.' },
  { id: 'cr2', category: MoodType.COURAGE, text: 'Fear is just a feeling, not a fact.' },
];
