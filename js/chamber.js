// FATEWEAVER — the Chamber: a quiet room to make in
(function () {
    const FW = window.FW;
    const { el, clear } = FW.util;
    const $ = id => document.getElementById(id);
    const IDLE_MS = 60000;
    const WHISPER_SHOW_MS = 12000;

    const text = $('chamberText');
    const whisperEl = $('whisper');
    let whispers = [];
    let idleTimer = null;
    let hideTimer = null;
    let saveTimer = null;
    let endTimer = null;

    function draft() {
        return FW.store.get().chamberDraft;
    }

    function ensureDraft() {
        if (!draft()) {
            FW.store.update(s => {
                s.chamberDraft = { text: '', readingEntryId: null, projectId: s.activeProjectId, startedAt: new Date().toISOString() };
            });
        }
        return draft();
    }

    // Called from a reading: the cards come with you into the Chamber.
    function attach(reading, entryId) {
        ensureDraft();
        FW.store.update(s => { s.chamberDraft.readingEntryId = entryId; });
    }

    function attachedReading() {
        const d = draft();
        if (!d || !d.readingEntryId) return null;
        const entry = FW.store.get().entries.find(e => e.id === d.readingEntryId);
        return entry ? entry.reading : null;
    }

    function placeholderFor(medium) {
        return medium === 'writer' || !medium
            ? 'Begin anywhere. The middle is a fine place to start.'
            : 'Notes, fragments, a log of what you tried. Begin anywhere.';
    }

    // ── WHISPERS ──
    function scheduleWhisper() {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(showWhisper, IDLE_MS);
    }

    function showWhisper() {
        if (!whispers.length) return;
        const next = whispers.shift();
        whispers.push(next);
        whisperEl.textContent = next;
        whisperEl.classList.add('visible');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            whisperEl.classList.remove('visible');
            scheduleWhisper();
        }, WHISPER_SHOW_MS);
    }

    function quietWhisper() {
        whisperEl.classList.remove('visible');
        clearTimeout(hideTimer);
        scheduleWhisper();
    }

    // ── SOFT TIMER ──
    function setTimer(minutes) {
        clearTimeout(endTimer);
        $('timerDone').hidden = true;
        document.querySelectorAll('.timer-choices button').forEach(b => {
            b.classList.toggle('on', Number(b.dataset.minutes) === minutes);
        });
        const line = $('timerLine');
        const bar = line.querySelector('span');
        bar.style.transition = 'none';
        bar.style.width = '100%';
        line.classList.toggle('running', minutes > 0);
        if (!minutes) return;
        void bar.offsetWidth;
        const ms = minutes * 60000;
        bar.style.transition = `width ${ms}ms linear`;
        bar.style.width = '0%';
        endTimer = setTimeout(() => {
            line.classList.remove('running');
            $('timerDone').hidden = false;
        }, ms);
    }

    document.querySelectorAll('.timer-choices button').forEach(b => {
        b.addEventListener('click', () => setTimer(Number(b.dataset.minutes)));
    });

    // ── PAGE ──
    text.addEventListener('input', () => {
        quietWhisper();
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            ensureDraft();
            FW.store.update(s => { s.chamberDraft.text = text.value; });
        }, 600);
    });

    $('foldCardsBtn').addEventListener('click', () => {
        const aside = $('chamberCards');
        aside.hidden = !aside.hidden;
        $('foldCardsBtn').textContent = aside.hidden ? 'show the cards' : 'hide the cards';
    });

    $('closeChamberBtn').addEventListener('click', async () => {
        clearTimeout(saveTimer);
        const d = ensureDraft();
        const written = text.value;
        const answer = await FW.modal({
            warning: 'What did you find?',
            question: 'One line for your journal, if you like.',
            input: { placeholder: 'a word, a surprise, a door that opened…' },
            yes: 'Keep it',
            no: 'Not yet'
        });
        if (!answer.ok) return;

        if (written.trim() || answer.value) {
            const minutes = Math.max(1, Math.round((Date.now() - new Date(d.startedAt)) / 60000));
            FW.store.addEntry({
                type: 'session',
                projectId: d.projectId || FW.store.get().activeProjectId,
                readingEntryId: d.readingEntryId,
                text: written,
                reflection: answer.value,
                minutes
            });
            FW.track('event/chamber-closed');
        }
        FW.store.update(s => { s.chamberDraft = null; });
        text.value = '';
        FW.go(written.trim() || answer.value ? '#/journal' : '#/');
    });

    function enter() {
        const d = ensureDraft();
        const reading = attachedReading();
        const aside = $('chamberCards');
        clear(aside);
        if (reading) {
            reading.cards.forEach(c => {
                aside.appendChild(FW.deck.faceUp(FW.cards.find(c.id), c.reversed, { small: true, position: c.position }));
            });
            aside.appendChild(el('p', { class: 'chamber-door', text: reading.door }));
        }
        aside.hidden = !reading;
        $('foldCardsBtn').hidden = !reading;
        $('foldCardsBtn').textContent = 'hide the cards';

        text.placeholder = placeholderFor(FW.store.get().profile.medium);
        text.value = d.text || '';
        whispers = FW.oracle.whispersFor(reading);
        setTimer(0);
        scheduleWhisper();
        text.focus();
    }

    function leave() {
        clearTimeout(idleTimer);
        clearTimeout(hideTimer);
        clearTimeout(endTimer);
        whisperEl.classList.remove('visible');
        if (draft()) FW.store.update(s => { s.chamberDraft.text = text.value; });
    }

    FW.routes['/chamber'] = { screen: 'chamberScreen', enter, leave };
    FW.chamber = { attach };
})();
