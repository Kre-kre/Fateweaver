// FATEWEAVER — the ritual: Threshold → Path → (Realm) → Draw → Reading
(function () {
    const FW = window.FW;
    const { el, clear } = FW.util;
    const $ = id => document.getElementById(id);

    const ritual = {
        feeling: null,
        projectName: '',
        hurt: '',
        path: null,
        genre: null,
        drawn: [],
        reading: null,
        entryId: null
    };

    function reset() {
        Object.assign(ritual, { feeling: null, hurt: '', path: null, genre: null, drawn: [], reading: null, entryId: null });
    }

    // ── THRESHOLD ──
    function radio(label, sub, checked, onPick, cls) {
        return el('button', {
            class: cls,
            attrs: { type: 'button', role: 'radio', 'aria-checked': checked ? 'true' : 'false' },
            on: { click: onPick }
        }, [el('span', { class: 'radio-label', text: label }), sub ? el('span', { class: 'radio-sub', text: sub }) : null]);
    }

    function markChecked(group, chosen) {
        group.querySelectorAll('[role="radio"]').forEach(b => b.setAttribute('aria-checked', b === chosen ? 'true' : 'false'));
    }

    function renderThreshold() {
        const state = FW.store.get();
        const medium = state.profile.medium;

        const chips = $('mediumChips');
        clear(chips);
        Object.entries(MEDIUMS).forEach(([key, m]) => {
            const chip = radio(m.label, null, medium === key, () => {
                FW.store.update(s => { s.profile.medium = key; });
                markChecked(chips, chip);
                refreshCross();
            }, 'chip');
            chips.appendChild(chip);
        });

        const remembered = $('mediumRemembered');
        if (medium) {
            $('mediumBlock').hidden = true;
            remembered.hidden = false;
            clear(remembered);
            remembered.append(
                `You come as a ${MEDIUMS[medium].label.toLowerCase()}. `,
                el('button', {
                    class: 'text-link inline', text: 'change',
                    on: { click: () => { $('mediumBlock').hidden = false; remembered.hidden = true; } }
                })
            );
        } else {
            $('mediumBlock').hidden = false;
            remembered.hidden = true;
        }

        const grid = $('feelingGrid');
        clear(grid);
        Object.entries(FEELINGS).forEach(([key, f]) => {
            const btn = radio(f.label, f.whisper, ritual.feeling === key, () => {
                ritual.feeling = key;
                markChecked(grid, btn);
                refreshCross();
            }, 'genre-orb feeling-orb');
            grid.appendChild(btn);
        });

        const active = FW.store.activeProject();
        $('projectInput').value = active ? active.name : '';
        $('hurtInput').value = '';
        refreshCross();
    }

    function refreshCross() {
        $('crossBtn').disabled = !(ritual.feeling && FW.store.get().profile.medium);
    }

    $('crossBtn').addEventListener('click', () => {
        ritual.projectName = $('projectInput').value.trim();
        ritual.hurt = $('hurtInput').value.trim();
        FW.store.ensureProject(ritual.projectName);
        ritual.projectName = FW.store.activeProject().name;
        FW.go('#/path');
    });

    // ── PATH & REALM ──
    document.querySelectorAll('.path-card').forEach(btn => {
        btn.addEventListener('click', () => {
            ritual.path = btn.dataset.path;
            ritual.genre = null;
            FW.go(ritual.path === 'seed' ? '#/realm' : '#/draw');
        });
    });

    document.querySelectorAll('.genre-orb[data-genre]').forEach(btn => {
        btn.addEventListener('click', () => {
            ritual.genre = btn.dataset.genre;
            FW.go('#/draw');
        });
    });

    // ── DRAW ──
    function drawStep(i) {
        const deck = FW.cards.ORDER[i];
        const words = FW.cards.DECKS[deck][ritual.path === 'seed' ? 'seed' : 'mirror'];
        $('deckTitle').textContent = words.title;
        $('deckWhisper').textContent = words.whisper || '';
        document.querySelectorAll('.progress-orb').forEach(orb => {
            orb.classList.toggle('active', Number(orb.dataset.step) === i + 1);
        });
        FW.deck.fan(deck, (card, reversed) => {
            // Story seeds have no shadow readings, so only the Mirror reverses.
            ritual.drawn.push({ id: card.id, reversed: ritual.path === 'mirror' && reversed });
            if (i < FW.cards.ORDER.length - 1) drawStep(i + 1);
            else finish();
        });
    }

    function finish() {
        const state = FW.store.get();
        ritual.reading = FW.oracle.compose({
            path: ritual.path,
            genre: ritual.genre,
            feeling: ritual.feeling,
            medium: state.profile.medium,
            projectName: ritual.projectName,
            hurt: ritual.hurt,
            drawn: ritual.drawn
        });
        const entry = FW.store.addEntry({
            type: 'reading',
            projectId: state.activeProjectId,
            reading: ritual.reading
        });
        ritual.entryId = entry.id;
        FW.track('event/reading-complete');
        FW.go('#/reading');
    }

    // ── READING ──
    function section(title, children, cls) {
        return el('section', { class: `reading-section ${cls || ''}` }, [
            title ? el('h4', { text: title }) : null, ...children
        ]);
    }

    function readingBody(reading) {
        const parts = [];
        parts.push(el('p', { class: 'acknowledgement', text: reading.acknowledgement }));
        if (reading.echo) parts.push(el('p', { class: 'echo', text: reading.echo }));

        if (reading.path === 'seed') {
            parts.push(el('p', { class: 'prompt-text', text: reading.seed }));
            const genreName = document.querySelector(`.genre-orb[data-genre="${reading.genre}"]`);
            parts.push(el('p', {
                class: 'prompt-meta',
                text: [genreName ? genreName.textContent : reading.genre, ...reading.cards.map(c => c.name)].join(' • ')
            }));
        } else {
            reading.cards.forEach(c => {
                parts.push(section(`${c.position} — ${c.name}${c.reversed ? ' (reversed)' : ''}`,
                    [el('p', { text: c.message })], 'card-message'));
            });
        }

        parts.push(section('Sit with these', [el('ol', { class: 'questions' }, reading.questions.map(q => el('li', { text: q })))]));
        parts.push(section('A small door', [el('p', { class: 'door', text: reading.door })], 'door-section'));
        parts.push(el('p', { class: 'closing', text: reading.closing }));
        return parts;
    }

    function renderReading() {
        const reading = ritual.reading;
        const cardsBox = $('revelationCards');
        clear(cardsBox);
        reading.cards.forEach(c => {
            cardsBox.appendChild(FW.deck.faceUp(FW.cards.find(c.id), c.reversed, { position: c.position }));
        });

        const scroll = $('oracleScroll');
        scroll.classList.remove('appear');
        void scroll.offsetWidth; // restart the reveal animation
        scroll.classList.add('appear');
        const body = $('readingBody');
        clear(body);
        readingBody(reading).forEach(n => body.appendChild(n));

        const keep = $('keepStarBtn');
        keep.disabled = false;
        keep.textContent = 'Keep as a Star';
    }

    $('toChamberBtn').addEventListener('click', () => {
        FW.chamber.attach(ritual.reading, ritual.entryId);
        FW.go('#/chamber');
    });

    $('keepStarBtn').addEventListener('click', () => {
        const r = ritual.reading;
        FW.vision.addStar(FW.store.get().activeProjectId, {
            kind: 'reading',
            text: `${r.cards.map(c => c.name).join(' · ')} — ${r.questions[0]}`
        });
        const keep = $('keepStarBtn');
        keep.disabled = true;
        keep.textContent = 'Kept in your Sky ✦';
    });

    $('againBtn').addEventListener('click', async () => {
        const answer = await FW.modal({
            warning: 'The threads of fate resist unweaving',
            question: 'Begin anew? This reading stays in your journal.'
        });
        if (answer.ok) {
            reset();
            FW.go('#/threshold');
        }
    });

    // ── ROUTES ──
    FW.routes['/threshold'] = { screen: 'thresholdScreen', enter: renderThreshold };
    FW.routes['/path'] = {
        screen: 'pathScreen',
        enter: () => { if (!ritual.feeling) return FW.go('#/threshold'); }
    };
    FW.routes['/realm'] = {
        screen: 'genreScreen',
        enter: () => { if (!ritual.feeling) return FW.go('#/threshold'); }
    };
    FW.routes['/draw'] = {
        screen: 'cardScreen',
        enter: () => {
            if (!ritual.feeling || !ritual.path) return FW.go('#/threshold');
            ritual.drawn = [];
            drawStep(0);
        }
    };
    FW.routes['/reading'] = {
        screen: 'revelationScreen',
        enter: () => {
            if (!ritual.reading) return FW.go('#/');
            renderReading();
        }
    };

    FW.ritual = { state: ritual, readingBody };
})();
