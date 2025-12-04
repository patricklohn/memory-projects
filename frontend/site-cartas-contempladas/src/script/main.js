
// HEADER EVENT

const evtBtn = document.querySelector("#btn-menu");
const menubar = document.querySelector(".MenuBar");
const iconBtn = document.querySelector("#iconMenu");

evtBtn.addEventListener("click",(e)=>{

    if(menubar.classList.contains("desactive")){
    menubar.classList.remove("desactive");
    iconBtn.classList.remove("fa-bars");
    iconBtn.classList.add("fa-xmark");
    }else{
    menubar.classList.add("desactive");
    iconBtn.classList.remove("fa-xmark");
    iconBtn.classList.add("fa-bars");
    }
})

// CONTATO FORM 

// MaskCe
 const phoneCe = document.querySelector("#phone");

 phoneCe.addEventListener('keypress',()=>{
     const valueCe = phoneCe.value;
     const phoneCeLength = phoneCe.value.length;

     if(phoneCeLength === 0){
        phoneCe.value = "(" + valueCe;
     }
     if(phoneCeLength === 3){
         phoneCe.value += ")" ;
     }
     if(phoneCeLength === 9){
         phoneCe.value += "-" ;
     }
 })

// MaskCr 

 const moneyCr = document.querySelector("#money");

 moneyCr.addEventListener('keypress',()=>{
     const valueCr = moneyCr.value; 
     const moneyCrLength = moneyCr.value.length;

     if(moneyCrLength === 0){
         moneyCr.value = "R$" + valueCr;
     }
 })

// VideoAudio
const vid = document.getElementById("myVideo");

volumeV = () =>{
vid.volume = 0.2;
};