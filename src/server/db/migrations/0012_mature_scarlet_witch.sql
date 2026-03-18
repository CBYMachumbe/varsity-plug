CREATE TABLE `course_career` (
	`id` varchar(255) NOT NULL,
	`course_id` varchar(255) NOT NULL,
	`career_id` varchar(255) NOT NULL,
	CONSTRAINT `course_career_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `course_interest` (
	`id` varchar(255) NOT NULL,
	`course_id` varchar(255) NOT NULL,
	`interest_id` varchar(255) NOT NULL,
	CONSTRAINT `course_interest_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_preference` (
	`user_id` varchar(255) NOT NULL,
	`interests` json NOT NULL,
	`career` varchar(255),
	`custom_career` varchar(255),
	`cities` json NOT NULL,
	CONSTRAINT `user_preference_user_id` PRIMARY KEY(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `varsity_city` (
	`id` varchar(255) NOT NULL,
	`varsity_id` varchar(255) NOT NULL,
	`city_id` varchar(255) NOT NULL,
	CONSTRAINT `varsity_city_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `course_career` ADD CONSTRAINT `course_career_course_id_course_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`course_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_career` ADD CONSTRAINT `course_career_career_id_career_career_id_fk` FOREIGN KEY (`career_id`) REFERENCES `career`(`career_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_interest` ADD CONSTRAINT `course_interest_course_id_course_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`course_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_interest` ADD CONSTRAINT `course_interest_interest_id_interest_interest_id_fk` FOREIGN KEY (`interest_id`) REFERENCES `interest`(`interest_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_preference` ADD CONSTRAINT `user_preference_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `varsity_city` ADD CONSTRAINT `varsity_city_varsity_id_varsities_varsity_id_fk` FOREIGN KEY (`varsity_id`) REFERENCES `varsities`(`varsity_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `varsity_city` ADD CONSTRAINT `varsity_city_city_id_city_id_fk` FOREIGN KEY (`city_id`) REFERENCES `city`(`id`) ON DELETE no action ON UPDATE no action;