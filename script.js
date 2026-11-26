const wordSets = {
    easy: [
        [['CAT', 'A small pet that purrs.'], ['SUN', 'The star at the center of our solar system.'], ['CLOUD', 'A white or gray shape floating in the sky.'], ['BREAD', 'A baked food made from flour and water.'], ['TRAIN', 'A long vehicle that runs on rails.'],
        ['POCKET', 'A small sewn pouch in a piece of clothing.'], ['SILENCE', 'A state with little or no sound.'], ['PATTERN', 'A repeated decorative design.'], ['JOURNEY', 'A trip from one place to another.'], ['DAYLIGHT', 'The natural light of daytime.'],
        ['CURIOUS', 'Eager to know or learn something.'], ['FRAGILE', 'Easily broken or damaged.'], ['COMPASS', 'A tool that points north and helps you navigate.'], ['DISCOVER', 'To find something for the first time.'], ['FOUNTAIN', 'A structure that sends water up into the air.'],
        ['GENEROSITY', 'The quality of freely giving or sharing.'], ['KNOWLEDGE', 'Information and understanding gained through learning.'], ['CELEBRATE', 'To mark a happy or important occasion.'], ['PERSEVERE', 'To keep going despite difficulty.'], ['IMAGINATION', 'The ability to form ideas in your mind.']],
        [['Warm-up', 'Finding rhythm', 'Tricky', 'Brain stretch']]
    ],
    medium: [
        [['ANCHOR', 'A heavy device that keeps a boat in place.'], ['GLIMMER', 'A faint or brief flash of light.'], ['HORIZON', 'The distant line where earth and sky seem to meet.'], ['MOSAIC', 'A picture made from small pieces of colored material.'], ['RHYTHM', 'A regular pattern of beats or movement.'],
        ['ECLIPSE', 'An event where one celestial body blocks another.'], ['RESILIENT', 'Able to recover quickly after difficulty.'], ['AMBIGUOUS', 'Having more than one possible meaning.'], ['LABYRINTH', 'A complicated network of paths or passages.'], ['CONSCIOUS', 'Aware of your surroundings and thoughts.'],
        ['QUARANTINE', 'A period of isolation to prevent disease spreading.'], ['PHENOMENON', 'An observable event or occurrence.'], ['METICULOUS', 'Showing great attention to detail.'], ['ARCHIPELAGO', 'A group or chain of islands.'], ['EQUILIBRIUM', 'A state of balance between opposing forces.'],
        ['SERENDIPITY', 'Finding something good without looking for it.'], ['PERSPICACIOUS', 'Quick to notice and understand things.'], ['INEVITABLE', 'Certain to happen; impossible to avoid.'], ['CIRCUMSTANCE', 'A fact or condition connected to an event.'], ['PERSEVERANCE', 'Steady effort despite obstacles or delay.']],
        [['Getting started', 'Picking up pace', 'Tough', 'Brain stretch']]
    ],
    hard: [
        [['ABSTRUSE', 'Difficult to understand; obscure.'], ['INCHOATE', 'Only just beginning and not fully formed.'], ['LACONIC', 'Using very few words.'], ['ESOTERIC', 'Understood by only a small, specialized group.'], ['EPHEMERAL', 'Lasting for a very short time.'],
        ['PERNICIOUS', 'Having a harmful effect, often gradually.'], ['OBDURATE', 'Stubbornly refusing to change an opinion.'], ['UBIQUITOUS', 'Seeming to be present everywhere.'], ['INELUCTABLE', 'Impossible to avoid or escape.'], ['INTRANSIGENT', 'Unwilling to compromise or change a view.'],
        ['PUSILLANIMOUS', 'Showing a lack of courage; timid.'], ['CONTUMACIOUS', 'Stubbornly disobedient to authority.'], ['SESQUIPEDALIAN', 'Characterized by the use of long words.'], ['QUOTIDIAN', 'Happening every day; ordinary.'], ['PULCHRITUDE', 'Physical beauty.'],
        ['FLOCCINAUCINIHILIPILIFICATION', 'The act of judging something to be worthless.'], ['AUTOCHTHONOUS', 'Native to the place where it is found.'], ['ELEEMOSYNARY', 'Relating to charity or charitable donations.'], ['RECRUDESCENCE', 'The return of something after a period of quiet.'], ['INCOMPREHENSIBILITY', 'The quality of being impossible or very hard to understand.']],
        [['Hard', 'Expert', 'Severe', 'Extreme']]
    ]
};

const stages = Object.fromEntries(Object.entries(wordSets).map(([level, [, labels]]) => [level, labels[0]]));
const levelIntro = {
    easy: 'Easy words. Let\'s warm up!',
    medium: 'Medium words. Getting trickier!',
    hard: 'Hard words. Big brain time!'
};
const cheers = ['Yes! +10 points.', 'Nailed it! +10.', 'You got it! +10.', 'Brainy! +10 points.', 'Spot on! +10.'];
const nudges = ['Hmm, not that one. Try again!', 'Nope! Read the clue once more.', 'So close... or not? Try again!'];
const confettiColors = ['#ffd23f', '#3bb273', '#4ea8de', '#ff7aa2', '#ffffff'];

const state = { level: 'easy', score: 0, decks: {}, indexes: { easy: 0, medium: 0, hard: 0 }, hintOrder: [], revealed: [] };
const $ = (selector) => document.querySelector(selector);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shuffled(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
}

// 20 words per level, shuffled within each group of 5 so it still gets harder as you go
function newDeck(level) {
    const words = wordSets[level][0];
    return Array.from({ length: 4 }, (_, band) => shuffled(words.slice(band * 5, band * 5 + 5))).flat();
}

