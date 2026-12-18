import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import type {
  BackgroundId,
  BirthdayPhoto,
  BirthdayProject,
  CakeId,
  PhotoAnimationId,
  ProjectInput,
  UserPublic,
} from "./types";

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");

const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const DB_PATH = path.join(DATA_DIR, "bdaycraft.db");

declare global {
  var __bdaycraftDb: DatabaseSync | undefined;
}

export function getDataDir(): string {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  return DATA_DIR;
}

export function getUploadsDir(): string {
  getDataDir();
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  return UPLOADS_DIR;
}

export function getDb(): DatabaseSync {
  if (globalThis.__bdaycraftDb) {
    return globalThis.__bdaycraftDb;
  }

  getDataDir();
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      recipient_name TEXT NOT NULL,
      age INTEGER NOT NULL,
      nicknames TEXT NOT NULL,
      message TEXT NOT NULL,
      cake_style TEXT NOT NULL,
      background_theme TEXT NOT NULL,
      photo_animation TEXT,
      photos TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
    CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
  `);

  globalThis.__bdaycraftDb = db;
  return db;
}

interface RawUserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

interface RawProjectRow {
  id: string;
  user_id: string;
  slug: string;
  recipient_name: string;
  age: number;
  nicknames: string;
  message: string;
  cake_style: string;
  background_theme: string;
  photo_animation: string | null;
  photos: string;
  created_at: string;
  updated_at: string;
}

function mapProjectRow(row: RawProjectRow): BirthdayProject {
  let nicknames: string[] = [];
  let photos: BirthdayPhoto[] = [];
  try {
    const parsedNicknames = JSON.parse(row.nicknames);
    if (Array.isArray(parsedNicknames)) {
      nicknames = parsedNicknames.filter((v) => typeof v === "string");
    }
  } catch {
    nicknames = [];
  }
  try {
    const parsedPhotos = JSON.parse(row.photos);
    if (Array.isArray(parsedPhotos)) {
      photos = parsedPhotos;
    }
  } catch {
    photos = [];
  }

  return {
    id: row.id,
    userId: row.user_id,
    slug: row.slug,
    recipientName: row.recipient_name,
    age: row.age,
    nicknames,
    message: row.message,
    cakeStyle: row.cake_style as CakeId,
    backgroundTheme: row.background_theme as BackgroundId,
    photoAnimation: (row.photo_animation as PhotoAnimationId | null) ?? null,
    photos,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createSlug(recipientName: string): string {
  const db = getDb();
  const base =
    recipientName
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 24) || "birthday";

  const reserved = new Set(["maya-demo25", "demo", "create", "edit"]);
  for (let attempt = 0; attempt < 10; attempt++) {
    const suffix = crypto.randomBytes(3).toString("hex");
    const candidate = `${base}-${suffix}`;
    if (reserved.has(candidate)) continue;
    const existing = db
      .prepare("SELECT id FROM projects WHERE slug = ?")
      .get(candidate) as { id: string } | undefined;
    if (!existing) {
      return candidate;
    }
  }

  return `${base}-${Date.now().toString(36)}`;
}

export function findUserByEmail(email: string): RawUserRow | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.toLowerCase().trim()) as RawUserRow | undefined;
  return row ?? null;
}

export function findUserById(id: string): UserPublic | null {
  const db = getDb();
  const row = db
    .prepare("SELECT id, name, email, created_at FROM users WHERE id = ?")
    .get(id) as
    | { id: string; name: string; email: string; created_at: string }
    | undefined;
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
  };
}

export function createUser(params: {
  name: string;
  email: string;
  passwordHash: string;
}): UserPublic {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const normalizedEmail = params.email.toLowerCase().trim();
  db.prepare(
    "INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(id, params.name.trim(), normalizedEmail, params.passwordHash, now);

  return {
    id,
    name: params.name.trim(),
    email: normalizedEmail,
    createdAt: now,
  };
}

export function listProjectsByUser(userId: string): BirthdayProject[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM projects WHERE user_id = ? ORDER BY updated_at DESC")
    .all(userId) as unknown as RawProjectRow[];
  return rows.map(mapProjectRow);
}

export function getProjectById(id: string): BirthdayProject | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE id = ?")
    .get(id) as RawProjectRow | undefined;
  return row ? mapProjectRow(row) : null;
}

export function getProjectBySlug(slug: string): BirthdayProject | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE slug = ?")
    .get(slug) as RawProjectRow | undefined;
  return row ? mapProjectRow(row) : null;
}

export function createProject(
  userId: string,
  input: ProjectInput
): BirthdayProject {
  const db = getDb();
  const id = crypto.randomUUID();
  const slug = createSlug(input.recipientName);
  const now = new Date().toISOString();
  const hasPhotos = input.photos.length > 0;
  const photoAnimation = hasPhotos
    ? input.photoAnimation ?? "polaroid-gallery"
    : null;

  db.prepare(
    `INSERT INTO projects (
      id, user_id, slug, recipient_name, age, nicknames, message,
      cake_style, background_theme, photo_animation, photos, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    userId,
    slug,
    input.recipientName.trim(),
    input.age,
    JSON.stringify(input.nicknames),
    input.message.trim(),
    input.cakeStyle,
    input.backgroundTheme,
    photoAnimation,
    JSON.stringify(input.photos),
    now,
    now
  );

  return getProjectById(id)!;
}

export function updateProject(
  id: string,
  userId: string,
  input: ProjectInput
): BirthdayProject | null {
  const db = getDb();
  const existing = getProjectById(id);
  if (!existing || existing.userId !== userId) {
    return null;
  }

  const now = new Date().toISOString();
  const hasPhotos = input.photos.length > 0;
  const photoAnimation = hasPhotos
    ? input.photoAnimation ?? "polaroid-gallery"
    : null;

  db.prepare(
    `UPDATE projects SET
      recipient_name = ?,
      age = ?,
      nicknames = ?,
      message = ?,
      cake_style = ?,
      background_theme = ?,
      photo_animation = ?,
      photos = ?,
      updated_at = ?
     WHERE id = ? AND user_id = ?`
  ).run(
    input.recipientName.trim(),
    input.age,
    JSON.stringify(input.nicknames),
    input.message.trim(),
    input.cakeStyle,
    input.backgroundTheme,
    photoAnimation,
    JSON.stringify(input.photos),
    now,
    id,
    userId
  );

  return getProjectById(id);
}

export function deleteProject(id: string, userId: string): boolean {
  const db = getDb();
  const result = db
    .prepare("DELETE FROM projects WHERE id = ? AND user_id = ?")
    .run(id, userId);
  return Number(result.changes) > 0;
}
