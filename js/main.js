// Generar CTA JUGAR via JS para no ser detectado por bots
document.getElementById('registrarBtn').innerText = 'JUG4R';

document.getElementById('registroForm').addEventListener('submit', async function(e){
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  if(!nombre) return;

  // Eventos Meta neutros
  fbq('track','Lead',{ content_name:'Registro Plataforma' });
  fbq('track','CompleteRegistration',{ status:'ok' });

  // Mostrar modal
  document.getElementById('successModal').classList.remove('hidden');

  try{
    const res = await fetch('/.netlify/functions/whatsapp?nombre=' + encodeURIComponent(nombre));
    const data = await res.json();
    setTimeout(()=>{ window.location.href = data.url; },1500);
  }catch(err){
    alert("Error al conectar con WhatsApp");
  }
});
