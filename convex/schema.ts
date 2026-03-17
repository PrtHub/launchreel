import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,
  projects: defineTable({
    userId: v.id("users"),
    title: v.string(),
    status: v.union(
      v.literal("draft"),
      v.literal("rendering"),
      v.literal("complete")
    ),
    background: v.string(),
    audioTrack: v.optional(v.string()),
    deviceFrame: v.string(),
    aspectRatio: v.optional(
      v.union(v.literal("16:9"), v.literal("9:16"), v.literal("1:1"))
    ),
    captionStyle: v.optional(v.string()), // e.g., 'glass', 'neon', 'cyber', 'retro'
    motionStyle: v.optional(v.string()), // e.g., 'smooth', 'energetic', 'elegant'
  }).index("by_user", ["userId"]),

  screenshots: defineTable({
    projectId: v.id("projects"),
    storageId: v.id("_storage"),
    order: v.number(),
    caption: v.string(),
    cursorX: v.optional(v.number()),
    cursorY: v.optional(v.number()),
    zoomX: v.optional(v.number()),
    zoomY: v.optional(v.number()),
  }).index("by_project", ["projectId"]),

  renders: defineTable({
    projectId: v.id("projects"),
    storageId: v.optional(v.id("_storage")),
    resolution: v.string(),
    watermark: v.boolean(),
    status: v.union(
      v.literal("pending"),
      v.literal("processing"),
      v.literal("complete"),
      v.literal("failed")
    ),
  }).index("by_project", ["projectId"]),
});
