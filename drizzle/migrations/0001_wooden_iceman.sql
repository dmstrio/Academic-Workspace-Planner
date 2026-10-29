CREATE TABLE `class_exceptions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`schedule_id` text NOT NULL,
	`occurrence_date` text NOT NULL,
	`kind` text NOT NULL,
	`start_at_utc` integer,
	`end_at_utc` integer,
	`room_override` text,
	`note` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`schedule_id`) REFERENCES `class_schedules`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_exceptions_schedule_date` ON `class_exceptions` (`schedule_id`,`occurrence_date`);--> statement-breakpoint
CREATE INDEX `idx_exceptions_user_id` ON `class_exceptions` (`user_id`);--> statement-breakpoint
CREATE TABLE `class_schedules` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`course_id` text NOT NULL,
	`weekday` integer NOT NULL,
	`start_local` text NOT NULL,
	`end_local` text NOT NULL,
	`timezone` text DEFAULT 'Asia/Jakarta' NOT NULL,
	`room` text,
	`online_link` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_schedules_user_id` ON `class_schedules` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_schedules_weekday` ON `class_schedules` (`weekday`);--> statement-breakpoint
CREATE TABLE `drive_files` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`course_id` text,
	`presentation_id` text,
	`provider_file_id` text,
	`title` text NOT NULL,
	`mime_type` text,
	`drive_url` text NOT NULL,
	`file_size` integer,
	`source` text DEFAULT 'LINK' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`presentation_id`) REFERENCES `presentations`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `idx_drive_files_user_id` ON `drive_files` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_drive_files_course_id` ON `drive_files` (`course_id`);--> statement-breakpoint
CREATE TABLE `focus_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`course_id` text,
	`started_at_utc` integer NOT NULL,
	`ended_at_utc` integer NOT NULL,
	`duration_sec` integer NOT NULL,
	`mode` text DEFAULT 'focus' NOT NULL,
	`completed` integer DEFAULT true NOT NULL,
	`client_session_id` text,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `focus_sessions_client_session_id_unique` ON `focus_sessions` (`client_session_id`);--> statement-breakpoint
CREATE INDEX `idx_focus_sessions_user_id` ON `focus_sessions` (`user_id`);--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`type` text DEFAULT 'general' NOT NULL,
	`read` integer DEFAULT false NOT NULL,
	`opened_at` integer,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_notifications_user_id` ON `notifications` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_notifications_created_at` ON `notifications` (`created_at`);--> statement-breakpoint
CREATE TABLE `presentation_checklist` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`presentation_id` text NOT NULL,
	`title` text NOT NULL,
	`is_done` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`presentation_id`) REFERENCES `presentations`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_pres_checklist_pres_id` ON `presentation_checklist` (`presentation_id`);--> statement-breakpoint
CREATE INDEX `idx_pres_checklist_user_id` ON `presentation_checklist` (`user_id`);--> statement-breakpoint
CREATE TABLE `presentations` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`course_id` text,
	`title` text NOT NULL,
	`topic` text,
	`format` text DEFAULT 'GROUP' NOT NULL,
	`members_json` text DEFAULT '[]' NOT NULL,
	`start_at_utc` integer NOT NULL,
	`end_at_utc` integer NOT NULL,
	`location` text,
	`status` text DEFAULT 'Upcoming' NOT NULL,
	`notes` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `idx_presentations_user_id` ON `presentations` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_presentations_start_at` ON `presentations` (`start_at_utc`);--> statement-breakpoint
CREATE TABLE `push_subscriptions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`device_label` text NOT NULL,
	`endpoint_unique` text NOT NULL,
	`p256dh` text NOT NULL,
	`auth_secret_encrypted` text NOT NULL,
	`user_agent` text,
	`enabled` integer DEFAULT true NOT NULL,
	`last_success_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `push_subscriptions_endpoint_unique_unique` ON `push_subscriptions` (`endpoint_unique`);--> statement-breakpoint
CREATE INDEX `idx_push_sub_user_id` ON `push_subscriptions` (`user_id`);--> statement-breakpoint
CREATE TABLE `task_checklist` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`task_id` text NOT NULL,
	`title` text NOT NULL,
	`is_done` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`task_id`) REFERENCES `tasks`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_task_checklist_task_id` ON `task_checklist` (`task_id`);--> statement-breakpoint
CREATE INDEX `idx_task_checklist_user_id` ON `task_checklist` (`user_id`);--> statement-breakpoint
CREATE TABLE `settings` (
	`user_id` text PRIMARY KEY NOT NULL,
	`timezone` text DEFAULT 'Asia/Jakarta' NOT NULL,
	`theme` text DEFAULT 'pastel-pink' NOT NULL,
	`class_remind_offsets_json` text DEFAULT '[30]' NOT NULL,
	`task_remind_offsets_json` text DEFAULT '[1440]' NOT NULL,
	`presentation_remind_offsets_json` text DEFAULT '[1440]' NOT NULL,
	`consent_ai_docs_at` integer,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_courses` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`semester_id` text,
	`name` text NOT NULL,
	`code` text,
	`lecturer` text,
	`location` text,
	`color` text DEFAULT '#d8759b' NOT NULL,
	`archived_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`semester_id`) REFERENCES `semesters`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
INSERT INTO `__new_courses`("id", "user_id", "semester_id", "name", "code", "lecturer", "location", "color", "archived_at", "created_at", "updated_at") SELECT "id", "user_id", "semester_id", "name", "code", "lecturer", "location", "color", "archived_at", "created_at", "updated_at" FROM `courses`;--> statement-breakpoint
DROP TABLE `courses`;--> statement-breakpoint
ALTER TABLE `__new_courses` RENAME TO `courses`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE INDEX `idx_courses_user_id` ON `courses` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_courses_semester_id` ON `courses` (`semester_id`);--> statement-breakpoint
CREATE INDEX `idx_semesters_user_id` ON `semesters` (`user_id`);