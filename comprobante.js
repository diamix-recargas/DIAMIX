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
