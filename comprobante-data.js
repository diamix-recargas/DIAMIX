const STEP2_DATA = {
    etiqueta: "MERCADO PAGO · PASO 2 DE 4",
    titulo: "Compartí el comprobante correcto",
    descripcionHTML: 'Al terminar la transferencia, tocá <strong>Compartir comprobante</strong> en tu app. <strong>Ese archivo (imagen o PDF) es el que subís acá.</strong>',
    advertencia: 'Una captura de la pantalla "Transferiste" no sirve: no muestra el código ni el titular de tu cuenta. Si igual la subís, te vamos a pedir el nombre completo del dueño de la cuenta.'
};
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    const total = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    document.getElementById('step-label').textContent = STEP2_DATA.etiqueta;
    document.getElementById('step-heading').textContent = STEP2_DATA.titulo;
    document.getElementById('step-desc').innerHTML = STEP2_DATA.descripcionHTML;
    document.getElementById('warning-text').textContent = STEP2_DATA.advertencia;

    document.getElementById('btn-next-step').onclick = () => {
        window.location.href = `subir-comprobante.html?juego=${encodeURIComponent(juego)}&pack=${encodeURIComponent(pack)}&total=${encodeURIComponent(total)}&id=${encodeURIComponent(playerId)}`;
    };
});
