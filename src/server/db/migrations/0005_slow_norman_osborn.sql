CREATE TABLE `course` (
	`course_id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`varsity_id` varchar(255) NOT NULL,
	`faculty_id` varchar(255) NOT NULL,
	CONSTRAINT `course_course_id` PRIMARY KEY(`course_id`)
);
--> statement-breakpoint
CREATE TABLE `faculty` (
	`faculty_id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	CONSTRAINT `faculty_faculty_id` PRIMARY KEY(`faculty_id`)
);
--> statement-breakpoint
ALTER TABLE `course` ADD CONSTRAINT `course_varsity_id_varsities_varsity_id_fk` FOREIGN KEY (`varsity_id`) REFERENCES `varsities`(`varsity_id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course` ADD CONSTRAINT `course_faculty_id_faculty_faculty_id_fk` FOREIGN KEY (`faculty_id`) REFERENCES `faculty`(`faculty_id`) ON DELETE no action ON UPDATE no action;