ALTER TABLE `course_career` DROP FOREIGN KEY `course_career_course_id_course_course_id_fk`;
--> statement-breakpoint
ALTER TABLE `course_career` DROP FOREIGN KEY `course_career_career_id_career_career_id_fk`;
--> statement-breakpoint
ALTER TABLE `course_interest` DROP FOREIGN KEY `course_interest_course_id_course_course_id_fk`;
--> statement-breakpoint
ALTER TABLE `course_interest` DROP FOREIGN KEY `course_interest_interest_id_interest_interest_id_fk`;
--> statement-breakpoint
ALTER TABLE `varsity_city` DROP FOREIGN KEY `varsity_city_varsity_id_varsities_varsity_id_fk`;
--> statement-breakpoint
ALTER TABLE `varsity_city` DROP FOREIGN KEY `varsity_city_city_id_city_id_fk`;
--> statement-breakpoint
ALTER TABLE `course_career` ADD CONSTRAINT `course_career_course_id_course_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`course_id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_career` ADD CONSTRAINT `course_career_career_id_career_career_id_fk` FOREIGN KEY (`career_id`) REFERENCES `career`(`career_id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_interest` ADD CONSTRAINT `course_interest_course_id_course_course_id_fk` FOREIGN KEY (`course_id`) REFERENCES `course`(`course_id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_interest` ADD CONSTRAINT `course_interest_interest_id_interest_interest_id_fk` FOREIGN KEY (`interest_id`) REFERENCES `interest`(`interest_id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `varsity_city` ADD CONSTRAINT `varsity_city_varsity_id_varsities_varsity_id_fk` FOREIGN KEY (`varsity_id`) REFERENCES `varsities`(`varsity_id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `varsity_city` ADD CONSTRAINT `varsity_city_city_id_city_id_fk` FOREIGN KEY (`city_id`) REFERENCES `city`(`id`) ON DELETE cascade ON UPDATE no action;