(function(){
const D=["upload-24", "upload-05", "upload-20", "upload-40", "upload-09", "upload-36", "upload-13", "upload-07", "upload-28", "upload-16", "upload-35", "upload-34"],I=["leajlak-identity-08", "leajlak-identity-27", "lid19", "fawry-identity-04", "identity-05", "identity-11", "leajlak-identity-04", "leajlak-identity-09", "leajlak-identity-17", "leajlak-identity-22", "fawry-identity-18", "identity-17"],gs=$("#gs"),tabs=$$(".gtabs button"),dlg=$("#gl"),im=$("#gli");let k="d",cur=0;
const L=()=>k=="d"?D:I,render=()=>{gs.innerHTML=L().map((n,i)=>`<button type="button" class="gi ${k}" data-i="${i}" aria-label="تكبير"><img src="assets/${n}.webp" alt="" loading="lazy" draggable="false"><span>اضغط للتكبير</span></button>`).join("");gs.scrollTo({left:0})};
tabs.forEach(b=>b.onclick=()=>{k=b.dataset.k;tabs.forEach(x=>x.classList.toggle("on",x==b));render()});
const show=i=>{cur=(i+L().length)%L().length;im.src="assets/"+L()[cur]+".webp";$("#glw").href=wa("هلا والله، عجبني هالتصميم ("+L()[cur]+") وأبغى مثله لمشروعي")};
gs.onclick=e=>{const b=e.target.closest(".gi");if(!b)return;show(+b.dataset.i);dlg.showModal()};
$("#glp").onclick=()=>show(cur-1);$("#gln").onclick=()=>show(cur+1);$("#glc").onclick=()=>dlg.close();dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
addEventListener("keydown",e=>{if(!dlg.open)return;if(e.key=="ArrowLeft")show(cur+1);if(e.key=="ArrowRight")show(cur-1)});
const step=()=>gs.clientWidth*.7;$("#gprev").onclick=()=>gs.scrollBy({left:step(),behavior:"smooth"});$("#gnext").onclick=()=>gs.scrollBy({left:-step(),behavior:"smooth"});
render();
})();
