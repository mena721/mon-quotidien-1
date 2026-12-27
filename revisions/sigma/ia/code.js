/* Révisions Σ : lit un code-barres dans une image. Moteur : zxing-wasm (Ze-Zheng Wu, licence MIT) et ZXing-C++ (licence Apache 2.0). */
importScripts('zxing.js');
const Z=self.ZXingWASM;Z.prepareZXingModule({overrides:{locateFile:p=>new URL(p.endsWith('.wasm')?'zxing_reader.wasm':p,self.location.href).href},fireImmediately:true});
onmessage=async({data:m})=>{let c='';try{const r=await Z.readBarcodes(m.i,{formats:['EAN13','EAN8','UPCA','UPCE'],tryHarder:true,tryRotate:true,tryDownscale:true,maxNumberOfSymbols:1});c=r.find(x=>x.isValid!==false&&/^\d{8,13}$/.test(x.text))?.text||''}catch(e){c='';postMessage({n:m.n,c,err:String(e&&e.message||e)});return}postMessage({n:m.n,c})};
