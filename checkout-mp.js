document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    const total = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    const bankFields = document.getElementById('bank-fields');

    const rows = [
        { label: "Alias", value: MP_ACCOUNT_DATA.alias, copyText: MP_ACCOUNT_DATA.alias },
        { label: "CBU / CVU", value: MP_ACCOUNT_DATA.cvu, copyText: MP_ACCOUNT_DATA.cvu },
        { label: "Titular", value: MP_ACCOUNT_DATA.titular, copyText: MP_ACCOUNT_DATA.titular },
        { label: "Billetera", value: MP_ACCOUNT_DATA.plataforma, copyText: MP_ACCOUNT_DATA.plataforma },
        { label: "Monto exacto", value: `ARS ${total}`, copyText: total, isAmount: true }
    ];

    rows.forEach(item => {
        const div = document.createElement('div');
        div.className = 'field-row';
        div.innerHTML = `
            <div class="field-data">
                <span class="field-label">${item.label}</span>
                <div class="field-value ${item.isAmount ? 'highlight-amount' : ''}">${item.value}</div>
            </div>
            <button class="btn-copy" data-copy="${item.copyText}">
                📋 <span>Copiar</span>
            </button>
        `;
        bankFields.appendChild(div);
    });

    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.onclick = () => {
            const texto = btn.dataset.copy;
            navigator.clipboard.writeText(texto).then(() => {
                const span = btn.querySelector('span');
                btn.classList.add('copied');
                span.textContent = "Copiado";
                setTimeout(() => {
                    btn.classList.remove('copied');
                    span.textContent = "Copiar";
                }, 1800);
            });
        };
    });

    document.getElementById('btn-siguiente').onclick = () => {
        window.location.href = `comprobante.html?juego=${encodeURIComponent(juego)}&pack=${encodeURIComponent(pack)}&total=${encodeURIComponent(total)}&id=${encodeURIComponent(playerId)}`;
    };
});
                        
                 
