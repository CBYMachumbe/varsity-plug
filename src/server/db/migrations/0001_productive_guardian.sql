ALTER TABLE `learner` RENAME COLUMN `grade` TO `grade_id`;--> statement-breakpoint
ALTER TABLE `learner` MODIFY COLUMN `grade_id` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `learner` ADD CONSTRAINT `learner_grade_id_grade_grade_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grade`(`grade_id`) ON DELETE no action ON UPDATE no action;