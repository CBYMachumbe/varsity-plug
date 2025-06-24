CREATE TABLE `account` (
	`user_id` varchar(255) NOT NULL,
	`type` varchar(255) NOT NULL,
	`provider` varchar(255) NOT NULL,
	`provider_account_id` varchar(255) NOT NULL,
	`refresh_token` text,
	`access_token` text,
	`expires_at` int,
	`token_type` varchar(255),
	`scope` varchar(255),
	`id_token` text,
	`session_state` varchar(255),
	CONSTRAINT `account_provider_provider_account_id_pk` PRIMARY KEY(`provider`,`provider_account_id`)
);
--> statement-breakpoint
CREATE TABLE `grade` (
	`grade_id` varchar(255) NOT NULL,
	`label` varchar(255) NOT NULL,
	`year` int,
	CONSTRAINT `grade_grade_id` PRIMARY KEY(`grade_id`)
);
--> statement-breakpoint
CREATE TABLE `learner` (
	`learner_id` varchar(255) NOT NULL,
	`user_id` varchar(255) NOT NULL,
	`score_id` varchar(255) NOT NULL,
	`grade` int,
	CONSTRAINT `learner_learner_id` PRIMARY KEY(`learner_id`)
);
--> statement-breakpoint
CREATE TABLE `learner-grade` (
	`learner_id` varchar(255) NOT NULL,
	`grade_id` varchar(255) NOT NULL,
	`subject_id` varchar(255) NOT NULL,
	`mark` decimal,
	CONSTRAINT `learner-grade_learner_id_grade_id_subject_id_pk` PRIMARY KEY(`learner_id`,`grade_id`,`subject_id`)
);
--> statement-breakpoint
CREATE TABLE `score` (
	`score_id` varchar(255) NOT NULL,
	`score` int NOT NULL,
	CONSTRAINT `score_score_id` PRIMARY KEY(`score_id`)
);
--> statement-breakpoint
CREATE TABLE `session` (
	`session_token` varchar(255) NOT NULL,
	`user_id` varchar(255) NOT NULL,
	`expires` timestamp NOT NULL,
	CONSTRAINT `session_session_token` PRIMARY KEY(`session_token`)
);
--> statement-breakpoint
CREATE TABLE `subject` (
	`subject_id` varchar(255) NOT NULL,
	`category` enum('Home Language','First Additional Language','Mathematics','Life Orientation','Other') NOT NULL,
	`label` varchar(255) NOT NULL,
	CONSTRAINT `subject_subject_id` PRIMARY KEY(`subject_id`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` varchar(255) NOT NULL,
	`name` varchar(255),
	`email` varchar(255) NOT NULL,
	`password` varchar(255),
	`email_verified` timestamp(3) DEFAULT CURRENT_TIMESTAMP(3),
	`image` varchar(255),
	`role` varchar(25) DEFAULT 'learner',
	CONSTRAINT `user_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `verification_token` (
	`identifier` varchar(255) NOT NULL,
	`token` varchar(255) NOT NULL,
	`expires` timestamp NOT NULL,
	CONSTRAINT `verification_token_identifier_token_pk` PRIMARY KEY(`identifier`,`token`)
);
--> statement-breakpoint
ALTER TABLE `account` ADD CONSTRAINT `account_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner` ADD CONSTRAINT `learner_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner` ADD CONSTRAINT `learner_score_id_score_score_id_fk` FOREIGN KEY (`score_id`) REFERENCES `score`(`score_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner-grade` ADD CONSTRAINT `learner-grade_learner_id_learner_learner_id_fk` FOREIGN KEY (`learner_id`) REFERENCES `learner`(`learner_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner-grade` ADD CONSTRAINT `learner-grade_grade_id_grade_grade_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grade`(`grade_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learner-grade` ADD CONSTRAINT `learner-grade_subject_id_subject_subject_id_fk` FOREIGN KEY (`subject_id`) REFERENCES `subject`(`subject_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `session` ADD CONSTRAINT `session_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `account_user_id_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE INDEX `learner_user_id_idx` ON `learner` (`user_id`);--> statement-breakpoint
CREATE INDEX `session_user_id_idx` ON `session` (`user_id`);