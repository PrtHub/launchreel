import { NextRequest, NextResponse } from "next/server";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";
import os from "os";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      scenes, 
      background, 
      deviceFrame, 
      watermark, 
      resolution, 
      audioTrack, 
      aspectRatio, 
      title, 
      captionStyle, 
      motionStyle,
    } = body;

    if (!scenes || scenes.length === 0) {
      return NextResponse.json(
        { error: "No scenes provided" },
        { status: 400 },
      );
    }

    const compositionId =
      resolution === "720p" ? "PromoVideo720p" : "PromoVideo";

    // Bundle the Remotion project
    const bundleLocation = await bundle({
      entryPoint: path.resolve(process.cwd(), "remotion/Root.tsx"),
      // Enable webpack caching for faster subsequent renders
      webpackOverride: (config) => config,
    });

    // Select the composition
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: compositionId,
      inputProps: {
        scenes,
        background,
        deviceFrame,
        watermark,
        audioTrack,
        aspectRatio,
        title,
        captionStyle,
        motionStyle,
      },
    });

    // Create a temp file for the output
    const outputPath = path.join(
      os.tmpdir(),
      `launchreel-${Date.now()}.mp4`,
    );

    // Render the video
    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: "h264",
      outputLocation: outputPath,
      inputProps: {
        scenes,
        background,
        deviceFrame,
        watermark,
        audioTrack,
        aspectRatio,
        title,
        captionStyle,
        motionStyle,
      },
    });

    // Read the file and return it
    const videoBuffer = fs.readFileSync(outputPath);

    // Clean up temp file
    fs.unlinkSync(outputPath);

    return new NextResponse(videoBuffer, {
      status: 200,
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": `attachment; filename="launchreel-promo.mp4"`,
      },
    });
  } catch (error) {
    console.error("Render error:", error);
    return NextResponse.json(
      { error: "Rendering failed. Please try again." },
      { status: 500 },
    );
  }
}
