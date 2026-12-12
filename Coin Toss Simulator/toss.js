const coin=document.getElementById("coin");
const button=document.getElementById("toss");
let heads=0;
let tails=0;
button.addEventListener("click",function(){
    coin.classList.remove("flip");
    void coin.offsetWidth;
    coin.classList.add("flip");
    if(Math.random()<0.5){
        coin.innerText="HEADS";
        heads++;
    }else{
        coin.innerText="TAILS";
        tails++;
    }
    let total=heads+tails;
    document.getElementById("heads").innerText=heads;
    document.getElementById("tails").innerText=tails;
    document.getElementById("total").innerText=total;
    document.getElementById("chance").innerText="probability of heads: "+((heads/total)*100).toFixed(1)+"%";

    
});