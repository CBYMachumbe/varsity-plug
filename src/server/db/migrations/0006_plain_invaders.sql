CREATE TABLE `courseSubject` (
	`course_subject_id` varchar(255) NOT NULL,
	`minimum_required_mark` decimal NOT NULL,
	`is_public` boolean NOT NULL DEFAULT true,
	`course_id` varchar(255) NOT NULL,
	`subject_id` varchar(255) NOT NULL,
	CONSTRAINT `courseSubject_course_subject_id` PRIMARY KEY(`course_subject_id`)
);
--> statement-breakpoint
ALTER TABLE `course` ADD `minimum_aps` decimal NOT NULL;--> statement-breakpoint
ALTER TABLE `courseSubject` ADD CONSTRAINT `courseSubject_course_id_course_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`course_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `courseSubject` ADD CONSTRAINT `courseSubject_subject_id_subject_subject_id_fk` FOREIGN KEY (`subject_id`) REFERENCES `subject`(`subject_id`) ON DELETE no action ON UPDATE no action;