CREATE TABLE `coffee_reviews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`coffeeId` varchar(128) NOT NULL,
	`coffeeName` varchar(256) NOT NULL,
	`userId` int NOT NULL,
	`userName` varchar(256),
	`rating` int NOT NULL,
	`reviewText` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `coffee_reviews_id` PRIMARY KEY(`id`)
);
