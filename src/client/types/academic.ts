export interface Course {
  id: string;
  name: string;
  code: string;
  lecturer: string;
  room?: string;
  color: string;
}

export interface ClassSchedule {
  id: string;
  courseId: string;
  weekday: number; // 0=Minggu, 1=Senin, ..., 6=Sabtu
  start: string; // "08:00"
  end: string; // "09:40"
  room: string;
}

export interface ClassException {
  id: string;
  scheduleId: string;
  occurrenceDate: string; // "YYYY-MM-DD"
  kind: 'CANCELLED' | 'RESCHEDULED' | 'ONLINE';
  note?: string;
}

export interface TaskChecklistItem {
  id: string;
  title: string;
  done: boolean;
}

export interface TaskItem {
  id: string;
  courseId?: string;
  title: string;
  description?: string;
  due: string; // ISO string e.g. "2026-10-25T23:59"
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Completed';
  completedAt?: string;
  reminderOffsetMinutes?: number;
  checklist?: TaskChecklistItem[];
}

export interface PresentationChecklistItem {
  id: string;
  title: string;
  done: boolean;
}

export interface PresentationItem {
  id: string;
  courseId?: string;
  title: string;
  topic?: string;
  startsAt: string; // ISO string e.g. "2026-10-29T10:00"
  endsAt: string; // ISO string
  location?: string;
  members?: string;
  description?: string;
  status: 'Upcoming' | 'Prepared' | 'Presented';
  checklist: PresentationChecklistItem[];
}

export interface DriveFileReference {
  id: string;
  courseId?: string;
  presentationId?: string;
  title: string;
  driveUrl: string;
  mimeType?: string;
  source: 'LINK' | 'PICKER';
  createdAt: string;
}

export interface FocusSessionLog {
  id: string;
  date: string; // "YYYY-MM-DD"
  minutes: number;
  courseId?: string;
  createdAt: string;
}

export interface InAppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'general' | 'class' | 'task' | 'presentation';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface UserSettings {
  userName: string;
  userEmail: string;
  semester: string;
  timezone: string;
  classReminder: number;
  taskReminder: number;
  presReminder: number;
  weekStartsMonday: boolean;
  notifEnabled: boolean;
  language: 'id' | 'en';
  accessPin?: string;
}

export interface AcademicState {
  settings: UserSettings;
  courses: Course[];
  schedules: ClassSchedule[];
  exceptions: ClassException[];
  tasks: TaskItem[];
  presentations: PresentationItem[];
  files: DriveFileReference[];
  focusLogs: FocusSessionLog[];
  notifications: InAppNotification[];
  chatHistory: ChatMessage[];
}
