document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    const total = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    document.getElementById('player-nick').textContent = `DIAMIX_${playerId.slice(-4)}`;
    document.getElementById('pack-name').textContent = pack;
    document.getElementById('player-id').textContent = playerId;
    document.getElementById('top-total').textContent = `ARS ${total}`;
    document.getElementById('exact-amount').textContent = `ARS ${total}`;
    document.getElementById('val-alias').textContent = DIAMIX_BANK_DATA.alias;
    document.getElementById('val-cvu').textContent = DIAMIX_BANK_DATA.cvu;
    document.getElementById('titular-name').textContent = DIAMIX_BANK_DATA.titular;
    document.getElementById('val-monto').textContent = `ARS ${total}`;
    document.getElementById('mini-amt').textContent = `ARS ${total}`;
    document.getElementById('bottom-pack').textContent = pack;
    document.getElementById('bottom-game').textContent = juego;
    document.getElementById('bottom-total').textContent = `ARS ${total}`;

    document.getElementById('copy-monto-btn').dataset.copy = total;
    document.querySelectorAll('.btn-ico-copy').forEach(btn => {
        btn.onclick = () => {
            navigator.clipboard.writeText(btn.dataset.copy).then(() => {
                btn.classList.add('copied');
                btn.textContent = "✓";
                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.textContent = "📋";
                }, 1600);
            });
        };
    });
      document.getElementById('btn-ver-mas').onclick = (e) => {
        const extra = document.getElementById('extra-step');
        extra.classList.toggle('hidden');
        e.target.textContent = extra.classList.contains('hidden') ? 'Ver más' : 'Ver menos';
    };

    const fileInput = document.getElementById('file-input');
    const btnUpload = document.getElementById('btn-upload');
    const coelsaInput = document.getElementById('coelsa-input');
    const btnConfirm = document.getElementById('btn-confirm');
    let fileUploaded = false;

    btnUpload.onclick = () => fileInput.click();

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            fileUploaded = true;
            document.getElementById('upload-btn-text').textContent = "Cambiar foto";
            const status = document.getElementById('file-status');
            status.textContent = `✓ ${file.name}`;
            status.classList.add('uploaded');

            if (!coelsaInput.value.trim()) {
                coelsaInput.value = "DX" + Math.random().toString(36).substring(2, 14).toUpperCase();
            }
            verificarConfirmacion();
        }
    });

    coelsaInput.addEventListener('input', verificarConfirmacion);

    function verificarConfirmacion() {
        btnConfirm.disabled = !(fileUploaded || coelsaInput.value.trim().length >= 8);
    }

    btnConfirm.onclick = () => {
        const code = coelsaInput.value.trim() || "LECTURA-AUTO-IA";
        document.getElementById('ticket-info').innerHTML = `
            <div><strong>Juego:</strong> ${juego}</div>
            <div><strong>ID Jugador:</strong> ${playerId}</div>
            <div><strong>Pack:</strong> ${pack}</div>
            <div><strong>Monto:</strong> ARS ${total}</div>
            <div><strong>Código:</strong> #${code}</div>
        `;
        document.getElementById('success-modal').classList.remove('hidden');
    };
});
          
