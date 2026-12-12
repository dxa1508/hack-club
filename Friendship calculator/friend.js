window.onload=function(){
    let button=document.getElementById("calculate");
    button.addEventListener("click",friendshiptest)
}
function friendshiptest(){
    let yourname=document.getElementById("your-name").value;
    let friendname=document.getElementById("friend-name").value;
    
    if(yourname!="" && friendname!=""){
        let result=Math.floor(Math.random()*101);
        document.getElementById("result-message").innerText=yourname+" and "+friendname+":";
        document.getElementById("result-percentage").innerText=result.toString()+"%";


    }
}