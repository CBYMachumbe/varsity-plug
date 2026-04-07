CREATE TABLE `learner_computed_courses` (
	`learner_id` varchar(255) NOT NULL,
	`eligible_course_ids` json NOT NULL,
	`ineligible_course_ids` json NOT NULL,
	`stale` boolean NOT NULL DEFAULT false,
	`computed_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `learner_computed_courses_learner_id` PRIMARY KEY(`learner_id`)
);
--> statement-breakpoint
ALTER TABLE `learner_computed_courses` ADD CONSTRAINT `learner_computed_courses_learner_id_learner_learner_id_fk` FOREIGN KEY (`learner_id`) REFERENCES `learner`(`learner_id`) ON DELETE no action ON UPDATE no action;