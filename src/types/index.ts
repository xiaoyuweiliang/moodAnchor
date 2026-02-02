export enum AppView {
  HOME = 'HOME',
  REFLECTION = 'REFLECTION',
  QUESTIONNAIRE = 'QUESTIONNAIRE',
  INTERACTION = 'INTERACTION',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  SETTINGS = 'SETTINGS',
  HISTORY = 'HISTORY',
}

export enum TabView {
  ANCHOR = 'ANCHOR',
  TOOLS = 'TOOLS',
  GALLERY = 'GALLERY',
}

export enum MoodType {
  GROUNDING = 'GROUNDING',
  SOFTNESS = 'SOFTNESS',
  CONNECTION = 'CONNECTION',
  RELEASE = 'RELEASE',
  COURAGE = 'COURAGE',
}

export interface MoodConfig {
  type: MoodType;
  label: string;
  color: string;
  textColor: string;
  description: string;
}

export interface Affirmation {
  id: string;
  text: string;
  category: MoodType;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface GalleryEntry {
  id: string;
  timestamp: number;
  mood: MoodConfig;
  userInput: string;
  tasks: Task[];
  comfortMessage?: string;
}

export interface AppState {
  view: AppView;
  activeTab: TabView;
  currentMood: MoodConfig | null;
  hapticsEnabled: boolean;
  gallery: GalleryEntry[];
}