function currentWord() {
    if (!state.decks[state.level]) state.decks[state.level] = newDeck(state.level);
    return state.decks[state.level][state.indexes[state.level]];
}

/* ---------- Inky the bookworm ---------- */
let moodTimer;
function setMood(mood, keep = false) {
    const worm = $('#worm');
    clearTimeout(moodTimer);
    worm.classList.remove('happy', 'sad', 'think');
    void worm.getBoundingClientRect(); // restart the animation if the same mood repeats
    if (mood) worm.classList.add(mood);
    if (mood && !keep) moodTimer = setTimeout(() => worm.classList.remove(mood), 1600);
}

function say(text, tone = '') {
    const bubble = $('#feedback');
    bubble.textContent = text;
    bubble.className = `bubble ${tone}`.trim();
}

function confetti(count = 26) {
    if (reduceMotion) return;
    const card = $('#card');
    for (let i = 0; i < count; i++) {
        const bit = document.createElement('span');
        bit.className = 'confetti';
        bit.style.background = pick(confettiColors);
        bit.style.setProperty('--x', `${Math.round((Math.random() - .5) * 520)}px`);
        bit.style.setProperty('--y', `${Math.round(-60 - Math.random() * 200)}px`);
        bit.style.setProperty('--r', `${Math.round(Math.random() * 720 - 360)}deg`);
        bit.style.animationDelay = `${Math.random() * .12}s`;
        card.appendChild(bit);
        setTimeout(() => bit.remove(), 1400);
    }
}

function bumpScore() {
    const badge = $('.score-badge');
    $('#score').textContent = state.score;
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
}

/* ---------- drawing the puzzle ---------- */
function drawTiles() {
    const word = currentWord();
    const tiles = $('#tiles');
    tiles.innerHTML = '';
    if (!word) return;
    const typed = $('#answer').value.toUpperCase().replace(/[^A-Z]/g, '');
    tiles.classList.toggle('long', word[0].length > 12);
    [...word[0]].forEach((letter, i) => {
        const tile = document.createElement('span');
        tile.className = 'tile';
        if (typed[i]) {
            tile.textContent = typed[i];
            tile.classList.add('filled');
        } else if (state.revealed.includes(i)) {
            tile.textContent = letter;
            tile.classList.add('hinted');
        }
        tiles.appendChild(tile);
    });
}

function drawStars(index) {
    $('#stars').innerHTML = Array.from({ length: 20 }, (_, i) =>
        `<li class="${i < index ? 'done' : i === index ? 'now' : ''}"></li>`).join('');
}

function render() {
    const index = state.indexes[state.level];
    const word = currentWord();
    $('#score').textContent = state.score;
    $('#round').textContent = Math.min(index + 1, 20);
    $('#stage').textContent = word ? stages[state.level][Math.min(Math.floor(index / 5), 3)] : 'Done!';
    drawStars(index);
    $('#answer').value = '';
    $('#answer').disabled = !word;
    $('#hint').disabled = !word || state.score < 5 || state.revealed.length >= (word ? word[0].length : 0);
    $('#submit').textContent = word ? 'Check' : 'Play a new set';
    if (word) {
        $('#clue').textContent = word[1];
        $('#word-length').textContent = `${word[0].length} letters`;
    } else {
        $('#clue').textContent = 'That\'s all 20 words in this level!';
        $('#word-length').textContent = 'Set complete';
    }
    drawTiles();
}

function resetWordState() {
    state.hintOrder = [];
    state.revealed = [];
}

/* ---------- events ---------- */
document.querySelectorAll('.tab').forEach((button) => button.addEventListener('click', () => {
    state.level = button.dataset.level;
    document.querySelectorAll('.tab').forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', String(active));
    });
    resetWordState();
    render();
    say(levelIntro[state.level]);
    setMood(null);
}));

$('#answer').addEventListener('input', () => {
    $('#card').classList.remove('wrong');
    drawTiles();
});

$('#answer-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const word = currentWord();
    if (!word) {
        state.decks[state.level] = newDeck(state.level);
        state.indexes[state.level] = 0;
        resetWordState();
        render();
        say('A fresh set, all shuffled. Go!');
        return;
    }
    const answer = word[0];
    const guess = $('#answer').value.toUpperCase().replace(/[^A-Z]/g, '');
    const card = $('#card');
    if (guess === answer) {
        card.classList.remove('wrong');
        state.score += 10;
        state.indexes[state.level]++;
        resetWordState();
        render();
        bumpScore();
        confetti();
        setMood('happy');
        if (!currentWord()) {
            confetti(60);
            say(`You finished all 20! You have ${state.score} points. Want a fresh set?`, 'good');
        } else {
            say(pick(cheers), 'good');
        }
        $('#answer').focus();
    } else {
        card.classList.remove('wrong');
        void card.offsetWidth;
        card.classList.add('wrong');
        setMood('sad');
        say(guess.length && guess.length !== answer.length
            ? `That's ${guess.length} letter${guess.length === 1 ? '' : 's'}. I need ${answer.length}.`
            : pick(nudges), 'bad');
    }
});

$('#hint').addEventListener('click', () => {
    const word = currentWord();
    if (!word || state.score < 5) return;
    if (!state.hintOrder.length) state.hintOrder = shuffled([...word[0]].map((_, index) => index));
    const position = state.hintOrder[state.revealed.length];
    state.revealed.push(position);
    state.score -= 5;
    bumpScore();
    setMood('think');
    say(`Psst... letter ${position + 1} is "${word[0][position]}".`, 'tip');
    $('#hint').disabled = state.score < 5 || state.revealed.length >= word[0].length;
    drawTiles();
    $('#answer').focus();
});

render();
