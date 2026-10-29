import { sqliteTable, text, integer, index, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  displayName: text('display_name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
});

export const sessions = sqliteTable(
  'sessions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull().unique(),
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_sessions_user_id').on(table.userId),
    index('idx_sessions_token_hash').on(table.tokenHash),
  ]
);

export const userSettings = sqliteTable('settings', {
  userId: text('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  timezone: text('timezone').notNull().default('Asia/Jakarta'),
  theme: text('theme').notNull().default('pastel-pink'),
  classRemindOffsetsJson: text('class_remind_offsets_json').notNull().default('[30]'),
  taskRemindOffsetsJson: text('task_remind_offsets_json').notNull().default('[1440]'),
  presentationRemindOffsetsJson: text('presentation_remind_offsets_json').notNull().default('[1440]'),
  consentAiDocsAt: integer('consent_ai_docs_at', { mode: 'timestamp_ms' }),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
});

export const semesters = sqliteTable(
  'semesters',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    label: text('label').notNull(),
    startDate: text('start_date').notNull(),
    endDate: text('end_date').notNull(),
    active: integer('active', { mode: 'boolean' }).notNull().default(true),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [index('idx_semesters_user_id').on(table.userId)]
);

export const courses = sqliteTable(
  'courses',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    semesterId: text('semester_id').references(() => semesters.id, { onDelete: 'set null' }),
    name: text('name').notNull(),
    code: text('code'),
    lecturer: text('lecturer'),
    location: text('location'),
    color: text('color').notNull().default('#d8759b'),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_courses_user_id').on(table.userId),
    index('idx_courses_semester_id').on(table.semesterId),
  ]
);

export const classSchedules = sqliteTable(
  'class_schedules',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: text('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    weekday: integer('weekday').notNull(), // 0=Sunday..6=Saturday
    startLocal: text('start_local').notNull(), // "08:00"
    endLocal: text('end_local').notNull(), // "09:40"
    timezone: text('timezone').notNull().default('Asia/Jakarta'),
    room: text('room'),
    onlineLink: text('online_link'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_schedules_user_id').on(table.userId),
    index('idx_schedules_weekday').on(table.weekday),
  ]
);

export const classExceptions = sqliteTable(
  'class_exceptions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    scheduleId: text('schedule_id')
      .notNull()
      .references(() => classSchedules.id, { onDelete: 'cascade' }),
    occurrenceDate: text('occurrence_date').notNull(), // "YYYY-MM-DD"
    kind: text('kind').notNull(), // 'CANCELLED' | 'RESCHEDULED' | 'ONLINE'
    startAtUtc: integer('start_at_utc', { mode: 'timestamp_ms' }),
    endAtUtc: integer('end_at_utc', { mode: 'timestamp_ms' }),
    roomOverride: text('room_override'),
    note: text('note'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    uniqueIndex('idx_exceptions_schedule_date').on(table.scheduleId, table.occurrenceDate),
    index('idx_exceptions_user_id').on(table.userId),
  ]
);

export const tasks = sqliteTable(
  'tasks',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: text('course_id').references(() => courses.id, { onDelete: 'set null' }),
    title: text('title').notNull(),
    description: text('description'),
    dueAtUtc: integer('due_at_utc', { mode: 'timestamp_ms' }),
    timezone: text('timezone').notNull().default('Asia/Jakarta'),
    priority: text('priority').notNull().default('Medium'), // 'High' | 'Medium' | 'Low'
    status: text('status').notNull().default('To Do'), // 'To Do' | 'In Progress' | 'Completed'
    completedAtUtc: integer('completed_at_utc', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_tasks_user_id').on(table.userId),
    index('idx_tasks_status').on(table.status),
    index('idx_tasks_due_at').on(table.dueAtUtc),
  ]
);

export const taskChecklist = sqliteTable(
  'task_checklist',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    taskId: text('task_id')
      .notNull()
      .references(() => tasks.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    isDone: integer('is_done', { mode: 'boolean' }).notNull().default(false),
    sortOrder: integer('sort_order').notNull().default(0),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_task_checklist_task_id').on(table.taskId),
    index('idx_task_checklist_user_id').on(table.userId),
  ]
);

export const presentations = sqliteTable(
  'presentations',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: text('course_id').references(() => courses.id, { onDelete: 'set null' }),
    title: text('title').notNull(),
    topic: text('topic'),
    format: text('format').notNull().default('GROUP'), // 'INDIVIDUAL' | 'GROUP'
    membersJson: text('members_json').notNull().default('[]'),
    startAtUtc: integer('start_at_utc', { mode: 'timestamp_ms' }).notNull(),
    endAtUtc: integer('end_at_utc', { mode: 'timestamp_ms' }).notNull(),
    location: text('location'),
    status: text('status').notNull().default('Upcoming'), // 'Upcoming' | 'Prepared' | 'Presented'
    notes: text('notes'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_presentations_user_id').on(table.userId),
    index('idx_presentations_start_at').on(table.startAtUtc),
  ]
);

export const presentationChecklist = sqliteTable(
  'presentation_checklist',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    presentationId: text('presentation_id')
      .notNull()
      .references(() => presentations.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    isDone: integer('is_done', { mode: 'boolean' }).notNull().default(false),
    sortOrder: integer('sort_order').notNull().default(0),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_pres_checklist_pres_id').on(table.presentationId),
    index('idx_pres_checklist_user_id').on(table.userId),
  ]
);

export const driveFiles = sqliteTable(
  'drive_files',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: text('course_id').references(() => courses.id, { onDelete: 'set null' }),
    presentationId: text('presentation_id').references(() => presentations.id, { onDelete: 'set null' }),
    providerFileId: text('provider_file_id'),
    title: text('title').notNull(),
    mimeType: text('mime_type'),
    driveUrl: text('drive_url').notNull(),
    fileSize: integer('file_size'),
    source: text('source').notNull().default('LINK'), // 'LINK' | 'PICKER'
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_drive_files_user_id').on(table.userId),
    index('idx_drive_files_course_id').on(table.courseId),
  ]
);

export const focusSessions = sqliteTable(
  'focus_sessions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: text('course_id').references(() => courses.id, { onDelete: 'set null' }),
    startedAtUtc: integer('started_at_utc', { mode: 'timestamp_ms' }).notNull(),
    endedAtUtc: integer('ended_at_utc', { mode: 'timestamp_ms' }).notNull(),
    durationSec: integer('duration_sec').notNull(),
    mode: text('mode').notNull().default('focus'),
    completed: integer('completed', { mode: 'boolean' }).notNull().default(true),
    clientSessionId: text('client_session_id').unique(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [index('idx_focus_sessions_user_id').on(table.userId)]
);

export const pushSubscriptions = sqliteTable(
  'push_subscriptions',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    deviceLabel: text('device_label').notNull(),
    endpointUnique: text('endpoint_unique').notNull().unique(),
    p256dh: text('p256dh').notNull(),
    authSecretEncrypted: text('auth_secret_encrypted').notNull(),
    userAgent: text('user_agent'),
    enabled: integer('enabled', { mode: 'boolean' }).notNull().default(true),
    lastSuccessAt: integer('last_success_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [index('idx_push_sub_user_id').on(table.userId)]
);

export const notifications = sqliteTable(
  'notifications',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    body: text('body').notNull(),
    type: text('type').notNull().default('general'), // 'general' | 'class' | 'task' | 'presentation'
    read: integer('read', { mode: 'boolean' }).notNull().default(false),
    openedAt: integer('opened_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    index('idx_notifications_user_id').on(table.userId),
    index('idx_notifications_created_at').on(table.createdAt),
  ]
);
