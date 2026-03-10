
var html = document.getElementById("data");
for(var i of dt){
    html.innerHTML += '<div onclick="func(this)" id="'+i.id+'"><p>'+i.id+'</p><h1>'+i.name+'</h1></div>'
}
function func(e){
    sessionStorage.setItem("pro_id",e.id);
    location.href = "new.html"
}