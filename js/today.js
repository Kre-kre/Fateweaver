// FATEWEAVER — Today's Card: one small ritual a day
(function () {
    const FW = window.FW;
    const { el, clear, dayKey } = FW.util;

    function todaysDraw() {
        const state = FW.store.get();
        const today = dayKey();
        if (state.daily && state.daily.date === today) return state.daily;

        const draw = FW.oracle.daily();
        const entry = FW.store.addEntry({ type: 'daily', projectId: state.activeProjectId, daily: draw, reflection: '' });
        const daily = { date: today, entryId: entry.id, ...draw };
        FW.store.update(s => { s.daily = daily; });
        return daily;
    }

    // The last 14 days as quiet stars: lit when you came. Never a streak to lose.
    function returns() {
        const visits = new Set(FW.store.get().visits);
        const row = el('div', { class: 'return-stars', attrs: { 'aria-hidden': 'true' } });
        for (let i = 13; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            row.appendChild(el('span', { class: visits.has(dayKey(d)) ? 'lit' : '', text: '✦' }));
        }
        const count = visits.size;
        return el('div', { class: 'returns' }, [
            row,
            el('p', { class: 'returns-note', text: count === 1 ? 'Your first night here.' : `You have returned on ${count} days.` })
        ]);
    }

    function render() {
        const daily = todaysDraw();
        const card = FW.cards.find(daily.id);
        const words = MIRROR[daily.id];
        const body = document.getElementById('todayBody');
        clear(body);

        const entry = FW.store.get().entries.find(e => e.id === daily.entryId);
        const reflection = el('input', {
            class: 'ritual-input',
            attrs: { id: 'todayReflection', maxlength: '200', placeholder: 'a line to keep, if one comes…', autocomplete: 'off' }
        });
        reflection.value = entry ? entry.reflection || '' : '';
        const saved = el('p', { class: 'saved-note', text: '' });
        reflection.addEventListener('change', () => {
            FW.store.patchEntry(daily.entryId, { reflection: reflection.value.trim() });
            saved.textContent = '✦ kept in your journal';
        });

        body.append(
            FW.deck.faceUp(card, daily.reversed),
            el('div', { class: 'today-words' }, [
                el('p', { class: 'today-counsel', text: words.daily }),
                el('p', { class: 'today-message', text: daily.reversed ? words.shadow : words.upright }),
                el('p', { class: 'today-question', text: daily.question }),
                el('label', { class: 'soft-label', attrs: { for: 'todayReflection' }, text: 'What does it stir?' }),
                reflection,
                saved,
                el('div', { class: 'today-actions' }, [
                    el('button', { class: 'ritual-button', text: 'Begin the Ritual', on: { click: () => FW.go('#/threshold') } }),
                    el('button', { class: 'ritual-button secondary', text: 'Open the Chamber', on: { click: () => FW.go('#/chamber') } })
                ]),
                returns()
            ])
        );
    }

    FW.routes['/today'] = { screen: 'todayScreen', enter: render };
})();
