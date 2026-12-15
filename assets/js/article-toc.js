document.addEventListener("DOMContentLoaded",function(){
  var root=document.querySelector(".post-reference-content .post-body");
  var list=document.getElementById("article-toc");
  if(!root||!list)return;
  var headings=Array.from(root.querySelectorAll("h2,h3"));
  if(!headings.length){var panel=document.querySelector(".post-toc-panel");if(panel)panel.hidden=true;return;}
  var used={};
  var ul=document.createElement("ul");
  headings.forEach(function(h,index){
    if(!h.id){
      var base="article-section-"+(index+1),id=base,n=1;
      while(document.getElementById(id)||used[id]){id=base+"-"+(++n);}
      h.id=id;
    }
    used[h.id]=true;
    var li=document.createElement("li");
    li.className=h.tagName.toLowerCase()==="h3"?"toc-level-3":"toc-level-2";
    var a=document.createElement("a");
    a.href="#"+encodeURIComponent(h.id);
    a.textContent=(h.textContent||"").trim();
    a.addEventListener("click",function(){var details=list.closest("details");if(details&&window.matchMedia("(max-width:760px)").matches)details.open=false;});
    li.appendChild(a);ul.appendChild(li);
  });
  list.replaceChildren(ul);
  if("IntersectionObserver" in window){
    var links=Array.from(list.querySelectorAll("a"));
    var map=new Map(links.map(function(a){return [decodeURIComponent(a.getAttribute("href").slice(1)),a];}));
    var observer=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){if(entry.isIntersecting){links.forEach(function(a){a.classList.remove("is-active");});var active=map.get(entry.target.id);if(active)active.classList.add("is-active");}});
    },{rootMargin:"-12% 0px -78% 0px",threshold:0});
    headings.forEach(function(h){observer.observe(h);});
  }
});
