document.addEventListener('DOMContentLoaded', () => {
    const packsGrid = document.getElementById('packs-grid');
    const idInput = document.getElementById('game-id-input');
    const idStatus = document.getElementById('id-status');
    const step1Badge = document.getElementById('step1-badge');

    const params = new URLSearchParams(window.location.search);
    const juegoUrl = params.get('juego') || "Free Fire LATAM";
    document.getElementById('selected-game-name').textContent = `🔥 ${juegoUrl}`;
    document.getElementById('dock-game-title').textContent = juegoUrl;

    let selectedPack = PACKS_DATA.diamantes[0];
    let descuentoActivo = false;

    function calcularPrecioFinal(precioStr) {
        const num = parseInt(precioStr.replace(/\./g, ''), 10);
        if (!descuentoActivo) return { finalStr: precioStr, ahorroStr: "0" };
        const descuento = Math.round(num * 0.02);
        const finalNum = num - descuento;
        return {
            finalStr: finalNum.toLocaleString('es-AR'),
            ahorroStr: descuento.toLocaleString('es-AR')
        };
    }

    function actualizarBarraPago() {
        const calc = calcularPrecioFinal(selectedPack.precio);
        document.getElementById('dock-pack-title').textContent = selectedPack.nombre;
        document.getElementById('dock-total').textContent = calc.finalStr;
        document.getElementById('det-disc').textContent = descuentoActivo ? `- ARS ${calc.ahorroStr} (Cupón FRIX 2%)` : "ARS 0";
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

            const calc = calcularPrecioFinal(pack.precio);
            card.className = `pack-card ${isSelected ? 'selected' : ''}`;
            card.innerHTML = `
                <div class="pack-info">
                    <h4>${pack.nombre}</h4>
                    <div class="pack-price"><small>ARS</small> ${calc.finalStr}</div>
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
            idStatus.textContent = `✓ ID listo para recargar (${val})`;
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
        const calc = calcularPrecioFinal(selectedPack.precio);
        window.location.href = `pago.html?juego=${encodeURIComponent(juegoUrl)}&pack=${encodeURIComponent(selectedPack.nombre)}&total=${encodeURIComponent(calc.finalStr)}&id=${encodeURIComponent(idVal)}`;
    };

    document.getElementById('btn-save-id').onclick = () => {
        if (idInput.value.trim().length >= 7) alert(`ID ${idInput.value} guardado en DIAMIX.`);
    };

    document.getElementById('btn-coupon').onclick = () => {
        const code = prompt('Ingresá tu código de descuento DIAMIX:');
        if (!code) return;
        if (code.trim().toUpperCase() === 'FRIX') {
            descuentoActivo = true;
            const activeTab = document.querySelector('.p-tab.active').dataset.tab;
            renderPacks(activeTab);
            actualizarBarraPago();
            alert('¡Código FRIX aplicado! Tenés 2% de descuento en todos los packs.');
        } else {
            alert('Código inválido. Probá con FRIX.');
        }
    };

    document.getElementById('btn-edit-contact').onclick = () => {
        const mail = prompt('Correo de aviso:', document.getElementById('user-email').textContent);
        if (mail) document.getElementById('user-email').textContent = mail;
    };
});
                          
                            
