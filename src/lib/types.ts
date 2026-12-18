import { z } from "zod";

export const CAKE_IDS = [
  "classic",
  "chocolate",
  "strawberry",
  "luxury-gold",
  "floral",
  "cartoon",
  "minimalist",
  "fantasy",
] as const;

export const BACKGROUND_IDS = [
  "romantic-pink",
  "purple-fantasy",
  "golden-celebration",
  "blue-dreamy-night",
  "floral-garden",
  "starry-sky",
  "colorful-party",
  "minimal-elegant",
] as const;

export const PHOTO_ANIMATION_IDS = [
  "fade-slideshow",
  "floating-cards",
  "polaroid-gallery",
  "cinematic-reveal",
  "3d-rotating",
  "scattered-photos",
  "cascade-waterfall",
  "flip-album",
  "ken-burns-masonry",
  "spiral-burst",
] as const;

export type CakeId = (typeof CAKE_IDS)[number];
export type BackgroundId = (typeof BACKGROUND_IDS)[number];
export type PhotoAnimationId = (typeof PHOTO_ANIMATION_IDS)[number];

export interface BirthdayPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface BirthdayProject {
  id: string;
  userId: string;
  slug: string;
  recipientName: string;
  age: number;
  nicknames: string[];
  message: string;
  cakeStyle: CakeId;
  backgroundTheme: BackgroundId;
  photoAnimation: PhotoAnimationId | null;
  photos: BirthdayPhoto[];
  createdAt: string;
  updatedAt: string;
}

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export const PhotoSchema = z.object({
  id: z.string().min(1),
  url: z.string().min(1),
  caption: z.string().max(180).default(""),
});

export const ProjectInputSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(1, "Birthday person's name is required")
    .max(60, "Name must be 60 characters or fewer"),
  age: z.coerce
    .number()
    .int("Age must be a whole number")
    .min(1, "Age must be at least 1")
    .max(150, "Age must be 150 or fewer"),
  nicknames: z
    .array(z.string().trim().min(1).max(32))
    .max(10, "Up to 10 nicknames allowed")
    .default([]),
  message: z
    .string()
    .trim()
    .max(1200, "Message must be 1200 characters or fewer")
    .default(""),
  cakeStyle: z.enum(CAKE_IDS),
  backgroundTheme: z.enum(BACKGROUND_IDS),
  photoAnimation: z.enum(PHOTO_ANIMATION_IDS).nullable().optional(),
  photos: z.array(PhotoSchema).max(12, "Up to 12 photos allowed").default([]),
});

export type ProjectInput = z.infer<typeof ProjectInputSchema>;
