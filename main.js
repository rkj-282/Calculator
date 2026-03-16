function appendnumber(num){
    document.getElementById("display").value+=num
}

function unwritten(){
    document.getElementById("display").value=""
}

function space(){
    let display=document.getElementById("display")
display.value=display.value.slice(0,-1)
}

function calc(){
      let display=document.getElementById("display")
      display.value=eval(display.value)
}