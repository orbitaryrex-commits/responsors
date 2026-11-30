const MS_PER_DAY = 24 * 60 * 60 * 1000;
const state = {
user: null, // { name, email, initials }
authMode: 'login', // 'login' (find existing) | 'signup' (create new)
userCredentials: {}, // { [email]: { name, initials, passwordHash, updatedAt } }
role: null, // 'youtuber' | 'company'
youtuberUsername: '',
companyUsername: '',
currentView: 'home', // 'home' | 'role-select' | 'yt-username' | 'yt-wants' | 'co-username' | 'co-window' | 'co-create' | 'co-thanks' | 'marketplace' | 'my-listings' | 'legal'
previousView: 'home',
legalSection: 'terms', // 'terms' | 'privacy'
marketplaceTab: 'offers', // 'offers' | 'wants'
marketplaceCategory: '', // '' = all categories
marketplaceSearch: '', // free-text search within the active tab
revealedContacts: {}, // { id: true }
pendingSubmission: null, // { kind: 'want'|'offer', item: Object, pricing: Object }
totalRevenueCollected: 0,
sales: [],
stats: { plans: { daily: { count: 0, amount: 0 }, weekly: { count: 0, amount: 0 }, monthly: { count: 0, amount: 0 } }, kinds: { want: 0, offer: 0 } },
settings: { storeLogs: true, storePayout: true },
payout: { upi: '', paypal: '', bankHolder: '', bankAccount: '', bankIfsc: '', wallet: '' },
offers: [
{
id: 'offer-1',
ownerEmail: 'partnerships@novatech.io',
availability: 'online', // 'online' | 'offline'
companyUsername: 'NordShield_Team',
category: 'Tech & Software',
companyName: 'NordShield VPN',
userWebsite: 'https://nordshield-security.com',
budgetAmount: '$800 / integration',
product: 'Next-gen encrypted VPN & Password Vault for gamers and remote workers. 60-second mid-roll integration with custom promo code.',
subscribersRequired: '50K+ Subscribers',
videoType: 'Long Video',
businessEmail: 'sponsors@nordshield-security.com',
days: 14,
pricePaid: 65,
createdAt: Date.now() - (1 * MS_PER_DAY),
expiresAt: Date.now() + (13 * MS_PER_DAY)
},
{
id: 'offer-2',
ownerEmail: 'partnerships@novatech.io',
availability: 'online',
companyUsername: 'PixelForgeAI',
category: 'Tech & Software',
companyName: 'PixelForge Studio',
userWebsite: 'https://pixelforge.ai',
budgetAmount: '$300 / Short',
product: 'AI thumbnail & video clip generator built specifically for YouTube creators. Show a quick 30-second before/after demo!',
subscribersRequired: '10K+ Subscribers',
videoType: 'Short',
businessEmail: 'creators@pixelforge.ai',
days: 7,
pricePaid: 35,
createdAt: Date.now() - (0.5 * MS_PER_DAY),
expiresAt: Date.now() + (6.5 * MS_PER_DAY)
},
{
id: 'offer-3',
ownerEmail: 'partnerships@novatech.io',
availability: 'online',
companyUsername: 'AeroBrew_Official',
category: 'Food & Drink',
companyName: 'AeroBrew Cold Coffee',
userWebsite: 'https://aerobrewdrink.com',
budgetAmount: '$1,500 / campaign',
product: 'Zero-sugar functional cold brew cans infused with L-theanine for late-night editing sessions. Product placement + pinned link.',
subscribersRequired: '100K+ Subscribers',
videoType: 'Both (Short & Long)',
businessEmail: 'collabs@aerobrewdrink.com',
days: 30,
pricePaid: 120,
createdAt: Date.now() - (2 * MS_PER_DAY),
expiresAt: Date.now() + (28 * MS_PER_DAY)
}
],
wants: [
{
id: 'want-1',
ownerEmail: 'alex.creator@gmail.com',
availability: 'online', // 'online' | 'offline'
youtuberUsername: 'TechWithKai',
category: 'Tech & Software',
moneyWanted: '$1,200',
channelUrl: 'https://youtube.com/@TechWithKai',
userWebsite: 'https://creatorhub.io/kai',
contactEmail: 'kai.business@creatorhub.io',
negotiable: 'Negotiable',
days: 7,
pricePaid: 25,
createdAt: Date.now() - (1 * MS_PER_DAY),
expiresAt: Date.now() + (6 * MS_PER_DAY)
},
{
id: 'want-2',
ownerEmail: 'alex.creator@gmail.com',
availability: 'online',
youtuberUsername: 'VeloceGaming',
category: 'Gaming',
moneyWanted: '$450',
channelUrl: 'https://youtube.com/@VeloceGaming',
userWebsite: '',
contactEmail: 'deals@velocegaming.gg',
negotiable: 'Fixed Price',
days: 3,
pricePaid: 15,
createdAt: Date.now() - (0.4 * MS_PER_DAY),
expiresAt: Date.now() + (2.6 * MS_PER_DAY)
},
{
id: 'want-3',
ownerEmail: 'alex.creator@gmail.com',
availability: 'online',
youtuberUsername: 'MinimalistMaya',
category: 'Lifestyle',
moneyWanted: '$2,500',
channelUrl: 'https://youtube.com/@MinimalistMaya',
userWebsite: 'https://mayastudio.co',
contactEmail: 'maya@mayastudio.co',
negotiable: 'Negotiable',
days: 30,
pricePaid: 90,
createdAt: Date.now() - (3 * MS_PER_DAY),
expiresAt: Date.now() + (27 * MS_PER_DAY)
}
]
};
const STORAGE_KEY = 'responsors_state_v1';
const PERSISTED_KEYS = ['user', 'role', 'userCredentials', 'youtuberUsername', 'companyUsername',
'revealedContacts', 'totalRevenueCollected', 'sales', 'stats', 'settings', 'payout', 'offers', 'wants'];
function defaultPayout() {
return { upi: '', paypal: '', bankHolder: '', bankAccount: '', bankIfsc: '', wallet: '' };
}
function defaultStats() {
return { plans: { daily: { count: 0, amount: 0 }, weekly: { count: 0, amount: 0 }, monthly: { count: 0, amount: 0 } }, kinds: { want: 0, offer: 0 } };
}
function syncProfile() {
if (!state.user) return;
const cred = state.userCredentials[state.user.email.toLowerCase()];
if (!cred) return;
cred.profile = {
role: state.role,
youtuberUsername: state.youtuberUsername,
companyUsername: state.companyUsername,
revealedContacts: state.revealedContacts
};
}
function restoreProfile(email, cred) {
const p = cred.profile || {};
const mine = (list) => (list || []).filter(i => (i.ownerEmail || '').toLowerCase() === email);
const myWant = mine(state.wants)[0], myOffer = mine(state.offers)[0];
state.youtuberUsername = p.youtuberUsername || (myWant ? myWant.youtuberUsername : '') || '';
state.companyUsername = p.companyUsername || (myOffer ? myOffer.companyUsername : '') || '';
state.role = p.role || (myOffer && !myWant ? 'company' : myWant && !myOffer ? 'youtuber' : null);
state.revealedContacts = p.revealedContacts || {};
}
function saveState() {
if (window.__wiping) return;
syncProfile();
try {
const snapshot = {};
PERSISTED_KEYS.forEach(k => { snapshot[k] = state[k]; });
if (!state.settings.storeLogs) snapshot.sales = [];                 // detailed payment log not written to disk
if (!state.settings.storePayout) snapshot.payout = defaultPayout(); // payout details not written to disk
localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
} catch (e) { /* storage unavailable (private mode / sandbox) */ }
}
function loadState() {
try {
const raw = localStorage.getItem(STORAGE_KEY);
if (!raw) return;
const saved = JSON.parse(raw);
PERSISTED_KEYS.forEach(k => { if (saved[k] !== undefined) state[k] = saved[k]; });
if (!Array.isArray(state.sales)) state.sales = [];
state.payout = Object.assign(defaultPayout(), state.payout || {});
state.settings = Object.assign({ storeLogs: true, storePayout: true }, state.settings || {});
if (!saved.stats) {
state.stats = defaultStats();
state.sales.forEach(x => {
if (!state.stats.plans[x.plan]) return;
state.stats.plans[x.plan].count++; state.stats.plans[x.plan].amount += x.amount || 0;
if (state.stats.kinds[x.kind] !== undefined) state.stats.kinds[x.kind]++;
});
}
state.wants = getActiveItems(state.wants || []);
state.offers = getActiveItems(state.offers || []);
} catch (e) { /* corrupt or unavailable storage: keep seed data */ }
}
const OWNER_EMAILS = ['orbitaryrex@gmail.com'];
function isOwner() {
return !!(state.user && OWNER_EMAILS.includes(state.user.email.toLowerCase()));
}
function calculatePricing(days, type = 'company') {
const validDays = Math.max(1, Math.min(365, parseInt(days) || 1));
const dailyRate = type === 'company' ? 6 : 5;
const weeklyRate = type === 'company' ? 35 : 25;
const monthlyRate = type === 'company' ? 120 : 90;
const subMonthCost = (d) => {
const weeks = Math.floor(d / 7);
const rem = d % 7;
const remCost = Math.min(rem * dailyRate, rem > 0 ? weeklyRate : 0);
return Math.min((weeks * weeklyRate) + remCost, d > 0 ? monthlyRate : 0);
};
const months = Math.floor(validDays / 30);
let total = (months * monthlyRate) + subMonthCost(validDays % 30);
const fullDailyCost = validDays * dailyRate;
const savingsPct = Math.round((1 - total / fullDailyCost) * 100);
let appliedTier;
if (validDays >= 30) {
appliedTier = `Monthly Bundle Applied (Save ${savingsPct}%)`;
} else if (validDays >= 7 || total < fullDailyCost) {
appliedTier = `Weekly Bundle Applied (Save ${savingsPct}%)`;
} else {
appliedTier = 'Standard Daily Rate';
}
if (isOwner()) {
return {
days: validDays, dailyRate, weeklyRate, monthlyRate,
total: 0,
appliedTier: 'Owner Account: Free'
};
}
return {
days: validDays,
dailyRate,
weeklyRate,
monthlyRate,
total,
appliedTier
};
}
const CATEGORY_SUGGESTIONS = ['Gaming', 'Tech & Software', 'Education', 'Beauty & Fashion', 'Food & Drink',
'Fitness & Health', 'Finance', 'Travel', 'Lifestyle', 'Entertainment', 'Music', 'Business'];
function normalizeCategory(raw) {
return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 30);
}
function categoryFieldHtml(prefix, focusColor) {
return `
<div class="sm:col-span-2">
<label for="${prefix}-category" class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
Category <span class="text-zinc-500">(optional — type your own or pick a suggestion)</span>
</label>
<input id="${prefix}-category" type="text" maxlength="30" list="${prefix}-category-list" autocomplete="off"
placeholder="e.g. Gaming, Tech &amp; Software, Education"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-${focusColor}-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
<datalist id="${prefix}-category-list">
${CATEGORY_SUGGESTIONS.map(c => `<option value="${escapeHtml(c)}"></option>`).join('')}
</datalist>
</div>`;
}
function categoryChipHtml(category) {
const c = normalizeCategory(category);
if (!c) return '';
return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-[11px] font-semibold">
<i class="fa-solid fa-tag text-[10px] text-amber-400"></i>${escapeHtml(c)}
</span>`;
}
function listingMatchesSearch(item, isOffer, query) {
const fields = isOffer
? [item.companyName, item.companyUsername, item.product, item.category, item.videoType, item.subscribersRequired, item.budgetAmount]
: [item.youtuberUsername, item.category, item.moneyWanted, item.negotiable];
const haystack = fields.map(f => String(f || '')).join(' ').toLowerCase();
return query.toLowerCase().split(/\s+/).filter(Boolean).every(term => haystack.includes(term));
}
function getMarketplaceItems() {
const isOffersTab = state.marketplaceTab === 'offers';
const all = getActiveItems(isOffersTab ? state.offers : state.wants);
const cat = state.marketplaceCategory.toLowerCase();
const q = state.marketplaceSearch.trim();
const shown = all.filter(i =>
(!cat || normalizeCategory(i.category).toLowerCase() === cat) &&
(!q || listingMatchesSearch(i, isOffersTab, q)));
return { isOffersTab, all, shown };
}
function renderMarketplaceResults() {
const { isOffersTab, all, shown } = getMarketplaceItems();
const noun = isOffersTab ? 'offers' : 'creator wants';
const filtered = state.marketplaceSearch.trim() || state.marketplaceCategory;
if (shown.length === 0) {
return `
<div class="glass-card rounded-3xl p-10 text-center">
<p class="text-base font-bold text-white mb-2">${filtered ? `No ${noun} match your search.` : `No active ${noun} right now.`}</p>
<p class="text-sm text-zinc-400">${filtered ? 'Try different words or clear the filters.' : 'Be the first to publish a listing on Responsors!'}</p>
</div>`;
}
return `
${filtered ? `<p class="text-xs text-zinc-500 mb-3">Showing ${shown.length} of ${all.length} ${noun}</p>` : ''}
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
${shown.map(item => isOffersTab ? renderOfferCard(item) : renderWantCard(item)).join('')}
</div>`;
}
function onMarketplaceSearch(value) {
state.marketplaceSearch = String(value || '').slice(0, 80);
const box = document.getElementById('marketplace-results');
if (box) box.innerHTML = renderMarketplaceResults();
const clear = document.getElementById('marketplace-search-clear');
if (clear) clear.classList.toggle('hidden', !state.marketplaceSearch);
}
function clearMarketplaceSearch() {
state.marketplaceSearch = '';
render();
const input = document.getElementById('marketplace-search');
if (input) input.focus();
}
function setMarketplaceCategory(value) {
state.marketplaceCategory = normalizeCategory(value);
render();
}
function showToast(message, type = 'info') {
const container = document.getElementById('toast-container');
if (!container) return;
const colors = {
success: 'border-emerald-500/40 bg-zinc-900/95 text-emerald-300',
error: 'border-rose-500/40 bg-zinc-900/95 text-rose-300',
info: 'border-violet-500/40 bg-zinc-900/95 text-violet-200'
};
const icons = {
success: 'fa-circle-check text-emerald-400',
error: 'fa-circle-exclamation text-rose-400',
info: 'fa-bolt text-violet-400'
};
const toast = document.createElement('div');
toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${colors[type] || colors.info}`;
toast.innerHTML = `
<i class="fa-solid ${icons[type] || icons.info} text-base shrink-0"></i>
<span class="flex-1">${escapeHtml(message)}</span>
`;
container.appendChild(toast);
setTimeout(() => {
toast.style.opacity = '0';
toast.style.transform = 'translateY(8px)';
setTimeout(() => toast.remove(), 300);
}, 3500);
}
function navigateTo(view, tab = null) {
if (state.currentView !== 'legal' && view === 'legal') {
state.previousView = state.currentView;
}
state.currentView = view;
if (tab) {
if (tab !== state.marketplaceTab) { state.marketplaceCategory = ''; state.marketplaceSearch = ''; }
state.marketplaceTab = tab;
}
updateNavbar();
render();
window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openLegalPage(section = 'terms') {
state.legalSection = section === 'privacy' ? 'privacy' : 'terms';
navigateTo('legal');
setTimeout(() => {
const target = document.getElementById(`legal-${state.legalSection}`);
if (target) {
target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
}, 60);
}
function getActiveItems(items) {
const now = Date.now();
return items.filter(item => item.expiresAt > now);
}
function formatRemainingDays(expiresAt) {
const remainingMs = Math.max(0, expiresAt - Date.now());
const remainingDays = Math.ceil(remainingMs / MS_PER_DAY);
if (remainingDays <= 0) return 'Expiring soon';
if (remainingDays === 1) return '1 day left';
return `${remainingDays} days left`;
}
function setUserListingAvailability(kind, itemId, mode) {
const normalizedMode = mode === 'offline' ? 'offline' : 'online';
const list = kind === 'want' ? state.wants : state.offers;
const target = list.find(entry => entry.id === itemId);
if (!target) {
showToast('Listing not found.', 'error');
return;
}
target.availability = normalizedMode;
showToast(
normalizedMode === 'online'
? 'Status set to ONLINE — Marked as Available!'
: 'Status set to OFFLINE — Marked as Not Available.',
normalizedMode === 'online' ? 'success' : 'info'
);
render();
}
function getMyListings() {
const activeWants = getActiveItems(state.wants);
const activeOffers = getActiveItems(state.offers);
if (!state.user || !state.user.email) {
return { wants: [], offers: [] };
}
const currentEmail = state.user.email.toLowerCase();
const myWants = activeWants.filter(w => {
if (w.ownerEmail) return w.ownerEmail.toLowerCase() === currentEmail;
return state.youtuberUsername && w.youtuberUsername.toLowerCase() === state.youtuberUsername.toLowerCase();
});
const myOffers = activeOffers.filter(o => {
if (o.ownerEmail) return o.ownerEmail.toLowerCase() === currentEmail;
return state.companyUsername && o.companyUsername.toLowerCase() === state.companyUsername.toLowerCase();
});
return { wants: myWants, offers: myOffers };
}
function copyListingContact(itemId) {
const want = state.wants.find(w => w.id === itemId);
if (want) return copyTextToClipboard(want.contactEmail, 'Creator Email');
const offer = state.offers.find(o => o.id === itemId);
if (offer) return copyTextToClipboard(offer.businessEmail, 'Business Email');
showToast('Listing not found.', 'error');
}
function copyTextToClipboard(text, label = 'Text') {
if (navigator.clipboard && window.isSecureContext) {
navigator.clipboard.writeText(text)
.then(() => showToast(`${label} copied to clipboard!`, 'success'))
.catch(() => legacyCopy(text, label));
return;
}
legacyCopy(text, label);
}
function legacyCopy(text, label) {
const textarea = document.createElement('textarea');
textarea.value = text;
textarea.style.position = 'fixed';
textarea.style.opacity = '0';
document.body.appendChild(textarea);
textarea.select();
try {
document.execCommand('copy');
showToast(`${label} copied to clipboard!`, 'success');
} catch (err) {
showToast(`Could not copy ${label}.`, 'error');
}
document.body.removeChild(textarea);
}
function sanitizeWebsiteUrl(rawUrl) {
if (!rawUrl) return '';
const trimmed = rawUrl.trim();
if (/^https?:\/\//i.test(trimmed)) return trimmed;
return `https://${trimmed}`;
}
function safeHref(rawUrl) {
try {
const u = new URL(rawUrl);
return (u.protocol === 'http:' || u.protocol === 'https:') ? u.href : '#';
} catch (e) {
return '#';
}
}
function isValidYoutubeUrl(rawUrl) {
try {
const u = new URL(rawUrl);
if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
return /(^|\.)youtube\.com$|(^|\.)youtu\.be$/i.test(u.hostname);
} catch (e) {
return false;
}
}
function revealContact(itemId) {
const item = state.wants.find(w => w.id === itemId) || state.offers.find(o => o.id === itemId);
if (!item || item.availability === 'offline') {
showToast('This listing is offline right now.', 'info');
return;
}
state.revealedContacts[itemId] = true;
showToast('Contact email unlocked! You can now copy it to reach out.', 'success');
render();
}
function escapeHtml(str) {
if (!str) return '';
return String(str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#039;');
}
function updateNavbar() {
const navLinks = document.getElementById('nav-links');
const mobileNavLinks = document.getElementById('mobile-nav-links');
const accountArea = document.getElementById('nav-account-area');
if (state.user) {
navLinks.classList.add('md:flex');
mobileNavLinks.classList.remove('hidden');
['nav-btn-owner', 'mobile-nav-btn-owner', 'nav-btn-revenue', 'mobile-nav-btn-revenue'].forEach(id => {
const el = document.getElementById(id);
if (!el) return;
el.classList.toggle('hidden', !isOwner());
el.classList.toggle('flex', isOwner());
});
const activeUsername = state.role === 'youtuber' && state.youtuberUsername
? `@${state.youtuberUsername}`
: state.role === 'company' && state.companyUsername
? `@${state.companyUsername}`
: state.user.name;
accountArea.innerHTML = `
<div class="flex items-center gap-2 sm:gap-2.5 bg-zinc-900 border border-zinc-800 rounded-full pl-1.5 pr-1.5 sm:pr-3 py-1 min-w-0">
<div class="w-7 h-7 shrink-0 rounded-full bg-gradient-to-tr from-violet-600 to-emerald-500 text-white flex items-center justify-center text-xs font-bold">
${escapeHtml(state.user.initials)}
</div>
<span class="hidden min-[400px]:inline text-xs font-semibold text-zinc-200 max-w-[90px] sm:max-w-[120px] truncate">${escapeHtml(activeUsername)}</span>
${isOwner() ? '<span class="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">Owner</span>' : ''}
</div>
<button onclick="logoutUser()" title="Sign Out" class="w-9 h-9 shrink-0 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-rose-400 flex items-center justify-center transition-colors">
<i class="fa-solid fa-right-from-bracket text-sm"></i>
</button>
`;
} else {
navLinks.classList.remove('md:flex');
mobileNavLinks.classList.add('hidden');
accountArea.innerHTML = `
<button onclick="openGoogleModal()" class="px-4 py-2 rounded-xl bg-white hover:bg-zinc-100 text-zinc-950 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md transition-all">
<i class="fa-solid fa-right-to-bracket text-violet-600"></i> Sign In
</button>
`;
}
}
function hashPasswordClient(password) {
let hash = 2166136261;
for (let i = 0; i < password.length; i++) {
hash ^= password.charCodeAt(i);
hash = Math.imul(hash, 16777619);
}
return (hash >>> 0).toString(16);
}
function togglePasswordVisibility(inputId, iconId) {
const input = document.getElementById(inputId);
const icon = document.getElementById(iconId);
if (!input) return;
const isHidden = input.type === 'password';
input.type = isHidden ? 'text' : 'password';
if (icon) {
icon.className = isHidden ? 'fa-regular fa-eye-slash text-sm' : 'fa-regular fa-eye text-sm';
}
}
function updatePasswordStrengthMeter() {
const input = document.getElementById('auth-password-input');
const label = document.getElementById('password-strength-label');
if (!input || !label) return;
const pw = input.value || '';
if (!pw) {
label.innerHTML = 'Strength: <strong class="text-zinc-500">None</strong>';
return;
}
let score = 0;
if (pw.length >= 6) score++;
if (pw.length >= 10) score++;
if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
if (/\d/.test(pw)) score++;
if (/[^A-Za-z0-9]/.test(pw)) score++;
if (score <= 2) {
label.innerHTML = 'Strength: <strong class="text-rose-400">Weak</strong>';
} else if (score <= 3) {
label.innerHTML = 'Strength: <strong class="text-amber-300">Medium</strong>';
} else {
label.innerHTML = 'Strength: <strong class="text-emerald-400">Strong</strong>';
}
}
function setAuthMode(mode) {
state.authMode = mode === 'signup' ? 'signup' : 'login';
const loginBtn = document.getElementById('auth-mode-login-btn');
const signupBtn = document.getElementById('auth-mode-signup-btn');
const helper = document.getElementById('auth-mode-helper');
const submitBtn = document.getElementById('auth-submit-btn');
const legalWrapper = document.getElementById('signup-legal-consent-wrapper');
const legalCheckbox = document.getElementById('signup-legal-checkbox');
if (loginBtn && signupBtn) {
if (state.authMode === 'login') {
loginBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold bg-violet-600 text-white shadow transition-all flex items-center justify-center gap-1.5';
signupBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold text-zinc-400 hover:text-white transition-all flex items-center justify-center gap-1.5';
} else {
signupBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow transition-all flex items-center justify-center gap-1.5';
loginBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold text-zinc-400 hover:text-white transition-all flex items-center justify-center gap-1.5';
}
}
if (legalWrapper) {
if (state.authMode === 'signup') {
legalWrapper.classList.remove('hidden');
if (legalCheckbox) legalCheckbox.required = true;
} else {
legalWrapper.classList.add('hidden');
if (legalCheckbox) legalCheckbox.required = false;
}
}
if (helper) {
helper.textContent = state.authMode === 'login'
? 'Searching for an existing account by email and password.'
: 'Creating a brand-new account with your email and password.';
}
if (submitBtn) {
submitBtn.className = state.authMode === 'login'
? 'w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors'
: 'w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors';
submitBtn.innerHTML = state.authMode === 'login'
? '<i class="fa-solid fa-right-to-bracket"></i><span>Log In to Existing Account</span>'
: '<i class="fa-solid fa-user-plus"></i><span>Sign In &amp; Create New Account</span>';
}
}
function generateStrongPassword() {
const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%';
let generated = '';
for (let i = 0; i < 12; i++) {
generated += chars.charAt(Math.floor(Math.random() * chars.length));
}
const input = document.getElementById('auth-password-input');
if (input) {
input.value = generated;
input.type = 'text';
const icon = document.getElementById('auth-eye-icon');
if (icon) icon.className = 'fa-regular fa-eye-slash text-sm';
updatePasswordStrengthMeter();
showToast('Generated a strong 12-character password!', 'info');
}
}
function openGoogleModal(defaultMode = null) {
const modal = document.getElementById('google-modal');
modal.classList.remove('hidden');
modal.classList.add('flex');
setAuthMode(defaultMode || state.authMode || 'login');
updatePasswordStrengthMeter();
}
function closeGoogleModal() {
const modal = document.getElementById('google-modal');
modal.classList.add('hidden');
modal.classList.remove('flex');
const passEl = document.getElementById('auth-password-input');
if (passEl) { passEl.value = ''; passEl.type = 'password'; }
updatePasswordStrengthMeter();
}
function completeGoogleLogin(name, email, initials, password = '', mode = null) {
const normalizedEmail = email.trim().toLowerCase();
const pwHash = hashPasswordClient(password);
const existingCred = state.userCredentials[normalizedEmail];
const activeMode = mode || state.authMode || 'login';
if (activeMode === 'login') {
if (!existingCred) {
showToast('No existing account found for this email. Switch to "Sign In (New)" to create one.', 'error');
return;
}
if (existingCred.passwordHash !== pwHash) {
showToast('Incorrect password for this existing account. Please try again.', 'error');
return;
}
const resolvedName = existingCred.name || name;
const resolvedInitials = existingCred.initials || initials;
state.user = {
name: resolvedName,
email: normalizedEmail,
initials: resolvedInitials
};
closeGoogleModal();
updateNavbar();
restoreProfile(normalizedEmail, existingCred);
showToast(`Welcome back! Logged into existing account ${resolvedName}.`, 'success');
if (state.role === 'youtuber' && state.youtuberUsername) navigateTo('yt-wants');
else if (state.role === 'company' && state.companyUsername) navigateTo('co-window');
else navigateTo('role-select');
return;
}
if (existingCred) {
showToast('An account with this email already exists. Switch to "Log In" to access it.', 'error');
return;
}
state.userCredentials[normalizedEmail] = {
name,
initials,
passwordHash: pwHash,
updatedAt: Date.now()
};
state.user = {
name,
email: normalizedEmail,
initials
};
closeGoogleModal();
updateNavbar();
showToast(`New account created! Welcome to Responsors, ${name}!`, 'success');
navigateTo('role-select');
}
function handleCustomGoogleSubmit(e) {
e.preventDefault();
const emailInput = document.getElementById('custom-google-email');
const passInput = document.getElementById('auth-password-input');
const legalCheckbox = document.getElementById('signup-legal-checkbox');
const email = emailInput.value.trim();
const password = passInput ? passInput.value : '';
if (!email) return;
if (!password || password.length < 6) {
showToast('Please enter a password of at least 6 characters.', 'error');
return;
}
if (state.authMode === 'signup' && legalCheckbox && !legalCheckbox.checked) {
showToast('Please agree to the Terms & Disclaimer and Privacy Policy first.', 'error');
return;
}
const rawName = email.split('@')[0].replace(/[._-]/g, ' ');
const formattedName = rawName.replace(/\b\w/g, l => l.toUpperCase());
const initials = formattedName.slice(0, 2).toUpperCase();
completeGoogleLogin(formattedName, email, initials, password, state.authMode);
}
function logoutUser() {
syncProfile();
state.user = null;
state.role = null;
state.youtuberUsername = '';
state.companyUsername = '';
state.revealedContacts = {};
state.pendingSubmission = null;
const emailEl = document.getElementById('custom-google-email');
const passEl = document.getElementById('auth-password-input');
if (emailEl) emailEl.value = '';
if (passEl) { passEl.value = ''; passEl.type = 'password'; }
saveState();
showToast('Signed out of Responsors', 'info');
navigateTo('home');
}
function userRemoveListing(kind, itemId) {
const key = kind === 'want' ? 'wants' : 'offers';
const item = state[key].find(i => i.id === itemId);
if (!item || !state.user || (item.ownerEmail || '').toLowerCase() !== state.user.email.toLowerCase()) {
showToast('You can only remove your own listings.', 'error');
return;
}
if (!confirm('Delete this listing? This cannot be undone and the fee is not refunded.')) return;
state[key] = state[key].filter(i => i.id !== itemId);
showToast('Listing deleted.', 'success');
render();
}
function renderMyListingCard(kind, item) {
const isWant = kind === 'want';
const isOnline = (item.availability || 'online') === 'online';
const title = isWant ? '@' + item.youtuberUsername : item.companyName;
const subtitle = isWant ? 'Creator Want' : 'Sponsorship Offer';
const amount = isWant ? item.moneyWanted : item.budgetAmount;
const amountLabel = isWant ? 'Money Wanted' : 'Willing to Give';
const contact = isWant ? item.contactEmail : item.businessEmail;
const accent = isWant ? 'rose' : 'violet';
return `
<div class="glass-card rounded-3xl p-4 sm:p-6 flex flex-col gap-4">
<div class="flex items-start justify-between gap-3">
<div class="flex items-center gap-3 min-w-0">
<div class="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-br ${isWant ? 'from-rose-500 to-orange-500' : 'from-violet-600 to-indigo-600'} flex items-center justify-center text-white">
<i class="${isWant ? 'fa-brands fa-youtube' : 'fa-solid fa-briefcase'}"></i>
</div>
<div class="min-w-0">
<h3 class="text-base sm:text-lg font-black text-white truncate">${escapeHtml(title)}</h3>
<div class="text-xs text-zinc-400">${subtitle}${item.category ? ' &bull; ' + escapeHtml(item.category) : ''}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0">
<i class="fa-regular fa-clock"></i> ${formatRemainingDays(item.expiresAt)}
</span>
</div>
${!isWant && item.product ? `<p class="text-sm text-zinc-300 leading-relaxed line-clamp-3">${escapeHtml(item.product)}</p>` : ''}
<div class="p-3.5 rounded-2xl bg-zinc-950/90 border border-zinc-800 space-y-2">
<div class="flex items-center justify-between gap-3">
<span class="text-xs text-zinc-400">${amountLabel}</span>
<span class="text-base font-black text-emerald-400 text-right">${escapeHtml(amount || 'Negotiable')}</span>
</div>
<div class="flex items-center justify-between gap-3 pt-2 border-t border-zinc-800/80">
<span class="text-xs text-zinc-400">Contact email</span>
<span class="text-xs font-bold text-white truncate">${escapeHtml(contact || '-')}</span>
</div>
<div class="flex items-center justify-between gap-3 pt-2 border-t border-zinc-800/80">
<span class="text-xs text-zinc-400">Paid</span>
<span class="text-xs font-bold text-zinc-200">$${item.pricePaid || 0} &bull; ${item.days || '-'} day${item.days === 1 ? '' : 's'}</span>
</div>
</div>
<div class="grid grid-cols-[1fr_auto] gap-2">
<button onclick="setUserListingAvailability('${kind}', '${item.id}', '${isOnline ? 'offline' : 'online'}')"
class="py-2.5 rounded-xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors ${isOnline ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30' : 'bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700'}">
<span class="w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-zinc-500'}"></span>
${isOnline ? 'Online &bull; Tap to go Offline' : 'Offline &bull; Tap to go Online'}
</button>
<button onclick="userRemoveListing('${kind}', '${item.id}')" title="Delete listing" aria-label="Delete listing"
class="w-11 rounded-xl bg-rose-600/15 hover:bg-rose-600/30 border border-rose-500/30 text-rose-300 flex items-center justify-center transition-colors">
<i class="fa-solid fa-trash"></i>
</button>
</div>
</div>`;
}
function renderMyListingsView() {
if (!state.user) {
return `
<div class="glass-card rounded-3xl p-6 sm:p-8 text-center max-w-lg mx-auto">
<h2 class="text-xl font-bold text-white mb-2">Sign in to see your listings</h2>
<p class="text-sm text-zinc-400 mb-5">Your wants and offers appear here once you're signed in.</p>
<button onclick="openGoogleModal()" class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold">Sign In</button>
</div>`;
}
const mine = getMyListings();
const total = mine.wants.length + mine.offers.length;
const section = (title, icon, items, kind) => items.length === 0 ? '' : `
<div class="mb-8">
<h2 class="text-sm sm:text-base font-extrabold text-white mb-3 flex items-center gap-2">
<i class="${icon}"></i> ${title} <span class="text-zinc-500 font-semibold">(${items.length})</span>
</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
${items.map(i => renderMyListingCard(kind, i)).join('')}
</div>
</div>`;
return `
<div class="w-full">
<div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
<div>
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold mb-2">
<i class="fa-solid fa-list-check"></i> Your Active Listings
</div>
<h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">My Wants &amp; Offers (${total})</h1>
<p class="text-sm text-zinc-400 mt-1">Switch listings online/offline or delete them. Expired listings disappear automatically.</p>
</div>
<button onclick="navigateTo('role-select')" class="w-full sm:w-auto px-5 py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-extrabold flex items-center justify-center gap-2 transition-colors">
<i class="fa-solid fa-plus"></i> New Listing
</button>
</div>
${total === 0 ? `
<div class="glass-card rounded-3xl p-6 sm:p-10 text-center max-w-lg mx-auto">
<div class="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center text-zinc-400 text-xl mx-auto mb-4"><i class="fa-regular fa-folder-open"></i></div>
<h2 class="text-lg font-bold text-white mb-1">No active listings yet</h2>
<p class="text-sm text-zinc-400 mb-5">Post a creator want or a sponsorship offer and it will show up here.</p>
<button onclick="navigateTo('role-select')" class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold">Create a Listing</button>
</div>
` : `
${section('Creator Wants', 'fa-brands fa-youtube text-rose-500', mine.wants, 'want')}
${section('Sponsorship Offers', 'fa-solid fa-briefcase text-violet-400', mine.offers, 'offer')}
`}
</div>`;
}
function render() {
const root = document.getElementById('app-root');
if (!root) return;
try {
switch (state.currentView) {
case 'home':
root.innerHTML = renderHomeView();
break;
case 'role-select':
root.innerHTML = renderRoleSelectView();
break;
case 'yt-username':
root.innerHTML = renderYoutuberUsernameView();
break;
case 'yt-wants':
root.innerHTML = renderYoutuberWantsView();
updateYoutuberPricePreview();
break;
case 'co-username':
root.innerHTML = renderCompanyUsernameView();
break;
case 'co-window':
root.innerHTML = renderCompanyCreatorWindowView();
break;
case 'co-create':
root.innerHTML = renderCompanyCreateOfferView();
updateCompanyPricePreview();
break;
case 'co-thanks':
root.innerHTML = renderCompanyThankYouView();
break;
case 'marketplace':
root.innerHTML = renderMarketplaceView();
break;
case 'my-listings':
root.innerHTML = renderMyListingsView();
break;
case 'owner':
root.innerHTML = isOwner() ? renderOwnerView() : renderHomeView();
break;
case 'revenue':
root.innerHTML = isOwner() ? renderRevenueView() : renderHomeView();
break;
case 'legal':
root.innerHTML = renderLegalView();
break;
default:
root.innerHTML = renderHomeView();
}
saveState();
} catch (err) {
root.innerHTML = `
<div class="glass-card rounded-3xl p-5 sm:p-8 text-center max-w-lg mx-auto">
<h2 class="text-xl font-bold text-white mb-2">Unable to render view</h2>
<p class="text-sm text-zinc-400 mb-4">${escapeHtml(err.message || 'Unexpected display error')}</p>
<button onclick="navigateTo('home')" class="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold">Return Home</button>
</div>
`;
}
}
function renderLegalView() {
const backTarget = state.previousView && state.previousView !== 'legal' ? state.previousView : 'home';
const isTerms = state.legalSection !== 'privacy';
return `
<div class="max-w-4xl mx-auto w-full py-2">
<div class="flex flex-wrap items-center justify-between gap-4 mb-6">
<button type="button" onclick="navigateTo('${backTarget}')" class="text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white flex items-center gap-2 transition-colors">
<i class="fa-solid fa-arrow-left"></i> Back to Responsors
</button>
<div class="inline-flex p-1 rounded-2xl bg-zinc-900 border border-zinc-800">
<button type="button" onclick="openLegalPage('terms')" class="px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all ${isTerms ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'}">
Terms &amp; Disclaimer
</button>
<button type="button" onclick="openLegalPage('privacy')" class="px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all ${!isTerms ? 'bg-emerald-600 text-white shadow' : 'text-zinc-400 hover:text-white'}">
Privacy Policy
</button>
</div>
</div>
<!-- TERMS OF SERVICE & LIABILITY DISCLAIMER -->
<section id="legal-terms" class="glass-card rounded-3xl p-6 sm:p-10 mb-8 border border-zinc-800">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 text-xs font-bold mb-3">
<i class="fa-solid fa-scale-balanced"></i> Legal Agreement &amp; Platform Disclaimer
</div>
<h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight mb-1">
Terms of Service &amp; Liability Disclaimer
</h1>
<p class="text-xs text-zinc-400 mb-6">Effective Date: November 28, 2026 &bull; Last Updated: November 28, 2026</p>
<p class="text-sm text-zinc-300 leading-relaxed mb-6">
By accessing, registering an account on, or using <strong class="text-white">Responsors</strong> (the "Platform"), you agree to be bound by these Terms of Service. If you do not agree to all terms and disclaimers below, do not use the Platform.
</p>
<div class="space-y-6 text-sm text-zinc-300 leading-relaxed">
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">1. Marketplace Role Only (No Party to Agreements)</h2>
<p class="mb-2">
Responsors operates strictly as an online listing and discovery directory connecting content creators and sponsoring companies. <strong class="text-white">We are not an agency, broker, employer, escrow service, or party to any agreement</strong> made between users.
</p>
<ul class="list-disc pl-5 space-y-1.5 text-zinc-400">
<li>All sponsorship negotiations, contracts, video deliverables, deadlines, and payments occur solely between the creator and the sponsor at their own risk.</li>
<li>We do not verify, endorse, or guarantee the identity, financial solvency, channel metrics, or trustworthiness of any user or company listed on the Platform.</li>
</ul>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">2. "As-Is" and "As-Available" Service</h2>
<p class="text-zinc-400">
The Platform is provided on an <strong class="text-white">"AS IS"</strong> and <strong class="text-white">"AS AVAILABLE"</strong> basis without warranties of any kind. We do not guarantee uninterrupted uptime, bug-free operation, sponsorship deals, revenue outcomes, or the accuracy of user-submitted listings, pricing tiers, or Online/Offline availability statuses.
</p>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-rose-500/25">
<h2 class="text-base font-extrabold text-rose-300 mb-2">3. Limitation of Liability</h2>
<p class="mb-2">
To the maximum extent permitted by applicable law, <strong class="text-white">Responsors, its owner, developers, and affiliates shall not be liable</strong> for any direct, indirect, incidental, consequential, or financial damages resulting from:
</p>
<ul class="list-disc pl-5 space-y-1.5 text-zinc-400">
<li>Failed sponsorships, unpaid invoices, chargebacks, or breach of contract between creators and sponsors.</li>
<li>Fraud, misrepresentation, impersonation, or misconduct by any user on or off the Platform.</li>
<li>Unauthorized access to your account caused by weak passwords, phishing, or compromised user devices.</li>
<li>Data loss, server outages, bugs, or third-party hosting and database provider failures.</li>
</ul>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">4. User Responsibility &amp; Indemnification</h2>
<p class="text-zinc-400">
You are solely responsible for securing your account credentials, ensuring the accuracy of your listings, and conducting due diligence before entering into any financial or sponsorship deal. You agree to <strong class="text-white">indemnify and hold harmless</strong> Responsors and its owner from any claims, disputes, losses, or legal expenses arising out of your use of the Platform or agreements with other users.
</p>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">5. Account Termination &amp; Governing Law</h2>
<p class="text-zinc-400">
We reserve the right to suspend, edit, or remove any account or listing at any time, without prior notice or liability, if we suspect spam, fraud, abuse, or violation of these Terms. These Terms are governed by the laws of <strong class="text-white">India</strong>, and any disputes shall be subject to the exclusive jurisdiction of the courts in <strong class="text-white">New Delhi, India</strong>.
</p>
</div>
</div>
</section>
<!-- PRIVACY POLICY -->
<section id="legal-privacy" class="glass-card rounded-3xl p-6 sm:p-10 border border-zinc-800">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold mb-3">
<i class="fa-solid fa-user-shield"></i> Data Protection &amp; DPDP Compliance
</div>
<h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight mb-1">
Privacy Policy
</h1>
<p class="text-xs text-zinc-400 mb-6">Effective Date: November 28, 2026 &bull; Last Updated: November 28, 2026</p>
<p class="text-sm text-zinc-300 leading-relaxed mb-6">
Responsors ("we," "our," or "us") respects your privacy. This Privacy Policy explains what personal data we collect, why we collect it, how we store it, and your rights under applicable laws (including India's Digital Personal Data Protection Act and GDPR).
</p>
<div class="space-y-6 text-sm text-zinc-300 leading-relaxed">
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">1. Information We Collect</h2>
<ul class="list-disc pl-5 space-y-1.5 text-zinc-400">
<li><strong class="text-zinc-200">Account &amp; Authentication Data:</strong> Email address, username/handle, selected role (Creator or Sponsor), and cryptographically hashed passwords.</li>
<li><strong class="text-zinc-200">Marketplace &amp; Listing Data:</strong> Public profile details, YouTube channel URLs, company websites, sponsorship rates/budgets, listing durations, and Online/Offline availability statuses.</li>
<li><strong class="text-zinc-200">Technical &amp; Session Data:</strong> Basic server logs, IP addresses, browser type, and essential session storage required to operate and protect the Platform.</li>
</ul>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">2. How &amp; Why We Use Information</h2>
<p class="text-zinc-400">
We process your information strictly to create and secure accounts, display creator and sponsor listings on the marketplace, enable contact discovery between creators and brands, and prevent spam or abuse. We do <strong class="text-white">not</strong> sell, rent, or trade your personal data to third parties or data brokers.
</p>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">3. Data Storage &amp; No Absolute Security Guarantee</h2>
<p class="text-zinc-400">
Your data is stored using trusted third-party infrastructure providers solely to run the Service. While we implement standard technical safeguards (such as HTTPS encryption and password hashing), <strong class="text-white">no internet platform or transmission is 100% secure</strong>. You share information and use the Platform at your own risk, and Responsors is not responsible for breaches or outages caused by third-party providers or events beyond our reasonable control.
</p>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-zinc-800">
<h2 class="text-base font-extrabold text-white mb-2">4. Your Privacy Rights &amp; Age Requirement</h2>
<p class="text-zinc-400">
Responsors is intended for users aged <strong class="text-white">18 and older</strong>. You have the right to request access to, correction of, or erasure of your personal data, or to withdraw consent by deleting your account or contacting us.
</p>
</div>
<div class="p-4 sm:p-5 rounded-2xl bg-zinc-950/90 border border-emerald-500/25">
<h2 class="text-base font-extrabold text-emerald-300 mb-2">5. Contact &amp; Grievance Officer</h2>
<p class="text-zinc-400">
For privacy inquiries, data deletion requests, or legal notices, contact our Grievance Officer:
</p>
<div class="mt-2 text-xs sm:text-sm text-zinc-200 space-y-1">
<div><strong>Contact:</strong> Responsors Admin (Grievance Officer)</div>
<div><strong>Email:</strong> <span class="text-emerald-400 font-semibold">support@responsors.app</span></div>
<div><strong>Location:</strong> New Delhi, India (Requests resolved within 30 days)</div>
</div>
</div>
</div>
</section>
</div>
`;
}
function renderHomeView() {
const activeOffersCount = getActiveItems(state.offers).length;
const activeWantsCount = getActiveItems(state.wants).length;
return `
<div class="flex flex-col items-center text-center max-w-4xl mx-auto py-4 sm:py-8">
<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs sm:text-sm font-semibold mb-6 animate-float">
<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
<span>Direct Creator &amp; Brand Sponsorships</span>
</div>
<h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] mb-6">
Stop chasing sponsors.<br>
Let them <span class="gradient-text">appoint you.</span>
</h1>
<p class="text-base sm:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
<strong class="text-white">Responsors</strong> bridges the gap between ambitious YouTubers looking for deals and companies ready to sponsor creators—with flexible daily, weekly, and monthly listing plans.
</p>
<div class="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14">
${state.user ? `
<button onclick="navigateTo('role-select')" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-base sm:text-lg shadow-xl shadow-violet-600/30 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]">
<span>Continue to Dashboard</span>
<i class="fa-solid fa-arrow-right"></i>
</button>
` : `
<button onclick="openGoogleModal()" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-zinc-100 text-zinc-950 font-extrabold text-base sm:text-lg shadow-2xl shadow-white/10 flex items-center justify-center gap-3.5 transition-all transform hover:scale-[1.03]">
<i class="fa-solid fa-user-plus text-violet-600"></i>
<span>Create Free Account</span>
</button>
`}
<button onclick="navigateTo('marketplace', 'offers')" class="w-full sm:w-auto px-7 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-bold text-base flex items-center justify-center gap-2.5 transition-all">
<i class="fa-solid fa-fire text-amber-400"></i>
<span>Explore Live Deals (${activeOffersCount + activeWantsCount})</span>
</button>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-5 w-full text-left">
<div class="glass-card rounded-3xl p-6">
<div class="w-11 h-11 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-4">
<i class="fa-brands fa-youtube text-xl"></i>
</div>
<h3 class="text-lg font-bold text-white mb-1.5">For YouTubers</h3>
<p class="text-sm text-zinc-400 leading-relaxed">Post your channel URL, set the exact money you want, and get appointed directly by verified sponsors.</p>
</div>
<div class="glass-card rounded-3xl p-6">
<div class="w-11 h-11 rounded-2xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-4">
<i class="fa-solid fa-building text-lg"></i>
</div>
<h3 class="text-lg font-bold text-white mb-1.5">For Companies</h3>
<p class="text-sm text-zinc-400 leading-relaxed">Publish targeted sponsorship ads for Shorts or Long videos with clear subscriber requirements.</p>
</div>
<div class="glass-card rounded-3xl p-6">
<div class="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
<i class="fa-solid fa-clock-rotate-left text-lg"></i>
</div>
<h3 class="text-lg font-bold text-white mb-1.5">Pay Per Duration</h3>
<p class="text-sm text-zinc-400 leading-relaxed">Choose Daily, Weekly, or Monthly visibility. Listings automatically remove themselves when days expire.</p>
</div>
</div>
</div>
`;
}
function renderRoleSelectView() {
return `
<div class="max-w-4xl mx-auto w-full py-4">
<div class="text-center mb-10">
<span class="inline-block px-3.5 py-1 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold mb-3">
Signed in as ${state.user ? escapeHtml(state.user.email) : 'Guest'}
</span>
<h2 class="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
What brings you to <span class="gradient-text">Responsors</span>?
</h2>
<p class="text-zinc-400 text-base sm:text-lg">Choose your path below. You can switch anytime.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
<button onclick="selectRole('youtuber')" class="glass-card glass-card-hover rounded-3xl p-5 sm:p-8 text-left flex flex-col justify-between group relative overflow-hidden border-2 border-zinc-800 hover:border-rose-500/60">
<div class="absolute -right-8 -top-8 w-36 h-36 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
<div>
<div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center text-white text-2xl shadow-lg shadow-rose-500/25 mb-6 group-hover:scale-110 transition-transform">
<i class="fa-brands fa-youtube"></i>
</div>
<span class="text-xs font-bold uppercase tracking-wider text-rose-400">For YouTubers &amp; Creators</span>
<h3 class="text-2xl sm:text-3xl font-black text-white mt-1 mb-3">Looking for Offers</h3>
<p class="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
Create your unique creator profile, post your channel URL &amp; sponsorship rate, and browse active brand deals waiting for you.
</p>
</div>
<div class="flex items-center justify-between pt-4 border-t border-zinc-800/80">
<span class="text-sm font-bold text-white group-hover:text-rose-400 transition-colors">Start Creator Setup</span>
<span class="w-9 h-9 rounded-full bg-zinc-800 group-hover:bg-rose-500 text-white flex items-center justify-center transition-colors">
<i class="fa-solid fa-arrow-right text-sm"></i>
</span>
</div>
</button>
<button onclick="selectRole('company')" class="glass-card glass-card-hover rounded-3xl p-5 sm:p-8 text-left flex flex-col justify-between group relative overflow-hidden border-2 border-zinc-800 hover:border-emerald-500/60">
<div class="absolute -right-8 -top-8 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>
<div>
<div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-500/25 mb-6 group-hover:scale-110 transition-transform">
<i class="fa-solid fa-bullhorn"></i>
</div>
<span class="text-xs font-bold uppercase tracking-wider text-emerald-400">For Brands &amp; Sponsors</span>
<h3 class="text-2xl sm:text-3xl font-black text-white mt-1 mb-3">Here to Create Offers</h3>
<p class="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
Launch a sponsorship campaign in seconds, specify subscriber goals &amp; video format, and appoint top YouTubers.
</p>
</div>
<div class="flex items-center justify-between pt-4 border-t border-zinc-800/80">
<span class="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">Open Sponsor Studio</span>
<span class="w-9 h-9 rounded-full bg-zinc-800 group-hover:bg-emerald-500 text-white flex items-center justify-center transition-colors">
<i class="fa-solid fa-arrow-right text-sm"></i>
</span>
</div>
</button>
</div>
</div>
`;
}
function isUsernameTaken(username, kind) {
const list = kind === 'want' ? state.wants : state.offers;
const field = kind === 'want' ? 'youtuberUsername' : 'companyUsername';
const me = state.user ? state.user.email.toLowerCase() : '';
return list.some(item => (item[field] || '').toLowerCase() === username.toLowerCase()
&& (item.ownerEmail || '').toLowerCase() !== me);
}
function ownerRemoveListing(kind, itemId) {
if (!isOwner()) { showToast('Owner access required.', 'error'); return; }
if (!confirm('Remove this listing permanently? This cannot be undone.')) return;
const key = kind === 'want' ? 'wants' : 'offers';
const before = state[key].length;
state[key] = state[key].filter(item => item.id !== itemId);
delete state.revealedContacts[itemId];
showToast(state[key].length < before ? 'Listing removed.' : 'Listing not found.', state[key].length < before ? 'success' : 'error');
render();
}
function ownerToggleListing(kind, itemId) {
if (!isOwner()) { showToast('Owner access required.', 'error'); return; }
const list = kind === 'want' ? state.wants : state.offers;
const item = list.find(i => i.id === itemId);
if (!item) return;
setUserListingAvailability(kind, itemId, item.availability === 'offline' ? 'online' : 'offline');
}
function ownerCardControls(kind, item) {
if (!isOwner()) return '';
const isOnline = (item.availability || 'online') === 'online';
return `
<div class="mt-4 pt-3 border-t border-amber-500/25 flex items-center justify-between gap-2">
<span class="text-[10px] uppercase tracking-wider font-extrabold text-amber-300 flex items-center gap-1.5"><i class="fa-solid fa-crown"></i> Owner</span>
<div class="flex items-center gap-1.5">
<button onclick="ownerToggleListing('${kind}', '${item.id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${isOnline ? 'bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}">${isOnline ? 'Set Offline' : 'Set Online'}</button>
<button onclick="ownerRemoveListing('${kind}', '${item.id}')" class="px-2.5 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 text-[11px] font-bold flex items-center gap-1.5"><i class="fa-solid fa-trash"></i> Remove</button>
</div>
</div>`;
}
function renderOwnerListingRow(kind, item) {
const isWant = kind === 'want';
const isOnline = (item.availability || 'online') === 'online';
const name = isWant ? '@' + item.youtuberUsername : item.companyName + ' (@' + item.companyUsername + ')';
const amount = isWant ? item.moneyWanted : item.budgetAmount;
const contact = isWant ? item.contactEmail : item.businessEmail;
return `
<tr class="border-t border-zinc-800/80">
<td class="py-3 pr-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isWant ? 'bg-rose-500/15 text-rose-300' : 'bg-violet-500/15 text-violet-300'}">${isWant ? 'Want' : 'Offer'}</span></td>
<td class="py-3 pr-3 font-semibold text-white max-w-[180px] truncate">${escapeHtml(name)}<br><span class="text-zinc-500 font-medium">${escapeHtml(item.category || 'No category')}</span></td>
<td class="py-3 pr-3 text-emerald-400 font-bold whitespace-nowrap">${escapeHtml(amount || '-')}</td>
<td class="py-3 pr-3 text-zinc-400 max-w-[180px] truncate">${escapeHtml(item.ownerEmail || '-')}<br><span class="text-zinc-500">${escapeHtml(contact || '')}</span></td>
<td class="py-3 pr-3 text-zinc-400 whitespace-nowrap">$${item.pricePaid || 0} &bull; ${formatRemainingDays(item.expiresAt)}</td>
<td class="py-3 text-right whitespace-nowrap">
<button onclick="ownerToggleListing('${kind}', '${item.id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${isOnline ? 'bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}">${isOnline ? 'Online' : 'Offline'}</button>
<button onclick="ownerRemoveListing('${kind}', '${item.id}')" class="ml-1 px-2.5 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 text-[11px] font-bold"><i class="fa-solid fa-trash"></i></button>
</td>
</tr>`;
}
function renderOwnerView() {
const wants = getActiveItems(state.wants);
const offers = getActiveItems(state.offers);
const accounts = Object.entries(state.userCredentials || {});
const listingRevenue = [...wants, ...offers].reduce((sum, i) => sum + (i.pricePaid || 0), 0);
const stat = (label, value, color) => `
<div class="glass-card rounded-2xl p-5">
<div class="text-[11px] uppercase tracking-wider font-bold text-zinc-500 mb-1">${label}</div>
<div class="text-2xl font-black ${color}">${value}</div>
</div>`;
return `
<div class="w-full">
<div class="mb-8">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold mb-2">
<i class="fa-solid fa-crown"></i> Owner Panel &bull; ${escapeHtml(state.user.email)}
</div>
<h1 class="text-3xl sm:text-4xl font-black text-white tracking-tight">Responsors Control Room</h1>
<p class="text-sm text-zinc-400 mt-1">Revenue, every live listing, and every account. Take down anything that breaks the Terms.</p>
<button onclick="navigateTo('revenue')" class="mt-4 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold inline-flex items-center gap-2 transition-colors">
<i class="fa-solid fa-sack-dollar"></i> Open Revenue &amp; Payout page
</button>
</div>
<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
${stat('Collected (checkout)', '$' + state.totalRevenueCollected, 'text-emerald-400')}
${stat('Value of live listings', '$' + listingRevenue, 'text-emerald-300')}
${stat('Live listings', wants.length + offers.length, 'text-white')}
${stat('Accounts', accounts.length, 'text-violet-300')}
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 mb-8 overflow-x-auto">
<h2 class="text-lg font-extrabold text-white mb-3">All Live Listings (${wants.length + offers.length})</h2>
${wants.length + offers.length === 0 ? '<p class="text-sm text-zinc-400">No live listings.</p>' : `
<table class="w-full text-xs text-left">
<thead class="text-[10px] uppercase tracking-wider text-zinc-500">
<tr><th class="pb-2">Type</th><th class="pb-2">Name</th><th class="pb-2">Amount</th><th class="pb-2">Owner / Contact</th><th class="pb-2">Paid &bull; Left</th><th class="pb-2 text-right">Actions</th></tr>
</thead>
<tbody>
${offers.map(o => renderOwnerListingRow('offer', o)).join('')}
${wants.map(w => renderOwnerListingRow('want', w)).join('')}
</tbody>
</table>`}
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 overflow-x-auto">
<h2 class="text-lg font-extrabold text-white mb-3">Registered Accounts (${accounts.length})</h2>
${accounts.length === 0 ? '<p class="text-sm text-zinc-400">No accounts yet.</p>' : `
<table class="w-full text-xs text-left">
<thead class="text-[10px] uppercase tracking-wider text-zinc-500">
<tr><th class="pb-2">Email</th><th class="pb-2">Name</th><th class="pb-2">Role</th><th class="pb-2">Joined</th></tr>
</thead>
<tbody>
${accounts.map(([email, c]) => `
<tr class="border-t border-zinc-800/80">
<td class="py-2.5 pr-3 text-white font-semibold">${escapeHtml(email)}</td>
<td class="py-2.5 pr-3 text-zinc-300">${escapeHtml(c.name)}</td>
<td class="py-2.5 pr-3">${OWNER_EMAILS.includes(email) ? '<span class="text-amber-300 font-bold">Owner</span>' : '<span class="text-zinc-400">User</span>'}</td>
<td class="py-2.5 text-zinc-500">${c.updatedAt ? new Date(c.updatedAt).toLocaleDateString() : '-'}</td>
</tr>`).join('')}
</tbody>
</table>`}
</div>
</div>
`;
}
const PAYOUT_FIELDS = [
{ key: 'upi', label: 'UPI ID', icon: 'fa-solid fa-mobile-screen', placeholder: 'yourname@okaxis' },
{ key: 'paypal', label: 'PayPal / payment email', icon: 'fa-brands fa-paypal', placeholder: 'you@example.com' },
{ key: 'bankHolder', label: 'Bank account holder name', icon: 'fa-solid fa-building-columns', placeholder: 'Name on the account' },
{ key: 'bankAccount', label: 'Bank account number', icon: 'fa-solid fa-hashtag', placeholder: 'Account number' },
{ key: 'bankIfsc', label: 'IFSC / SWIFT code', icon: 'fa-solid fa-code-branch', placeholder: 'e.g. HDFC0001234' },
{ key: 'wallet', label: 'Crypto wallet address (optional)', icon: 'fa-brands fa-bitcoin', placeholder: 'Wallet address' }
];
function savePayoutAddress(e) {
e.preventDefault();
if (!isOwner()) { showToast('Owner access required.', 'error'); return; }
const next = {};
PAYOUT_FIELDS.forEach(f => {
const el = document.getElementById('payout-' + f.key);
next[f.key] = el ? el.value.trim().slice(0, 120) : '';
});
if (next.upi && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(next.upi)) {
showToast('That UPI ID doesn\'t look right (example: name@okaxis).', 'error'); return;
}
if (next.paypal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.paypal)) {
showToast('That payment email doesn\'t look right.', 'error'); return;
}
if (next.bankAccount && !/^[0-9A-Za-z\- ]{6,34}$/.test(next.bankAccount)) {
showToast('Bank account number should be 6-34 letters/digits.', 'error'); return;
}
state.payout = next;
showToast('Payout address saved.', 'success');
render();
}
function clearPayoutAddress() {
if (!isOwner()) return;
if (!confirm('Clear all saved payout details?')) return;
state.payout = defaultPayout();
showToast('Payout details cleared.', 'info');
render();
}
function copyPayoutField(key) {
const v = state.payout && state.payout[key];
if (v) copyTextToClipboard(v, 'Payout detail');
}
function toggleOwnerSetting(key) {
if (!isOwner()) return;
state.settings[key] = !state.settings[key];
if (key === 'storeLogs' && !state.settings.storeLogs) state.sales = [];
showToast(key === 'storeLogs'
? (state.settings.storeLogs ? 'Payment log will be stored.' : 'Payment log is off and the existing log was erased.')
: (state.settings.storePayout ? 'Payout details will be saved on this device.' : 'Payout details are no longer saved to this device (they last until you close the tab).'), 'info');
render();
}
function resetPaymentLog() {
if (!isOwner()) return;
if (!confirm('Erase the payment log (buyer emails, listings, dates)? Revenue and plan totals stay.')) return;
state.sales = [];
showToast('Payment log erased.', 'success');
render();
}
function resetRevenue() {
if (!isOwner()) return;
if (!confirm('Reset ALL revenue: totals, plan counts and the payment log to zero? This cannot be undone.')) return;
state.sales = [];
state.totalRevenueCollected = 0;
state.stats = defaultStats();
showToast('Revenue reset to zero.', 'success');
render();
}
function wipeAllSiteData() {
if (!isOwner()) return;
if (!confirm('Wipe EVERYTHING saved by this site in this browser (accounts, listings, revenue, payout details) and sign out?')) return;
try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
window.__wiping = true; // stops the page from re-saving on the way out
window.location.reload();
}
function maskMiddle(v) {
const t = String(v || '');
return t.length <= 4 ? t : '\u2022'.repeat(Math.min(t.length - 4, 10)) + t.slice(-4);
}
function renderRevenueView() {
const sales = Array.isArray(state.sales) ? state.sales : [];
const now = Date.now();
const sum = (arr) => arr.reduce((t, x) => t + (x.amount || 0), 0);
const trackedTotal = sum(sales);
const earlier = Math.max(0, (state.totalRevenueCollected || 0) - trackedTotal); // paid before tracking existed
const total = trackedTotal + earlier;
const today = new Date(); today.setHours(0, 0, 0, 0);
const todayAmt = sum(sales.filter(x => x.at >= today.getTime()));
const d30Amt = sum(sales.filter(x => x.at >= now - 30 * MS_PER_DAY));
const plans = ['daily', 'weekly', 'monthly'].map(p => ({ key: p, count: state.stats.plans[p].count, amount: state.stats.plans[p].amount }));
const plansTotal = plans.reduce((t, p) => t + p.count, 0);
const stat = (label, value, color, sub) => `
<div class="glass-card rounded-2xl p-5">
<div class="text-[11px] uppercase tracking-wider font-bold text-zinc-500 mb-1">${label}</div>
<div class="text-2xl font-black ${color}">${value}</div>
${sub ? `<div class="text-[11px] text-zinc-500 mt-0.5">${sub}</div>` : ''}
</div>`;
const planCard = (p, icon, hint) => `
<div class="rounded-2xl bg-zinc-950/80 border border-zinc-800 p-4">
<div class="flex items-center gap-2 text-xs font-bold text-zinc-300 mb-1"><i class="${icon} text-violet-400"></i> ${p.key.charAt(0).toUpperCase() + p.key.slice(1)} plans</div>
<div class="text-3xl font-black text-white">${p.count}</div>
<div class="text-[11px] text-zinc-500">${hint} &bull; $${p.amount} earned</div>
</div>`;
const payout = state.payout || {};
const hasPayout = PAYOUT_FIELDS.some(f => payout[f.key]);
const savedRow = (f) => payout[f.key] ? `
<div class="flex items-center justify-between gap-3 py-2 border-t border-zinc-800/80 first:border-t-0">
<div class="min-w-0">
<div class="text-[10px] uppercase tracking-wider font-bold text-zinc-500">${f.label}</div>
<div class="text-sm font-semibold text-white truncate">${escapeHtml(f.key === 'bankAccount' ? maskMiddle(payout[f.key]) : payout[f.key])}</div>
</div>
<button onclick="copyPayoutField('${f.key}')" class="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[11px] font-bold shrink-0"><i class="fa-regular fa-copy"></i> Copy</button>
</div>` : '';
return `
<div class="w-full">
<button onclick="navigateTo('owner')" class="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 mb-5 transition-colors">
<i class="fa-solid fa-arrow-left"></i> Back to Owner Panel
</button>
<div class="mb-8">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold mb-2">
<i class="fa-solid fa-crown"></i> Owner &bull; ${escapeHtml(state.user.email)}
</div>
<h1 class="text-3xl sm:text-4xl font-black text-white tracking-tight">Revenue</h1>
<p class="text-sm text-zinc-400 mt-1">Money collected, plans bought, and where your money is paid out.</p>
</div>
<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
${stat('Total revenue', '$' + total, 'text-emerald-400', earlier ? `incl. $${earlier} from before tracking` : '')}
${stat('Last 30 days', '$' + d30Amt, 'text-emerald-300')}
${stat('Today', '$' + todayAmt, 'text-white')}
${stat('Plans bought', plansTotal, 'text-violet-300', `${state.stats.kinds.want} creator &bull; ${state.stats.kinds.offer} sponsor`)}
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 mb-6">
<h2 class="text-lg font-extrabold text-white mb-3">Plans bought</h2>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
${planCard(plans[0], 'fa-solid fa-sun', '1&ndash;6 days')}
${planCard(plans[1], 'fa-solid fa-calendar-week', '7&ndash;29 days')}
${planCard(plans[2], 'fa-solid fa-calendar', '30+ days')}
</div>
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 mb-6">
<div class="flex items-start justify-between gap-3 mb-4">
<div>
<h2 class="text-lg font-extrabold text-white">Payout address</h2>
<p class="text-xs text-zinc-400 mt-0.5">Where your money should come in. Fill in any you use.</p>
</div>
${hasPayout ? `<span class="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold shrink-0">Saved</span>` : `<span class="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold shrink-0">Not set</span>`}
</div>
${hasPayout ? `<div class="mb-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 px-4 py-1">${PAYOUT_FIELDS.map(savedRow).join('')}</div>` : ''}
<form onsubmit="savePayoutAddress(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
${PAYOUT_FIELDS.map(f => `
<div>
<label for="payout-${f.key}" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5"><i class="${f.icon} text-violet-400 mr-1"></i>${f.label}</label>
<input id="payout-${f.key}" type="text" maxlength="120" autocomplete="off" value="${escapeHtml(payout[f.key] || '')}" placeholder="${escapeHtml(f.placeholder)}"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none">
</div>`).join('')}
<div class="sm:col-span-2 flex flex-col sm:flex-row gap-3 pt-1">
<button type="submit" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold flex items-center justify-center gap-2"><i class="fa-solid fa-floppy-disk"></i> Save payout address</button>
${hasPayout ? `<button type="button" onclick="clearPayoutAddress()" class="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-rose-600/30 text-zinc-300 hover:text-rose-300 text-sm font-bold">Clear</button>` : ''}
</div>
</form>
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 mb-6">
<h2 class="text-lg font-extrabold text-white">Logs &amp; storage</h2>
<p class="text-xs text-zinc-400 mt-0.5 mb-4">Card numbers, expiry, CVC and UPI IDs typed at checkout are never saved. Choose what else this device keeps.</p>
${(() => { const sw = (key, title, desc) => `
<div class="flex items-center justify-between gap-3 py-3 border-t border-zinc-800/80">
<div class="min-w-0"><div class="text-sm font-bold text-white">${title}</div><div class="text-[11px] text-zinc-500">${desc}</div></div>
<button onclick="toggleOwnerSetting('${key}')" role="switch" aria-checked="${state.settings[key]}" class="shrink-0 w-12 h-7 rounded-full p-0.5 transition-colors ${state.settings[key] ? 'bg-emerald-500' : 'bg-zinc-700'}"><span class="block w-6 h-6 rounded-full bg-white transition-transform ${state.settings[key] ? 'translate-x-5' : ''}"></span></button>
</div>`;
return sw('storeLogs', 'Store payment log', 'Buyer email, listing, method and date per payment. Off = erased and not saved; totals and plan counts still count.')
+ sw('storePayout', 'Save payout details on this device', 'Off = payout details are kept only until you close the tab.'); })()}
<div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-800/80">
<button onclick="resetPaymentLog()" class="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-bold"><i class="fa-solid fa-eraser"></i> Erase payment log</button>
<button onclick="resetRevenue()" class="px-4 py-2.5 rounded-xl bg-amber-600/20 hover:bg-amber-600/35 text-amber-300 text-xs font-bold"><i class="fa-solid fa-rotate-left"></i> Reset revenue to zero</button>
<button onclick="wipeAllSiteData()" class="px-4 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 text-xs font-bold"><i class="fa-solid fa-triangle-exclamation"></i> Wipe all site data</button>
</div>
</div>
<div class="glass-card rounded-3xl p-5 sm:p-6 overflow-x-auto">
<h2 class="text-lg font-extrabold text-white mb-3">Payments (${sales.length})</h2>
${sales.length === 0 ? `<p class="text-sm text-zinc-400">${state.settings.storeLogs ? 'No logged payments yet. Payments appear here as people buy plans.' : 'Payment log is switched off, so individual payments are not kept.'}</p>` : `
<table class="w-full text-xs text-left">
<thead class="text-[10px] uppercase tracking-wider text-zinc-500">
<tr><th class="pb-2">Date</th><th class="pb-2">Buyer</th><th class="pb-2">Listing</th><th class="pb-2">Plan</th><th class="pb-2">Method</th><th class="pb-2 text-right">Amount</th></tr>
</thead>
<tbody>
${sales.map(x => `
<tr class="border-t border-zinc-800/80">
<td class="py-2.5 pr-3 text-zinc-400 whitespace-nowrap">${new Date(x.at).toLocaleString()}</td>
<td class="py-2.5 pr-3 text-zinc-300 max-w-[170px] truncate">${escapeHtml(x.buyerEmail || '-')}</td>
<td class="py-2.5 pr-3 text-white font-semibold max-w-[150px] truncate"><span class="px-1.5 py-0.5 mr-1 rounded-full text-[10px] font-bold ${x.kind === 'want' ? 'bg-rose-500/15 text-rose-300' : 'bg-violet-500/15 text-violet-300'}">${x.kind === 'want' ? 'Want' : 'Offer'}</span>${escapeHtml(x.listingName || '')}</td>
<td class="py-2.5 pr-3 text-zinc-300 whitespace-nowrap">${escapeHtml(x.plan)} &bull; ${x.days}d</td>
<td class="py-2.5 pr-3 text-zinc-400">${escapeHtml(x.method || '')}</td>
<td class="py-2.5 text-right text-emerald-400 font-bold">$${x.amount}</td>
</tr>`).join('')}
</tbody>
</table>`}
</div>
</div>
`;
}
function selectRole(role) {
state.role = role;
if (role === 'youtuber') {
navigateTo(state.youtuberUsername ? 'yt-wants' : 'yt-username');
} else {
navigateTo(state.companyUsername ? 'co-window' : 'co-username');
}
}
function renderYoutuberUsernameView() {
return `
<div class="max-w-lg mx-auto w-full">
<button onclick="navigateTo('role-select')" class="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 mb-6 transition-colors">
<i class="fa-solid fa-arrow-left"></i> Back to Role Selection
</button>
<div class="glass-card rounded-3xl p-7 sm:p-10 shadow-2xl">
<div class="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 text-xl mb-5">
<i class="fa-solid fa-wand-magic-sparkles"></i>
</div>
<h2 class="text-2xl sm:text-3xl font-black text-white mb-2">
Username <span class="text-rose-400">(create a unique one (cuz ur unique))</span>
</h2>
<p class="text-sm text-zinc-400 mb-6">
This handle will be displayed to companies looking to sponsor your channel.
</p>
<form onsubmit="submitYoutuberUsername(event)" class="space-y-5">
<div>
<label for="yt-username-input" class="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Your Unique Creator Handle</label>
<div class="relative">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">@</span>
<input id="yt-username-input" type="text" required minlength="2" maxlength="30"
value="${escapeHtml(state.youtuberUsername)}"
placeholder="e.g. UltraCreator99"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-rose-500 rounded-2xl pl-9 pr-4 py-3.5 text-white font-semibold placeholder-zinc-600 focus:outline-none transition-colors">
</div>
</div>
<button type="submit" class="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-400 hover:to-orange-400 text-white font-extrabold text-base shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all">
<span>Continue</span>
<i class="fa-solid fa-arrow-right"></i>
</button>
</form>
</div>
</div>
`;
}
function submitYoutuberUsername(e) {
e.preventDefault();
const val = document.getElementById('yt-username-input').value.trim().replace(/^@+/, '');
if (!val) return;
if (isUsernameTaken(val, 'want')) {
showToast(`@${val} is already taken by another creator. Try a different handle.`, 'error');
return;
}
state.youtuberUsername = val;
updateNavbar();
navigateTo('yt-wants');
}
function renderYoutuberWantsView() {
return `
<div class="max-w-3xl mx-auto w-full">
<div class="rounded-3xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-violet-600/20 border border-amber-500/30 p-6 sm:p-8 mb-8 text-center relative overflow-hidden">
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
<i class="fa-solid fa-crown"></i> Creator Hub &bull; @${escapeHtml(state.youtuberUsername)}
</div>
<h1 class="text-4xl sm:text-6xl font-black tracking-tight gold-text mb-2">
Become rich
</h1>
<p class="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto">
Set your sponsorship terms below or jump straight into active brand deals ready to pay creators today.
</p>
</div>
<div class="glass-card rounded-3xl p-6 sm:p-9 shadow-2xl">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-800">
<div>
<h2 class="text-2xl font-black text-white">Create ur wants</h2>
<p class="text-sm text-zinc-400">Enter your wants in the boxes</p>
</div>
<button type="button" onclick="navigateTo('marketplace', 'offers')" class="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-violet-300 text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-colors">
<i class="fa-solid fa-eye"></i> Skip to Show Offers
</button>
</div>
<form id="yt-wants-form" onsubmit="publishYoutuberWants(event)" class="space-y-5">
<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
1. Money u want <span class="text-rose-400">*</span>
</label>
<div class="relative">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 font-bold">$</span>
<input id="yt-money" type="text" required placeholder="e.g. 500 or $500 / video"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-2xl pl-9 pr-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
2. Your channel URL <span class="text-rose-400">*</span>
</label>
<input id="yt-url" type="url" required placeholder="https://youtube.com/@yourchannel"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
<div class="sm:col-span-2">
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
User Website <span class="text-zinc-500">(optional — portfolio, link-in-bio, or creator site)</span>
</label>
<input id="yt-website" type="url" placeholder="https://yourcreatorwebsite.com"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
${categoryFieldHtml('yt', 'violet')}
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
3. Your contact email <span class="text-rose-400">*</span>
</label>
<input id="yt-email" type="email" required value="${state.user ? escapeHtml(state.user.email) : ''}" placeholder="sponsor-inquiries@gmail.com"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
4. Are you negotiable or not <span class="text-zinc-500">(optional)</span>
</label>
<select id="yt-negotiable" class="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-2xl px-4 py-3 text-white text-sm font-medium focus:outline-none">
<option value="Negotiable">Yes — Negotiable</option>
<option value="Fixed Price">No — Fixed Price</option>
<option value="Open to Product + Cash">Open to Product + Cash</option>
</select>
</div>
</div>
<div class="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-5">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
<div class="flex-1">
<label for="yt-days" class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
5. How many days <span class="text-rose-400">*</span>
</label>
<p class="text-xs text-zinc-500">Your listing automatically disappears after these days expire.</p>
</div>
<div class="flex items-center gap-2">
<button type="button" onclick="setInputDays('yt-days', 1, 'yt')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">1d</button>
<button type="button" onclick="setInputDays('yt-days', 7, 'yt')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">7d</button>
<button type="button" onclick="setInputDays('yt-days', 30, 'yt')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">30d</button>
<input id="yt-days" type="number" min="1" max="365" value="7" required oninput="updateYoutuberPricePreview()"
class="w-24 bg-zinc-900 border border-violet-500/50 rounded-xl px-3 py-2 text-center text-white font-extrabold text-base focus:outline-none">
</div>
</div>
<div id="yt-price-breakdown" class="pt-4 border-t border-zinc-800/80"></div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
<button type="submit" id="yt-publish-btn" class="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-base shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2.5 transition-all">
<i class="fa-solid fa-rocket"></i>
<span id="yt-publish-btn-text">6. Pay &amp; Public ur needs</span>
</button>
<button type="button" onclick="navigateTo('marketplace', 'offers')" class="w-full py-4 px-6 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-base shadow-lg shadow-violet-600/25 flex items-center justify-center gap-2.5 transition-all">
<i class="fa-solid fa-briefcase"></i>
<span>7. Show offers</span>
</button>
</div>
</form>
</div>
</div>
`;
}
function setInputDays(inputId, days, mode) {
const el = document.getElementById(inputId);
if (el) {
el.value = days;
if (mode === 'yt') updateYoutuberPricePreview();
else updateCompanyPricePreview();
}
}
function updateYoutuberPricePreview() {
const daysEl = document.getElementById('yt-days');
const container = document.getElementById('yt-price-breakdown');
const btnText = document.getElementById('yt-publish-btn-text');
if (!daysEl || !container) return;
const pricing = calculatePricing(daysEl.value, 'youtuber');
if (btnText) {
btnText.textContent = pricing.total === 0 ? '6. Publish ur needs (Free)' : `6. Pay $${pricing.total} & Public ur needs`;
}
container.innerHTML = `
<div class="flex flex-wrap items-center justify-between gap-3 mb-3">
<span class="text-xs font-bold text-zinc-400">
Public Visibility Pricing (${escapeHtml(pricing.appliedTier)}):
</span>
<span class="text-xl font-black text-emerald-400">
$${pricing.total}
<span class="text-xs font-medium text-zinc-400">for ${pricing.days} day${pricing.days > 1 ? 's' : ''}</span>
</span>
</div>
<div class="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days < 7 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Daily</div>
<div class="text-sm font-bold text-white">$${pricing.dailyRate}/day</div>
</div>
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days >= 7 && pricing.days < 30 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Weekly</div>
<div class="text-sm font-bold text-white">$${pricing.weeklyRate}/wk</div>
</div>
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days >= 30 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Monthly</div>
<div class="text-sm font-bold text-white">$${pricing.monthlyRate}/mo</div>
</div>
</div>
`;
}
function publishYoutuberWants(e) {
e.preventDefault();
const rawMoney = document.getElementById('yt-money').value.trim();
const formattedMoney = rawMoney.startsWith('$') ? rawMoney : `$${rawMoney}`;
const channelUrl = document.getElementById('yt-url').value.trim();
const userWebsite = sanitizeWebsiteUrl(document.getElementById('yt-website') ? document.getElementById('yt-website').value.trim() : '');
const contactEmail = document.getElementById('yt-email').value.trim();
const negotiable = document.getElementById('yt-negotiable').value;
const category = normalizeCategory(document.getElementById('yt-category') ? document.getElementById('yt-category').value : '');
const pricing = calculatePricing(document.getElementById('yt-days').value || 7, 'youtuber');
const days = pricing.days;
if (!isValidYoutubeUrl(channelUrl)) {
showToast('Please enter a valid YouTube channel URL (https://youtube.com/@yourchannel).', 'error');
return;
}
const newWant = {
id: 'want-' + Date.now(),
ownerEmail: state.user ? state.user.email : '',
availability: 'online',
youtuberUsername: state.youtuberUsername || 'Creator',
moneyWanted: formattedMoney,
category,
channelUrl,
userWebsite,
contactEmail,
negotiable,
days,
pricePaid: pricing.total,
createdAt: Date.now(),
expiresAt: Date.now() + (days * MS_PER_DAY)
};
openPaymentModal('want', newWant, pricing);
}
function renderCompanyUsernameView() {
return `
<div class="max-w-lg mx-auto w-full">
<button onclick="navigateTo('role-select')" class="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 mb-6 transition-colors">
<i class="fa-solid fa-arrow-left"></i> Back to Role Selection
</button>
<div class="glass-card rounded-3xl p-7 sm:p-10 shadow-2xl">
<div class="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl mb-5">
<i class="fa-solid fa-sack-dollar"></i>
</div>
<h2 class="text-2xl sm:text-3xl font-black text-white mb-2">
Enter username pls <span class="text-emerald-400">(u are making me rich)</span>
</h2>
<p class="text-sm text-zinc-400 mb-6">
Create your sponsor handle to manage your brand sponsorship ads.
</p>
<form onsubmit="submitCompanyUsername(event)" class="space-y-5">
<div>
<label for="co-username-input" class="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">Sponsor / Brand Username</label>
<div class="relative">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">@</span>
<input id="co-username-input" type="text" required minlength="2" maxlength="30"
value="${escapeHtml(state.companyUsername)}"
placeholder="e.g. NovaTech_Sponsors"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl pl-9 pr-4 py-3.5 text-white font-semibold placeholder-zinc-600 focus:outline-none transition-colors">
</div>
</div>
<button type="submit" class="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-base shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all">
<span>Enter Creator Window</span>
<i class="fa-solid fa-arrow-right"></i>
</button>
</form>
</div>
</div>
`;
}
function submitCompanyUsername(e) {
e.preventDefault();
const val = document.getElementById('co-username-input').value.trim().replace(/^@+/, '');
if (!val) return;
if (isUsernameTaken(val, 'offer')) {
showToast(`@${val} is already used by another sponsor. Try a different username.`, 'error');
return;
}
state.companyUsername = val;
updateNavbar();
navigateTo('co-window');
}
function renderCompanyCreatorWindowView() {
const myOffers = getMyListings().offers;
return `
<div class="max-w-4xl mx-auto w-full">
<div class="glass-card rounded-3xl p-5 sm:p-10 text-center mb-8 border border-emerald-500/25 relative overflow-hidden">
<div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold mb-4">
<i class="fa-solid fa-shield-halved"></i> Sponsor Creator Window &bull; @${escapeHtml(state.companyUsername)}
</div>
<h1 class="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
Ready to sponsor top YouTubers?
</h1>
<p class="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
Launch a sponsorship offer in seconds or browse YouTubers who have already posted their channel rates.
</p>
<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
<button onclick="navigateTo('co-create')" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-lg shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02]">
<i class="fa-solid fa-plus-circle text-xl"></i>
<span>Create offer</span>
</button>
<button onclick="navigateTo('marketplace', 'wants')" class="w-full sm:w-auto px-6 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold text-base flex items-center justify-center gap-2.5 transition-all">
<i class="fa-brands fa-youtube text-rose-500"></i>
<span>Browse YouTubers (${getActiveItems(state.wants).length})</span>
</button>
</div>
</div>
<div>
<h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
<i class="fa-solid fa-layer-group text-emerald-400"></i>
<span>Your Active Offers (${myOffers.length})</span>
</h3>
${myOffers.length === 0 ? `
<div class="glass-card rounded-3xl p-8 text-center text-zinc-400 text-sm">
You haven't published any sponsorship offers under <strong class="text-white">@${escapeHtml(state.companyUsername)}</strong> yet. Click <strong class="text-emerald-400">"Create offer"</strong> above to launch your first ad!
</div>
` : `
<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
${myOffers.map(offer => renderOfferCard(offer)).join('')}
</div>
`}
</div>
</div>
`;
}
function renderCompanyCreateOfferView() {
return `
<div class="max-w-3xl mx-auto w-full">
<button onclick="navigateTo('co-window')" class="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1.5 mb-5 transition-colors">
<i class="fa-solid fa-arrow-left"></i> Back to Creator Window
</button>
<div class="glass-card rounded-3xl p-6 sm:p-9 shadow-2xl">
<div class="pb-5 mb-6 border-b border-zinc-800">
<span class="text-xs font-bold uppercase tracking-wider text-emerald-400">Sponsor Ad Builder</span>
<h2 class="text-2xl sm:text-3xl font-black text-white mt-1">Enter about offer in given boxes</h2>
</div>
<form onsubmit="publishCompanyOffer(event)" class="space-y-5">
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
1. Enter about product <span class="text-rose-400">*</span>
</label>
<textarea id="co-product" rows="3" required placeholder="Describe your product, app, or brand and what kind of shoutout/integration you want..."
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none"></textarea>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
Amount willing to give <span class="text-rose-400">*</span>
</label>
<div class="relative">
<span class="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 font-bold">$</span>
<input id="co-budget" type="text" required placeholder="e.g. 500 or $500 / video"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl pl-9 pr-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
2. Subscribers required <span class="text-rose-400">*</span>
</label>
<input id="co-subs" type="text" required placeholder="e.g. 10K+ Subscribers"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
3. Should be short or long video <span class="text-rose-400">*</span>
</label>
<select id="co-videotype" class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium focus:outline-none">
<option value="Short">Short (YouTube Shorts)</option>
<option value="Long Video">Long Video (Dedicated / Mid-roll)</option>
<option value="Both (Short & Long)">Both (Short &amp; Long Video)</option>
</select>
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
4. Business email <span class="text-rose-400">*</span>
</label>
<input id="co-email" type="email" required value="${state.user ? escapeHtml(state.user.email) : ''}" placeholder="partnerships@company.com"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
<div>
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
5. Company name <span class="text-rose-400">*</span>
</label>
<input id="co-name" type="text" required placeholder="e.g. Acme Tech Inc."
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
<div class="sm:col-span-2">
<label class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
User / Company Website <span class="text-zinc-500">(optional — product or landing page URL)</span>
</label>
<input id="co-website" type="url" placeholder="https://yourcompanywebsite.com"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-2xl px-4 py-3 text-white text-sm font-medium placeholder-zinc-600 focus:outline-none">
</div>
${categoryFieldHtml('co', 'emerald')}
</div>
<div class="bg-zinc-950/90 border border-zinc-800 rounded-2xl p-5">
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
<div class="flex-1">
<label for="co-days" class="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
6. How many days <span class="text-rose-400">*</span>
</label>
<p class="text-xs text-zinc-500">7. Show prices (according to days / week / months) — auto-expires after days end.</p>
</div>
<div class="flex items-center gap-2">
<button type="button" onclick="setInputDays('co-days', 1, 'co')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">1d</button>
<button type="button" onclick="setInputDays('co-days', 7, 'co')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">7d</button>
<button type="button" onclick="setInputDays('co-days', 30, 'co')" class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300">30d</button>
<input id="co-days" type="number" min="1" max="365" value="7" required oninput="updateCompanyPricePreview()"
class="w-24 bg-zinc-900 border border-emerald-500/50 rounded-xl px-3 py-2 text-center text-white font-extrabold text-base focus:outline-none">
</div>
</div>
<div id="co-price-breakdown" class="pt-4 border-t border-zinc-800/80"></div>
</div>
<button type="submit" id="co-publish-btn" class="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-lg shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01]">
<i class="fa-solid fa-paper-plane"></i>
<span id="co-publish-btn-text">8. Pay &amp; Publish offer</span>
</button>
</form>
</div>
</div>
`;
}
function updateCompanyPricePreview() {
const daysEl = document.getElementById('co-days');
const container = document.getElementById('co-price-breakdown');
const btnText = document.getElementById('co-publish-btn-text');
if (!daysEl || !container) return;
const pricing = calculatePricing(daysEl.value, 'company');
if (btnText) {
btnText.textContent = pricing.total === 0 ? '8. Publish offer (Free)' : `8. Pay $${pricing.total} & Publish offer`;
}
container.innerHTML = `
<div class="flex flex-wrap items-center justify-between gap-3 mb-3">
<span class="text-xs font-bold text-zinc-400">
${escapeHtml(pricing.appliedTier)}
</span>
<span class="text-2xl font-black text-emerald-400">
$${pricing.total}
<span class="text-xs font-normal text-zinc-400">total for ${pricing.days} day${pricing.days > 1 ? 's' : ''}</span>
</span>
</div>
<div class="grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days < 7 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Daily</div>
<div class="text-sm font-bold text-white">$${pricing.dailyRate}/day</div>
</div>
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days >= 7 && pricing.days < 30 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Weekly</div>
<div class="text-sm font-bold text-white">$${pricing.weeklyRate}/wk</div>
</div>
<div class="p-2 rounded-xl bg-zinc-900 border ${pricing.days >= 30 ? 'border-emerald-500/50' : 'border-zinc-800'}">
<div class="text-[11px] text-zinc-400">Monthly</div>
<div class="text-sm font-bold text-white">$${pricing.monthlyRate}/mo</div>
</div>
</div>
`;
}
function publishCompanyOffer(e) {
e.preventDefault();
const product = document.getElementById('co-product').value.trim();
const rawBudget = document.getElementById('co-budget').value.trim();
const budgetAmount = rawBudget.startsWith('$') ? rawBudget : `$${rawBudget}`;
const subscribersRequired = document.getElementById('co-subs').value.trim();
const videoType = document.getElementById('co-videotype').value;
const businessEmail = document.getElementById('co-email').value.trim();
const companyName = document.getElementById('co-name').value.trim();
const category = normalizeCategory(document.getElementById('co-category') ? document.getElementById('co-category').value : '');
const userWebsite = sanitizeWebsiteUrl(document.getElementById('co-website') ? document.getElementById('co-website').value.trim() : '');
const pricing = calculatePricing(document.getElementById('co-days').value || 7, 'company');
const days = pricing.days;
const newOffer = {
id: 'offer-' + Date.now(),
ownerEmail: state.user ? state.user.email : '',
availability: 'online',
companyUsername: state.companyUsername || 'Sponsor',
companyName,
category,
userWebsite,
budgetAmount,
product,
subscribersRequired,
videoType,
businessEmail,
days,
pricePaid: pricing.total,
createdAt: Date.now(),
expiresAt: Date.now() + (days * MS_PER_DAY)
};
openPaymentModal('offer', newOffer, pricing);
}
function openPaymentModal(kind, item, pricing) {
state.pendingSubmission = { kind, item, pricing };
if (pricing.total === 0) {
publishPendingSubmission();
return;
}
const summaryBox = document.getElementById('payment-summary-box');
const submitBtn = document.getElementById('pay-submit-btn');
const modal = document.getElementById('payment-modal');
const title = kind === 'want'
? `YouTuber Listing (@${escapeHtml(item.youtuberUsername)})`
: `Sponsor Offer (${escapeHtml(item.companyName)})`;
summaryBox.innerHTML = `
<div class="flex items-center justify-between text-xs text-zinc-400 mb-1">
<span>${title}</span>
<span class="px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 font-bold">${pricing.days} Day${pricing.days > 1 ? 's' : ''}</span>
</div>
<div class="text-xs text-zinc-500 mb-3">${escapeHtml(pricing.appliedTier)}</div>
<div class="pt-3 border-t border-zinc-800 flex items-center justify-between">
<span class="text-sm font-bold text-zinc-300">Total Amount Due</span>
<span class="text-2xl font-black text-emerald-400">$${pricing.total}.00</span>
</div>
`;
submitBtn.innerHTML = `
<i class="fa-solid fa-lock"></i>
<span>Pay $${pricing.total}.00 &amp; Publish</span>
`;
const cardRadio = document.querySelector('input[name="pay-method"][value="Card"]');
if (cardRadio) cardRadio.checked = true;
togglePaymentFields('Card');
modal.classList.remove('hidden');
modal.classList.add('flex');
}
function closePaymentModal() {
const modal = document.getElementById('payment-modal');
modal.classList.add('hidden');
modal.classList.remove('flex');
state.pendingSubmission = null;
}
function togglePaymentFields(method) {
const container = document.getElementById('payment-method-fields');
if (!container) return;
if (method === 'Card') {
container.innerHTML = `
<div>
<label class="block text-[11px] font-semibold text-zinc-400 mb-1">Card Number</label>
<input id="pay-card-number" type="text" required maxlength="19" placeholder="4532 •••• •••• 8890"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none">
</div>
<div class="grid grid-cols-2 gap-3">
<div>
<label class="block text-[11px] font-semibold text-zinc-400 mb-1">Expiry</label>
<input id="pay-card-expiry" type="text" required maxlength="5" placeholder="09/28"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none">
</div>
<div>
<label class="block text-[11px] font-semibold text-zinc-400 mb-1">CVC</label>
<input id="pay-card-cvc" type="password" required maxlength="4" placeholder="•••"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none">
</div>
</div>
`;
} else if (method === 'UPI') {
container.innerHTML = `
<div>
<label class="block text-[11px] font-semibold text-zinc-400 mb-1">Enter UPI ID</label>
<input id="pay-upi-id" type="text" required placeholder="yourname@okaxis"
class="w-full bg-zinc-950 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none">
</div>
`;
} else {
container.innerHTML = `
<div class="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 flex items-center gap-2.5">
<i class="fa-brands fa-google text-amber-400 text-base"></i>
<span>Express checkout using <strong class="text-white">${state.user ? escapeHtml(state.user.email) : 'Google Pay'}</strong></span>
</div>
`;
}
}
function confirmAndPayListing(e) {
e.preventDefault();
if (!state.pendingSubmission) return;
publishPendingSubmission();
}
function planForDays(days) {
return days >= 30 ? 'monthly' : days >= 7 ? 'weekly' : 'daily';
}
function recordSale(kind, item, pricing) {
const plan = planForDays(pricing.days);
state.stats.plans[plan].count++;
state.stats.plans[plan].amount += pricing.total;
state.stats.kinds[kind]++;
if (!state.settings.storeLogs) return; // detailed log (buyer email, listing) is switched off
const methodEl = document.querySelector('input[name="pay-method"]:checked');
state.sales.unshift({
id: 'sale-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
kind,
plan: planForDays(pricing.days),
days: pricing.days,
amount: pricing.total,
tier: pricing.appliedTier,
buyerEmail: state.user ? state.user.email : '',
listingName: kind === 'want' ? '@' + item.youtuberUsername : item.companyName,
method: methodEl ? methodEl.value : 'Card',
at: Date.now()
});
}
function publishPendingSubmission() {
if (!state.pendingSubmission) return;
const { kind, item, pricing } = state.pendingSubmission;
const isFree = pricing.total === 0;
state.totalRevenueCollected += pricing.total;
if (!isFree) recordSale(kind, item, pricing);
closePaymentModal();
const paidMsg = isFree ? 'Published free (owner account).' : `Payment of $${pricing.total} received!`;
if (kind === 'want') {
state.wants.unshift(item);
showToast(`${paidMsg} Your creator wants are now live for ${pricing.days} day(s).`, 'success');
navigateTo('marketplace', 'wants');
} else {
state.offers.unshift(item);
showToast(`${paidMsg} Sponsorship offer published.`, 'success');
navigateTo('co-thanks');
}
}
function renderCompanyThankYouView() {
return `
<div class="max-w-xl mx-auto w-full text-center py-6">
<div class="glass-card rounded-3xl p-5 sm:p-12 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
<div class="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 text-4xl mx-auto mb-6 animate-bounce">
<i class="fa-solid fa-check"></i>
</div>
<h1 class="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">
Thank you!
</h1>
<p class="text-zinc-300 text-base sm:text-lg mb-8">
Your sponsorship offer is now live on <strong class="text-violet-400">Responsors</strong> and visible to YouTubers looking for deals.
</p>
<div class="flex flex-col sm:flex-row items-center justify-center gap-4">
<button onclick="navigateTo('co-create')" class="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-base shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2.5 transition-all">
<i class="fa-solid fa-plus"></i>
<span>Create more</span>
</button>
<button onclick="navigateTo('marketplace', 'offers')" class="w-full sm:w-auto px-7 py-4 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold text-base flex items-center justify-center gap-2.5 transition-all">
<i class="fa-solid fa-globe text-violet-400"></i>
<span>View Live Marketplace</span>
</button>
</div>
</div>
</div>
`;
}
function renderMarketplaceView() {
const activeOffers = getActiveItems(state.offers);
const activeWants = getActiveItems(state.wants);
const isOffersTab = state.marketplaceTab === 'offers';
const allTabItems = isOffersTab ? activeOffers : activeWants;
const categories = [];
allTabItems.forEach(i => {
const c = normalizeCategory(i.category);
if (c && !categories.some(x => x.toLowerCase() === c.toLowerCase())) categories.push(c);
});
categories.sort((a, b) => a.localeCompare(b));
const activeCat = state.marketplaceCategory;
return `
<div class="w-full">
<div class="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
<div>
<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 text-xs font-bold mb-2">
<i class="fa-solid fa-bolt"></i> Live Marketplace &bull; Auto-Expiring Listings
</div>
<h1 class="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
${isOffersTab ? `Active Sponsorship Offers (${activeOffers.length})` : `Creators Looking for Sponsors (${activeWants.length})`}
</h1>
<p class="text-sm text-zinc-400 mt-1">
${isOffersTab
? 'Browse active brand offers and apply to get appointed.'
: 'Browse YouTubers who posted their channel rates and appoint a creator.'}
</p>
</div>
<div class="flex w-full md:w-auto p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 self-stretch md:self-auto">
<button type="button" onclick="navigateTo('marketplace', 'offers')"
class="flex-1 md:flex-none justify-center px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${isOffersTab ? 'bg-violet-600 text-white shadow' : 'text-zinc-400 hover:text-white'}">
<i class="fa-solid fa-briefcase"></i>
<span class="truncate">Offers (${activeOffers.length})</span>
</button>
<button type="button" onclick="navigateTo('marketplace', 'wants')"
class="flex-1 md:flex-none justify-center px-3 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${!isOffersTab ? 'bg-rose-600 text-white shadow' : 'text-zinc-400 hover:text-white'}">
<i class="fa-brands fa-youtube"></i>
<span class="truncate">Creator Wants (${activeWants.length})</span>
</button>
</div>
</div>
<div class="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
<div class="relative flex-1">
<i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm pointer-events-none"></i>
<input id="marketplace-search" type="search" maxlength="80" autocomplete="off"
value="${escapeHtml(state.marketplaceSearch)}"
oninput="onMarketplaceSearch(this.value)"
aria-label="${isOffersTab ? 'Search offers' : 'Search creator wants'}"
placeholder="${isOffersTab ? 'Search offers by company, product, category, budget…' : 'Search creators by name, category, price…'}"
class="w-full bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-2xl pl-10 pr-10 py-3 text-sm text-white font-medium placeholder-zinc-500 focus:outline-none">
<button type="button" id="marketplace-search-clear" onclick="clearMarketplaceSearch()" title="Clear search"
class="${state.marketplaceSearch ? '' : 'hidden'} absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center text-xs">
<i class="fa-solid fa-xmark"></i>
</button>
</div>
${categories.length > 0 ? `
<div class="flex items-center gap-2 sm:shrink-0">
<label for="category-filter" class="text-xs font-bold text-zinc-400 flex items-center gap-1.5 shrink-0">
<i class="fa-solid fa-tag text-amber-400"></i> Category
</label>
<select id="category-filter" onchange="setMarketplaceCategory(this.value)"
class="flex-1 min-w-0 sm:flex-none bg-zinc-900 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-3 text-sm text-white font-medium focus:outline-none">
<option value="">All categories</option>
${categories.map(c => `<option value="${escapeHtml(c)}" ${c.toLowerCase() === activeCat.toLowerCase() ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
</select>
</div>` : ''}
</div>
<div id="marketplace-results">${renderMarketplaceResults()}</div>
</div>
`;
}
function renderOfferCard(offer) {
const isRevealed = !!state.revealedContacts[offer.id];
const remainingText = formatRemainingDays(offer.expiresAt);
const isOnline = (offer.availability || 'online') === 'online';
return `
<div class="glass-card glass-card-hover rounded-3xl p-4 sm:p-6 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between gap-2 mb-3">
<span class="px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-bold">
${escapeHtml(offer.videoType)}
</span>
<span class="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-semibold flex items-center gap-1">
<i class="fa-regular fa-clock"></i> ${remainingText}
</span>
</div>
<div class="mb-3 flex flex-wrap items-center gap-1.5">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${isOnline ? 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-300' : 'bg-rose-500/15 border border-rose-500/35 text-rose-300'}">
<span class="w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-rose-400'}"></span>
${isOnline ? 'Online • Available' : 'Offline • Not Available'}
</span>
${categoryChipHtml(offer.category)}
</div>
<h3 class="text-xl font-black text-white mb-0.5">${escapeHtml(offer.companyName)}</h3>
<p class="text-xs text-zinc-500 font-medium mb-2">Posted by @${escapeHtml(offer.companyUsername)}</p>
${offer.userWebsite ? `
<a href="${escapeHtml(safeHref(offer.userWebsite))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 mb-4 break-all">
<i class="fa-solid fa-globe text-[11px]"></i>
<span>${escapeHtml(offer.userWebsite)}</span>
<i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
</a>
` : `<div class="mb-2"></div>`}
<p class="text-sm text-zinc-300 leading-relaxed mb-5">
${escapeHtml(offer.product)}
</p>
</div>
<div>
<div class="p-3.5 rounded-2xl bg-zinc-950/90 border border-zinc-800/90 space-y-2 mb-4">
<div class="flex items-center justify-between">
<span class="text-xs text-zinc-400">Willing to Give:</span>
<span class="text-base font-black text-emerald-400">${escapeHtml(offer.budgetAmount || 'Negotiable')}</span>
</div>
<div class="flex items-center justify-between pt-2 border-t border-zinc-800/80">
<span class="text-xs text-zinc-400">Subscribers Req:</span>
<span class="text-xs font-extrabold text-violet-300">${escapeHtml(offer.subscribersRequired)}</span>
</div>
</div>
${isRevealed ? `
<div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2">
<div class="min-w-0">
<div class="text-[10px] uppercase font-bold text-emerald-400">Business Email</div>
<div class="text-xs font-bold text-white truncate">${escapeHtml(offer.businessEmail)}</div>
</div>
<button onclick="copyListingContact('${offer.id}')" class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-extrabold shrink-0 transition-colors">
Copy
</button>
</div>
` : `
<button onclick="revealContact('${offer.id}')" ${isOnline ? '' : 'disabled title="This listing is currently offline"'} class="w-full py-3 rounded-2xl bg-zinc-800 ${isOnline ? 'hover:bg-violet-600' : 'opacity-50 cursor-not-allowed'} text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors">
<i class="fa-solid fa-handshake"></i>
<span>Apply / Appoint</span>
</button>
`}
${ownerCardControls('offer', offer)}
</div>
</div>
`;
}
function renderWantCard(want) {
const isRevealed = !!state.revealedContacts[want.id];
const remainingText = formatRemainingDays(want.expiresAt);
const isOnline = (want.availability || 'online') === 'online';
return `
<div class="glass-card glass-card-hover rounded-3xl p-4 sm:p-6 flex flex-col justify-between">
<div>
<div class="flex items-center justify-between gap-2 mb-3">
<span class="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold">
${escapeHtml(want.negotiable)}
</span>
<span class="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-semibold flex items-center gap-1">
<i class="fa-regular fa-clock"></i> ${remainingText}
</span>
</div>
<div class="mb-3 flex flex-wrap items-center gap-1.5">
<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${isOnline ? 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-300' : 'bg-rose-500/15 border border-rose-500/35 text-rose-300'}">
<span class="w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400' : 'bg-rose-400'}"></span>
${isOnline ? 'Online • Available' : 'Offline • Not Available'}
</span>
${categoryChipHtml(want.category)}
</div>
<div class="flex items-center gap-3 mb-4">
<div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center text-white font-black text-base shrink-0">
<i class="fa-brands fa-youtube"></i>
</div>
<div class="min-w-0">
<h3 class="text-lg font-black text-white truncate">@${escapeHtml(want.youtuberUsername)}</h3>
<div class="flex flex-col gap-0.5 mt-0.5">
<a href="${escapeHtml(safeHref(want.channelUrl))}" target="_blank" rel="noopener noreferrer" class="text-xs text-violet-400 hover:text-violet-300 font-semibold inline-flex items-center gap-1 truncate max-w-full">
<span>Visit YouTube Channel</span>
<i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
</a>
${want.userWebsite ? `
<a href="${escapeHtml(safeHref(want.userWebsite))}" target="_blank" rel="noopener noreferrer" class="text-xs text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1 truncate max-w-full">
<i class="fa-solid fa-globe text-[10px]"></i>
<span class="truncate">${escapeHtml(want.userWebsite)}</span>
</a>
` : ''}
</div>
</div>
</div>
<div class="p-4 rounded-2xl bg-zinc-950/90 border border-zinc-800 mb-5">
<div class="text-[11px] uppercase tracking-wider font-bold text-zinc-500 mb-0.5">Money Wanted</div>
<div class="text-2xl font-black text-emerald-400">${escapeHtml(want.moneyWanted)}</div>
</div>
</div>
<div>
${isRevealed ? `
<div class="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-2">
<div class="min-w-0">
<div class="text-[10px] uppercase font-bold text-emerald-400">Creator Email</div>
<div class="text-xs font-bold text-white truncate">${escapeHtml(want.contactEmail)}</div>
</div>
<button onclick="copyListingContact('${want.id}')" class="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-extrabold shrink-0 transition-colors">
Copy
</button>
</div>
` : `
<button onclick="revealContact('${want.id}')" ${isOnline ? '' : 'disabled title="This listing is currently offline"'} class="w-full py-3 rounded-2xl bg-zinc-800 ${isOnline ? 'hover:bg-emerald-600' : 'opacity-50 cursor-not-allowed'} text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors">
<i class="fa-solid fa-user-check"></i>
<span>Appoint Creator</span>
</button>
`}
${ownerCardControls('want', want)}
</div>
</div>
`;
}
window.addEventListener('DOMContentLoaded', () => {
loadState();
if (state.user) state.currentView = 'role-select';
updateNavbar();
render();
setInterval(() => {
if (state.currentView === 'marketplace' && document.activeElement && document.activeElement.id === 'marketplace-search') {
onMarketplaceSearch(state.marketplaceSearch); // refresh results only, keep typing focus
} else if (['home', 'marketplace', 'my-listings', 'co-window'].includes(state.currentView)) {
render();
}
}, 60 * 1000);
});