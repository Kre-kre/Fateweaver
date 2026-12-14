// FATEWEAVER — moves between rooms, and wakes everything up
(function () {
    const FW = window.FW;
    const $ = id => document.getElementById(id);
    const config = window.FW_CONFIG || {};

    // ── ANALYTICS (optional, privacy-friendly: GoatCounter counts visits, not people) ──
    const queue = [];
    function track(path) {
        if (!config.goatcounterCode) return;
        const send = () => window.goatcounter.count({ path, title: path, event: path.startsWith('event/') });
        if (window.goatcounter && window.goatcounter.count) send();
        else queue.push(send);
    }
    if (config.goatcounterCode) {
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://gc.zgo.at/count.js';
        s.dataset.goatcounter = `https://${encodeURIComponent(config.goatcounterCode)}.goatcounter.com/count`;
        s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
        s.onload = () => queue.splice(0).forEach(fn => fn());
        document.head.appendChild(s);
    }
    FW.track = track;

    // ── MODAL ──
    FW.modal = function ({ warning, question, input, yes = 'Yes', no = 'No' }) {
        const modal = $('modal');
        const field = $('modalInput');
        $('modalWarning').textContent = warning;
        $('modalQuestion').textContent = question || '';
        $('modalYes').textContent = yes;
        $('modalNo').textContent = no || '';
        $('modalNo').hidden = !no;
        modal.querySelector('.modal-buttons span').hidden = !no;
        field.hidden = !input;
        field.value = '';
        if (input) field.placeholder = input.placeholder || '';
        modal.classList.add('active');
        (input ? field : $('modalYes')).focus();

        return new Promise(resolve => {
            const done = ok => {
                modal.classList.remove('active');
                $('modalYes').onclick = $('modalNo').onclick = modal.onkeydown = null;
                resolve({ ok, value: input ? field.value.trim() : '' });
            };
            $('modalYes').onclick = () => done(true);
            $('modalNo').onclick = () => done(false);
            modal.onkeydown = e => {
                if (e.key === 'Escape') done(false);
                if (e.key === 'Enter' && e.target === field) done(true);
            };
        });
    };

    // ── HOME ──
    function renderHome() {
        const state = FW.store.get();
        const last = [...state.entries].reverse().find(e => e.type === 'reading');
        const note = $('welcomeBack');
        if (last && FEELINGS[last.reading.feeling]) {
            const project = FW.store.projectName(last.projectId);
            note.textContent = `Welcome back. Last time, ${project ? project : 'the work'} felt ${FEELINGS[last.reading.feeling].label.toLowerCase()}. How is it now?`;
            note.hidden = false;
        } else {
            note.hidden = true;
        }
    }
    FW.routes['/'] = { screen: 'homeScreen', enter: renderHome };

    // ── ROUTER ──
    let current = null;
    function route() {
        const path = location.hash.replace(/^#/, '') || '/';
        const next = FW.routes[path] || FW.routes['/'];
        if (current && current !== next && current.leave) current.leave();
        current = next;

        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        $(next.screen).classList.add('active');
        document.body.dataset.room = path.slice(1) || 'home';
        document.querySelectorAll('#cornerNav a').forEach(a => {
            if (a.getAttribute('href') === '#' + path) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        });
        window.scrollTo(0, 0);
        track(path);
        if (next.enter) next.enter();
    }

    FW.go = function (hash) {
        if (location.hash === hash || (hash === '#/' && !location.hash)) route();
        else location.hash = hash;
    };

    document.querySelectorAll('[data-go]').forEach(btn => {
        btn.addEventListener('click', () => FW.go(btn.dataset.go));
    });

    // ── WAKE ──
    const daysSinceFirst = FW.store.recordVisit();
    if (daysSinceFirst !== null) {
        const bucket = daysSinceFirst === 0 ? '0' : daysSinceFirst === 1 ? '1'
            : daysSinceFirst < 7 ? '2-6' : daysSinceFirst < 14 ? '7-13'
            : daysSinceFirst < 30 ? '14-29' : '30+';
        track(`event/visit-day-${bucket}`);
    }

    FW.sky.init();
    window.addEventListener('hashchange', route);
    route();
})();
