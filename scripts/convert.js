const path = require('path');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');

ffmpeg.setFfmpegPath(ffmpegPath);

const webmInput = path.join(__dirname, '..', 'demo', 'demo.webm');
const mp4Input = path.join(__dirname, '..', 'demo', 'demo.mp4');
const input = require('fs').existsSync(webmInput) ? webmInput : mp4Input;
const outMp4 = path.join(__dirname, '..', 'demo', 'demo.mp4');
const outGif = path.join(__dirname, '..', 'demo', 'demo.gif');
const palette = path.join(__dirname, '..', 'demo', 'palette.png');

function toMp4() {
  return new Promise((resolve, reject) => {
    ffmpeg(input)
      .outputOptions(['-c:v libx264', '-preset veryfast', '-crf 23'])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(outMp4);
  });
}

function generatePalette() {
  return new Promise((resolve, reject) => {
    ffmpeg(input)
      .outputOptions(['-vf', 'fps=15,scale=640:-1:flags=lanczos,palettegen'])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(palette);
  });
}

function toGifWithPalette() {
  return new Promise((resolve, reject) => {
    ffmpeg()
      .addInput(input)
      .addInput(palette)
      .complexFilter(['[0:v]fps=15,scale=640:-1:flags=lanczos[x];[x][1:v]paletteuse'])
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .save(outGif);
  });
}

(async () => {
  try {
    console.log('Preparing conversion...');
    if (!require('fs').existsSync(input)) {
      throw new Error(`${input} not found`);
    }
    const needMp4 = input !== outMp4;
    if (needMp4) {
      console.log('Converting to MP4...');
      await toMp4();
      console.log('MP4 created:', outMp4);
    } else {
      console.log('Input is already MP4; skipping MP4 conversion.');
    }
    console.log('Generating optimized GIF (palette-based)...');
    await generatePalette();
    await toGifWithPalette();
    // remove palette file
    try { require('fs').unlinkSync(palette); } catch (e) {}
    console.log('Optimized GIF created:', outGif);
    process.exit(0);
  } catch (e) {
    console.error('Conversion failed:', e);
    process.exit(2);
  }
})();
