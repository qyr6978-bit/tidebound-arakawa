const $=id=>document.getElementById(id);
const names={full:"荒川之战 · 三幕连映",tide:"第一幕 · 潮界",bells:"第二幕 · 第二声铃",fan:"第三幕 · 听潮"};
const posters={full:"seas",tide:"fight",bells:"chime",fan:"fan"};
const player=$("player"),film=$("film");
const selected=()=>new URL(location.href).searchParams.get("film");
const filmURL=id=>{const u=new URL(location.href);u.search="";u.hash="";if(id)u.searchParams.set("film",id);return u.href};
function render(autoplay){
 const id=selected();
 if(!Object.hasOwn(names,id)){
  if(player.open)player.close();
  film.pause();film.removeAttribute("src");film.load();document.title="潮界 · 荒川之战｜三幕短片与互动剧场";
  return;
 }
 $("failed").hidden=true;
 $("filmname").textContent=document.title=names[id];
 film.poster="art/"+posters[id]+".jpg";
 $("original").href=film.src="watch/"+id+".mp4";
 if(!player.open)player.showModal();
 if(autoplay)film.play().catch(()=>{});
}
function dismiss(){
 if(history.state?.localFilm)history.back();
 else{history.replaceState(null,"",filmURL());render(false)}
}
film.addEventListener("error",()=>{if(film.hasAttribute("src"))$("failed").hidden=false});
for(const a of document.querySelectorAll("[data-film]")){
 a.addEventListener("click",e=>{
  if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey)return;
  e.preventDefault();history.pushState({localFilm:true},"",filmURL(a.dataset.film));render(true);
 });
}
$("closePlayer").onclick=dismiss;
player.addEventListener("cancel",e=>{e.preventDefault();dismiss()});
player.addEventListener("click",e=>{if(e.target===player)dismiss()});
addEventListener("popstate",()=>render(false));
if(selected())render(false);
let toastTimer;
async function share(id){
 const url=filmURL(id),title=names[id]||"潮界 · 荒川之战";
 if(navigator.share){try{await navigator.share({title,url});return}catch(e){if(e.name==="AbortError")return}}
 try{
  await navigator.clipboard.writeText(url);
  const t=$("toast");(player.open?player:document.body).append(t);
  t.textContent=id?"影片链接已复制":"作品链接已复制";
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.textContent=""},2400);
 }catch{prompt("复制链接",url)}
}
$("share").onclick=()=>share(null);
$("shareFilm").onclick=()=>share(selected());
for(const b of document.querySelectorAll("[data-cover]")){
 b.onclick=()=>{
  for(const el of b.parentElement.children)el.setAttribute("aria-pressed",String(b===el));
  const bg=$("backdrop");
  bg.src=b.querySelector("img").src;
  bg.alt=b.getAttribute("aria-label");
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)bg.animate([{opacity:.5,transform:"scale(1.025)"},{opacity:1,transform:"scale(1)"}],{duration:580,easing:"ease-out"});
 };
}
