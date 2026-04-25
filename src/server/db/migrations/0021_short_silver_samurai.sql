ALTER TABLE `course` ADD `deleted_at` timestamp;--> statement-breakpoint
ALTER TABLE `faculty` ADD `varsity_id` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `faculty` ADD `deleted_at` timestamp;--> statement-breakpoint
ALTER TABLE `varsities` ADD `deleted_at` timestamp;--> statement-breakpoint
ALTER TABLE `faculty` ADD CONSTRAINT `faculty_varsity_id_varsities_varsity_id_fk` FOREIGN KEY (`varsity_id`) REFERENCES `varsities`(`varsity_id`) ON DELETE cascade ON UPDATE no action;