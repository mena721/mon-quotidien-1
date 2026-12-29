/* Révisions : met une grande image du paysage à la taille exacte de l'écran, point pour point. Tourne à part, l'appli ne ralentit pas.
   Les navigateurs réduisent les grandes images à la va-vite (une version deux fois trop petite, puis agrandie) : ici chaque point est calculé (Lanczos 3), puis le piqué perdu est rendu. */
'use strict';
const noyau=(n,m)=>{const e=Math.max(1,n/m),R=3*e,I=new Int32Array(m),K=Math.ceil(R)*2+1,P=new Float32Array(m*K),L=x=>x===0?1:Math.abs(x)>=3?0:Math.sin(Math.PI*x)*Math.sin(Math.PI*x/3)*3/(Math.PI*Math.PI*x*x);
  for(let i=0;i<m;i++){const c=(i+.5)*n/m-.5,a=Math.ceil(c-R);let s=0;I[i]=a;for(let k=0;k<K;k++)s+=P[i*K+k]=L((a+k-c)/e);for(let k=0;k<K;k++)P[i*K+k]/=s}return{I,P,K}};
/* g : la lumière du temps qu'il fait [saturation, contraste, clarté], comme les filtres du navigateur */
async function fait({u,w,h,p,mi=0,g:gr}){
  const r=await fetch(u);if(!r.ok)throw 0;const im=await createImageBitmap(await r.blob()),n=im.width,m=im.height;if(n<w*mi){im.close();return null}const X=noyau(n,w),Y=noyau(m,h),B=Math.min(256,m),c=new OffscreenCanvas(n,B),g=c.getContext('2d',{willReadFrequently:true});
  const N=Y.K+1,ann=Array.from({length:N},()=>new Float32Array(w*4)),vide=new Uint8Array(N),out=new OffscreenCanvas(w,h),go=out.getContext('2d'),T=64,lg=new Float32Array(n*4);
  let bloc=-1,D=null,lue=-1;
  /* une ligne de la source, réduite en largeur ; la couleur est pesée par la transparence, sinon les bords noircissent */
  const ligne=y=>{const b=y/B|0;if(b!==bloc){bloc=b;g.clearRect(0,0,n,B);g.drawImage(im,0,-b*B);D=g.getImageData(0,0,n,B).data}
    const o=(y-b*B)*n*4,A=ann[y%N];let x0=n,x1=-1;for(let x=0,j=o+3;x<n;x++,j+=4)if(D[j]){if(x<x0)x0=x;x1=x}
    A.fill(0);if(x1<0){vide[y%N]=1;return}vide[y%N]=0;
    for(let x=x0;x<=x1;x++){const j=o+x*4,i=x*4,a=D[j+3]/255;lg[i]=D[j]*a;lg[i+1]=D[j+1]*a;lg[i+2]=D[j+2]*a;lg[i+3]=D[j+3]}
    const {I,P,K}=X;for(let i=0;i<w;i++){const a=I[i];if(a>x1||a+K<=x0)continue;let q=0,s=0,t=0,v=0;for(let k=Math.max(0,x0-a),f=Math.min(K,x1+1-a),z=i*K+k,j=(a+k)*4;k<f;k++,z++,j+=4){const e=P[z];q+=lg[j]*e;s+=lg[j+1]*e;t+=lg[j+2]*e;v+=lg[j+3]*e}const j=i*4;A[j]=q;A[j+1]=s;A[j+2]=t;A[j+3]=v}
    /* hors de l'image, le bord continue */
    for(let i=0;i<w;i++){const a=I[i];if(a>=0&&a+K<=n)continue;let e=0;for(let k=0;k<K;k++)if(a+k>=0&&a+k<n)e+=P[i*K+k];if(e>.2)for(let j=0;j<4;j++)A[i*4+j]/=e}};
  /* trois lignes finies d'avance : le piqué compare chaque point à ses voisins */
  const F=[0,1,2].map(()=>new Float32Array(w*4)),dem=y=>{const O=F[y%3];O.fill(0);if(y<0||y>=h)return;const a=Y.I[y];while(lue<Math.min(m-1,a+Y.K-1))ligne(++lue);let e=0;for(let k=0;k<Y.K;k++){const l=a+k;if(l<0||l>=m)continue;const q=Y.P[y*Y.K+k];e+=q;if(q===0||vide[l%N])continue;const A=ann[l%N];for(let i=0;i<O.length;i++)O[i]+=A[i]*q}if(e>.2&&Math.abs(e-1)>1e-4)for(let i=0;i<O.length;i++)O[i]/=e};
  const id=go.createImageData(w,T),Q=id.data,W4=w*4;dem(0);
  for(let y=0;y<h;y++){if(y+1<h)dem(y+1);const C=F[y%3],H=y?F[(y+2)%3]:C,V=y+1<h?F[(y+1)%3]:C,o=(y%T)*W4;
    for(let i=0;i<W4;i+=4){const a=C[i+3];if(a<.5){Q[o+i+3]=0;continue}const l=i?i-4:i,r=i+4<W4?i+4:i,al=Math.min(255,a),z=255/a,pq=a>250?p:p*.35;
      for(let j=0;j<3;j++){const v=C[i+j],b=(4*v+2*(C[l+j]+C[r+j]+H[i+j]+V[i+j])+H[l+j]+H[r+j]+V[l+j]+V[r+j])/16;Q[o+i+j]=(v+(v-b)*pq)*z}if(gr){const [sa,co,lu]=gr,l=.2126*Q[o+i]+.7152*Q[o+i+1]+.0722*Q[o+i+2];for(let j=0;j<3;j++)Q[o+i+j]=((l+(Q[o+i+j]-l)*sa-127.5)*co+127.5)*lu}Q[o+i+3]=al}
    if(y%T===T-1||y===h-1)go.putImageData(id,0,y-y%T,0,0,w,y%T+1)}
  im.close();return out.transferToImageBitmap()}
onmessage=async e=>{try{const b=await fait(e.data);postMessage({i:e.data.i,b},b?[b]:[])}catch(x){postMessage({i:e.data.i})}};
