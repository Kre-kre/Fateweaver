// FATEWEAVER — small shared helpers
(function () {
    const FW = (window.FW = window.FW || {});

    function pick(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    function shuffle(list) {
        const out = [...list];
        for (let i = out.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [out[i], out[j]] = [out[j], out[i]];
        }
        return out;
    }

    function uid() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    }

    function dayKey(date = new Date()) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function daysBetween(fromKey, toKey) {
        const a = new Date(fromKey + 'T00:00:00');
        const b = new Date(toKey + 'T00:00:00');
        return Math.round((b - a) / 86400000);
    }

    function formatDate(iso) {
        return new Date(iso).toLocaleDateString(undefined, {
            weekday: 'short', year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    // Builds DOM nodes. All text goes through textContent, never innerHTML,
    // so anything a person types is shown as plain text.
    function el(tag, opts = {}, children = []) {
        const node = document.createElement(tag);
        if (opts.class) node.className = opts.class;
        if (opts.text != null) node.textContent = opts.text;
        if (opts.attrs) {
            Object.entries(opts.attrs).forEach(([k, v]) => {
                if (v !== false && v != null) node.setAttribute(k, v === true ? '' : v);
            });
        }
        if (opts.on) {
            Object.entries(opts.on).forEach(([evt, fn]) => node.addEventListener(evt, fn));
        }
        children.filter(Boolean).forEach(child => {
            node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
        });
        return node;
    }

    function clear(node) {
        while (node.firstChild) node.removeChild(node.firstChild);
    }

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    FW.util = { pick, shuffle, uid, dayKey, daysBetween, formatDate, el, clear, reducedMotion };
    FW.routes = {};
})();
