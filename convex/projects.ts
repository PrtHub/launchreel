import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    return await ctx.db
      .query("projects")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const get = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const project = await ctx.db.get(args.id);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    return project;
  },
});

export const create = mutation({
  args: { title: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const projectId = await ctx.db.insert("projects", {
      userId,
      title: args.title,
      status: "draft",
      background: "purple-gradient",
      deviceFrame: "safari",
    });
    return projectId;
  },
});

export const update = mutation({
  args: {
    id: v.id("projects"),
    title: v.optional(v.string()),
    background: v.optional(v.string()),
    audioTrack: v.optional(v.string()),
    deviceFrame: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const project = await ctx.db.get(args.id);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    const { id, ...fields } = args;
    const updates: Record<string, string> = {};
    if (fields.title !== undefined) updates.title = fields.title;
    if (fields.background !== undefined) updates.background = fields.background;
    if (fields.audioTrack !== undefined) updates.audioTrack = fields.audioTrack;
    if (fields.deviceFrame !== undefined) updates.deviceFrame = fields.deviceFrame;
    await ctx.db.patch(args.id, updates);
  },
});

export const remove = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Not authenticated");
    }
    const project = await ctx.db.get(args.id);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }

    // Delete all screenshots for this project
    const screenshots = await ctx.db
      .query("screenshots")
      .withIndex("by_project", (q) => q.eq("projectId", args.id))
      .collect();
    for (const screenshot of screenshots) {
      await ctx.storage.delete(screenshot.storageId);
      await ctx.db.delete(screenshot._id);
    }

    // Delete all renders for this project
    const renders = await ctx.db
      .query("renders")
      .withIndex("by_project", (q) => q.eq("projectId", args.id))
      .collect();
    for (const render of renders) {
      if (render.storageId) {
        await ctx.storage.delete(render.storageId);
      }
      await ctx.db.delete(render._id);
    }

    // Delete the project itself
    await ctx.db.delete(args.id);
  },
});
