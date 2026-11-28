document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    const total = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    document.getElementById('summary-pack').textContent = pack;
    document.getElementById('summary-id').textContent = playerId;
    document.getElementById('player-nick').textContent = `DIAMIX_${playerId.slice(-4)}`;
    document.getElementById('bottom-pack').textContent = pack;
    document.getElementById('bottom-game').textContent = juego;
    document.getElementById('bottom-price').textContent = total;

    const methodsList = document.getElementById('methods-list');
    const topTotal = document.getElementById('top-total');

    PAYMENT_METHODS.forEach(method => {
        const card = document.createElement('div');
        card.className = 'method-card';
        card.innerHTML = `
            <div class="radio-circle"></div>
            <div class="mp-logo-box">${method.icono}</div>
            <div class="method-info">
                <div class="method-title-row">
                    <h3>${method.titulo}</h3>
                    <span class="auto-pill">${method.badge}</span>
                </div>
                <p>${method.descripcion}</p>
            </div>
        `;

        card.onclick = () => {
            document.querySelectorAll('.method-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            topTotal.textContent = `ARS ${total}`;
            topTotal.classList.add('active-price');

            setTimeout(() => {
                window.location.href = `checkout-mp.html?juego=${encodeURIComponent(juego)}&pack=${encodeURIComponent(pack)}&total=${encodeURIComponent(total)}&id=${encodeURIComponent(playerId)}`;
            }, 350);
        };

        methodsList.appendChild(card);
    });
});
