// FATEWEAVER — THE THRESHOLD
// What kind of maker you are, how the work feels today, and how the oracle
// meets you there. Every "door" is one small act of 10–20 minutes.

const MEDIUMS = {
    writer:   { label: 'Writer',          surface: 'the page' },
    visual:   { label: 'Visual artist',   surface: 'the canvas' },
    musician: { label: 'Musician',        surface: 'the track' },
    film:     { label: 'Filmmaker',       surface: 'the frame' },
    game:     { label: 'Game maker',      surface: 'the build' },
    maker:    { label: 'Another kind of maker', surface: 'the work' }
};

const FEELINGS = {
    stuck: {
        label: 'Stuck',
        whisper: "the door won't open",
        ack: [
            "The door feels locked. It isn't; it's heavy. Heavy doors open with small, steady pressure, not with force.",
            "Being stuck is not emptiness. It is a great deal of something pressing against a narrow opening."
        ],
        doors: {
            writer: "Write the scene you are avoiding, badly, on purpose. Ten minutes. Bad sentences are allowed to be the door.",
            visual: "Make ten thumbnails in ten minutes, each no bigger than a stamp. No erasing.",
            musician: "Set a timer for ten minutes and play only two notes. Find everything those two notes can say.",
            film: "Describe one shot you can see clearly, in a single sentence. Then the shot just before it.",
            game: "Prototype the smallest possible version of the core moment with paper, dice, anything. Ten minutes.",
            maker: "Do the smallest physical act of the work: open the file, lay out the tools, make one mark. You may stop there."
        }
    },
    flooded: {
        label: 'Flooded',
        whisper: 'too much vision, no thread',
        ack: [
            "Too much vision is its own kind of drowning. You don't need to hold the whole ocean, only the next cupful.",
            "The flood means the well is deep. Today the work is not to carry everything, but to choose."
        ],
        doors: {
            writer: "List everything the work could be. Circle the one line that makes your chest tighten. Only that one, today.",
            visual: "Scribble every idea onto a single page. Choose one. Turn the page face down.",
            musician: "Hum every idea into a recording for two minutes. Keep only the first one you find yourself returning to.",
            film: "List every image in your head. Choose the one you'd keep if the rest were lost in a fire.",
            game: "Write every mechanic you want on separate cards. Remove all but three.",
            maker: "Write every idea down until the flood slows. Choose one to hold today; the rest are safe on paper."
        }
    },
    numb: {
        label: 'Numb',
        whisper: 'the spark has gone quiet',
        ack: [
            "The spark has gone quiet. This happens to every maker. It is a season, not a verdict.",
            "Numbness is often exhaustion wearing a mask. The work can wait while you remember how to feel."
        ],
        doors: {
            writer: "For ten minutes, write about anything except the work: the window, your hands, a smell from childhood. Let feeling return sideways.",
            visual: "Draw something you love from life, a cup, a hand, a leaf, slowly and for pleasure only.",
            musician: "Listen to the song that first made you want to make music. Only listen.",
            film: "Go outside and frame three ordinary moments with your hands, like a lens. Notice which one moves you.",
            game: "Play a game you loved as a child for twenty minutes. Notice the moment you feel something.",
            maker: "Spend ten minutes with a work by someone else that once stirred you. Don't analyse it; receive it."
        }
    },
    afraid: {
        label: 'Afraid',
        whisper: "it won't be as good as it is in my head",
        ack: [
            "The vision inside you is perfect because it has never had to survive the light. What you make will be smaller, and more alive. That is the trade every maker makes.",
            "Fear sits closest to the things that matter most. It is not a sign to stop. It is a sign you are near."
        ],
        doors: {
            writer: "Write one page with the stated intention of making it terrible. You have permission to fail on purpose.",
            visual: "Make a piece with your other hand, or on cheap paper you will throw away.",
            musician: "Record one messy take and promise yourself not to listen back today.",
            film: "Shoot thirty seconds of anything on your phone. It is a sketch, not a film.",
            game: "Build something deliberately ugly that works. Beauty comes later.",
            maker: "Make one thing no one will ever see. Its only job is to exist."
        }
    },
    lost: {
        label: 'Lost',
        whisper: "I've forgotten why I started",
        ack: [
            "You have wandered far from why you started. The path back is shorter than it looks. It begins with remembering.",
            "Getting lost inside a long work is part of the journey. The thread is still in your hand."
        ],
        doors: {
            writer: "Write a letter to the work: why you started, what you hoped it would feel like. Send it nowhere.",
            visual: "Find your earliest sketch for this piece and redraw it faithfully, with fresh hands.",
            musician: "Find the first recording or melody that sparked this. Play it once, slowly.",
            film: "Write down the single image that made you want to make this. Pin it where you will see it.",
            game: "Write one sentence: what should a player feel in the best moment of this game?",
            maker: "Answer this on paper: what did I want someone to feel when they meet this work?"
        }
    },
    alive: {
        label: 'Alive',
        whisper: 'I want to go deeper',
        ack: [
            "The work is breathing. Today is for going deeper, not for playing safe.",
            "You are in the current. Trust it, and swim a little further than feels comfortable."
        ],
        doors: {
            writer: "Go deeper, not wider: take the most alive scene and write the moment just underneath it.",
            visual: "Push the strongest element further: more contrast, more scale, more risk.",
            musician: "Take the best four bars and try them in a new key, a new tempo, or with silence.",
            film: "Find the scene that scares you most and storyboard it today.",
            game: "Find the most fun moment and ask what would make it twice as surprising.",
            maker: "Follow the energy: work on whatever feels most dangerous to touch."
        }
    }
};

const CLOSINGS = [
    "The oracle has spoken. The rest is yours to make.",
    "These are not answers. They are lanterns. Walk.",
    "The vision is vast; the next step is small. Take the small one.",
    "Nothing here is a verdict. Everything here is an invitation.",
    "You are not behind. You are exactly at the threshold."
];

// Whispered in the Chamber when no reading is attached.
const WHISPERS = [
    "What do you see, not what does it mean?",
    "What is the next small true thing?",
    "Where is the energy right now?",
    "What would you make if it didn't have to be good?",
    "What does the work want, rather than what you want from it?",
    "Stay with the part that frightens you a little."
];
