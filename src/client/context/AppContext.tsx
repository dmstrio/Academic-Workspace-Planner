import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import type {
  AcademicState,
  Course,
  TaskItem,
  PresentationItem,
  DriveFileReference,
  FocusSessionLog,
  ChatMessage,
} from '../types/academic';
import { translations, type Language, type TranslationKeys } from '../i18n/translations';
import { supabase } from '../lib/supabase';

const WORKSPACE_ID = 'aulia-default';

const getInitialSeed = (): AcademicState => {
  const now = new Date();
  const formatISO = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (d: Date, days: number) => {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + days);
    return copy;
  };

  const todayStr = formatISO(now);

  return {
    settings: {
      userName: 'Aulia',
      userEmail: 'aulia@example.com',
      semester: 'Semester Ganjil 2026/2027',
      timezone: 'Asia/Jakarta',
      classReminder: 30,
      taskReminder: 1440,
      presReminder: 1440,
      weekStartsMonday: true,
      notifEnabled: false,
      language: 'id',
    },
    courses: [
      {
        id: 'c1',
        name: 'Komunikasi Massa',
        code: 'IK201',
        lecturer: 'Dr. Maya Putri, M.I.Kom',
        room: 'Gedung A · R204',
        color: '#d8759b',
      },
      {
        id: 'c2',
        name: 'Media dan Identitas',
        code: 'IK302',
        lecturer: 'Dr. Nabila, M.Si',
        room: 'Gedung B · R302',
        color: '#a789cf',
      },
      {
        id: 'c3',
        name: 'Metodologi Penelitian Komunikasi',
        code: 'IK405',
        lecturer: 'Dr. Rina, M.I.Kom',
        room: 'Gedung A · R201',
        color: '#7d9ec4',
      },
      {
        id: 'c4',
        name: 'Public Relations & Komunikasi Digital',
        code: 'IK310',
        lecturer: 'Pak Adrian, M.A',
        room: 'Gedung C · Lab Media',
        color: '#8cbcaa',
      },
    ],
    schedules: [
      { id: 's1', courseId: 'c1', weekday: 5, start: '08:00', end: '09:40', room: 'Gedung A · R204' },
      { id: 's2', courseId: 'c2', weekday: 5, start: '13:00', end: '14:40', room: 'Gedung B · R302' },
      { id: 's3', courseId: 'c3', weekday: 1, start: '10:00', end: '11:40', room: 'Gedung A · R201' },
      { id: 's4', courseId: 'c4', weekday: 3, start: '09:00', end: '10:40', room: 'Gedung C · Lab Media' },
      { id: 's5', courseId: 'c1', weekday: 2, start: '13:00', end: '14:40', room: 'Gedung A · R204' },
    ],
    exceptions: [],
    tasks: [
      {
        id: 't1',
        courseId: 'c1',
        title: 'Revisi proposal penelitian komunikasi',
        description: 'Perbaiki tinjauan teori uses & gratification dan analisis wacana sesuai arahan dosen.',
        due: `${formatISO(addDays(now, 1))}T23:59`,
        priority: 'High',
        status: 'In Progress',
        reminderOffsetMinutes: 1440,
        checklist: [
          { id: 'chk-1', title: 'Cari 5 jurnal komunikasi terindeks', done: true },
          { id: 'chk-2', title: 'Perbaiki bab 2 kerangka teoritis', done: true },
          { id: 'chk-3', title: 'Tulis metodologi analisis wacana', done: false },
        ],
      },
      {
        id: 't2',
        courseId: 'c2',
        title: 'Ringkasan teori identitas digital',
        description: 'Minimal 2 halaman mengulas konsep self-presentation di media sosial.',
        due: `${formatISO(addDays(now, 3))}T20:00`,
        priority: 'Medium',
        status: 'To Do',
        reminderOffsetMinutes: 1440,
        checklist: [
          { id: 'chk-4', title: 'Baca buku Erving Goffman', done: true },
          { id: 'chk-5', title: 'Tulis draft ringkasan', done: false },
        ],
      },
      {
        id: 't3',
        courseId: 'c4',
        title: 'Rancangan konten kampanye digital PR',
        description: 'Buat storytelling board dan copywriting postingan media sosial untuk advokasi publik.',
        due: `${formatISO(addDays(now, 6))}T18:00`,
        priority: 'Medium',
        status: 'To Do',
        reminderOffsetMinutes: 1440,
      },
      {
        id: 't4',
        courseId: 'c3',
        title: 'Outline penelitian komunikasi awal',
        description: 'Rancangan awal topik dan rumusan masalah riset media.',
        due: `${formatISO(addDays(now, -2))}T17:00`,
        priority: 'Low',
        status: 'Completed',
        completedAt: new Date().toISOString(),
        reminderOffsetMinutes: 1440,
      },
    ],
    presentations: [
      {
        id: 'p1',
        courseId: 'c2',
        title: 'Identitas dan Partisipasi Digital',
        topic: 'Analisis Fenomena Persona Daring pada Gen Z',
        startsAt: `${formatISO(addDays(now, 5))}T10:00`,
        endsAt: `${formatISO(addDays(now, 5))}T11:00`,
        location: 'Ruang 302',
        members: 'Aulia, Alya, Rany',
        description: 'Presentasi kelompok mengenai studi kasus self-disclosure di TikTok.',
        status: 'Upcoming',
        checklist: [
          { id: 'pch-1', title: 'Kumpulkan referensi jurnal komunikasi', done: true },
          { id: 'pch-2', title: 'Buat kerangka slide Canva', done: true },
          { id: 'pch-3', title: 'Finalisasi materi & studi kasus', done: false },
          { id: 'pch-4', title: 'Latihan presentasi kelompok', done: false },
        ],
      },
      {
        id: 'p2',
        courseId: 'c1',
        title: 'Strategi Komunikasi Krisis PR',
        topic: 'Analisis Penanganan Krisis Komunikasi Brand di Media Sosial',
        startsAt: `${formatISO(addDays(now, 12))}T09:00`,
        endsAt: `${formatISO(addDays(now, 12))}T10:00`,
        location: 'Ruang 204',
        members: 'Aulia (Individual)',
        description: 'Presentasi mandiri dengan bedah kasus manajemen krisis reputasi.',
        status: 'Upcoming',
        checklist: [
          { id: 'pch-5', title: 'Riset kronologi kasus di media berita', done: true },
          { id: 'pch-6', title: 'Analisis strategi public response', done: false },
          { id: 'pch-7', title: 'Latihan presentasi & slide', done: false },
        ],
      },
    ],
    files: [
      {
        id: 'f1',
        courseId: 'c1',
        title: 'Silabus & Panduan Komunikasi Massa',
        driveUrl: 'https://drive.google.com/file/d/example-silabus-komunikasi-massa/view',
        mimeType: 'application/pdf',
        source: 'LINK',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'f2',
        courseId: 'c2',
        presentationId: 'p1',
        title: 'Draft Slide Identitas Digital (Canva/Drive)',
        driveUrl: 'https://drive.google.com/file/d/example-slide-identitas-digital/view',
        mimeType: 'application/vnd.google-apps.presentation',
        source: 'LINK',
        createdAt: new Date().toISOString(),
      },
    ],
    focusLogs: [
      { id: 'fl-1', date: todayStr, minutes: 25, courseId: 'c1', createdAt: new Date().toISOString() },
      { id: 'fl-2', date: formatISO(addDays(now, -1)), minutes: 50, courseId: 'c2', createdAt: new Date().toISOString() },
      { id: 'fl-3', date: formatISO(addDays(now, -2)), minutes: 25, courseId: 'c4', createdAt: new Date().toISOString() },
      { id: 'fl-4', date: formatISO(addDays(now, -3)), minutes: 75, courseId: 'c1', createdAt: new Date().toISOString() },
    ],
    notifications: [
      {
        id: 'notif-1',
        title: 'Selamat datang di Aulia\'s Academy',
        message: 'Ruang kerja akademik untuk mengelola jadwal kuliah, tugas, dan presentasi secara terstruktur.',
        date: new Date().toISOString(),
        read: false,
        type: 'general',
      },
      {
        id: 'notif-2',
        title: 'Pengingat tugas besok',
        message: 'Revisi proposal penelitian komunikasi jatuh tempo besok pukul 23:59.',
        date: new Date(Date.now() - 3600000).toISOString(),
        read: false,
        type: 'task',
      },
    ],
    chatHistory: [
      {
        id: 'msg-1',
        role: 'assistant',
        text: 'Halo Aulia. Saya siap membantu Anda menyusun jadwal kuliah, menentukan prioritas tugas, serta merancang kerangka presentasi atau esai komunikasi.',
        timestamp: new Date().toISOString(),
      },
    ],
  };
};

