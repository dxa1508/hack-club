window.onload=function(){
    let button=document.getElementById("calculate");
    button.addEventListener("click",calculateLove);
}
function calculateLove(){
    let yourname=document.getElementById("your-name").value;
    let crushname=document.getElementById("crush-name").value;

    if(yourname!="" && crushname!=""){
        let percentage=Math.floor(Math.random()*101);
        document.getElementById("result-message").innerText=yourname+" and "+crushname+"'s chance of love:";
        document.getElementById("result-percentage").innerText=percentage.toString()+"%";
    }
}