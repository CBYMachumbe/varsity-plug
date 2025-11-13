CREATE TABLE `varsities` (
	`varsity_id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`avatar` varchar(255) NOT NULL,
	`location` varchar(255) NOT NULL,
	`hue` varchar(7) NOT NULL,
	`is_public` boolean NOT NULL DEFAULT true,
	`description` varchar(1024) NOT NULL,
	`website` varchar(255) NOT NULL,
	`application_start_date` date NOT NULL,
	`application_end_date` int NOT NULL,
	`application_url` varchar(255) NOT NULL,
	CONSTRAINT `varsities_varsity_id` PRIMARY KEY(`varsity_id`)
);
--> statement-breakpoint
ALTER TABLE `learner` RENAME COLUMN `grade` TO `grade_id`;--> statement-breakpoint
ALTER TABLE `learner` MODIFY COLUMN `grade_id` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `learner` ADD CONSTRAINT `learner_grade_id_grade_grade_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grade`(`grade_id`) ON DELETE no action ON UPDATE no action;