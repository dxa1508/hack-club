const quotes=[
    {text:"Believe you can and you're halfway there.",author:"Teodore Roosevelt"},
    {text:"Every day is a second chance",author:"unknown"},
    {text:"small steps every day add up to big results.",author:"unknown"},
    {text:"You are stronger than u think.",author:"unknown"},
    {text:"Dream big,work hard,stay humble.",author:"unknown"},
    {text:"Happiness is not by chance,but by choice.",author:"Jim Rohn"},
];
const container=document.getElementById("container");
const button=document.getElementById("quote");
let lastindex=-1;
function showquote(){
    let i;
    do{
        i=Math.floor(Math.random()*quotes.length);
    }while(i===lastindex && quotes.length>1);
    lastindex=i;
    container.innerHTML=`<p>"${quotes[i].text}"</p><small>-${quotes[i].author}</small>`;

}
button.addEventListener("click",showquote);
showquote();