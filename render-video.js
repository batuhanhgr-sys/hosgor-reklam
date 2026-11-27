const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
 const out=path.join(__dirname,'output'), frames=path.join(out,'frames');
 fs.mkdirSync(frames,{recursive:true});
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
 await page.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<900;i++){
  await page.evaluate(t=>window.setAnimationTime(t),i/30);
  await page.screenshot({path:path.join(frames,'frame-'+String(i).padStart(4,'0')+'.png')});
 }
 await browser.close();
 const ff=spawn('ffmpeg',['-y','-framerate','30','-i',path.join(frames,'frame-%04d.png'),'-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart',path.join(out,'hosgor-reklam.mp4')],{stdio:'inherit'});
 ff.on('close',code=>{if(code!==0)process.exit(code||1);console.log('MP4 hazır: output/hosgor-reklam.mp4')});
})();