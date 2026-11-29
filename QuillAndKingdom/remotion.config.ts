import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");
// User, 2026-11-28: renders at 3 Chrome workers so the laptop stays usable (default ~6 used all the RAM). Pixels unchanged.
Config.setConcurrency(3);
