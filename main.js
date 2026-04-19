//code 
const textArea = document.getElementById("textarea");
const spanTotal = document.getElementById("total");
const spanremaining = document.getElementById("remaining");


function counter(e){
    let arr = textArea.value.split("")
    let regExp = /[0-9A-Za-z]/ig
    if(arr.length > 49){
        if(e.key == "Backspace" ||e.key == "ArrowLeft" ||e.key == "ArrowRight" ||e.key == "shift"){
            return e;
        }
        e.preventDefault();
    }
    else{
        if(arr.length == 0){
            spanTotal.innerHTML = 0;
            spanremaining.innerHTML = 50;
        }
        else{
            spanTotal.innerHTML = arr.length + 1;
            spanremaining.innerHTML = 50 - (arr.length + 1)
        }
        return e;
    }
}
textArea.addEventListener("keydown" , counter);