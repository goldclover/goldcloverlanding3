// Anti-bot variables
let mouseMovement=false, keyboardActivity=false;
document.addEventListener('mousemove',()=>{mouseMovement=true;});
document.addEventListener('keydown',()=>{keyboardActivity=true;});

document.getElementById('casino-form').addEventListener('submit', async function(e){
    e.preventDefault();
    
    const honeypot=document.querySelector('input[name="user_email"]').value;
    if(honeypot) return;

    const nombre=document.getElementById('nombre').value.trim();
    if(!nombre) return;

    const submitBtn=document.getElementById('submit-btn');
    submitBtn.disabled=true;
    submitBtn.innerText='Registrando...';

    // Meta events neutros
    fbq('track','Lead',{ content_name:'Registro Plataforma' });
    fbq('track','CompleteRegistration',{ status:'ok' });

    // Mostrar modal
    document.getElementById('success-modal').style.display='flex';

    // Llamada backend Netlify
    try{
        const res=await fetch('/.netlify/functions/whatsapp?nombre='+encodeURIComponent(nombre));
        const data=await res.json();
        setTimeout(()=>{window.location.href=data.url;},1500);
    }catch(err){
        alert("Error al conectar con WhatsApp");
    }
});
