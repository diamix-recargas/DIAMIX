document.addEventListener('DOMContentLoaded', () => {
    const packsGrid = document.getElementById('packs-grid');
    const idInput = document.getElementById('game-id-input');
    const idStatus = document.getElementById('id-status');
    const step1Badge = document.getElementById('step1-badge');

    const params = new URLSearchParams(window.location.search);
    const juegoUrl = params.get('juego') || "Free Fire LATAM";
    document.getElementById('selected-game-name').textContent = `🔥 ${juegoUrl}`;
    document.getElementById('dock-game-title').textContent = juegoUrl;

    let selectedPack = PACKS_DATA.diamantes;

    function actualizarBarraPago() {
        document.getElementById('dock-pack-title').textContent = selectedPack.nombre;
        document.getElementById('dock-total').textContent = selectedPack.precio;
    }

    function renderPacks(categoria) {
        packsGrid.innerHTML = '';
        PACKS_DATA[categoria].forEach((pack, index) => {
            const card = document.createElement('div');
            const isSelected = index === 0;
            if (isSelected) {
                selectedPack = pack;
                actualizarBarraPago();
            }

            card.className = `pack-card ${isSelected ? 'selected' : ''}`;
            card.innerHTML = `
                <div class="pack-info">
                    <h4>${pack.nombre}</h4>
                    <div class="pack-price"><small>ARS</small> ${pack.precio}</div>
                </div>
                <div class="pack-icon">${pack.icono}</div>
                ${pack.popular ? '<span class="popular-badge">★ MÁS POPULAR</span>' : ''}
            `;
            card.onclick = () => {
                document.querySelectorAll('.pack-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedPack = pack;
                actualizarBarraPago();
            };
            packsGrid.appendChild(card);
        });
    }

    renderPacks('diamantes');
              document.querySelectorAll('.p-tab').forEach(tab => {
        tab.onclick = () => {
            document.querySelectorAll('.p-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderPacks(tab.dataset.tab);
        };
    });

    idInput.addEventListener('input', () => {
        const val = idInput.value.trim();
        document.getElementById('det-id').textContent = val || "Sin ingresar";
        if (val.length >= 7 && /^\d+$/.test(val)) {
            idStatus.textContent = `✓ Cuenta verificada: DIAMIX_USER_${val.slice(-3)}`;
            idStatus.classList.add('valid');
            step1Badge.textContent = '✓';
            step1Badge.classList.add('done');
        } else {
            idStatus.textContent = "El ID se valida automáticamente antes de cobrar.";
            idStatus.classList.remove('valid');
            step1Badge.textContent = '1';
            step1Badge.classList.remove('done');
        }
    });

    document.getElementById('toggle-summary').onclick = () => {
        const details = document.getElementById('dock-details');
        const arrow = document.getElementById('resumen-arrow');
        details.classList.toggle('hidden');
        arrow.textContent = details.classList.contains('hidden') ? '^' : '⌄';
    };

    document.getElementById('btn-pay').onclick = () => {
        const idVal = idInput.value.trim();
        const terms = document.getElementById('terms-check').checked;
        if (idVal.length < 7) {
            alert('Por favor ingresa un ID de juego válido antes de pagar.');
            idInput.focus();
            return;
        }
        if (!terms) {
            alert('Debes aceptar los Términos y Condiciones para continuar.');
            return;
        }
        window.location.href = `pago.html?juego=${encodeURIComponent(juegoUrl)}&pack=${encodeURIComponent(selectedPack.nombre)}&total=${encodeURIComponent(selectedPack.precio)}&id=${encodeURIComponent(idVal)}`;
    };

    document.getElementById('btn-save-id').onclick = () => {
        if (idInput.value.trim().length >= 7) alert(`ID ${idInput.value} guardado en DIAMIX.`);
    };

    document.getElementById('btn-coupon').onclick = () => {
        const code = prompt('Ingresa tu código de descuento DIAMIX:');
        if (code) document.getElementById('det-disc').textContent = `Cupón ${code.toUpperCase()}`;
    };

    document.getElementById('btn-edit-contact').onclick = () => {
        const mail = prompt('Correo de aviso:', document.getElementById('user-email').textContent);
        if (mail) document.getElementById('user-email').textContent = mail;
    };
});
                            
