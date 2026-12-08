import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderMedia,selectComposition} from '@remotion/renderer';

const root=import.meta.dirname;
const output=path.join(root,'Wohna-December.mp4');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'wohna-december-'));
try {
  const source=path.join(temp,'picture.mp4');
  if (process.argv.includes('--remux')) {
    fs.copyFileSync(output,source);
  } else {
    const serveUrl=await bundle({entryPoint:path.join(root,'Promo.tsx'),publicDir:path.join(root,'assets'),enableCaching:false});
    const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
    const composition=await selectComposition({serveUrl,id:'WohnaDecember',browserExecutable});
    await renderMedia({serveUrl,composition,browserExecutable,codec:'h264',muted:true,crf:17,concurrency:3,outputLocation:source});
  }
  const master=path.join(temp,'master.mp4');
  execFileSync('ffmpeg',['-v','error','-y','-i',source,'-i',path.join(root,'assets','mix.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','256k','-t','30','-movflags','+faststart',master]);
  fs.copyFileSync(master,output);
} finally {
  for(const name of ['picture.mp4','master.mp4']) fs.rmSync(path.join(temp,name),{force:true});
  fs.rmdirSync(temp);
}
