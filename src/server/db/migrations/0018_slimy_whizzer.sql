CREATE TABLE `subscription` (
	`subscription_id` varchar(255) NOT NULL,
	`user_id` varchar(255) NOT NULL,
	`payment_provider` varchar(50) NOT NULL DEFAULT 'payfast',
	`status` varchar(20) NOT NULL DEFAULT 'active',
	`payment_reference` varchar(255),
	`amount` int NOT NULL,
	`start_date` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`expires_at` timestamp NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `subscription_subscription_id` PRIMARY KEY(`subscription_id`)
);
--> statement-breakpoint
ALTER TABLE `user` ADD `plan` varchar(20) DEFAULT 'free' NOT NULL;--> statement-breakpoint
ALTER TABLE `subscription` ADD CONSTRAINT `subscription_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE no action ON UPDATE no action;