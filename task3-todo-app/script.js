var tasks=[],filter="all",$=function(i){return document.getElementById(i)};
try{tasks=JSON.parse(localStorage.getItem("amaan-tasks"))||[]}catch(e){}
function save(){try{localStorage.setItem("amaan-tasks",JSON.stringify(tasks))}catch(e){}}
function render(){
  var l=$("list");l.innerHTML="";
  tasks.filter(function(t){return filter=="all"||(filter=="done")==t.done}).forEach(function(t){
    var li=document.createElement("li");if(t.done)li.className="done";
    var s=document.createElement("span");s.textContent=(t.done?"✅ ":"⏳ ")+t.text;
    s.onclick=function(){tasks=toggleTask(tasks,t.id);save();render()};
    var d=document.createElement("button");d.textContent="🗑️";
    d.onclick=function(){tasks=deleteTask(tasks,t.id);save();render()};
    li.appendChild(s);li.appendChild(d);l.appendChild(li);
  });
  var n=tasks.filter(function(t){return t.done}).length,p=tasks.length?Math.round(n/tasks.length*100):0;
  $("pr").style.width=p+"%";
  $("cnt").textContent=tasks.length?n+" of "+tasks.length+" done ("+p+"%)"+(p==100?" 🎉 All done!":""):"";
  $("empty").style.display=l.children.length?"none":"block";
  document.querySelectorAll(".f").forEach(function(b){b.classList.toggle("on",b.dataset.f==filter)});
}
function add(){tasks=addTask(tasks,$("taskInput").value);$("taskInput").value="";save();render()}
$("addBtn").onclick=add;
$("taskInput").addEventListener("keydown",function(e){if(e.key=="Enter")add()});
document.querySelectorAll(".f").forEach(function(b){b.onclick=function(){filter=b.dataset.f;render()}});
render();
