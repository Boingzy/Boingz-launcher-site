/* ======== js_dl.js ======== */
function downloadText(name,text,mime){const b=new Blob([text],{type:mime||'text/html'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
const slug=n=>String(n||'app').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'app';
function wrapHtml(name,url){return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(name)+'</title><style>html,body{margin:0;height:100%;background:#000}iframe{border:0;width:100%;height:100%}</style></head><body><iframe src="'+esc(url)+'" allow="fullscreen; clipboard-read; clipboard-write; autoplay; microphone; camera; geolocation; encrypted-media" allowfullscreen></iframe></body></html>'}
async function dlApp(name,url,text){
  try{
    if(!text)text=await fetchText(url);
    downloadText(slug(name)+'.html',text);toast('Downloaded '+name);
  }catch(e){
    downloadText(slug(name)+'.html',wrapHtml(name,url));toast('Saved a shortcut page (the site blocks direct download)');
  }
}