interface AppContextType {
  state: AcademicState;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationKeys;
  // Tasks
  toggleTask: (taskId: string) => void;
  addTask: (task: Omit<TaskItem, 'id'>) => void;
  updateTask: (taskId: string, updates: Partial<Omit<TaskItem, 'id'>>) => void;
  deleteTask: (taskId: string) => void;
  // Courses & Schedules
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (courseId: string, updates: Partial<Omit<Course, 'id'>>) => void;
  deleteCourse: (courseId: string) => void;
  addSchedule: (schedule: Omit<AcademicState['schedules'][number], 'id'>) => void;
  deleteSchedule: (scheduleId: string) => void;
  // Presentations
  addPresentation: (presentation: Omit<PresentationItem, 'id'>) => void;
  updatePresentation: (presId: string, updates: Partial<Omit<PresentationItem, 'id'>>) => void;
  togglePresentationChecklist: (presId: string, checkId: string) => void;
  deletePresentation: (presId: string) => void;
  // Files
  addFileReference: (file: Omit<DriveFileReference, 'id' | 'createdAt'>) => void;
  deleteFileReference: (fileId: string) => void;
  // Focus
  logFocusSession: (minutes: number, courseId?: string) => void;
  // Notifications
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  // Chat
  sendChatMessage: (text: string) => void;
  // Settings & Reset
  updateSettings: (settings: Partial<AcademicState['settings']>) => void;
  importState: (data: AcademicState) => boolean;
  resetToDefault: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AcademicState>(() => getInitialSeed());
  const isHydratedRef = useRef(false);

