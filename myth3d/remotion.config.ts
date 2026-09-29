import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("png");
Config.setOverwriteOutput(true);
// GPU-accelerated WebGL so the Three.js scenes render properly
Config.setChromiumOpenGlRenderer("angle");
