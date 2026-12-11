// Copies three.js, MediaPipe and the hand model into www/lib so the app works offline.
const fs=require('fs'),path=require('path'),https=require('https');
const lib=path.join(__dirname,'..','www','lib');
fs.mkdirSync(path.join(lib,'wasm'),{recursive:true});
const nm=p=>path.join(__dirname,'..','node_modules',p);
fs.copyFileSync(nm('three/build/three.module.js'),path.join(lib,'three.module.js'));
fs.copyFileSync(nm('@mediapipe/tasks-vision/vision_bundle.mjs'),path.join(lib,'vision_bundle.js'));
for(const f of fs.readdirSync(nm('@mediapipe/tasks-vision/wasm')))fs.copyFileSync(nm('@mediapipe/tasks-vision/wasm/'+f),path.join(lib,'wasm',f));
fs.mkdirSync(path.join(lib,'fonts'),{recursive:true});
for(const f of ['thai-500','thai-700','latin-500','latin-700'])fs.copyFileSync(nm(`@fontsource/mali/files/mali-${f}-normal.woff2`),path.join(lib,'fonts',`mali-${f}.woff2`));
const model=path.join(lib,'hand_landmarker.task');
if(fs.existsSync(model)){console.log('assets ready');process.exit(0)}
const url='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
https.get(url,r=>{if(r.statusCode!==200){console.error('model download failed',r.statusCode);process.exit(1)}r.pipe(fs.createWriteStream(model)).on('finish',()=>console.log('assets ready'))});
