// FATEWEAVER — THE MIRROR
// What each card says to a maker about their work, and about them inside it.
// upright: the card's message. shadow: when the card comes reversed, it speaks
// to the maker's resistance. questions: three to sit with. daily: the card's
// one-line counsel when it is drawn as Today's Card.

const MIRROR = {
    // ── THE HIDDEN ONE (character deck): who or what is hiding in your work ──
    'unreliable-narrator': {
        upright: "Something in the work is telling the story wrong on purpose. Not every lie is a flaw; some are the only door the truth will use. Notice which voice in you insists on the tidy version, and let the other one speak.",
        shadow: "You have been narrating your own process unreliably. “I'm not ready.” “It isn't good.” “Later.” These are not facts. They are a frightened storyteller guarding the door.",
        questions: [
            "Whose version of this work have you been telling, and who in you would tell it differently?",
            "What part of the work are you pretending not to know yet?",
            "If no one could ever check your sources, what would you dare to make?"
        ],
        daily: "Today, doubt the voice that is most certain."
    },
    'false-prophet': {
        upright: "The work keeps making a promise it cannot keep: a borrowed vision, a voice that sounds like someone you admire. Honour the influence, then let it fall away. The true prophecy is the one only you can speak.",
        shadow: "The false prophet is a rule you were handed: write every day, it must sell, real artists suffer, finish before you share. Not every gospel about making was meant for you.",
        questions: [
            "Whose voice do you hear when you judge your own work?",
            "Which rule about how to create are you obeying without ever having chosen it?",
            "What would the work become if it stopped trying to impress?"
        ],
        daily: "Today, unlearn one rule you never agreed to."
    },
    'tragic-hero': {
        upright: "The thing you love most about this work may be the thing that breaks it, and that is not a reason to stop. Your fatal flaw is also your signature. Let it be seen.",
        shadow: "You are carrying the work like a cross, as though it only counts if it costs you everything. Suffering is not the same as depth. You are allowed to make this with joy.",
        questions: [
            "What strength of yours is quietly sabotaging the work?",
            "What are you willing to lose for this piece, and what are you not?",
            "Where have you mistaken struggle for seriousness?"
        ],
        daily: "Today, let one thing be easy."
    },
    'shadow-self': {
        upright: "Part of the work wants to be ugly, strange, too much. Let it. The piece you keep sanding smooth is hiding its teeth, and its teeth are how it reaches someone's heart.",
        shadow: "What you refuse to put into the work is shaping it anyway. The anger, the longing, the embarrassing tenderness: kept out, they leak in as stiffness. Invite them in by name.",
        questions: [
            "What feeling have you not allowed into this work?",
            "What would you make if no one you know would ever see it?",
            "Which part of you does this work frighten?"
        ],
        daily: "Today, make one thing you would never show anyone."
    },
    'outlier': {
        upright: "The work does not fit, and that is its gift. Stop measuring it against the shelf, the feed, the genre. It is asking to be the strange thing it is, fully.",
        shadow: "You have been filing off the edges so the work can belong. Belonging that costs the work its true shape is a quiet exile of its own.",
        questions: [
            "Where have you been making the work smaller so it fits?",
            "What is the strangest true thing about this work, and how could it be stranger?",
            "Who is the one person this work is truly for?"
        ],
        daily: "Today, follow the idea that doesn't fit."
    },

    // ── THE TURNING (event deck): what the work is afraid to let happen ──
    'bargain': {
        upright: "Every finished work is a bargain: you trade the perfect version in your head for a real one in the world. The vision will lose something on the way down. Make the trade anyway. Only what is real can be loved.",
        shadow: "You have struck a quiet deal with fear: I'll begin when I'm ready, when I'm better, when there's time. That bargain has been collecting interest. Renegotiate today.",
        questions: [
            "What are you trading away for the feeling of safety?",
            "What would you accept losing from the vision to gain a finished work?",
            "What deal did you make with fear, and when does it come due?"
        ],
        daily: "Today, trade perfect for possible."
    },
    'betrayal': {
        upright: "The work may need to betray your plan. The outline, the sketch, the chord chart were scaffolding, not vows. When the work turns against your intentions, follow it. That is where it comes alive.",
        shadow: "You have been betraying the work quietly, abandoning it each time it showed you something hard. Return to it, and say: I'm still here.",
        questions: [
            "Which plan for this work no longer serves it?",
            "Where have you walked away from the work when it became difficult?",
            "What would it mean to be loyal to the work rather than to your idea of it?"
        ],
        daily: "Today, let the work surprise you."
    },
    'revelation': {
        upright: "Something you have been circling is ready to be seen. You already know what this work is about, beneath what you tell people it's about. Say it plainly, once, just to yourself.",
        shadow: "You are waiting for the revelation before you begin. But clarity is not a doorway; it is a destination. Understanding arrives through the making, not before it.",
        questions: [
            "What is this work actually about, beneath what you say it's about?",
            "What truth have you been circling without landing?",
            "What would you discover if you began before you understood?"
        ],
        daily: "Today, say the true thing out loud."
    },
    'choice': {
        upright: "There are two works here, and you cannot make both at once. Choosing is a small grief, but the unchosen path is not lost. It becomes the soil for the one you walk.",
        shadow: "Not choosing has become its own choice. Keeping every door open has kept you standing in the hallway. Pick one door, even the wrong one. Movement teaches.",
        questions: [
            "What are the two works hiding inside this one?",
            "What decision have you been postponing, and what has it cost?",
            "If you had to choose in the next minute, which way would your body lean?"
        ],
        daily: "Today, close one door so another can open."
    },
    'sacrifice': {
        upright: "To make room for what this work wants to be, something must be released: a darling, a beloved scene, an old way of working, an image of yourself as an artist. What you lay down becomes the ground the work stands on.",
        shadow: "You are sacrificing the wrong things: your rest, your joy, your body, while guarding the precious paragraph, the perfect brushstroke. The work does not want your blood. It wants your honesty.",
        questions: [
            "What does this work need you to let go of?",
            "What have you been sacrificing that the work never asked for?",
            "Which darling are you protecting at the expense of the whole?"
        ],
        daily: "Today, release one thing you've been clinging to."
    },

    // ── THE GROUND (world deck): where the work's truth lives ──
    'court': {
        upright: "The truth of this work lives among other people: in judgment, reputation, the hunger to be seen. You are allowed to want an audience. Name who sits in your imagined court, then decide whose verdict actually matters.",
        shadow: "You are making for a court that will never convene: critics in your head, rivals, a parent, an old teacher. Dismiss them. Court is adjourned.",
        questions: [
            "Who are you making this for, really?",
            "Whose approval are you still waiting for?",
            "What would you make if the verdict were already in your favour?"
        ],
        daily: "Today, make something for an audience of one."
    },
    'case': {
        upright: "The work is a mystery you are investigating, not a statement you are delivering. Gather the clues: images that won't leave you, lines that repeat, colours that return. The answer is in the evidence you have already collected.",
        shadow: "You are interrogating the work instead of listening to it, demanding it explain itself before it is born. Some cases solve themselves only when the detective sits still.",
        questions: [
            "What image or moment keeps returning to you, unbidden?",
            "What clue have you dismissed as unimportant?",
            "What question is this work trying to answer?"
        ],
        daily: "Today, collect one clue without deciding what it means."
    },
    'dystopia': {
        upright: "The work lives somewhere hard, in a world or a self that has gone wrong. Do not flinch from it. The darkness you are willing to render precisely is what lets others feel less alone in theirs.",
        shadow: "The world around you has grown hostile to making: noise, demands, a voice that says this doesn't matter. Build one small sanctuary inside it, an hour, a corner, a ritual. Resistance starts small.",
        questions: [
            "What darkness does this work need you to look at directly?",
            "What in your days is hostile to your making, and what one boundary would help?",
            "What would hope look like inside this work, without denying the dark?"
        ],
        daily: "Today, guard one small hour for the work."
    },
    'planet': {
        upright: "The work is a whole world, vast and strange, and you are its first explorer. You do not need to map all of it before you land. Plant a flag in one valley and begin there.",
        shadow: "The vastness has become isolation. You are alone on this planet with a vision too big to carry. Send a signal: share one fragment with someone you trust.",
        questions: [
            "What is one small valley of this vast work you could explore today?",
            "What will you need to survive the long middle of this work?",
            "Who could you send a signal to?"
        ],
        daily: "Today, explore one small corner of the vast."
    },
    'realm': {
        upright: "This work has its own laws and its own magic, rules only it obeys. Learn them. The work feels false when it breaks its own spell, and true when it keeps it.",
        shadow: "The enchantment has worn thin; the work has become chores, deadlines, a list. Return to the first spell: the image or feeling that made you want to make this at all.",
        questions: [
            "What are the secret rules this work lives by?",
            "What first enchanted you about this work?",
            "Where has the magic gone thin, and what would renew it?"
        ],
        daily: "Today, return to what first enchanted you."
    }
};
