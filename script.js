document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('novedades-track');
    const packsStrip = document.getElementById('packs-strip');
    const gamesGrid = document.getElementById('games-grid');
    let slideIndex = 0;

    if (packsStrip) packsStrip.style.display = 'none';

    const bannersInicio = [
        {
            tag: "DESTACADO • FREE FIRE",
            titulo: "🔥 RECARGAS FREE FIRE LATAM AL INSTANTE",
            sub: "ENTREGA AUTOMÁTICA 24/7"
        },
        {
            tag: "CUPÓN ACTIVO",
            titulo: "💎 USÁ EL CÓDIGO FRIX Y AHORRÁ EN TU RECARGA",
            sub: "DESCUENTO INMEDIATO"
        },
        {
            tag: "MINI INFLUENCER",
            titulo: "🚀 CONVIÉRTETE EN MINI INFLUENCER DE DIAMIX",
            sub: "GANÁ DIAMANTES GRATIS"
        }
    ];

    bannersInicio.forEach(nov => {
        const card = document.createElement('div');
        card.className = 'promo-card';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <span class="promo-badge">${nov.tag}</span>
            <h3 style="font-size:1.35rem;">${nov.titulo}</h3>
            <div class="promo-footer">
                <span>${nov.sub}</span>
                <div class="promo-arrow">→</div>
            </div>
        `;
        card.onclick = () => {
            window.location.href = 'recarga.html?juego=Free%20Fire%20LATAM';
        };
        track.appendChild(card);
    });

    function moverCarrusel(nuevoIndice) {
        const total = bannersInicio.length;
        if (nuevoIndice < 0) nuevoIndice = total - 1;
        if (nuevoIndice >= total) nuevoIndice = 0;
        slideIndex = nuevoIndice;

        const cards = document.querySelectorAll('.promo-card');
        track.scrollLeft = cards[slideIndex].offsetLeft - 16;

        document.getElementById('slide-actual').textContent = `0${slideIndex + 1}`;
        document.getElementById('line-active').style.width = `${((slideIndex + 1) / total) * 100}%`;
    }

    document.getElementById('btn-next').onclick = () => moverCarrusel(slideIndex + 1);
    document.getElementById('btn-prev').onclick = () => moverCarrusel(slideIndex - 1);

    function cargarProductos(cat) {
        gamesGrid.innerHTML = '';
        gamesGrid.style.gridTemplateColumns = '1fr';

        HOME_DATA.catalogo[cat].forEach(prod => {
            const tile = document.createElement('div');
            tile.className = 'game-tile';
            tile.style.borderColor = cat === 'juego' ? '#00ff66' : '#1d2430';
            tile.innerHTML = `
                <div class="tile-art" style="background:${prod.fondo}; height:125px;">
                    ${prod.badge ? `<span class="tile-badge">${prod.badge}</span>` : ''}
                    <span style="font-size:3rem;">${prod.icono}</span>
                </div>
                <div class="tile-info" style="padding:0.9rem;">
                    <h4 style="font-size:1.05rem; margin-bottom:4px;">${prod.nombre}</h4>
                    <span style="display:inline-block; font-size:0.78rem; color:#00ff66; font-weight:700; background:#042110; border:1px solid #00ff66; padding:3px 10px; border-radius:99px;">
                        ${prod.aviso}
                    </span>
                </div>
            `;
            tile.onclick = () => {
                if (cat === 'juego') {
                    window.location.href = `recarga.html?juego=${encodeURIComponent(prod.nombre)}`;
                } else {
                    alert('Por el momento solo tenemos disponible Free Fire LATAM.');
                }
            };
            gamesGrid.appendChild(tile);
        });
    }

    cargarProductos('juego');

    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            cargarProductos(btn.dataset.cat);
        };
    });

    document.getElementById('btn-apodo').onclick = () => {
        const apodo = prompt('Elige tu apodo gamer para DIAMIX:');
        if (apodo) {
            document.getElementById('btn-apodo').innerHTML = `<span>@</span> ${apodo}`;
        }
    };
});
        
                                        
