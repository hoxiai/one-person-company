-- 为 users 表新增可选唯一手机号（E.164 格式，如 +8613800138000）与验证时间字段；NULL 允许多行共存。
ALTER TABLE `users` ADD `phone` text;
--> statement-breakpoint
ALTER TABLE `users` ADD `phone_verified_at` integer;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `users_phone_unique` ON `users` (`phone`);
