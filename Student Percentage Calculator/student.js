window.onclick=function(){
    let button=document.getElementById("calculate");
    button.addEventListener("click",calculation);
}
function calculation(){
    let totalmarks=document.getElementById("totalmarks").value;
    let marksobtained=document.getElementById("marksobtained").value;

    if(totalmarks!="" && marksobtained!=""){
        let result=(marksobtained/totalmarks)*100;
        document.getElementById("result").innerText="Percentage: "+result.toFixed(2)+"%";
        if(result<50){
            message="you can inprove more💪";

        }else if(result<70){
            message="Try hard you can!🔥";

        }else if(result<85){
            message="Good 👍";

        }else{
            message="just continue!✨";
        }
        document.getElementById("display").innerText=message;
    
    }else{
        document.getElementById("display").innerText="please enter both marks";
    }
}