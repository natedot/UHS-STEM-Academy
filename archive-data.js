// =====================================================================================
// SESSION ARCHIVE: shared by archive.html and ideas.html.
//
// Everything here is read live from the Archive tab of the inventory sheet (apps-script/Code.gs →
// getArchive), so nothing needs copying by hand. Each month, run "🛠️ Leaders Hub Admin → Archive &
// Purge Session Data" in the sheet, and both pages pick up the new session.
//
// If an experiment in the archive should count as one of the idea cards but shows up as its own
// "From past sessions" card instead, add the archive's spelling to that idea's `aka` list in ideas-data.js.
// =====================================================================================

// Sheet tab name → the name shown on the website (tabs not listed here are shown as they are)
const SCHOOL_NAMES = {
    'CV': 'Columbia Valley',
    'Har K-2': 'Harmony K-2',
    'Mill Plain k-2': 'Mill Plain K-2',
    'BBC': 'Burnt Bridge Creek',
    'Spanish STEM': 'Spanish STEM'
};

function schoolName(tab) {
    const t = String(tab).trim();
    return SCHOOL_NAMES[t] || t;
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// '2026-11-18' -> 'Nov 18, 2026'; '2026-11' -> 'Nov 2026'; '' -> ''
function formatDate(date, long) {
    if (!date) return '';
    const [y, m, d] = date.split('-');
    const month = long ? MONTH_NAMES[m - 1] : MONTH_NAMES[m - 1].slice(0, 3);
    return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
}

// Loosely compares experiment names: ignores case, emoji, words in brackets, "experiment", plural s,
// and doubled letters (so "Water Baloon Drop" still matches "Water Balloon Drop").
function nameKey(name) {
    return String(name).toLowerCase()
        .replace(/\(.*?\)/g, ' ')
        .replace(/&/g, ' and ')
        .replace(/[^a-z0-9]+/g, ' ')
        .split(' ')
        .filter(w => w && w !== 'experiment' && w !== 'the')
        .map(w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w).replace(/(.)\1+/g, '$1'))
        .join(' ');
}

// Returns the IDEAS entry an archived experiment name belongs to, or null
let ideaIndex = null;
function findIdea(name) {
    if (!ideaIndex) {
        ideaIndex = new Map();
        IDEAS.forEach(idea => [idea.name, ...(idea.aka || [])].forEach(n => ideaIndex.set(nameKey(n), idea)));
    }
    return ideaIndex.get(nameKey(name)) || null;
}

// URL-safe id for an idea card, so other pages can link straight to it (ideas.html#dancing-corn)
function ideaSlug(name) {
    return String(name).toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Fetches the archive once per visit (kept for 10 minutes in this browser tab so moving between pages is instant).
// Reloading the page always fetches it fresh, so a session renamed in the sheet shows up on the next reload.
// Resolves to { sessions: [...] } or rejects if the sheet can't be reached.
const ARCHIVE_STORE_KEY = 'uhs-archive-v1';
let archivePromise = null;
function loadArchive() {
    if (archivePromise) return archivePromise;
    archivePromise = (async () => {
        try {
            const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
            const reloaded = nav && nav.type === 'reload';
            const saved = reloaded ? null : JSON.parse(sessionStorage.getItem(ARCHIVE_STORE_KEY) || 'null');
            if (saved && Date.now() - saved.at < 10 * 60 * 1000) return saved.data;
        } catch (err) { /* private browsing: just fetch */ }
        const response = await fetch(SCRIPT_URL, { method: 'POST', credentials: 'omit', body: JSON.stringify({ action: 'getArchive' }) });
        if (!response.ok) throw new Error('Archive request failed (' + response.status + ')');
        const data = (await response.json()).result;
        if (!data || !Array.isArray(data.sessions)) throw new Error(typeof data === 'string' ? data : 'Unexpected archive data');
        try { sessionStorage.setItem(ARCHIVE_STORE_KEY, JSON.stringify({ at: Date.now(), data })); } catch (err) { /* ignore */ }
        return data;
    })();
    archivePromise.catch(() => { archivePromise = null; });
    return archivePromise;
}

// Flattens the archive into one entry per school visit, in sheet order (oldest first):
// { sessionIndex, date, sessionLabel, school, attended, experiments: [{ name, materials, idea }] }
function archiveVisits(data) {
    const visits = [];
    data.sessions.forEach((session, sessionIndex) => session.schools.forEach(s => visits.push({
        sessionIndex,
        date: s.date || session.date || '',
        sessionLabel: session.label,
        school: schoolName(s.school),
        attended: s.attended,
        experiments: s.experiments.map(e => ({ name: e.name, materials: e.materials, idea: findIdea(e.name) }))
    })));
    return visits;
}
