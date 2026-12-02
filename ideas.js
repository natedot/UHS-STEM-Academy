// Experiment Ideas page (ideas.html). The ideas themselves live in ideas-data.js; when and where each
// one was run comes live from the sheet's Archive tab (archive-data.js).

const SUBJECTS = {
    chemistry: 'Chemistry',
    physics: 'Physics',
    biology: 'Biology',
    engineering: 'Engineering',
    other: 'Other'
};

// Button text for each kind of link
const LINK_TYPES = {
    video: ['▶', 'Video'],
    instructions: ['📄', 'Instructions'],
    pdf: ['📄', 'PDF'],
    product: ['🛒', 'Product'],
    doc: ['📝', 'Doc'],
    picture: ['🖼', 'Picture'],
    canvas: ['', 'Canvas page']
};

// Each filter row: which idea field it checks, and its chips (value '' = "All")
const ALL_FILTERS = [
    { key: 'subject', label: 'Subject', options: [['', 'All'], ...Object.entries(SUBJECTS)] },
    { key: 'grade', label: 'Grade', options: [['', 'All'], ['K-2', 'K-2'], ['3-5', '3-5'], ['unset', 'Not set yet']] },
    { key: 'time', label: 'Time', options: [['', 'Any'], ['10', '10 min'], ['20', '20 min'], ['30+', '30+ min'], ['unset', 'Not set yet']] },
    { key: 'ran', label: 'Run', options: [['', 'All'], ['yes', 'Done in a session'], ['no', 'Not done yet']] },
    { key: 'category', label: 'Source', options: [['', 'All'], ...Object.entries(IDEA_CATEGORIES)] }
];
let FILTERS = [];
let archiveLoaded = false;

// Every time and place an idea was run: its own `done` list plus whatever the Archive tab adds
IDEAS.forEach(idea => { idea.runs = (idea.done || []).slice(); });
function updateRan() {
    IDEAS.forEach(idea => { idea.ran = idea.runs.length ? 'yes' : 'no'; });
}
updateRan();

function doneText(idea) {
    return idea.runs.slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .map(({ date, school }) => date ? `${school} (${formatDate(date)})` : school).join(', ');
}

const active = { subject: '', grade: '', time: '', ran: '', category: '' };
const searchBox = document.getElementById('ideaSearch');

