// FATEWEAVER — memory. Everything is kept in this browser's localStorage.
(function () {
    const FW = window.FW;
    const { uid, dayKey } = FW.util;
    const KEY = 'fateweaver.v1';
    const DEFAULT_PROJECT = 'My work';

    function fresh() {
        return {
            version: 1,
            firstVisit: dayKey(),
            visits: [],
            profile: { medium: null },
            projects: [],
            activeProjectId: null,
            entries: [],
            skies: {},
            daily: null,
            chamberDraft: null
        };
    }

    let state = load();

    function load() {
        try {
            const raw = localStorage.getItem(KEY);
            if (!raw) return fresh();
            return { ...fresh(), ...JSON.parse(raw) };
        } catch (err) {
            console.warn('Fateweaver could not read its memory; starting fresh.', err);
            return fresh();
        }
    }

    function save() {
        try {
            localStorage.setItem(KEY, JSON.stringify(state));
        } catch (err) {
            console.warn('Fateweaver could not save its memory.', err);
        }
    }

    function get() {
        return state;
    }

    function update(fn) {
        fn(state);
        save();
        return state;
    }

    function findProjectByName(name) {
        const wanted = name.trim().toLowerCase();
        return state.projects.find(p => p.name.toLowerCase() === wanted);
    }

    // Returns the id of the project with this name, creating it if needed.
    function ensureProject(name) {
        const clean = (name || '').trim() || (activeProject() ? activeProject().name : DEFAULT_PROJECT);
        let project = findProjectByName(clean);
        if (!project) {
            project = { id: uid(), name: clean, createdAt: new Date().toISOString() };
            update(s => s.projects.push(project));
        }
        update(s => { s.activeProjectId = project.id; });
        return project.id;
    }

    function activeProject() {
        return state.projects.find(p => p.id === state.activeProjectId) || null;
    }

    function projectName(id) {
        const p = state.projects.find(p => p.id === id);
        return p ? p.name : '';
    }

    function addEntry(entry) {
        const full = { id: uid(), createdAt: new Date().toISOString(), ...entry };
        update(s => s.entries.push(full));
        return full;
    }

    function patchEntry(id, changes) {
        update(s => {
            const entry = s.entries.find(e => e.id === id);
            if (entry) Object.assign(entry, changes);
        });
    }

    function sky(projectId) {
        if (!state.skies[projectId]) {
            update(s => { s.skies[projectId] = { stars: [], threads: [] }; });
        }
        return state.skies[projectId];
    }

    // Records today's visit once. Returns days since the first visit if this
    // is the first visit today, otherwise null.
    function recordVisit() {
        const today = dayKey();
        if (state.visits.includes(today)) return null;
        update(s => {
            s.visits.push(today);
            if (s.visits.length > 400) s.visits = s.visits.slice(-400);
        });
        return FW.util.daysBetween(state.firstVisit, today);
    }

    function exportJSON() {
        return JSON.stringify(state, null, 2);
    }

    function importJSON(text) {
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object' || !Array.isArray(data.entries)) {
            throw new Error('This file is not a Fateweaver journal.');
        }
        state = { ...fresh(), ...data };
        save();
    }

    function forget() {
        state = fresh();
        save();
    }

    FW.store = {
        get, update, ensureProject, activeProject, projectName, addEntry, patchEntry,
        sky, recordVisit, exportJSON, importJSON, forget, DEFAULT_PROJECT
    };
})();
