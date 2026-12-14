// FATEWEAVER — the three decks
(function () {
    const FW = window.FW;

    const CARDS = {
        characters: [
            { id: 'unreliable-narrator', name: 'The Unreliable Narrator', front: 'Assets/The Unreliable Narrator.png' },
            { id: 'false-prophet', name: 'The False Prophet', front: 'Assets/The False Prophet.png' },
            { id: 'tragic-hero', name: 'The Tragic Hero', front: 'Assets/The Tragic Hero.png' },
            { id: 'shadow-self', name: 'The Shadow Self', front: 'Assets/The Shadow Self.png' },
            { id: 'outlier', name: 'The Outlier', front: 'Assets/The Outlier.png' }
        ],
        events: [
            { id: 'bargain', name: 'The Bargain', front: 'Assets/The Bargain.png' },
            { id: 'betrayal', name: 'The Betrayal', front: 'Assets/The Betrayal.png' },
            { id: 'revelation', name: 'The Revelation', front: 'Assets/The Revelation.png' },
            { id: 'choice', name: 'The Choice', front: 'Assets/The Choice.png' },
            { id: 'sacrifice', name: 'The Sacrifice', front: 'Assets/The Sacrifice.png' }
        ],
        worlds: [
            { id: 'court', name: 'The Court', front: 'Assets/The Court.png' },
            { id: 'case', name: 'The Case', front: 'Assets/The Case.png' },
            { id: 'dystopia', name: 'The Dystopia', front: 'Assets/The Dystopia.png' },
            { id: 'planet', name: 'The Planet', front: 'Assets/The Planet.png' },
            { id: 'realm', name: 'The Realm', front: 'Assets/The Realm.png' }
        ]
    };

    const DECKS = {
        characters: {
            back: 'Assets/IMG_1963.PNG',
            seed: { title: 'Choose a Character', position: 'Character' },
            mirror: { title: 'The Hidden One', whisper: 'Who or what is hiding in your work?', position: 'The Hidden One' }
        },
        events: {
            back: 'Assets/IMG_1965.PNG',
            seed: { title: 'Choose an Event', position: 'Event' },
            mirror: { title: 'The Turning', whisper: 'What is the work afraid to let happen?', position: 'The Turning' }
        },
        worlds: {
            back: 'Assets/IMG_1964.PNG',
            seed: { title: 'Choose a World', position: 'World' },
            mirror: { title: 'The Ground', whisper: 'Where does the work’s truth live?', position: 'The Ground' }
        }
    };

    const ORDER = ['characters', 'events', 'worlds'];

    function find(id) {
        for (const deck of ORDER) {
            const card = CARDS[deck].find(c => c.id === id);
            if (card) return { ...card, deck, back: DECKS[deck].back };
        }
        return null;
    }

    function all() {
        return ORDER.flatMap(deck => CARDS[deck].map(c => ({ ...c, deck, back: DECKS[deck].back })));
    }

    FW.cards = { CARDS, DECKS, ORDER, find, all };
})();
