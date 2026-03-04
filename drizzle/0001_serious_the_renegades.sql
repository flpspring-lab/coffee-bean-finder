CREATE TABLE `affiliate_clicks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`coffeeId` varchar(128) NOT NULL,
	`coffeeName` varchar(256) NOT NULL,
	`affiliateUrl` text NOT NULL,
	`quizAnswers` text,
	`userAgent` text,
	`referrer` text,
	`clickedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `affiliate_clicks_id` PRIMARY KEY(`id`)
);
