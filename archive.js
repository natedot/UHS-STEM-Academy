// Session Archive page (archive.html). Reads the sheet's Archive tab through archive-data.js and shows
// each session, newest first: every school, what they ran, and the materials for each experiment.

const $ = id => document.getElementById(id);
const statusLine = $('archiveStatus');
const searchBox = $('archiveSearch');
let visits = [];
let sessions = [];
let activeSchool = '';

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function visitMatches(visit) {
    if (activeSchool && visit.school !== activeSchool) return false;
    const q = searchBox.value.trim().toLowerCase();
    if (!q) return true;
    return [visit.school, visit.sessionLabel, ...visit.experiments.map(e => e.name + ' ' + e.materials.flat().join(' '))]
        .join(' ').toLowerCase().includes(q);
}

function experimentRow(exp) {
    const box = el('details', 'archive-exp');
    const summary = el('summary');
    summary.append(el('span', 'archive-exp-name', exp.name));
    if (exp.materials.length) summary.append(el('span', 'archive-exp-count', `${exp.materials.length} material${exp.materials.length === 1 ? '' : 's'}`));
    box.append(summary);

    if (exp.materials.length) {
        const list = el('ul', 'archive-materials');
        exp.materials.forEach(([item, qty, notes]) => {
            const li = el('li');
            li.append(el('span', '', item));
            if (qty) li.append(el('span', 'archive-qty', qty));
            if (notes) li.append(el('span', 'archive-note', notes));
            list.append(li);
        });
        box.append(list);
    } else {
        box.append(el('p', 'idea-missing', 'No materials were listed.'));
    }
    if (exp.idea) {
        const link = el('a', 'idea-link idea-link-quiet', 'Open idea card →');
        link.href = 'ideas.html#' + ideaSlug(exp.idea.name);
        box.append(link);
    }
    return box;
}

function visitCard(visit) {
    const card = el('article', 'archive-card');
    const head = el('div', 'archive-card-head');
    head.append(el('h3', '', visit.school));
    const meta = [visit.date && visit.date.length > 7 ? formatDate(visit.date) : '', visit.attended ? `${visit.attended} leaders` : '']
        .filter(Boolean).join(' · ');
    if (meta) head.append(el('span', 'archive-meta', meta));
    card.append(head);

    if (visit.experiments.length) visit.experiments.forEach(exp => card.append(experimentRow(exp)));
    else card.append(el('p', 'idea-missing', 'No experiments were recorded for this session.'));
    return card;
}

function render() {
    const list = $('archiveList');
    list.replaceChildren();
    let shown = 0;
    sessions.forEach(session => {
        const matching = session.visits.filter(visitMatches);
        if (!matching.length) return;
        shown += matching.length;
        const section = el('section', 'archive-session');
        const heading = el('h2', '', session.title);
        heading.append(el('span', 'archive-session-count', `${matching.length} school${matching.length === 1 ? '' : 's'}`));
        const grid = el('div', 'archive-grid');
        grid.append(...matching.map(visitCard));
        section.append(heading, grid);
        list.append(section);
    });
    statusLine.textContent = shown ? '' : 'Nothing in the archive matches that.';
    document.querySelectorAll('#schoolChips .chip').forEach(chip => chip.setAttribute('aria-pressed', chip.dataset.value === activeSchool));
}

function stat(value, label) {
    const box = el('div', 'archive-stat');
    box.append(el('b', '', String(value)), el('span', '', label));
    return box;
}

loadArchive().then(data => {
    visits = archiveVisits(data);
    if (!visits.length) { statusLine.textContent = 'Nothing has been archived yet.'; return; }

    // Newest session first (the sheet adds each new session at the bottom)
    // (two archive runs with the same month name are shown together)
    const byTitle = new Map();
    visits.forEach(v => {
        const s = data.sessions[v.sessionIndex];
        const title = s.date && s.date.length === 7 ? formatDate(s.date, true) : s.label;
        if (!byTitle.has(title)) byTitle.set(title, { title, visits: [] });
        byTitle.get(title).visits.push(v);
    });
    sessions = [...byTitle.values()].reverse();

    const experimentsRun = visits.reduce((n, v) => n + v.experiments.length, 0);
    const different = new Set(visits.flatMap(v => v.experiments.map(e => e.idea ? e.idea.name : nameKey(e.name)))).size;
    const kids = visits.reduce((n, v) => n + (v.attended || 0), 0);
    $('archiveStats').append(
        stat(sessions.length, sessions.length === 1 ? 'session' : 'sessions'),
        stat(visits.length, 'school visits'),
        stat(experimentsRun, 'experiments run'),
        stat(different, 'different experiments'),
        ...(kids ? [stat(kids, 'leaders & volunteers')] : [])
    );
    $('archiveStats').hidden = false;

    const chips = $('schoolChips');
    [['', 'All'], ...[...new Set(visits.map(v => v.school))].sort().map(s => [s, s])].forEach(([value, text]) => {
        const chip = el('button', 'chip', text);
        chip.type = 'button';
        chip.dataset.value = value;
        chip.addEventListener('click', () => { activeSchool = value; render(); });
        chips.append(chip);
    });
    $('archiveTools').hidden = false;
    searchBox.addEventListener('input', render);
    render();
}).catch(() => {
    statusLine.textContent = 'Couldn’t reach the inventory sheet right now. Please try again in a minute.';
});
