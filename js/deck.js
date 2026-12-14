// FATEWEAVER — the fan of face-down cards
(function () {
    const FW = window.FW;
    const { el, clear, shuffle } = FW.util;
    const REVERSED_CHANCE = 0.25;

    // Lays out a deck as a fan of backs. Calls onDraw(card, reversed) once.
    function fan(deckType, onDraw) {
        const container = document.getElementById('cardFan');
        clear(container);

        const cards = shuffle(FW.cards.CARDS[deckType]);
        const back = FW.cards.DECKS[deckType].back;
        const spread = 40;
        const step = spread / (cards.length - 1);
        const radius = Math.min(100, window.innerWidth / 8);
        let drawn = false;

        cards.forEach((card, index) => {
            const angle = -spread / 2 + step * index;
            const offsetX = Math.sin(angle * Math.PI / 180) * radius;
            const base = `translateX(${offsetX}px) rotate(${angle}deg)`;

            const lift = () => {
                if (!node.classList.contains('selected')) {
                    node.style.transform = `${base} translateY(-60px) scale(1.1)`;
                    node.style.zIndex = 100;
                }
            };
            const settle = () => {
                if (!node.classList.contains('selected')) {
                    node.style.transform = base;
                    node.style.zIndex = index;
                }
            };
            const choose = () => {
                if (drawn) return;
                drawn = true;
                node.style.transform = `${base} translateY(-120px) scale(0.9)`;
                node.classList.add('selected');
                container.querySelectorAll('.fan-card').forEach(c => { c.disabled = true; });
                setTimeout(() => onDraw(card, Math.random() < REVERSED_CHANCE), 450);
            };

            const node = el('button', {
                class: 'fan-card',
                attrs: { type: 'button', 'aria-label': `Draw card ${index + 1} of ${cards.length}` },
                on: { mouseenter: lift, mouseleave: settle, focus: lift, blur: settle, click: choose }
            }, [el('img', { attrs: { src: back, alt: '', draggable: 'false' } })]);

            node.style.transform = base;
            node.style.zIndex = index;
            container.appendChild(node);
        });
    }

    // A face-up card for readings, the chamber and today's card.
    function faceUp(card, reversed, opts = {}) {
        return el('figure', { class: `revealed-card${reversed ? ' reversed' : ''}${opts.small ? ' small' : ''}` }, [
            el('img', { attrs: { src: card.front, alt: `${card.name}${reversed ? ', reversed' : ''}` } }),
            el('figcaption', { class: 'card-name' }, [
                opts.position ? el('span', { class: 'card-position', text: opts.position }) : null,
                el('span', { text: card.name }),
                reversed ? el('span', { class: 'card-reversed', text: 'reversed' }) : null
            ])
        ]);
    }

    FW.deck = { fan, faceUp };
})();