  // Load workspace state from Supabase on mount
  useEffect(() => {
    let cancelled = false;
    async function loadFromSupabase() {
      if (!supabase) {
        isHydratedRef.current = true;
        return;
      }
      try {
        const { data, error } = await supabase
          .from('academic_workspaces')
          .select('state')
          .eq('id', WORKSPACE_ID)
          .maybeSingle();

        if (!cancelled) {
          if (!error && data?.state) {
            setState(data.state as AcademicState);
          } else if (!error && !data) {
            const seed = getInitialSeed();
            await supabase.from('academic_workspaces').upsert({
              id: WORKSPACE_ID,
              state: seed,
              updated_at: new Date().toISOString(),
            });
          }
          isHydratedRef.current = true;
        }
      } catch (e) {
        console.warn('Failed to load state from Supabase:', e);
        if (!cancelled) isHydratedRef.current = true;
      }
    }
    loadFromSupabase();
    return () => {
      cancelled = true;
    };
  }, []);

  // Automatic 24-hour deadline & presentation reminder check
  useEffect(() => {
    const now = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;
    const todayKey = new Date().toISOString().slice(0, 10);
    const newNotifs: AcademicState['notifications'] = [];

    state.tasks.forEach((task) => {
      if (task.status === 'Completed') return;
      const dueMs = new Date(task.due).getTime();
      if (!Number.isNaN(dueMs) && dueMs >= now && dueMs - now <= oneDayMs) {
        const remId = `auto-task-${task.id}-${todayKey}`;
        if (!state.notifications.some((n) => n.id === remId)) {
          newNotifs.push({
            id: remId,
            title: state.settings.language === 'en' ? 'Upcoming Task Deadline' : 'Pengingat Tenggat Tugas',
            message: `${task.title} (${task.due.replace('T', ' ')})`,
            date: new Date().toISOString(),
            read: false,
            type: 'task',
          });
        }
      }
    });

    state.presentations.forEach((pres) => {
      if (pres.status === 'Presented') return;
      const startMs = new Date(pres.startsAt).getTime();
      if (!Number.isNaN(startMs) && startMs >= now && startMs - now <= oneDayMs) {
        const remId = `auto-pres-${pres.id}-${todayKey}`;
        if (!state.notifications.some((n) => n.id === remId)) {
          newNotifs.push({
            id: remId,
            title: state.settings.language === 'en' ? 'Upcoming Presentation' : 'Pengingat Presentasi',
            message: `${pres.title} (${pres.startsAt.replace('T', ' ')})`,
            date: new Date().toISOString(),
            read: false,
            type: 'presentation',
          });
        }
      }
    });

    if (newNotifs.length > 0) {
      setState((prev) => ({
        ...prev,
        notifications: [...newNotifs, ...prev.notifications],
      }));
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification("Aulia's Academy", {
          body: newNotifs[0].title + ': ' + newNotifs[0].message,
          icon: '/icon-192.png',
        });
      }
    }
  }, [state.tasks.length, state.presentations.length]);

  // Persist workspace state changes to Supabase (debounced)
  useEffect(() => {
    const client = supabase;
    if (!isHydratedRef.current || !client) return;
    const timer = setTimeout(async () => {
      try {
        await client.from('academic_workspaces').upsert({
          id: WORKSPACE_ID,
          state,
          updated_at: new Date().toISOString(),
        });
      } catch (e) {
        console.warn('Failed to save state to Supabase:', e);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [state]);

  const toggleTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id === taskId) {
          const nextStatus = t.status === 'Completed' ? 'To Do' : 'Completed';
          return {
            ...t,
            status: nextStatus,
            completedAt: nextStatus === 'Completed' ? new Date().toISOString() : undefined,
          };
        }
        return t;
      }),
    }));
  };

  const addTask = (newTask: Omit<TaskItem, 'id'>) => {
    const item: TaskItem = {
      ...newTask,
      id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({
      ...prev,
      tasks: [item, ...prev.tasks],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Tugas Baru Ditambahkan',
          message: `"${item.title}" berhasil dijadwalkan untuk deadline ${item.due.slice(0, 10)}.`,
          date: new Date().toISOString(),
          read: false,
          type: 'task',
        },
        ...prev.notifications,
      ],
    }));
  };

  const updateTask = (taskId: string, updates: Partial<Omit<TaskItem, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
    }));
  };

  const deleteTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const addCourse = (newCourse: Omit<Course, 'id'>) => {
    const item: Course = {
      ...newCourse,
      id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({
      ...prev,
      courses: [...prev.courses, item],
    }));
  };

  const updateCourse = (courseId: string, updates: Partial<Omit<Course, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => (c.id === courseId ? { ...c, ...updates } : c)),
    }));
  };

  const deleteCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
      schedules: prev.schedules.filter((s) => s.courseId !== courseId),
    }));
  };

  const addSchedule = (schedule: Omit<AcademicState['schedules'][number], 'id'>) => {
    const item = {
      ...schedule,
      id: `sched-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({
      ...prev,
      schedules: [...prev.schedules, item],
    }));
  };

  const deleteSchedule = (scheduleId: string) => {
    setState((prev) => ({
      ...prev,
      schedules: prev.schedules.filter((s) => s.id !== scheduleId),
    }));
  };

  const addPresentation = (newPres: Omit<PresentationItem, 'id'>) => {
    const item: PresentationItem = {
      ...newPres,
      id: `pres-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setState((prev) => ({
      ...prev,
      presentations: [item, ...prev.presentations],
    }));
  };

  const updatePresentation = (presId: string, updates: Partial<Omit<PresentationItem, 'id'>>) => {
    setState((prev) => ({
      ...prev,
      presentations: prev.presentations.map((p) => (p.id === presId ? { ...p, ...updates } : p)),
    }));
  };

  const togglePresentationChecklist = (presId: string, checkId: string) => {
    setState((prev) => ({
      ...prev,
      presentations: prev.presentations.map((p) => {
        if (p.id === presId) {
          return {
            ...p,
            checklist: p.checklist.map((c) => (c.id === checkId ? { ...c, done: !c.done } : c)),
          };
        }
        return p;
      }),
    }));
  };

  const deletePresentation = (presId: string) => {
    setState((prev) => ({
      ...prev,
      presentations: prev.presentations.filter((p) => p.id !== presId),
    }));
  };

  const addFileReference = (newFile: Omit<DriveFileReference, 'id' | 'createdAt'>) => {
    const item: DriveFileReference = {
      ...newFile,
      id: `file-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      files: [item, ...prev.files],
    }));
  };

  const deleteFileReference = (fileId: string) => {
    setState((prev) => ({
      ...prev,
      files: prev.files.filter((f) => f.id !== fileId),
    }));
  };

  const logFocusSession = (minutes: number, courseId?: string) => {
    const formatISO = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const item: FocusSessionLog = {
      id: `fl-${Date.now()}`,
      date: formatISO(new Date()),
      minutes,
      courseId,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      focusLogs: [item, ...prev.focusLogs],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: 'Sesi Fokus Selesai',
          message: `Anda telah menyelesaikan sesi belajar ${minutes} menit.`,
          date: new Date().toISOString(),
          read: false,
          type: 'general',
        },
        ...prev.notifications,
      ],
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const clearNotifications = () => {
    setState((prev) => ({
      ...prev,
      notifications: [],
    }));
  };

  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    // Simulated rule-based AI answer referencing real state (transparently labeled)
    const lower = text.toLowerCase();
    const isEn = (state.settings.language || 'id') === 'en';
    let reply = isEn
      ? "I noted your question! Feel free to ask about upcoming tasks, today's schedule, or study focus tips."
      : 'Aku mencatat pertanyaanmu! Coba tanyakan tugas terdekat, jadwal hari ini, atau tips belajar.';

    if (
      lower.includes('tugas') ||
      lower.includes('deadline') ||
      lower.includes('prioritas') ||
      lower.includes('task') ||
      lower.includes('assignment')
    ) {
      const active = state.tasks.filter((t) => t.status !== 'Completed');
      if (active.length === 0) {
        reply = isEn
          ? 'All your tasks are completed. You can review upcoming presentations or prepare for your next class.'
          : 'Semua tugas Anda telah selesai. Anda dapat meninjau jadwal presentasi atau mempersiapkan materi kuliah berikutnya.';
      } else {
        const list = active
          .slice(0, 3)
          .map(
            (t, idx) =>
              `${idx + 1}. **${t.title}** (${isEn ? 'Priority' : 'Prioritas'}: ${t.priority}, Due: ${t.due.slice(0, 10)})`
          )
          .join('\n');
        reply = isEn
          ? `Here are your most pressing active tasks:\n\n${list}\n\nRecommendation: Prioritize High Priority items first.`
          : `Berikut daftar tugas aktif terdekat yang perlu diselesaikan:\n\n${list}\n\nSaran: Kerjakan tugas dengan prioritas Tinggi terlebih dahulu.`;
      }
    } else if (
      lower.includes('jadwal') ||
      lower.includes('kuliah') ||
      lower.includes('hari ini') ||
      lower.includes('schedule') ||
      lower.includes('course') ||
      lower.includes('class')
    ) {
      reply = isEn
        ? `For semester ${state.settings.semester}, you have ${state.courses.length} active courses:\n\n` +
          state.courses
            .map((c) => `• **${c.name}** (${c.code || '-'}) — ${c.lecturer || 'Lecturer'} @ ${c.room || '-'}`)
            .join('\n')
        : `Untuk semester ${state.settings.semester}, kamu memiliki ${state.courses.length} mata kuliah aktif:\n\n` +
          state.courses
            .map((c) => `• **${c.name}** (${c.code || '-'}) — ${c.lecturer || 'Dosen'} @ ${c.room || '-'}`)
            .join('\n');
    } else if (
      lower.includes('fokus') ||
      lower.includes('belajar') ||
      lower.includes('focus') ||
      lower.includes('pomodoro') ||
      lower.includes('study')
    ) {
      const totalMinutes = state.focusLogs.reduce((acc, curr) => acc + curr.minutes, 0);
      reply = isEn
        ? `Total recorded focus study time is **${totalMinutes} minutes**. Recommended: Use a 25-minute Pomodoro session with 5-minute breaks to maintain concentration.`
        : `Total waktu fokus belajar yang tercatat adalah **${totalMinutes} menit**. Rekomendasi: Gunakan teknik Pomodoro 25 menit dengan jeda 5 menit untuk menjaga konsentrasi.`;
    }

    const aiMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      text: reply,
      timestamp: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, userMsg, aiMsg],
    }));
  };

  const updateSettings = (newSettings: Partial<AcademicState['settings']>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
  };

  const currentLanguage: Language = state.settings.language || 'id';
  const t: TranslationKeys = translations[currentLanguage] || translations.id;
  const setLanguage = (lang: Language) => {
    updateSettings({ language: lang });
  };

  const importState = (data: AcademicState): boolean => {
    if (
      !data ||
      typeof data !== 'object' ||
      !data.settings ||
      !Array.isArray(data.courses) ||
      !Array.isArray(data.tasks)
    ) {
      return false;
    }
    setState(data);
    return true;
  };

  const resetToDefault = () => {
    setState(getInitialSeed());
  };

  return (
    <AppContext.Provider
      value={{
        state,
        language: currentLanguage,
        setLanguage,
        t,
        toggleTask,
        addTask,
        updateTask,
        deleteTask,
        addCourse,
        updateCourse,
        deleteCourse,
        addSchedule,
        deleteSchedule,
        addPresentation,
        updatePresentation,
        togglePresentationChecklist,
        deletePresentation,
        addFileReference,
        deleteFileReference,
        logFocusSession,
        markAllNotificationsRead,
        clearNotifications,
        sendChatMessage,
        updateSettings,
        importState,
        resetToDefault,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
