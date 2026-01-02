// Clock function

function updateClock(){
    let now=new Date();
    let time= `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    document.getElementById("clock").innerText=time;
}
// Update Every Second

setInterval(updateClock, 1000);

// Theme Switcher 

let themeBtn=document.getElementById("themeBtn");
let isDark=false;

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerText="Light Mode";
    }else{
        
        themeBtn.innerText="Dark Mode";
    }
    isDark=!isDark;

})