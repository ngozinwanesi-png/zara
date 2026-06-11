let cool=0
function fun(){
    cool++;
    document.getElementById("fun").innerText=cool
    
}
function read(){
    if(cool >1){cool--}
    document.getElementById("fun").innerText=cool
}
function bunny(){
    cool=1
    document.getElementById("fun").innerText=cool
}

function fast(color){
    document.body.style.background=color
}