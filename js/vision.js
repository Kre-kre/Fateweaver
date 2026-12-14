// FATEWEAVER — Your Sky: fragments of the vision, kept as stars
(function () {
    const FW = window.FW;
    const { el, clear, uid } = FW.util;
    const $ = id => document.getElementById(id);
    const SVG = 'http://www.w3.org/2000/svg';

    const KINDS = {
        image: 'An image',
        feeling: 'A feeling',
        sound: 'A sound',
        line: 'A line',
        memory: 'A memory',
        reading: 'A reading'
    };
    const EDITABLE_KINDS = ['image', 'feeling', 'sound', 'line', 'memory'];

    const field = $('skyField');
    const editor = $('starEditor');
    let projectId = null;
    let selected = null;
    let pending = null; // where a new star will be placed: { x, y } in %
    let kind = 'image';

    function addStar(pid, { kind, text }, x, y) {
        const star = {
            id: uid(),
            kind,
            text,
            x: x != null ? x : 8 + Math.random() * 84,
            y: y != null ? y : 10 + Math.random() * 80,
            createdAt: new Date().toISOString()
        };
        FW.store.sky(pid);
        FW.store.update(s => s.skies[pid].stars.push(star));
        return star;
    }

    function removeStar(id) {
        FW.store.update(s => {
            const sky = s.skies[projectId];
            sky.stars = sky.stars.filter(st => st.id !== id);
            sky.threads = sky.threads.filter(([a, b]) => a !== id && b !== id);
        });
        selected = null;
        render();
    }

    function toggleThread(a, b) {
        FW.store.update(s => {
            const sky = s.skies[projectId];
            const i = sky.threads.findIndex(([p, q]) => (p === a && q === b) || (p === b && q === a));
            if (i >= 0) sky.threads.splice(i, 1);
            else sky.threads.push([a, b]);
        });
    }

    function onStar(id) {
        if (selected === null) selected = id;
        else if (selected === id) selected = null;
        else {
            toggleThread(selected, id);
            selected = null;
        }
        render();
    }

    function render() {
        const sky = FW.store.sky(projectId);
        field.querySelectorAll('.user-star').forEach(n => n.remove());
        const svg = $('skyThreads');
        clear(svg);

        const byId = Object.fromEntries(sky.stars.map(s => [s.id, s]));
        sky.threads.forEach(([a, b]) => {
            const p = byId[a];
            const q = byId[b];
            if (!p || !q) return;
            const line = document.createElementNS(SVG, 'line');
            line.setAttribute('x1', p.x + '%');
            line.setAttribute('y1', p.y + '%');
            line.setAttribute('x2', q.x + '%');
            line.setAttribute('y2', q.y + '%');
            svg.appendChild(line);
        });

        sky.stars.forEach(star => {
            const node = el('div', { class: `user-star kind-${star.kind}${selected === star.id ? ' selected' : ''}` }, [
                el('button', {
                    class: 'star-dot',
                    text: '✦',
                    attrs: {
                        type: 'button',
                        'aria-label': `${KINDS[star.kind] || 'A fragment'}: ${star.text}`,
                        'aria-pressed': selected === star.id ? 'true' : 'false'
                    },
                    on: { click: e => { e.stopPropagation(); onStar(star.id); } }
                }),
                el('div', { class: 'star-tip' }, [
                    el('span', { class: 'star-kind', text: KINDS[star.kind] || 'A fragment' }),
                    el('p', { text: star.text }),
                    el('button', {
                        class: 'text-link danger', text: 'let it go',
                        on: { click: e => { e.stopPropagation(); removeStar(star.id); } }
                    })
                ])
            ]);
            node.style.left = star.x + '%';
            node.style.top = star.y + '%';
            if (star.x > 70) node.classList.add('tip-left');
            if (star.y > 75) node.classList.add('tip-up');
            field.appendChild(node);
        });

        $('skyEmpty').hidden = sky.stars.length > 0;
    }

    // ── EDITOR ──
    function renderKinds() {
        const box = $('starKinds');
        clear(box);
        EDITABLE_KINDS.forEach(k => {
            box.appendChild(el('button', {
                class: 'chip',
                text: KINDS[k],
                attrs: { type: 'button', role: 'radio', 'aria-checked': kind === k ? 'true' : 'false' },
                on: { click: () => { kind = k; renderKinds(); } }
            }));
        });
    }

    function openEditor(x, y) {
        pending = { x, y };
        kind = 'image';
        renderKinds();
        $('starText').value = '';
        editor.hidden = false;
        $('starText').focus();
    }

    function closeEditor() {
        editor.hidden = true;
        pending = null;
    }

    field.addEventListener('click', e => {
        if (e.target !== field && e.target.id !== 'skyThreads' && e.target.id !== 'skyEmpty') return;
        if (selected) { selected = null; render(); return; }
        const rect = field.getBoundingClientRect();
        openEditor(
            Math.min(96, Math.max(4, ((e.clientX - rect.left) / rect.width) * 100)),
            Math.min(94, Math.max(6, ((e.clientY - rect.top) / rect.height) * 100))
        );
    });

    $('addStarBtn').addEventListener('click', () => openEditor(8 + Math.random() * 84, 10 + Math.random() * 80));
    $('starCancel').addEventListener('click', closeEditor);
    $('starSave').addEventListener('click', () => {
        const words = $('starText').value.trim();
        if (!words || !pending) return closeEditor();
        addStar(projectId, { kind, text: words }, pending.x, pending.y);
        closeEditor();
        render();
    });
    editor.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeEditor();
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) $('starSave').click();
    });

    $('skyProject').addEventListener('change', e => {
        projectId = e.target.value;
        FW.store.update(s => { s.activeProjectId = projectId; });
        selected = null;
        render();
    });

    function enter() {
        if (!FW.store.activeProject()) FW.store.ensureProject('');
        projectId = FW.store.get().activeProjectId;
        const select = $('skyProject');
        clear(select);
        FW.store.get().projects.forEach(p => {
            select.appendChild(el('option', { text: p.name, attrs: { value: p.id, selected: p.id === projectId } }));
        });
        selected = null;
        closeEditor();
        render();
    }

    FW.routes['/sky'] = { screen: 'skyScreen', enter, leave: closeEditor };
    FW.vision = { addStar };
})();
