let body=document.getElementsByTagName('body')[0]
let textcontainer=document.getElementById('container');
textcontainer.style.height="20px";
textcontainer.style.border="2px solid black";
textcontainer.style.padding="20px";
textcontainer.style.background='white';
textcontainer.style.width="350px";
textcontainer.style.margin="auto";
textcontainer.style.marginTop="20%";
textcontainer.style.marginLeft="35%";
let button=document.getElementById('btnclick');
button.style.height="10px";
button.style.border="2px solid black";
button.style.padding="20px";
button.style.background='black';
button.style.width="100px";
button.style.marginTop="30px";
button.style.marginLeft="680px";
button.style.textAlign="center";
button.style.lineHeight="10px";
button.style.color="white";
button.style.cursor="pointer";
button.addEventListener("click",function(){
    let colors="#"+Math.floor(Math.random()*236718)
    textcontainer.textContent="Background color:"+colors;
    body.style.background=colors
});








