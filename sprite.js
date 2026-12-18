// Runtime sticker renderer. Keep the base artwork intact.
const spriteCache=new Map()
function sticker(img){
 if(!/^c[0-3][0-2]\.webp$/.test(img.getAttribute('src')))return
 const key=img.getAttribute('src')
 if(spriteCache.has(key)){img.src=spriteCache.get(key);return}
 const canvas=document.createElement('canvas'),w=canvas.width=img.naturalWidth+24,h=canvas.height=img.naturalHeight+24,ctx=canvas.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(img,12,12)
 try{
 const art=ctx.getImageData(0,0,w,h),d=art.data,mask=document.createElement('canvas')
 mask.width=w;mask.height=h
 for(let y=12;y<h*.52;y++)for(let x=12;x<w-12;x++){
 const i=(y*w+x)*4,m=Math.min(d[i],d[i+1],d[i+2])
 if(m>231&&!(y>h*.23&&x>w*.33&&x<w*.67))d[i+3]=Math.round(d[i+3]*Math.max(0,250-m)/19)
 }
 const a=mask.getContext('2d');a.putImageData(art,0,0)
 ctx.clearRect(0,0,w,h)
 const r=Math.round(h*.007)
 for(let j=0;j<32;j++){const t=j*Math.PI/16;ctx.drawImage(mask,Math.round(r*Math.cos(t)),Math.round(r*Math.sin(t)))}
 ctx.globalCompositeOperation='source-in';ctx.fillStyle='white';ctx.fillRect(0,0,w,h)
 ctx.globalCompositeOperation='source-over';ctx.drawImage(mask,0,0)
 const url=canvas.toDataURL('image/png');spriteCache.set(key,url);img.src=url
 }catch{}
}
document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement)sticker(e.target)},true)
