CREATE TABLE `city` (
	`id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	`province_id` varchar(255) NOT NULL,
	CONSTRAINT `city_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `province` (
	`id` varchar(255) NOT NULL,
	`name` varchar(255) NOT NULL,
	CONSTRAINT `province_id` PRIMARY KEY(`id`)
);
