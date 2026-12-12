document.addEventListener("keyup",processorkeyevent);
const code=document.getElementById("code");
const which=document.getElementById("which");
const key=document.getElementById("key");
const keyCode=document.getElementById("keyCode");
const keypressed=document.getElementById("key-pressed");

function processorkeyevent(e){
    if(e.code){
        code.innerText=e.code;
    }
    if(e.which){
        which.innerText=e.which;
    }
    if(e.key){
        keypressed.style.fontSize="100px";
        key.innerText=e.key;
        
        if(e.key=="Enter"){
            keypressed.innerText="Close"
        }
        else{
            if(e.key.length>1){
                keypressed.style.fontSize="30px";
            }
            keypressed.innerText=e.key;
        }
    }
    if(e.keyCode){
        keyCode.innerText=e.keyCode;
    }

}