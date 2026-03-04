ALTER TABLE `coffee_reviews` ADD `status` enum('pending','approved','rejected') DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `coffee_reviews` ADD `adminNote` text;