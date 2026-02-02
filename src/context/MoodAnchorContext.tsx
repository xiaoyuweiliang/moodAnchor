import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppView, TabView, MoodConfig, GalleryEntry, Task } from '@/types';
import { MOOD_REFLECTION_QUESTIONS } from '@/constants';
import { generateClosingAdvice } from '@/services/ai';

const GALLERY_KEY = 'mood_anchor_gallery';

type MoodAnchorContextType = {
  view: AppView;
  setView: (v: AppView) => void;
  activeTab: TabView;
  setActiveTab: (t: TabView) => void;
  selectedMood: MoodConfig | null;
  gallery: GalleryEntry[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryEntry[]>>;
  viewingEntry: GalleryEntry | null;
  setViewingEntry: (e: GalleryEntry | null) => void;
  userInput: string;
  questions: string[];
  qaHistory: { question: string; answer: string }[];
  finalTasks: Task[];
  finalComfortMessage: string;
  isStandaloneMode: boolean;
  hapticsEnabled: boolean;
  setHapticsEnabled: (v: boolean) => void;
  handleMoodSelect: (mood: MoodConfig) => void;
  handleReflectionSubmit: (input: string) => void;
  handleQuestionnaireComplete: (answers: { question: string; answer: string }[]) => void;
  handleToolSelect: (mood: MoodConfig) => void;
  handleStandaloneClose: () => void;
  handleInteractionComplete: () => void;
  saveAndShowResult: () => void;
  handleCloseResult: () => void;
  handleSelectEntry: (entry: GalleryEntry) => void;
  handleCloseHistory: () => void;
  handleToggleTask: (entryId: string, taskId: string) => void;
  openSettings: () => void;
  closeSettings: () => void;
};

const MoodAnchorContext = createContext<MoodAnchorContextType | null>(null);

export function MoodAnchorProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [activeTab, setActiveTab] = useState<TabView>(TabView.ANCHOR);
  const [selectedMood, setSelectedMood] = useState<MoodConfig | null>(null);
  const [userInput, setUserInput] = useState('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [qaHistory, setQaHistory] = useState<{ question: string; answer: string }[]>([]);
  const [finalTasks, setFinalTasks] = useState<Task[]>([]);
  const [finalComfortMessage, setFinalComfortMessage] = useState('');
  const [isStandaloneMode, setIsStandaloneMode] = useState(false);
  const [viewingEntry, setViewingEntry] = useState<GalleryEntry | null>(null);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [gallery, setGalleryState] = useState<GalleryEntry[]>([]);

  const setGallery = useCallback((updater: React.SetStateAction<GalleryEntry[]>) => {
    setGalleryState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      AsyncStorage.setItem(GALLERY_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(GALLERY_KEY).then((saved) => {
      try {
        const parsed = saved ? JSON.parse(saved) : [];
        if (parsed.length > 0 && typeof parsed[0].tasks?.[0] === 'string') {
          setGalleryState(
            parsed.map((entry: GalleryEntry & { tasks: string[] }) => ({
              ...entry,
              tasks: entry.tasks.map((t: string, i: number) => ({ id: `${entry.id}-${i}`, text: t, completed: false })),
            }))
          );
        } else {
          setGalleryState(parsed);
        }
      } catch {
        setGalleryState([]);
      }
    });
  }, []);

  useEffect(() => {
    if (view === AppView.LOADING && finalTasks.length > 0 && selectedMood) {
      const t = setTimeout(() => saveAndShowResult(), 1500);
      return () => clearTimeout(t);
    }
  }, [view, finalTasks.length, selectedMood]);

  const saveAndShowResult = useCallback(() => {
    const tasksToSave: Task[] =
      finalTasks.length > 0
        ? finalTasks
        : [
            { id: 'def1', text: 'Breathe deeply', completed: false },
            { id: 'def2', text: 'Rest now', completed: false },
            { id: 'def3', text: 'You did well', completed: false },
          ];
    const messageToSave = finalComfortMessage || 'You are exactly where you need to be.';
    if (selectedMood) {
      const newEntry: GalleryEntry = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        mood: selectedMood,
        userInput: userInput || 'Quiet Reflection',
        tasks: tasksToSave,
        comfortMessage: messageToSave,
      };
      setGallery((prev) => [...prev, newEntry]);
    }
    setView(AppView.RESULT);
  }, [finalTasks, finalComfortMessage, selectedMood, userInput, setGallery]);

  const handleMoodSelect = useCallback((mood: MoodConfig) => {
    setSelectedMood(mood);
    setFinalTasks([]);
    setFinalComfortMessage('');
    setUserInput('');
    setQuestions([]);
    setQaHistory([]);
    setIsStandaloneMode(false);
    setView(AppView.REFLECTION);
  }, []);

  const handleReflectionSubmit = useCallback((input: string) => {
    setUserInput(input);
    if (!selectedMood) return;
    setQuestions(MOOD_REFLECTION_QUESTIONS[selectedMood.type] || []);
    setView(AppView.QUESTIONNAIRE);
  }, [selectedMood]);

  const handleQuestionnaireComplete = useCallback((answers: { question: string; answer: string }[]) => {
    setQaHistory(answers);
    if (!selectedMood) return;
    generateClosingAdvice(selectedMood, userInput, answers).then((result) => {
      setFinalTasks(result.tasks);
      setFinalComfortMessage(result.comfortMessage);
    });
    setView(AppView.INTERACTION);
  }, [selectedMood, userInput]);

  const handleToolSelect = useCallback((mood: MoodConfig) => {
    setSelectedMood(mood);
    setIsStandaloneMode(true);
    setView(AppView.INTERACTION);
  }, []);

  const handleStandaloneClose = useCallback(() => {
    setView(AppView.HOME);
    setSelectedMood(null);
    setIsStandaloneMode(false);
  }, []);

  const handleInteractionComplete = useCallback(() => {
    if (isStandaloneMode) {
      setTimeout(() => {
        setView(AppView.HOME);
        setSelectedMood(null);
        setIsStandaloneMode(false);
      }, 500);
      return;
    }
    if (finalTasks.length > 0) saveAndShowResult();
    else setView(AppView.LOADING);
  }, [isStandaloneMode, finalTasks.length, saveAndShowResult]);

  const handleCloseResult = useCallback(() => {
    setView(AppView.HOME);
    setSelectedMood(null);
    setFinalTasks([]);
    setFinalComfortMessage('');
    setActiveTab(TabView.GALLERY);
  }, []);

  const handleSelectEntry = useCallback((entry: GalleryEntry) => {
    setViewingEntry(entry);
    setView(AppView.HISTORY);
  }, []);

  const handleCloseHistory = useCallback(() => {
    setViewingEntry(null);
    setView(AppView.HOME);
  }, []);

  const handleToggleTask = useCallback((entryId: string, taskId: string) => {
    setGallery((prev) =>
      prev.map((entry) => {
        if (entry.id !== entryId) return entry;
        return {
          ...entry,
          tasks: entry.tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)),
        };
      })
    );
  }, [setGallery]);

  const openSettings = useCallback(() => setView(AppView.SETTINGS), []);
  const closeSettings = useCallback(() => setView(AppView.HOME), []);

  const value: MoodAnchorContextType = {
    view,
    setView,
    activeTab,
    setActiveTab,
    selectedMood,
    gallery,
    setGallery,
    viewingEntry,
    setViewingEntry,
    userInput,
    questions,
    qaHistory,
    finalTasks,
    finalComfortMessage,
    isStandaloneMode,
    hapticsEnabled,
    setHapticsEnabled,
    handleMoodSelect,
    handleReflectionSubmit,
    handleQuestionnaireComplete,
    handleToolSelect,
    handleStandaloneClose,
    handleInteractionComplete,
    saveAndShowResult,
    handleCloseResult,
    handleSelectEntry,
    handleCloseHistory,
    handleToggleTask,
    openSettings,
    closeSettings,
  };

  return <MoodAnchorContext.Provider value={value}>{children}</MoodAnchorContext.Provider>;
}

export function useMoodAnchor() {
  const ctx = useContext(MoodAnchorContext);
  if (!ctx) throw new Error('useMoodAnchor must be used within MoodAnchorProvider');
  return ctx;
}
