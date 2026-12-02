// Experiment Ideas page (ideas.html). The ideas themselves live in ideas-data.js.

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
const FILTERS = [
    { key: 'subject', label: 'Subject', options: [['', 'All'], ...Object.entries(SUBJECTS)] },
    { key: 'grade', label: 'Grade', options: [['', 'All'], ['K-2', 'K-2'], ['3-5', '3-5'], ['unset', 'Not set yet']] },
    { key: 'time', label: 'Time', options: [['', 'Any'], ['10', '10 min'], ['20', '20 min'], ['30+', '30+ min'], ['unset', 'Not set yet']] },
    { key: 'category', label: 'Source', options: [['', 'All'], ...Object.entries(IDEA_CATEGORIES)] }
];

// Hide the "Not set yet" chip when every idea already has that field filled in
FILTERS.forEach(f => {
    if (IDEAS.every(idea => idea[f.key])) f.options = f.options.filter(([value]) => value !== 'unset');
});

// '2026-11-18' -> 'Nov 18, 2026'; '2026-11' -> 'Nov 2026'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function formatDate(date) {
    const [y, m, d] = date.split('-');
    return d ? `${MONTHS[m - 1]} ${Number(d)}, ${y}` : `${MONTHS[m - 1]} ${y}`;
}
function doneText(idea) {
    return (idea.done || [])
        .slice().sort((a, b) => a.date.localeCompare(b.date))
        .map(({ date, school }) => `${school} (${formatDate(date)})`).join(', ');
}

const active = { subject: '', grade: '', time: '', category: '' };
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
    return [idea.name, idea.desc, idea.materials, idea.notes, idea.where, doneText(idea)].join(' ').toLowerCase().includes(q);
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function card(idea) {
    const article = el('article', `idea-card subject-${idea.subject}`);

    const tags = el('div', 'idea-tags');
    tags.append(
        el('span', `tag tag-subject subject-${idea.subject}`, SUBJECTS[idea.subject]),
        el('span', 'tag' + (idea.grade ? '' : ' tag-unset'), idea.grade ? `Grade ${idea.grade}` : 'Grade ?'),
        el('span', 'tag' + (idea.time ? '' : ' tag-unset'), idea.time ? `${idea.time} min` : 'Time ?')
    );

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

// Build the filter chip rows
const filterBox = document.getElementById('ideaFilters');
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
