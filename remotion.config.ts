import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// three.js needs WebGL in headless Chrome.
Config.setChromiumOpenGlRenderer("angle");
