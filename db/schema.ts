import {
	index,
	jsonb,
	pgEnum,
	pgTable,
	serial,
	text,
	timestamp,
	uuid,
	varchar
} from 'drizzle-orm/pg-core';
import { PROVIDER_STATUSES } from '../src/constants';
import { ProviderOption } from '@absolutejs/auth';
import { NeonHttpDatabase } from 'drizzle-orm/neon-http';

export const providerStatusEnum = pgEnum('provider_status', PROVIDER_STATUSES);

export const users = pgTable('users', {
	auth_sub: varchar({ length: 255 }).primaryKey(),
	created_at: timestamp().notNull().defaultNow(),
	metadata: jsonb().$type<Record<string, unknown>>().default({})
});

export const providers = pgTable('providers', {
	name: varchar('name', { length: 255 }).primaryKey().$type<ProviderOption>(),
	authorize_status: providerStatusEnum().notNull().default('untested'),
	profile_status: providerStatusEnum().notNull().default('untested'),
	refresh_status: providerStatusEnum().notNull().default('untested'),
	revoke_status: providerStatusEnum().notNull().default('untested')
});

export const errorLogs = pgTable('error_logs', {
	message: text().notNull(),
	timestamp: timestamp().notNull().defaultNow(),
	stack: text().notNull()
});

export const unknownErrorLogs = pgTable('unknown_error_logs', {
	raw: jsonb().$type<unknown>().notNull(),
	timestamp: timestamp().notNull().defaultNow()
});

export const telemetryEvents = pgTable(
	'telemetry_events',
	{
		id: serial('id').primaryKey(),
		event: varchar('event', { length: 64 }).notNull(),
		anonymous_id: uuid('anonymous_id').notNull(),
		version: varchar('version', { length: 32 }),
		os: varchar('os', { length: 16 }),
		arch: varchar('arch', { length: 16 }),
		bun_version: varchar('bun_version', { length: 32 }),
		client_timestamp: timestamp('client_timestamp', {
			withTimezone: true
		}).notNull(),
		server_timestamp: timestamp('server_timestamp', { withTimezone: true })
			.notNull()
			.defaultNow(),
		payload: jsonb('payload').$type<Record<string, unknown>>().default({})
	},
	(table) => [
		index('idx_telemetry_event').on(table.event),
		index('idx_telemetry_server_timestamp').on(table.server_timestamp),
		index('idx_telemetry_anonymous_id').on(table.anonymous_id)
	]
);

export const schema = {
	users,
	providers,
	errorLogs,
	unknownErrorLogs,
	telemetryEvents
};

export type SchemaType = typeof schema;
export type DatabaseType = NeonHttpDatabase<SchemaType>;

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Provider = typeof providers.$inferSelect;
export type NewProvider = typeof providers.$inferInsert;

export type ErrorLog = typeof errorLogs.$inferSelect;
export type NewErrorLog = typeof errorLogs.$inferInsert;

export type UnknownErrorLog = typeof unknownErrorLogs.$inferSelect;
export type NewUnknownErrorLog = typeof unknownErrorLogs.$inferInsert;

export type TelemetryEvent = typeof telemetryEvents.$inferSelect;
export type NewTelemetryEvent = typeof telemetryEvents.$inferInsert;
