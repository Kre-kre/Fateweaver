// FATEWEAVER — The Keepers: the deck and the one-time unlock (interest list)
(function () {
    const FW = window.FW;
    const $ = id => document.getElementById(id);
    const config = window.FW_CONFIG || {};

    function enter() {
        $('deckPrice').textContent = config.prices ? config.prices.deck : '';
        $('keeperPrice').textContent = config.prices ? config.prices.keeper : '';
        const live = Boolean(config.waitlistEndpoint);
        $('keeperForm').hidden = !live;
        $('keepersSoon').hidden = live;
    }

    $('keeperForm').addEventListener('submit', async e => {
        e.preventDefault();
        const form = e.target;
        const status = $('formStatus');
        const data = new FormData(form);
        const interests = data.getAll('interest');
        if (!interests.length) {
            status.textContent = 'Choose the deck, the unlock, or both.';
            return;
        }
        data.delete('interest');
        data.append('interest', interests.join(', '));
        data.append('medium', FW.store.get().profile.medium || 'unknown');
        data.append('prices_shown', `deck ${config.prices.deck} / keeper ${config.prices.keeper}`);

        status.textContent = 'Sending…';
        try {
            const res = await fetch(config.waitlistEndpoint, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' }
            });
            if (!res.ok) throw new Error(res.status);
            form.reset();
            status.textContent = '✦ Thank you. You will hear when it is ready, and nothing more.';
            FW.track('event/waitlist-joined');
        } catch (err) {
            status.textContent = 'The message did not reach us. Please try again in a moment.';
        }
    });

    FW.routes['/keepers'] = { screen: 'keepersScreen', enter };
})();
