import {Config} from '@remotion/cli/config';

// Three.js needs the ANGLE GL backend to render correctly in headless Chromium.
Config.setChromiumOpenGlRenderer('angle');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCodec('h264');
Config.setCrf(16);
Config.setOverwriteOutput(true);
