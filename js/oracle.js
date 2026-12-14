// FATEWEAVER — composes readings from the hand-written library
(function () {
    const FW = window.FW;
    const { pick, shuffle } = FW.util;

    function positionFor(deck, path) {
        return FW.cards.DECKS[deck][path === 'seed' ? 'seed' : 'mirror'].position;
    }

    // drawn: [{ id, reversed }] in deck order. Returns a plain object so it can
    // be stored in the journal and re-rendered later.
    function compose({ path, genre, feeling, medium, projectName, hurt, drawn }) {
        const feel = FEELINGS[feeling] || FEELINGS.stuck;
        const cards = drawn.map(d => {
            const card = FW.cards.find(d.id);
            const words = MIRROR[d.id];
            return {
                id: d.id,
                name: card.name,
                reversed: d.reversed,
                position: positionFor(card.deck, path),
                message: d.reversed ? words.shadow : words.upright,
                question: pick(words.questions)
            };
        });

        const reading = {
            path,
            genre: genre || null,
            feeling,
            acknowledgement: feel.ack[Math.floor(Math.random() * feel.ack.length)],
            echo: hurt ? `You named where it hurts: “${hurt}.” Hold that lightly while the cards speak.` : null,
            project: projectName || null,
            cards,
            seed: null,
            questions: cards.map(c => c.question),
            door: feel.doors[medium] || feel.doors.maker,
            closing: pick(CLOSINGS)
        };

        if (path === 'seed') {
            const [character, event, world] = drawn.map(d => d.id);
            reading.seed = getRandomPrompt(genre, character, event, world);
        }
        return reading;
    }

    function daily() {
        const card = pick(FW.cards.all());
        return { id: card.id, reversed: Math.random() < 0.25, question: pick(MIRROR[card.id].questions) };
    }

    function whispersFor(reading) {
        return reading ? shuffle(reading.questions) : shuffle(WHISPERS);
    }

    FW.oracle = { compose, daily, whispersFor };
})();