function matches(idea) {
    for (const { key } of FILTERS) {
        const want = active[key];
        if (!want) continue;
        const value = idea[key];
        if (want === 'unset') { if (value) return false; continue; }
        // "K-5" ideas work for both grade bands
        if (key === 'grade' && value === 'K-5') continue;
        if (value !== want) return false;
    }
    const q = searchBox.value.trim().toLowerCase();
    if (!q) return true;
    return [idea.name, (idea.aka || []).join(' '), idea.desc, idea.materials, idea.notes, idea.where, doneText(idea)]
        .join(' ').toLowerCase().includes(q);
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function card(idea) {
    const article = el('article', `idea-card subject-${idea.subject}`);
    article.id = ideaSlug(idea.name);

    const tags = el('div', 'idea-tags');
    tags.append(
        el('span', `tag tag-subject subject-${idea.subject}`, SUBJECTS[idea.subject]),
        el('span', 'tag' + (idea.grade ? '' : ' tag-unset'), idea.grade ? `Grade ${idea.grade}` : 'Grade ?'),
        el('span', 'tag' + (idea.time ? '' : ' tag-unset'), idea.time ? `${idea.time} min` : 'Time ?')
    );
    if (idea.runs.length) tags.append(el('span', 'tag tag-done', `✓ Done ${idea.runs.length}×`));

    const body = [tags, el('h3', '', idea.name)];
    body.push(el('p', 'idea-desc' + (idea.desc ? '' : ' idea-missing'), idea.desc || 'No description yet; check the link.'));

    const details = el('dl', 'idea-details');
    [['Materials', idea.materials], ['Where', idea.where], ['Done at', doneText(idea)], ['Notes', idea.notes]].forEach(([label, value]) => {
        if (!value) return;
        details.append(el('dt', '', label), el('dd', '', value));
    });
    if (details.children.length) body.push(details);

    const footer = el('div', 'idea-footer');
    const linkBox = el('div', 'idea-links');
    (idea.links || []).forEach(({ type, url, label }) => {
        const [icon, name] = LINK_TYPES[type] || ['', 'Link'];
        const link = el('a', 'idea-link' + (type === 'canvas' ? ' idea-link-quiet' : ''), `${icon} ${label || name} ↗`.trim());
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        linkBox.append(link);
    });
    footer.append(linkBox, el('span', 'idea-source', IDEA_CATEGORIES[idea.category]));
    body.push(footer);

    article.append(...body);
    return article;
}

function render() {
    const shown = IDEAS.filter(matches);
    const list = document.getElementById('ideaList');
    list.replaceChildren(...shown.map(card));
    document.getElementById('ideaCount').textContent = `Showing ${shown.length} of ${IDEAS.length} ideas`;
    document.getElementById('ideaEmpty').hidden = shown.length > 0;
    document.querySelectorAll('.chip[data-key]').forEach(chip => {
        chip.setAttribute('aria-pressed', active[chip.dataset.key] === chip.dataset.value);
    });
}

// Build the filter chip rows. Chips that can't narrow anything are left out:
// "Not set yet" once every idea has that field, and the Run row until the archive has loaded.
const filterBox = document.getElementById('ideaFilters');
function buildFilters() {
    FILTERS = ALL_FILTERS
        .filter(f => f.key !== 'ran' || archiveLoaded)
        .map(f => ({ ...f, options: IDEAS.every(idea => idea[f.key]) ? f.options.filter(([v]) => v !== 'unset') : f.options }));
    filterBox.replaceChildren();
    FILTERS.forEach(({ key, label, options }) => {
        const row = el('div', 'filter-row');
        row.setAttribute('role', 'group');
        row.setAttribute('aria-label', label);
        row.append(el('span', 'filter-label', label));
        const chips = el('div', 'filter-chips');
        options.forEach(([value, text]) => {
            const chip = el('button', 'chip' + (key === 'subject' && value ? ` subject-${value}` : ''), text);
            chip.type = 'button';
            chip.dataset.key = key;
            chip.dataset.value = value;
            chip.addEventListener('click', () => { active[key] = value; render(); });
            chips.append(chip);
        });
        row.append(chips);
        filterBox.append(row);
    });
}
buildFilters();

searchBox.addEventListener('input', render);
document.getElementById('clearFilters').addEventListener('click', () => {
    Object.keys(active).forEach(k => { active[k] = ''; });
    searchBox.value = '';
    render();
});

// Ice breakers, slide templates and the avoid list
function fillExtra(id, items, emptyText) {
    const box = document.getElementById(id);
    if (!items.length) { box.append(el('p', 'idea-missing', emptyText)); return; }
    const list = el('ul');
    items.forEach(item => {
        const li = el('li');
        li.append(el('b', '', item.name));
        if (item.desc) li.append(' — ' + item.desc);
        if (item.link) {
            const a = el('a', '', ' Open ↗');
            a.href = item.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
            li.append(a);
        }
        list.append(li);
    });
    box.append(list);
}
fillExtra('iceBreakers', ICE_BREAKERS, 'None added yet. Add them to ICE_BREAKERS in ideas-data.js.');
fillExtra('slideTemplates', SLIDE_TEMPLATES, 'None added yet. Add them to SLIDE_TEMPLATES in ideas-data.js.');
document.getElementById('avoidList').append(...AVOID.map(name => el('li', '', name)));

render();

// Opening ideas.html#some-idea (e.g. from the Session Archive) scrolls to that card and highlights it
function showLinkedCard() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target || !target.classList.contains('idea-card')) return false;
    target.classList.add('idea-card-linked');
    target.scrollIntoView({ block: 'center' });
    return true;
}
let linkedShown = showLinkedCard();

// Pull in the session archive: add its runs to the matching cards, and make a card for any experiment
// that isn't in ideas-data.js yet (grouped by name, with the materials from its most recent run).
const archiveStatus = document.getElementById('archiveStatus');
archiveStatus.textContent = 'Loading when and where each idea was run…';
loadArchive().then(data => {
    const extra = new Map();
    archiveVisits(data).forEach(visit => visit.experiments.forEach(exp => {
        let idea = exp.idea;
        if (!idea) {
            const key = nameKey(exp.name);
            idea = extra.get(key);
            if (!idea) {
                idea = {
                    name: exp.name.trim(), subject: 'other', grade: '', time: '', category: 'sessions',
                    desc: '', materials: '', materialsDate: '', where: '', links: [], runs: [],
                    notes: 'Added automatically from the session archive. Add it to ideas-data.js to fill in the details.'
                };
                extra.set(key, idea);
            }
            if (visit.date >= idea.materialsDate) {
                idea.materialsDate = visit.date;
                idea.materials = exp.materials.map(([item, qty]) => qty ? `${item} (${qty})` : item).join(', ');
            }
        }
        if (!idea.runs.some(r => r.school === visit.school && r.date === visit.date)) {
            idea.runs.push({ date: visit.date, school: visit.school });
        }
    }));
    IDEAS.push(...extra.values());
    archiveLoaded = true;
    updateRan();
    buildFilters();
    render();
    archiveStatus.textContent = '';
    if (!linkedShown) linkedShown = showLinkedCard();
}).catch(() => {
    archiveStatus.textContent = 'Couldn’t load the session archive right now, so “Done at” dates may be missing.';
});
