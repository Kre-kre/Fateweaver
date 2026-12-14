// FATEWEAVER — the Journal: your creative life, remembered
(function () {
    const FW = window.FW;
    const { el, clear, formatDate, dayKey } = FW.util;
    const $ = id => document.getElementById(id);
    let filter = 'all';

    // A quiet pattern, not a dashboard: which feelings have visited lately.
    function renderWeather(entries) {
        const since = Date.now() - 30 * 86400000;
        const counts = {};
        entries
            .filter(e => e.type === 'reading' && new Date(e.createdAt) >= since)
            .forEach(e => { counts[e.reading.feeling] = (counts[e.reading.feeling] || 0) + 1; });
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const weather = $('weather');
        if (!sorted.length) {
            weather.textContent = '';
            return;
        }
        const list = sorted.map(([f, n]) => `${FEELINGS[f].label} ×${n}`).join(' · ');
        const [top, topCount] = sorted[0];
        const note = topCount >= 3
            ? ` ${FEELINGS[top].label} has visited you most this month. That is worth knowing, not worth fearing.`
            : '';
        weather.textContent = `Your weather this month: ${list}.${note}`;
    }

    function meta(entry, label) {
        const parts = [formatDate(entry.createdAt), label];
        const name = FW.store.projectName(entry.projectId);
        if (name) parts.push(name);
        return el('p', { class: 'entry-meta', text: parts.join(' · ') });
    }

    function readingItem(entry) {
        const r = entry.reading;
        const feeling = FEELINGS[r.feeling] ? FEELINGS[r.feeling].label : '';
        const names = r.cards.map(c => c.name + (c.reversed ? ' (reversed)' : '')).join(' · ');
        const details = el('details', {}, [
            el('summary', { text: 'Read it again' }),
            el('div', { class: 'entry-reading' }, FW.ritual.readingBody(r))
        ]);
        return [
            meta(entry, `${r.path === 'seed' ? 'The Seed' : 'The Mirror'}${feeling ? ' — felt ' + feeling.toLowerCase() : ''}`),
            el('p', { class: 'entry-title', text: names }),
            el('p', { class: 'entry-line', text: r.questions[0] }),
            details
        ];
    }

    function sessionItem(entry) {
        const parts = [
            meta(entry, `A session in the Chamber — ${entry.minutes} min`),
            entry.reflection ? el('p', { class: 'entry-title', text: `“${entry.reflection}”` }) : null
        ];
        if (entry.text && entry.text.trim()) {
            parts.push(el('details', {}, [
                el('summary', { text: 'Read what you made' }),
                el('div', { class: 'entry-text', text: entry.text })
            ]));
        }
        return parts;
    }

    function dailyItem(entry) {
        const card = FW.cards.find(entry.daily.id);
        return [
            meta(entry, "Today's card"),
            el('p', { class: 'entry-title', text: card.name + (entry.daily.reversed ? ' (reversed)' : '') }),
            el('p', { class: 'entry-line', text: MIRROR[entry.daily.id].daily }),
            entry.reflection ? el('p', { class: 'entry-reflection', text: `“${entry.reflection}”` }) : null
        ];
    }

    function render() {
        const state = FW.store.get();
        const select = $('journalProject');
        clear(select);
        select.appendChild(el('option', { text: 'everything', attrs: { value: 'all' } }));
        state.projects.forEach(p => select.appendChild(el('option', { text: p.name, attrs: { value: p.id } })));
        if (filter !== 'all' && !state.projects.some(p => p.id === filter)) filter = 'all';
        select.value = filter;

        const entries = state.entries.filter(e => filter === 'all' || e.projectId === filter);
        renderWeather(entries);

        const list = $('journalList');
        clear(list);
        if (!entries.length) {
            list.appendChild(el('li', { class: 'entry empty', text: 'Nothing kept yet. Begin the ritual, and the journal will remember.' }));
            return;
        }
        [...entries].reverse().forEach(entry => {
            const build = { reading: readingItem, session: sessionItem, daily: dailyItem }[entry.type];
            if (build) list.appendChild(el('li', { class: `entry entry-${entry.type}` }, build(entry)));
        });
    }

    $('journalProject').addEventListener('change', e => { filter = e.target.value; render(); });

    $('exportBtn').addEventListener('click', () => {
        const blob = new Blob([FW.store.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = el('a', { attrs: { href: url, download: `fateweaver-journal-${dayKey()}.json` } });
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    $('importInput').addEventListener('change', async e => {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file) return;
        const answer = await FW.modal({
            warning: 'Bring this copy back?',
            question: 'It will replace everything currently kept in this browser.'
        });
        if (!answer.ok) return;
        try {
            FW.store.importJSON(await file.text());
            render();
        } catch (err) {
            await FW.modal({ warning: 'The file would not open', question: err.message, yes: 'I understand', no: null });
        }
    });

    $('forgetBtn').addEventListener('click', async () => {
        const answer = await FW.modal({
            warning: 'Forget everything?',
            question: 'Every reading, star and page kept here will be gone. Export a copy first if you may want it.'
        });
        if (answer.ok) {
            FW.store.forget();
            FW.go('#/');
        }
    });

    FW.routes['/journal'] = { screen: 'journalScreen', enter: render };
})();
