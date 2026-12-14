document.addEventListener("DOMContentLoaded",function(){
  var b=document.querySelector(".nav-toggle"),n=document.querySelector(".main-nav");
  if(b&&n){b.addEventListener("click",function(){var open=n.classList.toggle("is-open");b.setAttribute("aria-expanded",String(open));});}
  document.querySelectorAll(".nav-group>a").forEach(function(link){link.addEventListener("click",function(e){if(window.matchMedia("(max-width:900px)").matches){var menu=link.nextElementSibling;if(menu){e.preventDefault();menu.classList.toggle("is-open");}}});});
});
function setupPager(config){
  var root=document.querySelector(config.root);if(!root)return;
  var items=Array.from(root.querySelectorAll(".paged-item")),pageSize=Number(root.dataset.pageSize||config.pageSize||12),page=1;
  var search=document.querySelector(config.search),category=document.querySelector(config.category),region=document.querySelector(config.region),count=document.querySelector(config.count),empty=document.querySelector(config.empty),pager=document.querySelector(config.pager);
  function filtered(){var q=(search&&search.value||"").trim().toLowerCase(),c=category&&category.value||"",r=region&&region.value||"";
    return items.filter(function(item){var text=((item.dataset.name||"")+" "+(item.dataset.title||"")+" "+(item.dataset.search||"")).toLowerCase(),cats=(item.dataset.category||"").toLowerCase(),regions=(item.dataset.region||"").toLowerCase();return (!q||text.indexOf(q)>-1)&&(!c||cats.indexOf(c.toLowerCase())>-1)&&(!r||regions.indexOf(r.toLowerCase())>-1);});
  }
  function render(){var list=filtered(),pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.min(page,pages);items.forEach(function(item){item.hidden=true;});list.forEach(function(item,i){item.hidden=i<(page-1)*pageSize||i>=page*pageSize;});
    if(count)count.textContent="共 "+list.length+" 条";if(empty)empty.hidden=list.length>0;
    if(pager){pager.innerHTML="";if(pages>1){var prev=document.createElement("button");prev.type="button";prev.textContent="上一页";prev.disabled=page===1;prev.addEventListener("click",function(){page--;render();});pager.appendChild(prev);
      var start=Math.max(1,page-2),end=Math.min(pages,start+4);start=Math.max(1,end-4);for(var p=start;p<=end;p++){var btn=document.createElement("button");btn.type="button";btn.textContent=String(p);btn.className=p===page?"is-current":"";btn.setAttribute("aria-label","第 "+p+" 页");btn.addEventListener("click",function(next){return function(){page=next;render();};}(p));pager.appendChild(btn);}
      var next=document.createElement("button");next.type="button";next.textContent="下一页";next.disabled=page===pages;next.addEventListener("click",function(){page++;render();});pager.appendChild(next);
    }}
  }
  [search,category,region].forEach(function(el){if(el){el.addEventListener("input",function(){page=1;render();});el.addEventListener("change",function(){page=1;render();});}});
  render();
}
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("[data-news-topic]").forEach(function(link){link.addEventListener("click",function(){var select=document.querySelector("[data-news-category]");if(select){select.value=link.dataset.newsTopic;select.dispatchEvent(new Event("change",{bubbles:true}));}});});
  setupPager({root:"[data-directory-list]",search:"[data-directory-search]",region:"[data-directory-region]",category:"[data-directory-category]",count:"[data-directory-count]",empty:"[data-directory-empty]",pager:"[data-directory-pagination]",pageSize:12});
  setupPager({root:"[data-product-list]",search:"[data-product-search]",region:"[data-region-filter]",category:"[data-category-filter]",count:"[data-product-count]",empty:"[data-product-empty]",pager:"[data-product-pagination]",pageSize:12});
  setupPager({root:"[data-news-list]",search:"[data-news-search]",category:"[data-news-category]",empty:"[data-news-empty]",pager:"[data-news-pagination]",pageSize:10});
});
document.addEventListener("DOMContentLoaded",function(){
  var boxes=Array.from(document.querySelectorAll("[data-compare-item]")),panel=document.querySelector("[data-compare-panel]"),table=document.querySelector("[data-compare-table]");
  function render(){var selected=boxes.filter(function(x){return x.checked;});if(selected.length>3){selected[selected.length-1].checked=false;selected.pop();}if(!panel||!table)return;panel.hidden=selected.length===0;if(!selected.length){table.innerHTML="";return;}
    var fields=[["CPU","cpu"],["内存","ram"],["存储","storage"],["带宽","bandwidth"],["价格","price"]],html="<table><thead><tr><th>配置项</th>"+selected.map(function(x){return "<th>"+x.value+"</th>";}).join("")+"</tr></thead><tbody>";
    fields.forEach(function(f){html+="<tr><th>"+f[0]+"</th>"+selected.map(function(x){return "<td>"+(x.dataset[f[1]]||"—")+"</td>";}).join("")+"</tr>";});table.innerHTML=html+"</tbody></table>";
  }
  boxes.forEach(function(x){x.addEventListener("change",render);});render();
});