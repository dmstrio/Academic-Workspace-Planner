import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';
export const users = sqliteTable('users', {
    id: text('id').primaryKey(),
    email: text('email').notNull().unique(),
    displayName: text('display_name').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
});
export const sessions = sqliteTable('sessions', {
    id: text('id').primaryKey(),
    userId: text('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull().unique(),
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
}, (table) => [
    index('idx_sessions_user_id').on(table.userId),
    index('idx_sessions_token_hash').on(table.tokenHash),
]);
export const semesters = sqliteTable('semesters', {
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
});
export const courses = sqliteTable('courses', {
    id: text('id').primaryKey(),
    userId: text('user_id')
        .notNull()
        .references(() => users.id, { onDelete: 'cascade' }),
    semesterId: text('semester_id').references(() => semesters.id),
    name: text('name').notNull(),
    code: text('code'),
    lecturer: text('lecturer'),
    location: text('location'),
    color: text('color').notNull().default('#d46e97'),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
}, (table) => [
    index('idx_courses_user_id').on(table.userId),
    index('idx_courses_semester_id').on(table.semesterId),
]);
export const tasks = sqliteTable('tasks', {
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
}, (table) => [
    index('idx_tasks_user_id').on(table.userId),
    index('idx_tasks_status').on(table.status),
    index('idx_tasks_due_at').on(table.dueAtUtc),
]);
