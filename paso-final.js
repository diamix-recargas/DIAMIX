document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const juego = params.get('juego') || "Free Fire LATAM";
    const pack = params.get('pack') || "110 Diamantes";
    const total = params.get('total') || "1.600";
    const playerId = params.get('id') || "10689382391";

    const rulesList = document.getElementById('rules-list');
    STEP4_RULES.forEach(ruleHTML => {
        const li = document.createElement('li');
        li.className = 'rule-item';
        li.innerHTML = `<span class="rule-check">✓</span><span>${ruleHTML}</span>`;
        rulesList.appendChild(li);
    });

    const checkbox = document.getElementById('ack-checkbox');
    const ackCard = document.getElementById('ack-card');
    const btnContinue = document.getElementById('btn-continue');

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            ackCard.classList.add('checked');
            btnContinue.disabled = false;
        } else {
            ackCard.classList.remove('checked');
            btnContinue.disabled = true;
        }
    });

    btnContinue.onclick = () => {
        if (!checkbox.checked) return;
        window.location.href = `orden-transferencia.html?juego=${encodeURIComponent(juego)}&pack=${encodeURIComponent(pack)}&total=${encodeURIComponent(total)}&id=${encodeURIComponent(playerId)}`;
    };
});
