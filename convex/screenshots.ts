import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    return await ctx.storage.generateUploadUrl();
  },
});

export const save = mutation({
  args: {
    projectId: v.id("projects"),
    storageId: v.id("_storage"),
    order: v.number(),
    caption: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    return await ctx.db.insert("screenshots", {
      projectId: args.projectId,
      storageId: args.storageId,
      order: args.order,
      caption: args.caption ?? "",
    });
  },
});

export const list = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    return await ctx.db
      .query("screenshots")
      .withIndex("by_project", (q) => q.eq("projectId", args.projectId))
      .collect()
      .then((screenshots) => screenshots.sort((a, b) => a.order - b.order));
  },
});

export const update = mutation({
  args: {
    id: v.id("screenshots"),
    caption: v.optional(v.string()),
    cursorX: v.optional(v.number()),
    cursorY: v.optional(v.number()),
    zoomX: v.optional(v.number()),
    zoomY: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const screenshot = await ctx.db.get(args.id);
    if (!screenshot) {
      throw new Error("Screenshot not found");
    }
    const project = await ctx.db.get(screenshot.projectId);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    const { id, ...fields } = args;
    const updates: Record<string, string | number> = {};
    if (fields.caption !== undefined) updates.caption = fields.caption;
    if (fields.cursorX !== undefined) updates.cursorX = fields.cursorX;
    if (fields.cursorY !== undefined) updates.cursorY = fields.cursorY;
    if (fields.zoomX !== undefined) updates.zoomX = fields.zoomX;
    if (fields.zoomY !== undefined) updates.zoomY = fields.zoomY;
    await ctx.db.patch(args.id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("screenshots") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const screenshot = await ctx.db.get(args.id);
    if (!screenshot) {
      throw new Error("Screenshot not found");
    }
    const project = await ctx.db.get(screenshot.projectId);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    await ctx.storage.delete(screenshot.storageId);
    await ctx.db.delete(args.id);
  },
});

export const getUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    return await ctx.storage.getUrl(args.storageId);
  },
});
