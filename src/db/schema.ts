import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').default('').notNull(),
  role: text('role').default('user').notNull(), // 'user' | 'editor' | 'admin'
  preferredLang: text('preferred_lang').default('fa').notNull(), // 'fa' | 'en'
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const userReadings = pgTable(
  'user_readings',
  {
    id: serial('id').primaryKey(),
    userId: integer('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    contentKey: text('content_key').notNull(),
    type: text('type').notNull(), // hafez | rumi | coffee | tarot | dream | astrology | numerology | palm | istikhara | quiz
    title: text('title').notNull(),
    excerpt: text('excerpt').default('').notNull(),
    interpretation: text('interpretation').notNull(),
    guidance: text('guidance').default('').notNull(),
    intention: text('intention').default('').notNull(),
    category: text('category').default('general').notNull(),
    note: text('note').default('').notNull(),
    omen: text('omen').default('').notNull(),
    rulingGroup: text('ruling_group'),
    reference: text('reference').default('').notNull(),
    favorite: boolean('favorite').default(false).notNull(),
    payload: jsonb('payload').$type<Record<string, unknown>>(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('user_readings_user_content_idx').on(table.userId, table.contentKey),
  ],
);

export const articles = pgTable('articles', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(), // evil-eye | luck | magic-history | animals | home | love | numbers | legends
  lang: text('lang').default('fa').notNull(),
  titleFa: text('title_fa').notNull(),
  titleEn: text('title_en').notNull(),
  summaryFa: text('summary_fa').notNull(),
  summaryEn: text('summary_en').notNull(),
  contentFa: text('content_fa').notNull(),
  contentEn: text('content_en').notNull(),
  culturalNoteFa: text('cultural_note_fa').default('').notNull(),
  sources: text('sources').default('').notNull(),
  authorName: text('author_name').default('تحریریه فالگیر').notNull(),
  status: text('status').default('published').notNull(), // draft | published | archived
  viewCount: integer('view_count').default(0).notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const countries = pgTable('countries', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  nameFa: text('name_fa').notNull(),
  nameEn: text('name_en').notNull(),
  regionFa: text('region_fa').notNull(),
  regionEn: text('region_en').notNull(),
  summaryFa: text('summary_fa').notNull(),
  famousBeliefsFa: jsonb('famous_beliefs_fa').$type<string[]>().notNull(),
  traditionsFa: jsonb('traditions_fa').$type<string[]>().notNull(),
  luckySymbolsFa: jsonb('lucky_symbols_fa').$type<string[]>().notNull(),
  unluckyBeliefsFa: jsonb('unlucky_beliefs_fa').$type<string[]>().notNull(),
  legendFa: text('legend_fa').default('').notNull(),
  sources: text('sources').default('').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const dreamSymbols = pgTable('dream_symbols', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(),
  nameFa: text('name_fa').notNull(),
  nameEn: text('name_en').notNull(),
  keywords: text('keywords').default('').notNull(),
  shortMeaningFa: text('short_meaning_fa').notNull(),
  traditionalFa: text('traditional_fa').notNull(),
  psychologicalPerspectiveFa: text('psychological_perspective_fa').notNull(),
  culturalComparisonFa: text('cultural_comparison_fa').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const aiConversations = pgTable('ai_conversations', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'cascade' }),
  sessionKey: text('session_key').notNull(),
  title: text('title').default('گفتگو با FALGIR AI').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const aiMessages = pgTable('ai_messages', {
  id: serial('id').primaryKey(),
  conversationId: integer('conversation_id')
    .references(() => aiConversations.id, { onDelete: 'cascade' })
    .notNull(),
  role: text('role').notNull(), // 'user' | 'assistant'
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const subscriptionPlans = pgTable('subscription_plans', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(), // free | premium | pro
  nameFa: text('name_fa').notNull(),
  nameEn: text('name_en').notNull(),
  priceLabelFa: text('price_label_fa').notNull(),
  priceLabelEn: text('price_label_en').notNull(),
  featuresFa: jsonb('features_fa').$type<string[]>().notNull(),
  featuresEn: jsonb('features_en').$type<string[]>().notNull(),
  active: boolean('active').default(true).notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  actorEmail: text('actor_email').notNull(),
  action: text('action').notNull(),
  entity: text('entity').notNull(),
  entityId: text('entity_id').default('').notNull(),
  metadata: jsonb('metadata').$type<Record<string, unknown>>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
