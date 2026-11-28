let currentTotal = "1.600";

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    currentTotal = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    document.getElementById('mock-amount-ok').textContent = `$ ${currentTotal},00`;
    document.getElementById('mock-amount-no').textContent = `Transferiste $ ${currentTotal},00`;

    document.getElementById('close-zoom').onclick = () => {
        document.getElementById('zoom-modal').classList.add('hidden');
    };

    document.getElementById('btn-next-step').onclick = () => {
        window.location.href = `paso-final.html?juego=${encodeURIComponent(juego)}&pack=${encodeURIComponent(pack)}&total=${encodeURIComponent(currentTotal)}&id=${encodeURIComponent(playerId)}`;
    };
});

function abrirZoom(tipo) {
    const modal = document.getElementById('zoom-modal');
    const title = document.getElementById('zoom-title');
    const desc = document.getElementById('zoom-desc');
    const content = document.getElementById('zoom-content');

    if (tipo === 'ok') {
        title.textContent = "✓ Comprobante Completo (Válido)";
        title.style.color = "#00ff66";
        desc.textContent = "Este es el PDF o imagen que descargás al tocar 'Compartir comprobante'.";
        content.innerHTML = `
            <strong>Comprobante de transferencia - Mercado Pago</strong>
            <span>Monto: ARS ${currentTotal},00</span>
            <span>Destino: ${STEP3_CONFIG.aliasDestino}</span>
            <span>CVU: ${STEP3_CONFIG.cvuDestino}</span>
            <span style="background:#d8ffe6;padding:4px;border-radius:4px;font-weight:800;">N.° de operación: #98472615304</span>
        `;
    } else {
        title.textContent = "✕ Pantalla de Confirmación (No sirve)";
        title.style.color = "#ff3b5c";
        desc.textContent = "No saques captura a esta pantalla verde; tocá el botón azul 'Compartir comprobante'.";
        content.innerHTML = `
            <strong>Transferiste $ ${currentTotal},00</strong>
            <span>Alias: ${STEP3_CONFIG.aliasDestino}</span>
            <span style="color:#009ee3;font-weight:800;">→ Tocá "Compartir comprobante" abajo</span>
        `;
    }

    modal.classList.remove('hidden');
}
