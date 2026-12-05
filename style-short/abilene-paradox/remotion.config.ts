import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setEntryPoint('src/index.ts');
// WebGL on Windows renders through ANGLE (the GPU); the default swiftshader is the CPU and far too slow.
// GPU-less runners (GitHub Actions) need swangle: set GL=swangle in the environment (render.mjs does the same).
Config.setChromiumOpenGlRenderer(process.env.GL === 'swangle' ? 'swangle' : 'angle');
Config.setConcurrency(2);
