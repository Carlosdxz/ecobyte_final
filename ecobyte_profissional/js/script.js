console.log('EcoByte running');

function animateButtons(){
 document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
   btn.style.transform='scale(0.95)';
   setTimeout(()=>btn.style.transform='scale(1)',150);
  })
 })
}

window.onload=animateButtons;