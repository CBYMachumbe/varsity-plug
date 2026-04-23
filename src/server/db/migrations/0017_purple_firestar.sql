RENAME TABLE `learner-grade` TO `learner_grade`;--> statement-breakpoint
ALTER TABLE `learner_grade` DROP FOREIGN KEY `learner-grade_learner_id_learner_learner_id_fk`;
--> statement-breakpoint
ALTER TABLE `learner_grade` DROP FOREIGN KEY `learner-grade_grade_id_grade_grade_id_fk`;
--> statement-breakpoint
ALTER TABLE `learner_grade` DROP FOREIGN KEY `learner-grade_subject_id_subject_subject_id_fk`;
--> statement-breakpoint
ALTER TABLE `learner_grade` DROP PRIMARY KEY;--> statement-breakpoint
ALTER TABLE `learner_grade` ADD PRIMARY KEY(`learner_id`,`grade_id`,`subject_id`);--> statement-breakpoint
ALTER TABLE `learner_grade` ADD CONSTRAINT `learner_grade_learner_id_learner_learner_id_fk` FOREIGN KEY (`learner_id`) REFERENCES `learner`(`learner_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner_grade` ADD CONSTRAINT `learner_grade_grade_id_grade_grade_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grade`(`grade_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner_grade` ADD CONSTRAINT `learner_grade_subject_id_subject_subject_id_fk` FOREIGN KEY (`subject_id`) REFERENCES `subject`(`subject_id`) ON DELETE no action ON UPDATE no action;