CREATE TABLE `sentiment_analyses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`newsText` text NOT NULL,
	`sentiment` enum('positive','negative','neutral') NOT NULL,
	`sentimentScore` int NOT NULL,
	`marketPrediction` enum('good','bad') NOT NULL,
	`marketConfidence` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sentiment_analyses_id` PRIMARY KEY(`id`)
);
