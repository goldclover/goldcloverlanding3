export async function handler(event, context){
  const params = event.queryStringParameters;
  const nombre = params.nombre || "Usuario";
  const numero = process.env.WHATSAPP_NUMBER;

  const mensaje = `Hola, mi nombre es ${nombre}. Quiero activar mi beneficio.`;

  return {
    statusCode:200,
    body: JSON.stringify({
      url: `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
    })
  };
}
