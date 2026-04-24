CREATE TABLE `user_event` (
	`event_id` varchar(255) NOT NULL,
	`user_id` varchar(255) NOT NULL,
	`event_type` varchar(50) NOT NULL,
	`metadata` json,
	`ip_address` varchar(45),
	`country` varchar(2),
	`region` varchar(100),
	`city` varchar(100),
	`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `user_event_event_id` PRIMARY KEY(`event_id`)
);
--> statement-breakpoint
ALTER TABLE `subscription` ADD `renewed_from` varchar(255);--> statement-breakpoint
ALTER TABLE `user` ADD `created_at` timestamp DEFAULT CURRENT_TIMESTAMP NOT NULL;--> statement-breakpoint
ALTER TABLE `user_event` ADD CONSTRAINT `user_event_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `subscription` ADD CONSTRAINT `subscription_renewed_from_subscription_subscription_id_fk` FOREIGN KEY (`renewed_from`) REFERENCES `subscription`(`subscription_id`) ON DELETE no action ON UPDATE no action;