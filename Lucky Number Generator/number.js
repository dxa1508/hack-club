window.onclick=function(){
    let button=document.getElementById("luck");
    button.addEventListener("click",luckynumber);

}
function luckynumber(){
    let username=document.getElementById("name").value;
    if(username!=""){
        let result=Math.floor(Math.random()*100)+1;

        document.getElementById("content").innerText="your Lucky Number is:";
        document.getElementById("result").innerText= "🍀" +result.toString()+"!";
        document.getElementById("positive").innerText="have a great day 🧚‍♂️";

    }
}