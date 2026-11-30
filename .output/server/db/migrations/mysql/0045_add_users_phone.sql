-- 为 users 表新增可选唯一手机号（E.164 格式，如 +8613800138000）与验证时间字段；NULL 允许多行共存。
ALTER TABLE `users` ADD COLUMN `phone` varchar(32);
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `phone_verified_at` timestamp NULL;
--> statement-breakpoint
CREATE UNIQUE INDEX `users_phone_unique` ON `users` (`phone`);
