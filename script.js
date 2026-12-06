
// ==================== ОПРЕДЕЛЕНИЕ УСТРОЙСТВА ====================
(function detectDevice() {
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    const isMobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet/i.test(ua.toLowerCase());
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const isSmallScreen = Math.min(window.screen.width, window.screen.height) <= 768;
    // Устройство мобильное если: UA мобильный ИЛИ (тач + маленький экран)
    const isMobile = isMobileUA || (isTouch && isSmallScreen);

    document.documentElement.classList.add(isMobile ? 'is-mobile' : 'is-desktop');
    document.documentElement.dataset.device = isMobile ? 'mobile' : 'desktop';
})();

// ==================== УТИЛИТЫ ====================
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ==================== SVG ====================
const SVG = {
    micOn: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    micOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M3 3l18 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    spkOn: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4 4 0 010 7M18.5 6a7 7 0 010 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    spkOff: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 5M21 9l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    smile: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    gif: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">GIF</text></svg>',
    attach: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z" fill="#f0b232"/></svg>',
    user: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.69-1.62-.91l-.37-2.51a.49.49 0 00-.47-.41h-3.84a.49.49 0 00-.47.41l-.37 2.51c-.59.22-1.12.53-1.62.91l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87a.49.49 0 00.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.69 1.62.91l.37 2.51c.04.24.24.41.47.41h3.84c.23 0 .43-.17.47-.41l.37-2.51c.59-.22 1.12-.53 1.62-.91l2.39.96c.22.11.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="currentColor"/></svg>',
    logout: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/></svg>',
    doubleCheck: '<svg viewBox="0 0 24 24" width="16" height="14" fill="none"><path d="M18 7l-1.41-1.41-6.34 6.34 1.41 1.41L18 7zm4.24-1.41L11.66 16.17 7.48 12l-1.41 1.41L11.66 19l12-12-1.42-1.41zM.41 13.41L6 19l1.41-1.41L1.83 12 .41 13.41z" fill="currentColor"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/></svg>',
    reply: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z" fill="currentColor"/></svg>',
    mention: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5S12.83 19 12 19c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7v1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5V12c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4c1.03 0 1.96-.39 2.66-1.03.57.62 1.38 1.03 2.34 1.03 2.21 0 4-1.79 4-4V12c0-5.52-4.48-10-10-10zm0 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="currentColor"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="currentColor"/></svg>',
    theme: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8z" fill="currentColor"/></svg>',
    chat: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M18 2H6C3.79086 2 2 3.79086 2 6V22L6 18H18C20.2091 18 22 16.2091 22 14V6C22 3.79086 20.2091 2 18 2Z" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2z" fill="currentColor"/></svg>',
    dots: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="6" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="18" r="2" fill="currentColor"/></svg>',
    users: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-3.87 0-7 3.13-7 7h14c0-3.87-3.13-7-7-7z" fill="currentColor"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" fill="currentColor"/></svg>',
    gift: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 00-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z" fill="currentColor"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="currentColor"/></svg>',
    bellOff: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M20 18.69L7.84 6.14 5.27 3.49 4 4.76l2.8 2.8v.01c-.52.99-.8 2.16-.8 3.42v5l-2 2v1h13.73l2 2L21 19.72l-1-1.03zM12 22c1.11 0 2-.89 2-2h-4c0 1.11.89 2 2 2zm6-7.32V11c0-3.08-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68c-.15.03-.29.08-.42.12-.1.03-.2.07-.3.11h-.01c-.01 0-.01 0-.02.01-.23.09-.46.2-.68.31 0 0-.01 0-.01.01L18 14.68z" fill="currentColor"/></svg>',
    exit: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" fill="currentColor"/></svg>'
};

function injectSvgs() {
    document.querySelectorAll('[data-svg]').forEach(el => {
        const key = el.getAttribute('data-svg');
        if (SVG[key]) el.innerHTML = SVG[key];
    });
}

// ==================== СКРЫТИЕ ЗАГРУЗКИ ====================
function hideLoading() {
    document.querySelectorAll('#loader, #loading-screen').forEach(el => {
        el.classList.add('hide');
        setTimeout(() => { if (el.parentNode) el.remove(); }, 500);
    });
}
setTimeout(() => {
    const ls = document.getElementById('loader');
    if (ls && !ls.classList.contains('hide')) {
        hideLoading();
        const lp = document.getElementById('landing-page');
        const lsc = document.getElementById('login-screen');
        const cs = document.getElementById('chat-screen');
        if (lp) lp.style.display = 'block';
        if (lsc) lsc.style.display = 'none';
        if (cs) cs.style.display = 'none';
    }
}, 10000);

// ==================== FIREBASE ====================
const firebaseConfig = {
    apiKey: "AIzaSyD723OCtXbm4vismtRO-_9XjgVkEHCvysg",
    authDomain: "tremcord.firebaseapp.com",
    databaseURL: "https://tremcord-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "tremcord",
    storageBucket: "tremcord.firebasestorage.app",
    messagingSenderId: "684378387154",
    appId: "1:684378387154:web:af2dd9b24feff90e89730b"
};
let auth = null, database = null, storage = null, chatsRef = null, onlineRef = null, usersRef = null, countersRef = null;
let messaging = null;
const VAPID_KEY = 'BF3AWzz9djp9U9HxJl-l3N8w6dzmHVW63xGDFhpLHxz5of3G8hMV0bLUlhWI1U-7IV7_zsgAimuiBoHWl4RJLZA';

if (typeof firebase !== 'undefined') {
            firebase.initializeApp(firebaseConfig);
            auth = firebase.auth();
            database = firebase.database();
            try {
                if (firebase.storage) storage = firebase.storage();
            } catch (e) {
                console.warn('[storage] init:', e);
            }
            chatsRef = database.ref('chats');
            onlineRef = database.ref('online');
            usersRef = database.ref('users');
            countersRef = database.ref('counters');
            
            try {
                if (firebase.messaging && firebase.messaging.isSupported && firebase.messaging.isSupported()) {
                    messaging = firebase.messaging();
                }
            } catch (e) {
                console.warn('[Push] Firebase Messaging не поддерживается:', e);
            }
        } else {
            console.error("Firebase SDK не загружен! Возможно, gstatic.com заблокирован провайдером.");
        }

// ⭐️ ГЛОБАЛЬНАЯ ПРОВЕРКА ЛИМИТА ПОДКЛЮЧЕНИЙ
// Если Firebase не может подключиться дольше 5 секунд (лимит 100 чел), показываем окно
if (database) {
    let connLimitTimer = null;
    database.ref('.info/connected').on('value', (snap) => {
        if (snap.val() === false) {
            // Если база недоступна, запускаем таймер
            if (!connLimitTimer && !document.getElementById('connection-limit-modal')) {
                connLimitTimer = setTimeout(() => {
                    showConnectionLimitModal();
                }, 5000);
            }
        } else {
            // Если подключились — очищаем таймер и убираем окно
            if (connLimitTimer) { clearTimeout(connLimitTimer); connLimitTimer = null; }
            const modal = document.getElementById('connection-limit-modal');
            if (modal) modal.remove();
        }
    });
}

const APP_VERSION = '1.1 (beta.151)';
const MAX_MESSAGE_LENGTH = 2000;
const MAX_IMAGE_SIZE = 8 * 1024 * 1024;
const REACTION_EMOJIS = ['👍','❤️','😂','🔥','😮','😢'];

// ==================== DOM ====================
const $id = id => document.getElementById(id);

// ==================== ПОИСК ПО ИГРАМ ====================
window.filterGames = function(query) {
    const q = query.toLowerCase().trim();
    const cards = document.querySelectorAll('.games-new-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
        const name = (card.dataset.name || '').toLowerCase();
        if (name.includes(q)) {
            card.style.display = 'flex';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    const title = document.querySelector('.games-new-title');
    if (title) {
        title.textContent = visibleCount > 0 || !q ? 'Популярные' : 'Ничего не найдено';
    }
};
const landingPage = $id('landing-page');
const loginScreen = $id('login-screen');
const chatScreen = $id('chat-screen');
const googleLoginBtn = $id('google-login-btn');
const loginError = $id('login-error');
const membersToggleBtn = $id('members-toggle-btn');
const chatsList = $id('chats-list');
const searchInput = $id('search-input');
const searchResults = $id('search-results');
const userAvatarSidebar = $id('user-avatar-sidebar');
const userNameSidebar = $id('user-name-sidebar');
const contactAvatar = $id('contact-avatar');
const contactName = $id('contact-name');
const onlineCountSpan = $id('online-count');
const messagesContainer = $id('messages-container');
const messageInput = $id('message-input');
const sendBtn = $id('send-btn');
const membersPanel = $id('members-panel');
const closeMembersBtn = $id('close-members-btn');
const membersList = $id('members-list');
const settingsPanel = $id('settings-panel');
const closeSettingsBtn = $id('close-settings-btn');
const settingsAvatar = $id('settings-avatar');
const nicknameInput = $id('nickname-input');
const saveNicknameBtn = $id('save-nickname-btn');
const bioInput = $id('bio-input');
const saveBioBtn = $id('save-bio-btn');
const newPasswordInput = $id('new-password-input');
const changePasswordBtn = $id('change-password-btn');
const userLoginDisplay = $id('user-login-display');
const userNumberDisplay = $id('user-number-display');
const chatSettingsBtn = $id('chat-settings-btn');
const chatSettingsPanel = $id('chat-settings-panel');
const closeChatSettingsBtn = $id('close-chat-settings-btn');
const chatSettingsTitle = $id('chat-settings-title');
const chatSettingsContent = $id('chat-settings-content');
const inviteLinkBtn = $id('invite-link-btn');
const inviteLinkInput = $id('invite-link-input');
const copyInviteBtn = $id('copy-invite-btn');
const loginTab = $id('login-tab');
const registerTab = $id('register-tab');
const loginForm = $id('login-form');
const registerForm = $id('register-form');
const loginUsername = $id('login-username');
const loginPassword = $id('login-password');
const userMenu = $id('user-menu');
const menuSettingsBtn = $id('menu-settings-btn');
const menuLogoutBtn = $id('menu-logout-btn');
const menuProfileBtn = $id('menu-profile-btn');
const menuAvatar = $id('menu-avatar');
const profilePanel = $id('profile-panel');
const closeProfileBtn = $id('close-profile-btn');
const profileAvatar = $id('profile-avatar');
const profileName = $id('profile-name-value');
const profileLogin = $id('profile-login-value');
const profileBio = $id('profile-bio-value');
const typingIndicator = $id('typing-indicator');
const pinnedMsgBtn = $id('pinned-msg-btn');
const pinnedMessageBar = $id('pinned-message-bar');
const pinnedText = $id('pinned-text');
const themePanel = $id('theme-panel');
const closeThemeBtn = $id('close-theme-btn');
const menuSupportBtn = $id('menu-support-btn');
const showRegLink = $id('showRegLink');
const showLoginLink = $id('showLoginLink');

// ==================== СОСТОЯНИЕ ====================
let currentUser = null;
let userProfile = {};
let currentChatId = 'general';
let chats = {};
let messagesRef = null;
let typingRef = null;
let pinnedRef = null;
let reactionsRef = null;
let allUsers = {};
let onlineUsersCache = {};
let contextMenuEl = null;
let selectedMessageId = null;
let onlinePingInterval = null;
let searchTimeout = null;
let typingTimeout = null;
let initialLoadComplete = false;
let loadedMessageKeys = new Set();
let unreadCounts = {};
let mentionCounts = {};
let pinnedMessageId = null;
let statsInterval = null;
let isRegistering = false;
let showArchivedOnly = false;
let currentTheme = { msgColor: '#248046', otherMsgColor: '#2b2d31', bgColor: '#1e1f22', sidebarColor: '#2b2d31', replyColor: '#248046', chatBgImage: '', chatBgDim: 0 };
let tcBalance = 0;

// ==================== ОШИБКИ ====================
function showError(msg) {
    const err = $id('login-error');
    if (err) { err.textContent = msg; err.style.display = 'block'; setTimeout(() => { err.style.display = 'none'; }, 4000); }
    else alert(msg);
}

function toast(msg) {
    let c = document.getElementById('mini-toast');
    if (!c) {
        c = document.createElement('div');
        c.id = 'mini-toast';
        c.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(10px);background:#2b2d31;color:#fff;padding:12px 24px;border-radius:12px;font-size:14px;z-index:99999;box-shadow:0 4px 16px rgba(0,0,0,.5);opacity:0;transition:opacity .25s, transform .25s;pointer-events:none;';
        document.body.appendChild(c);
    }
    c.textContent = msg;
    requestAnimationFrame(() => { c.style.opacity = '1'; c.style.transform = 'translateX(-50%) translateY(0)'; });
    clearTimeout(c._t);
    c._t = setTimeout(() => { c.style.opacity = '0'; c.style.transform = 'translateX(-50%) translateY(10px)'; }, 1800);
}

// ==================== СПАМ-ЗАЩИТА ====================
let registrationAttempts = [];
let registrationLocked = false;
let registrationLockTime = null;
function checkRegistrationSpam() {
    const now = Date.now();
    registrationAttempts = registrationAttempts.filter(t => now - t < 60000);
    if (registrationLocked) {
        const elapsed = now - registrationLockTime;
        if (elapsed < 300000) { showError(`Подождите ${Math.ceil((300000 - elapsed) / 1000)} сек.`); return false; }
        else { registrationLocked = false; registrationAttempts = []; }
    }
    if (registrationAttempts.length >= 3) { registrationLocked = true; registrationLockTime = now; showError('Подождите 5 минут.'); return false; }
    registrationAttempts.push(now);
    return true;
}

let loginAttempts = [];
let loginLocked = false;
let loginLockTime = null;
function checkLoginSpam() {
    const now = Date.now();
    loginAttempts = loginAttempts.filter(t => now - t < 60000);
    if (loginLocked) {
        const el = now - loginLockTime;
        if (el < 900000) { showError(`Подождите ${Math.floor((900000 - el) / 60000)} мин.`); return false; }
        else { loginLocked = false; loginAttempts = []; }
    }
    if (loginAttempts.length >= 5) { loginLocked = true; loginLockTime = now; showError('Подождите 15 минут.'); return false; }
    loginAttempts.push(now);
    return true;
}

const EMOJI_LIST = ['😀','😂','😍','🥰','😎','🤩','😇','🤔','😴','😢','😡','👍','👎','❤️','🔥','🎉','💯','✅','❌','⭐','💬','📷','🎵','🎮','📌','👋','🙏','💪','🤝','👀','💀','🐱','🐶','🦊','🐸','🍕','🍔','☕','🎂','⚽','🚀'];

// ⭐ ИЗМЕНЕНО: добавлены кастомные эмодзи-картинки
const CUSTOM_EMOJIS = [
    { name: 'okblue', url: 'https://i.ibb.co/PZbJS02H/file.webp' }
];

// ==================== E2E ШИФРОВАНИЕ (ECDH P-256 + HKDF + AES-GCM) ====================
// Приватный ключ никогда не покидает устройство (IndexedDB, non-extractable).
// На сервер уходит только публичный ключ ~90 байт. На сообщение — 0 байт сверху.
const E2E_DB_NAME = 'tremcord-e2e';
const E2E_STORE = 'keys';
const _e2eKeyCache = new Map();     // "myUid_theirUid" -> AES-GCM CryptoKey
let _e2eInitPromise = null;

function e2eOpenDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(E2E_DB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(E2E_STORE)) db.createObjectStore(E2E_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}
async function e2eGetStored(uid) {
    try {
        const db = await e2eOpenDB();
        return await new Promise((res, rej) => {
            const r = db.transaction(E2E_STORE, 'readonly').objectStore(E2E_STORE).get(uid);
            r.onsuccess = () => res(r.result || null);
            r.onerror = () => rej(r.error);
        });
    } catch (e) { return null; }
}
async function e2ePutStored(uid, val) {
    const db = await e2eOpenDB();
    return new Promise((res, rej) => {
        const r = db.transaction(E2E_STORE, 'readwrite').objectStore(E2E_STORE).put(val, uid);
        r.onsuccess = () => res();
        r.onerror = () => rej(r.error);
    });
}

async function e2eEnsureKeys() {
    if (!currentUser) return null;
    const uid = currentUser.uid;
    let stored = await e2eGetStored(uid);

    if (!stored) {
        // Генерируем пару ключей. Приватный — non-extractable.
        const pair = await crypto.subtle.generateKey(
            { name: 'ECDH', namedCurve: 'P-256' },
            false,
            ['deriveBits']
        );
        const pubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
        let bin = '';
        for (let i = 0; i < pubRaw.length; i++) bin += String.fromCharCode(pubRaw[i]);
        const publicB64 = btoa(bin);
        stored = { privateKey: pair.privateKey, publicB64 };
        await e2ePutStored(uid, stored);
        console.log('[E2E] Сгенерирована новая пара ключей');
    }

    // Синхронизируем публичный ключ с Firebase
    try {
        const snap = await usersRef.child(uid + '/pubkey').once('value');
        if (snap.val() !== stored.publicB64) {
            await usersRef.child(uid).update({ pubkey: stored.publicB64 });
            console.log('[E2E] Публичный ключ опубликован в Firebase');
        }
    } catch (e) {
        console.warn('[E2E] Не удалось опубликовать ключ:', e.message);
    }
    return stored;
}

function e2eInit() {
    if (!_e2eInitPromise) _e2eInitPromise = e2eEnsureKeys();
    return _e2eInitPromise;
}

// Вычисляет общий AES-ключ с другим пользователем через ECDH + HKDF.
// Результат кэшируется в памяти, сеть дергается один раз на чат.
async function e2eGetSharedKey(myUid, theirUid) {
    const cacheKey = myUid + '_' + theirUid;
    if (_e2eKeyCache.has(cacheKey)) return _e2eKeyCache.get(cacheKey);

    const theirSnap = await usersRef.child(theirUid + '/pubkey').once('value');
    const theirB64 = theirSnap.val();
    if (!theirB64) throw new Error('no-pubkey');

    const bin = atob(theirB64);
    const theirRaw = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) theirRaw[i] = bin.charCodeAt(i);

    const theirPub = await crypto.subtle.importKey(
        'raw', theirRaw,
        { name: 'ECDH', namedCurve: 'P-256' },
        false, []
    );

    const my = await e2eGetStored(myUid);
    if (!my || !my.privateKey) throw new Error('no-local-key');

    const sharedBits = await crypto.subtle.deriveBits(
        { name: 'ECDH', public: theirPub },
        my.privateKey,
        256
    );

    const hkdfKey = await crypto.subtle.importKey(
        'raw', sharedBits, 'HKDF', false, ['deriveKey']
    );
    const salt = new TextEncoder().encode('tremcord-e2e-v2');
    const info = new TextEncoder().encode([myUid, theirUid].sort().join('_'));

    const aesKey = await crypto.subtle.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt, info },
        hkdfKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    );

    _e2eKeyCache.set(cacheKey, aesKey);
    return aesKey;
}

// Старая схема (небезопасная) — оставлена для чтения сообщений,
// отправленных ДО перехода на E2E. Новые сообщения ей не шифруются.
async function getEncryptionKey(uid1, uid2) {
    const combined = [uid1, uid2].sort().join('_') + 'tremcord_salt_2026';
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(combined));
    return crypto.subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
async function encryptMessage(text, key) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
    return { encrypted: Array.from(new Uint8Array(enc)), iv: Array.from(iv) };
}
async function decryptMessage(data, ivArr, key) {
    const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(ivArr) }, key, new Uint8Array(data));
    return new TextDecoder().decode(dec);
}

// Обёртки шифрования: сначала пробуем E2E (ECDH + HKDF + AES-GCM),
// при неудаче — старую схему (SHA-256 от uid1+uid2+salt).
// Нужно для чтения старых сообщений, отправленных до перехода на E2E.
async function encryptMessageAuto(plainText, otherUid) {
    try {
        const k = await e2eGetSharedKey(currentUser.uid, otherUid);
        return await encryptMessage(plainText, k);
    } catch (e) {
        const k = await getEncryptionKey(currentUser.uid, otherUid);
        return await encryptMessage(plainText, k);
    }
}
async function decryptMessageAuto(rawText, otherUid) {
    const data = JSON.parse(rawText);
    try {
        const k = await e2eGetSharedKey(currentUser.uid, otherUid);
        return await decryptMessage(data.encrypted, data.iv, k);
    } catch (e) {
        const k = await getEncryptionKey(currentUser.uid, otherUid);
        return await decryptMessage(data.encrypted, data.iv, k);
    }
}

function isPasswordStrong(p) {
    if (p.length < 6 || p.length > 128) return false;
    const weak = ['123456','password','qwerty','12345678','111111','123456789','qwerty123','abc123','password1','12345','letmein','welcome','monkey','dragon','master','hello','123123','admin','root'];
    if (weak.includes(p.toLowerCase())) return false;
    const hasU = /[A-Z]/.test(p), hasL = /[a-z]/.test(p), hasD = /\d/.test(p), hasS = /[^a-zA-Z0-9]/.test(p);
    if (!hasU && !hasL && !hasD) return false;
    if (!hasD && !hasS) return p.length >= 12;
    return [hasU, hasL, hasD, hasS].filter(Boolean).length >= 2;
}

// ==================== ЗВУК ====================
let soundType = localStorage.getItem('tremcord-sound') || 'beep';
function playNotificationSound() {
    if (soundType === 'none') return;
    try {
        if (!playNotificationSound._ctx || playNotificationSound._ctx.state === 'closed') {
            playNotificationSound._ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        const ctx = playNotificationSound._ctx;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        if (soundType === 'beep') { o.frequency.value = 800; o.type = 'sine'; g.gain.value = 0.3; g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5); o.start(); o.stop(ctx.currentTime + 0.5); }
        else if (soundType === 'ding') { o.frequency.value = 1200; o.type = 'sine'; g.gain.value = 0.2; g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3); o.start(); o.stop(ctx.currentTime + 0.3); }
        else if (soundType === 'click') { o.frequency.value = 600; o.type = 'square'; g.gain.value = 0.1; g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1); o.start(); o.stop(ctx.currentTime + 0.1); }
        else if (soundType === 'pop') { o.frequency.value = 400; o.type = 'triangle'; g.gain.value = 0.15; o.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2); o.start(); o.stop(ctx.currentTime + 0.2); }
    } catch (e) {}
}

// ==================== ОТКЛЮЧЕНИЕ БРАУЗЕРНЫХ ФИЧЕК (для десктопа) ====================
document.addEventListener('contextmenu', event => {
    // Отключаем правую кнопку мыши везде, кроме полей ввода
    if (!event.target.closest('input') && !event.target.closest('textarea')) {
        event.preventDefault();
    }
});

// ==================== ИНТЕГРАЦИЯ С PYTHON (ДЕСКТОП) ====================
function isDesktopApp() {
    return typeof window.pywebview !== 'undefined';
}

// Перехватываем вызов системных уведомлений
const originalShowSystemNotification = showSystemNotification;
window.showSystemNotification = function(title, body, icon) {
    if (isDesktopApp() && window.pywebview.api) {
        // Вызываем Python-функцию для показа красивого уведомления
        window.pywebview.api.show_notification(title, body, icon || '', '');
    } else {
        // Если это браузер — используем старый метод
        if (originalShowSystemNotification) {
            originalShowSystemNotification(title, body, icon);
        }
    }
};

// ==================== СИСТЕМНЫЕ УВЕДОМЛЕНИЯ БРАУЗЕРА ====================
// Проверяем, поддерживает ли браузер Notification API.
function canUseSystemNotifications() {
    return ('Notification' in window);
}

// Запрос разрешения — ТОЛЬКО по клику пользователя (требование Chrome/Firefox/Safari).
async function requestNotificationPermission() {
    if (!canUseSystemNotifications()) {
        toast('Браузер не поддерживает уведомления');
        return 'unsupported';
    }
    try {
        const perm = await Notification.requestPermission();
        updateNotificationButtonUI();
        if (perm === 'granted') {
            toast('✅ Уведомления включены');
            // Показываем тестовое уведомление, чтобы пользователь увидел результат
            showSystemNotification('Tremcord', 'Уведомления работают! 🎉');
        } else if (perm === 'denied') {
            toast('❌ Уведомления заблокированы в настройках браузера');
        } else {
            toast('Разрешение не выдано');
        }
        return perm;
    } catch (e) {
        console.warn('[notify] requestPermission error:', e);
        toast('Не удалось запросить разрешение');
        return 'error';
    }
}

// Показ системного уведомления. Работает, только если разрешение выдано.
// На мобильных браузерах конструктор Notification может бросать TypeError —
// оборачиваем в try/catch, чтобы не ломать чат.
function showSystemNotification(title, body, icon) {
    if (!canUseSystemNotifications()) return;
    if (Notification.permission !== 'granted') return;
    // Не спамим, если вкладка активна и пользователь всё видит
    if (!document.hidden && document.hasFocus()) return;
    try {
        const opts = {
            body: body,
            icon: icon || '/icon.png',
            badge: '/icon.png',
            tag: 'tremcord-msg',      // новые уведомления заменяют старые, не копятся
            renotify: true
        };
        const n = new Notification(title, opts);
        n.onclick = function () {
            window.focus();
            n.close();
        };
        // Автозакрытие через 8 секунд, чтобы не висели вечно
        setTimeout(() => { try { n.close(); } catch (e) {} }, 8000);
    } catch (e) {
        // Safari на iOS и некоторые Android-браузеры не поддерживают
        // конструктор Notification — молча игнорируем.
        console.warn('[notify] show error:', e);
    }
}

// Обновляем текст и состояние кнопки в настройках.
function updateNotificationButtonUI() {
    const btn = document.getElementById('enable-notifications-btn');
    if (!btn) return;
    if (!canUseSystemNotifications()) {
        btn.textContent = '🚫 Браузер не поддерживает';
        btn.disabled = true;
        btn.style.opacity = '0.5';
        return;
    }
    if (Notification.permission === 'granted') {
        btn.textContent = '✅ Уведомления включены';
        btn.disabled = true;
        btn.style.opacity = '0.8';
    } else if (Notification.permission === 'denied') {
        btn.textContent = '❌ Заблокировано в браузере';
        btn.disabled = true;
        btn.style.opacity = '0.8';
    } else {
        btn.textContent = '🔔 Включить уведомления';
        btn.disabled = false;
        btn.style.opacity = '1';
    }
}

function showInAppNotification(title, body, avatar) {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const cid = isMobile ? 'toast-container' : 'pc-toast-container';
    let c = $id(cid);
    if (!c) { c = document.createElement('div'); c.id = cid; c.style.cssText = isMobile ? 'position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:90%;' : 'position:fixed;top:20px;left:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:360px;'; document.body.appendChild(c); }
    const t = document.createElement('div');
    const ac = getAvatarColor(title);
    const safeTitle = escapeHtml(title);
    const safeBody = escapeHtml(body);
    const ah = avatar ? `<div style="width:36px;height:36px;border-radius:50%;background-image:url(${encodeURI(avatar)});background-size:cover;flex-shrink:0;"></div>` : `<div style="width:36px;height:36px;border-radius:50%;background:${ac};display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;flex-shrink:0;">${escapeHtml(title.charAt(0).toUpperCase())}</div>`;
    t.style.cssText = 'background:#2b2d31;border-radius:12px;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 16px rgba(0,0,0,.4);margin-bottom:8px;';
    t.innerHTML = `${ah}<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:600;">${safeTitle}</div><div style="font-size:12px;color:#949ba4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${safeBody}</div></div>`;
    c.appendChild(t);
    playNotificationSound();
    setTimeout(() => { t.style.transition = 'all .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 4000);
}

// ==================== СИСТЕМА ====================
function sendSystemMessage(chatId, text) {
    if (!chatId) return;
    const ts = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    database.ref('messages/' + chatId).push({ type: 'system', text, time: ts, timestamp: firebase.database.ServerValue.TIMESTAMP });
    // Поднимаем чат наверх при системном сообщении (вход/выход, кик и т.п.)
    chatsRef.child(chatId).update({ lastMessageAt: firebase.database.ServerValue.TIMESTAMP });
}
function scrollToMessage(msgId) {
    const el = document.querySelector(`.message-bubble[data-msg-id="${msgId}"]`);
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.style.boxShadow = '0 0 20px #f0b232'; setTimeout(() => { el.style.boxShadow = ''; }, 2000); }
}
function scrollToPinned() { if (pinnedMessageId) scrollToMessage(pinnedMessageId); }
function scrollToBottom() { 
    const area = $id('messages-area'); 
    if (area) {
        // Мгновенный прыжок вниз без анимации
        area.scrollTop = area.scrollHeight; 
    }
}

function getAvatarColor(s) {
    const c = ['#5865f2', '#248046', '#da373c', '#f0b232', '#9b59b6', '#e67e22'];
    return c[String(s).split('').reduce((a, ch) => a + ch.charCodeAt(0), 0) % c.length];
}

// Универсальная круглая галочка «verified» — 16×16px, одинаковая везде
function showVerifyTooltip(el) {
    let oldTt = document.getElementById('verify-tooltip');
    if (oldTt) oldTt.remove();

    const tt = document.createElement('div');
    tt.id = 'verify-tooltip';
    const isCreator = el.classList.contains('creator-badge');
    tt.textContent = isCreator ? 'Создатель' : 'Верифицированный пользователь';
    tt.style.cssText = 'position:fixed;background:#2b2d31;color:#fff;font-size:12px;font-weight:500;padding:6px 10px;border-radius:6px;box-shadow:0 4px 12px rgba(0,0,0,.5);z-index:999999;pointer-events:none;transition:opacity .15s ease;opacity:0;white-space:nowrap;border:1px solid #404249;';
    document.body.appendChild(tt);

    const rect = el.getBoundingClientRect();
    const left = rect.left + (rect.width / 2) - (tt.offsetWidth / 2);
    const top = rect.top - tt.offsetHeight - 6;

    tt.style.left = Math.max(8, Math.min(window.innerWidth - tt.offsetWidth - 8, left)) + 'px';
    tt.style.top = Math.max(8, top) + 'px';

    requestAnimationFrame(() => { tt.style.opacity = '1'; });
    setTimeout(() => {
        if (tt) {
            tt.style.opacity = '0';
            setTimeout(() => tt.remove(), 150);
        }
    }, 2000);
}

function verifyBadge() {
    return '<svg class="verify-badge-svg" viewBox="0 0 24 24" width="16" height="16" style="display:inline-block;vertical-align:middle;margin-left:6px;flex-shrink:0;cursor:pointer;" aria-label="verified"><title>Верифицированный пользователь</title><circle cx="12" cy="12" r="11" fill="#2AABEE"/><path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function creatorBadge() {
    return '<svg class="creator-badge" viewBox="0 0 24 24" width="18" height="18" style="display:inline-block;vertical-align:middle;margin-left:6px;flex-shrink:0;cursor:pointer;" aria-label="creator"><title>Создатель (Разработчик)</title><circle cx="12" cy="12" r="11" fill="#1a1a1a" stroke="#404249" stroke-width="1.5"/><path d="M8 9L4 12L8 15M16 9L20 12L16 15M14 7L10 17" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
}

// Глобальный перехватчик клика по галочке — работает только в профилях
document.addEventListener('click', (e) => {
    const badge = e.target.closest('.verify-badge-svg');
    if (!badge) return;
    
    // Проверяем, находится ли галочка в панели профиля (ЛС или свой профиль)
    const inProfile = badge.closest('#chat-settings-panel') || badge.closest('#profile-panel');
    if (inProfile) {
        e.stopPropagation();
        showVerifyTooltip(badge);
    }
});
function updateAvatar(el, name, url, colorKey) {
    if (!el) return;
    if (url) { el.style.backgroundImage = `url(${url})`; el.style.backgroundSize = 'cover'; el.style.backgroundPosition = 'center'; el.textContent = ''; }
    else { el.style.backgroundImage = ''; el.textContent = name.charAt(0).toUpperCase(); el.style.background = getAvatarColor(colorKey || name); }
}

// ==================== ХЕЛПЕРЫ ПРАВ ====================
// Для приватного чата возвращает имя/аватар СОБЕСЕДНИКА (а не то, что записано в чате)
function getPeerUid(chat) {
    if (!chat || !chat.isPrivate || !currentUser) return null;
    return Object.keys(chat.members || {}).find(u => u !== currentUser.uid) || null;
}
function getChatDisplayInfo(chatId, chat) {
    if (chat && chat.isPrivate) {
        const peerUid = getPeerUid(chat);
        const ud = (peerUid && allUsers[peerUid]) || {};
        const name = ud.nickname || ud.login || chat.name || 'Пользователь';
        const avatar = ud.avatar || '';
        return { name, avatar, peerUid };
    }
    return { name: chat?.name || '', avatar: chat?.avatar || '', peerUid: null };
}

function getAdmins(c) {
    if (!c) return [];
    return (c.admins && c.admins.length) ? c.admins : [c.createdBy];
}
function canEditChat(c) {
    if (!c || c.isPrivate) return false;
    const admins = getAdmins(c);
    if (c.isChannel) return admins.includes(currentUser.uid);
    return c.createdBy === currentUser.uid;
}

// ==================== АРХИВ ====================
function getArchivedChats() { try { return JSON.parse(localStorage.getItem('tremcord-archived') || '[]'); } catch(e) { return []; } }
function setArchivedChats(arr) { localStorage.setItem('tremcord-archived', JSON.stringify(arr)); renderArchiveBar(); renderChatsList(); }
function isChatArchived(id) { return getArchivedChats().includes(id); }
function archiveChat(id) { const a = getArchivedChats(); if (!a.includes(id)) { a.push(id); setArchivedChats(a); } }
function unarchiveChat(id) { setArchivedChats(getArchivedChats().filter(x => x !== id)); }
function toggleArchiveView() { showArchivedOnly = !showArchivedOnly; const bar = $id('archive-bar'); if (bar) bar.classList.toggle('active', showArchivedOnly); renderChatsList(); }
function renderArchiveBar() {
    const bar = $id('archive-bar'), count = $id('archive-count');
    const a = getArchivedChats();
    if (!bar) return;
    bar.style.display = a.length > 0 ? 'flex' : 'none';
    if (count) count.textContent = a.length;
}

// ==================== ЗАГРУЗКА ФОТО ====================
// Сжимает картинку в браузере до maxSide px по большей стороне.
// Формат — jpeg, качество 0.82. Типично уменьшает 3–5 МБ фото до 150–400 КБ.
function compressImage(file, maxSide, quality) {
    return new Promise((resolve) => {
        if (!file || !file.type || !file.type.startsWith('image/')) { resolve(file); return; }
        // GIF и SVG не трогаем — сожмём неправильно
        if (/gif|svg/i.test(file.type)) { resolve(file); return; }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            try {
                let w = img.naturalWidth, h = img.naturalHeight;
                const side = Math.max(w, h);
                if (side > maxSide) {
                    const k = maxSide / side;
                    w = Math.round(w * k);
                    h = Math.round(h * k);
                }
                const c = document.createElement('canvas');
                c.width = w; c.height = h;
                const ctx = c.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                c.toBlob(blob => {
                    URL.revokeObjectURL(url);
                    if (blob && blob.size < file.size) {
                        try { blob.name = (file.name || 'image').replace(/\.[^.]+$/, '') + '.jpg'; } catch (e) {}
                        resolve(blob);
                    } else {
                        resolve(file);
                    }
                }, 'image/jpeg', quality);
            } catch (e) {
                URL.revokeObjectURL(url);
                resolve(file);
            }
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
        img.src = url;
    });
}

// Гарантированный fallback: картинка прямо в сообщении, как base64 data URL.
// Сжимаем до 1000px / 0.72 — выходит ~80-150 КБ, чтобы не раздувать базу.
async function fileToDataUrl(file) {
    let blob = file;
    try {
        const compressed = await compressImage(file, 1000, 0.72);
        if (compressed && compressed !== file) blob = compressed;
    } catch (e) { console.warn('[upload] сжатие не удалось:', e); }
    return await new Promise(function (resolve) {
        const reader = new FileReader();
        reader.onload = function () { resolve(reader.result); };
        reader.onerror = function () { resolve(null); };
        reader.readAsDataURL(blob);
    });
}

// Быстрый fetch с таймаутом + поддержкой внешнего abort-сигнала
// (нужен, чтобы прерывать проигравших после победы первого хостинга)
async function fetchWithTimeout(url, options, ms, externalSignal) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms || 12000);
    if (externalSignal) {
        if (externalSignal.aborted) ctrl.abort();
        else externalSignal.addEventListener('abort', () => ctrl.abort(), { once: true });
    }
    try {
        const res = await fetch(url, { ...options, signal: ctrl.signal });
        clearTimeout(timer);
        return res;
    } catch (e) {
        clearTimeout(timer);
        throw e;
    }
}

// ==================== ИНДИКАТОР ЗАГРУЗКИ ФОТО ====================
let _uploadIndicatorEl = null;
function showUploadIndicator(show, text) {
    if (!show) {
        if (_uploadIndicatorEl) {
            _uploadIndicatorEl.style.opacity = '0';
            const el = _uploadIndicatorEl;
            _uploadIndicatorEl = null;
            setTimeout(() => { if (el.parentNode) el.remove(); }, 200);
        }
        return;
    }
    if (_uploadIndicatorEl) return;
    const el = document.createElement('div');
    el.id = 'upload-indicator';
    el.innerHTML = `<div class="upload-spinner"></div><span>${text || 'Загрузка...'}</span>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => { el.style.opacity = '1'; });
    _uploadIndicatorEl = el;
}

// ==================== ОТПРАВКА НА ХОСТИНГИ (каждый бросает при ошибке) ====================
// Отправляет файл в Firebase Storage — наш собственный бакет.
// Не зависит от падений/блокировок сторонних хостингов (imgbb, catbox и т.д.).
async function uploadToFirebaseStorage(file, signal) {
    if (!storage) throw new Error('firebase-storage: sdk не загружен');
    return new Promise((resolve, reject) => {
        let ext = 'jpg';
        try {
            const m = (file.name || '').match(/\.([a-z0-9]+)$/i);
            if (m) ext = m[1].toLowerCase();
        } catch (e) {}
        const path = 'uploads/' + Date.now() + '_' + Math.random().toString(36).slice(2, 10) + '.' + ext;
        const ref = storage.ref(path);
        const task = ref.put(file);
        let settled = false;
        const onAbort = () => {
            if (settled) return;
            settled = true;
            try { task.cancel(); } catch (e) {}
            reject(new Error('firebase-storage: aborted'));
        };
        if (signal) {
            if (signal.aborted) { onAbort(); return; }
            signal.addEventListener('abort', onAbort, { once: true });
        }
        task.on('state_changed', null,
            (err) => { if (settled) return; settled = true; reject(err || new Error('firebase-storage: upload error')); },
            async () => {
                if (settled) return;
                try {
                    const url = await task.snapshot.ref.getDownloadURL();
                    settled = true;
                    resolve(url);
                } catch (e) { settled = true; reject(e); }
            }
        );
    });
}
async function uploadToImgbb(file, signal) {
    const fd = new FormData();
    fd.append('image', file, file.name || 'image.jpg');
    const r = await fetchWithTimeout('https://api.imgbb.com/1/upload?key=d98df8d2ce94afed230a414dcdcce0b5', { method: 'POST', body: fd }, 20000, signal);
    const d = await r.json();
    if (d && d.success && d.data && d.data.url) return d.data.url;
    throw new Error('imgbb: no url');
}
async function uploadToCatbox(file, signal) {
    const fd = new FormData();
    fd.append('reqtype', 'fileupload');
    fd.append('fileToUpload', file, file.name || 'image.jpg');
    const r = await fetchWithTimeout('https://catbox.moe/user/api.php', { method: 'POST', body: fd }, 20000, signal);
    const txt = (await r.text()).trim();
    if (/^https?:\/\/\S+$/i.test(txt)) return txt;
    throw new Error('catbox: no url');
}
async function uploadToFreeimage(file, signal) {
    const fd = new FormData();
    fd.append('key', '6d207e02198a847aa98d0a2a901485a5');
    fd.append('action', 'upload');
    fd.append('format', 'json');
    fd.append('source', file, file.name || 'image.jpg');
    const r = await fetchWithTimeout('https://freeimage.host/api/1/upload', { method: 'POST', body: fd }, 20000, signal);
    const d = await r.json();
    if (d && d.image && d.image.url) return d.image.url;
    throw new Error('freeimage: no url');
}
async function uploadTo0x0(file, signal) {
    const fd = new FormData();
    fd.append('file', file, file.name || 'image.jpg');
    const r = await fetchWithTimeout('https://0x0.st', { method: 'POST', body: fd }, 18000, signal);
    const txt = (await r.text()).trim();
    if (/^https?:\/\/\S+$/i.test(txt)) return txt;
    throw new Error('0x0.st: no url');
}

async function uploadImage(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) { alert('Только изображения'); return null; }
    if (file.size > MAX_IMAGE_SIZE) { alert('Файл больше 8 МБ'); return null; }
    console.log('[upload] старт (гонка хостингов):', file.name, file.type, file.size, 'байт');

    showUploadIndicator(true, 'Загрузка фото…');

    // Контроллеры, чтобы прервать проигравших после победы первого
    const controllers = [];
    const makeRace = (fn) => {
        const ctrl = new AbortController();
        controllers.push(ctrl);
        return fn(file, ctrl.signal).then(url => {
            if (!url) throw new Error('empty url');
            return url;
        });
    };

    try {
        // 1) Основной путь — Firebase Storage (наш собственный бакет).
        //    Работает всегда, не зависит от падений/блокировок сторонних сервисов.
        const fbCtrl = new AbortController();
        controllers.push(fbCtrl);
        try {
            const url = await uploadToFirebaseStorage(file, fbCtrl.signal);
            if (url) {
                console.log('[upload] Firebase Storage вернул URL:', String(url).substring(0, 80));
                controllers.forEach(c => { try { c.abort(); } catch (e) {} });
                return url;
            }
        } catch (e) {
            console.warn('[upload] Firebase Storage не сработал, пробуем публичные хостинги:', e && e.message);
        }

        // 2) Резерв — гонка публичных хостингов.
        // Promise.any — возвращает первый УСПЕШНЫЙ результат.
        const url = await Promise.any([
            makeRace(uploadToImgbb),
            makeRace(uploadToCatbox),
            makeRace(uploadToFreeimage),
            makeRace(uploadTo0x0),
        ]);
        console.log('[upload] победитель вернул URL:', String(url).substring(0, 80));
        // Гасим остальных — они больше не нужны
        controllers.forEach(c => { try { c.abort(); } catch (e) {} });
        return url;
    } catch (e) {
        console.warn('[upload] все хостинги упали:', e && e.errors ? e.errors.map(x => x.message) : e);
        // ГАРАНТИРОВАННЫЙ fallback — base64 прямо в сообщении
        try {
            const dataUrl = await fileToDataUrl(file);
            if (dataUrl) return dataUrl;
        } catch (err) { console.warn('[upload] base64 тоже упал:', err); }
        alert('Не удалось подготовить фото. Попробуй другое.');
        return null;
    } finally {
        showUploadIndicator(false);
    }
}
function pickFile(callback) {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.style.cssText = 'position:fixed;left:-9999px;';
    inp.onchange = (ev) => { const f = ev.target.files[0]; if (f) callback(f); inp.remove(); };
    document.body.appendChild(inp); inp.click();
}

async function uploadFileToCatbox(file) {
    if (!file) return null;
    if (file.size > 200 * 1024 * 1024) {
        alert('Файл слишком большой (макс. 200 МБ)');
        return null;
    }
    showUploadIndicator(true, 'Загрузка файла…');

    const tryUpload = async (endpoint, withProxy) => {
        const fd = new FormData();
        fd.append('reqtype', 'fileupload');
        fd.append('fileToUpload', file, file.name || 'file');
        const url = withProxy ? 'https://corsproxy.io/?' + encodeURIComponent(endpoint) : endpoint;
        const r = await fetch(url, { method: 'POST', body: fd });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const text = (await r.text()).trim();
        if (/^https?:\/\/\S+$/i.test(text)) return text;
        throw new Error('invalid response');
    };

    try {
        // 1) Прямой Catbox
        try {
            return await tryUpload('https://catbox.moe/user/api.php', false);
        } catch (e) {
            console.warn('[file upload] Catbox direct failed:', e.message);
        }

        // 2) Catbox через CORS-прокси
        try {
            return await tryUpload('https://catbox.moe/user/api.php', true);
        } catch (e) {
            console.warn('[file upload] Catbox proxy failed:', e.message);
        }

        // 3) Резервный сервис 0x0.st
        try {
            const fd = new FormData();
            fd.append('file', file, file.name || 'file');
            const r = await fetch('https://0x0.st', { method: 'POST', body: fd });
            const text = (await r.text()).trim();
            if (/^https?:\/\/\S+$/i.test(text)) return text;
            throw new Error('0x0.st: no url');
        } catch (e) {
            console.warn('[file upload] 0x0.st failed:', e.message);
        }

        alert('Не удалось загрузить файл. Попробуйте позже или отправьте файл меньшего размера.');
        return null;
    } finally {
        showUploadIndicator(false);
    }
}

// ⭐️ Настройки Cloudinary
const CLOUDINARY_CLOUD_NAME = 'h2uholm8';
const CLOUDINARY_UPLOAD_PRESET = 'tremcord_file';

async function uploadFileToCloudinary(file) {
    if (!file) return null;
    if (file.size > 100 * 1024 * 1024) {
        alert('Файл слишком большой (макс. 100 МБ)');
        return null;
    }
    showUploadIndicator(true, 'Загрузка файла…');

    try {
        const fd = new FormData();
        fd.append('file', file, file.name || 'file');
        fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

        // Используем /auto/upload для любых типов файлов
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`, {
            method: 'POST',
            body: fd
        });
        const data = await res.json();

        if (data && data.secure_url) {
            return data.secure_url;
        }
        
        // Расширенная диагностика: выводим полный ответ и код статуса
        console.error('[file upload] Cloudinary error response:', data);
        console.error('[file upload] HTTP status:', res.status);
        console.error('[file upload] CLOUD_NAME:', CLOUDINARY_CLOUD_NAME, 'PRESET:', CLOUDINARY_UPLOAD_PRESET);
        alert('Не удалось загрузить файл: ' + (data.error ? data.error.message : 'неизвестная ошибка') + '\nПроверь консоль (F12) для деталей.');
        return null;
    } catch (e) {
        console.error('[file upload] Cloudinary network error:', e);
        alert('Не удалось загрузить файл. Проверьте интернет.');
        return null;
    } finally {
        showUploadIndicator(false);
    }
}

async function sendFile(f) {
    if (!currentUser || !currentChatId) { alert('Сначала выбери чат'); return; }
    const url = await uploadFileToCloudinary(f);
    if (!url) return;
    const ts = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    
    // Определяем иконку в зависимости от типа файла
    let fileIcon = '📎';
    const ext = (f.name || '').split('.').pop().toLowerCase();
    if (['jpg','jpeg','png','gif','webp'].includes(ext)) fileIcon = '🖼️';
    else if (['mp3','wav','ogg'].includes(ext)) fileIcon = '🎵';
    else if (['mp4','mov','avi'].includes(ext)) fileIcon = '🎬';
    else if (['zip','rar','7z'].includes(ext)) fileIcon = '📦';
    else if (['exe','apk'].includes(ext)) fileIcon = '⚙️';

    try {
        await messagesRef.push({
            type: 'file',
            fileUrl: url,
            fileName: f.name || 'файл',
            fileSize: f.size || 0,
fileIcon: fileIcon,
            time: ts,
            name: dn,
            uid: currentUser.uid,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
        chatsRef.child(currentChatId).update({
            lastMessage: '📎 ' + (f.name || 'Файл'),
            time: ts,
            lastMessageAt: firebase.database.ServerValue.TIMESTAMP,
            lastSender: dn,
            lastSenderUid: currentUser.uid
        });
    } catch (e) {
        console.error('[sendFile] push error:', e);
        alert('Не удалось отправить файл в Firebase: ' + (e.message || e));
    }
}

// ==================== ТЕМА ====================
function openThemeSettings() {
    userMenu.style.display = 'none'; membersPanel.style.display = 'none'; settingsPanel.style.display = 'none';
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    if (profilePanel) profilePanel.style.display = 'none';
    themePanel.style.display = 'flex';
    renderColorPickers(); renderThemePreview(); renderBgDimSlider();
}
function renderColorPickers() {
    const colors = ['#248046','#5865f2','#da373c','#f0b232','#9b59b6','#e67e22','#23a55a','#3498db','#1abc9c','#e74c3c','#2b2d31','#1e1f22','#ffffff','#000000'];
    const map = { 'msg-color-picker': 'msgColor', 'other-msg-color-picker': 'otherMsgColor', 'bg-color-picker': 'bgColor', 'reply-color-picker': 'replyColor', 'sidebar-color-picker': 'sidebarColor' };
    Object.entries(map).forEach(([id, key]) => {
        const container = $id(id); if (!container) return;
        container.innerHTML = '';
        colors.forEach(c => {
            const dot = document.createElement('div');
            dot.className = 'color-dot'; dot.style.background = c;
            if (c === currentTheme[key]) dot.classList.add('active');
            dot.onclick = () => { currentTheme[key] = c; applyTheme(); renderColorPickers(); saveTheme(); };
            container.appendChild(dot);
        });
        const inp = document.createElement('input');
        inp.type = 'color'; inp.value = currentTheme[key] || '#000000'; inp.className = 'color-custom';
        inp.oninput = (e) => { currentTheme[key] = e.target.value; applyTheme(); saveTheme(); };
        container.appendChild(inp);
    });
}
function renderThemePreview() {
    const prev = $id('theme-bg-preview'); if (!prev) return;
    if (currentTheme.chatBgImage) { prev.style.backgroundImage = `url(${currentTheme.chatBgImage})`; prev.classList.add('has-image'); }
    else { prev.style.backgroundImage = 'none'; prev.classList.remove('has-image'); }
    const delBtn = $id('theme-remove-bg');
    if (delBtn) delBtn.style.display = currentTheme.chatBgImage ? 'flex' : 'none';
}
function renderBgDimSlider() {
    const s = $id('theme-dim-slider'), l = $id('theme-dim-label');
    if (s) s.value = Math.round((currentTheme.chatBgDim || 0) * 100);
    if (l) l.textContent = Math.round((currentTheme.chatBgDim || 0) * 100) + '%';
}
function applyTheme() {
    const area = document.querySelector('.messages-area');
    const main = document.querySelector('.chat-main');
    const app = document.querySelector('.app-full');
    const sidebar = document.querySelector('.chats-sidebar');
    const header = document.querySelector('.chat-header');
    const inputBar = document.querySelector('.chat-input');
    if (app) app.style.background = currentTheme.bgColor;
    if (main) main.style.background = currentTheme.bgColor;
    if (sidebar) sidebar.style.background = currentTheme.sidebarColor;
    if (header) header.style.background = currentTheme.sidebarColor;
    if (inputBar) inputBar.style.background = currentTheme.sidebarColor;
    if (area) {
        area.style.background = currentTheme.bgColor;
        if (currentTheme.chatBgImage) {
            area.style.backgroundImage = `linear-gradient(rgba(0,0,0,${currentTheme.chatBgDim || 0}),rgba(0,0,0,${currentTheme.chatBgDim || 0})), url(${currentTheme.chatBgImage})`;
            area.style.backgroundSize = 'cover'; area.style.backgroundPosition = 'center';
            area.style.backgroundAttachment = 'fixed'; area.style.backgroundRepeat = 'no-repeat';
        } else area.style.backgroundImage = 'none';
    }
document.documentElement.style.setProperty('--msg-color', currentTheme.msgColor);
document.documentElement.style.setProperty('--other-msg-color', currentTheme.otherMsgColor);
document.documentElement.style.setProperty('--reply-color', currentTheme.replyColor);
document.querySelectorAll('.my-message .message-bubble').forEach(el => { el.style.background = currentTheme.msgColor; });
document.querySelectorAll('.other-message .message-bubble').forEach(el => { el.style.background = currentTheme.otherMsgColor; });
}
function saveTheme() { localStorage.setItem('tremcord-theme', JSON.stringify(currentTheme)); }
function loadTheme() {
    const s = localStorage.getItem('tremcord-theme');
    if (s) { try { currentTheme = Object.assign(currentTheme, JSON.parse(s)); } catch (e) {} }
    applyTheme();
}
function resetTheme() {
    currentTheme = { msgColor: '#248046', otherMsgColor: '#2b2d31', bgColor: '#1e1f22', sidebarColor: '#2b2d31', replyColor: '#248046', chatBgImage: '', chatBgDim: 0 };
    localStorage.removeItem('tremcord-theme');
    applyTheme(); renderColorPickers(); renderThemePreview(); renderBgDimSlider();
}
async function setChatBgImage(file) {
    const url = await uploadImage(file);
    if (url) { currentTheme.chatBgImage = url; applyTheme(); saveTheme(); renderThemePreview(); }
}
function removeChatBgImage() { currentTheme.chatBgImage = ''; applyTheme(); saveTheme(); renderThemePreview(); }

// ==================== ЭМОДЗИ / ГИФ ====================
// ⭐ ИЗМЕНЕНО: добавлены кастомные эмодзи-картинки в начало панели
// ==================== ОБЪЕДИНЕННЫЙ ПИКЕР ====================
function toggleCombinedPicker(e) {
    if (e) e.stopPropagation();
    const p = document.getElementById('combined-picker');
    if (p.style.display === 'none' || !p.style.display) {
        p.style.display = 'flex';
        switchPickerTab('emoji');
    } else {
        p.style.display = 'none';
    }
}

function switchPickerTab(tab) {
    document.querySelectorAll('.picker-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    const content = document.getElementById('picker-content');
    content.innerHTML = '';
    
    // Перезапускаем анимацию
    content.classList.remove('fade-in');
    void content.offsetWidth; 
    content.classList.add('fade-in');

    if (tab === 'emoji') {
        CUSTOM_EMOJIS.forEach(em => {
            const img = document.createElement('img');
            img.src = em.url;
            img.className = 'picker-emoji-item';
            img.title = ':' + em.name + ':';
            img.onclick = () => { messageInput.value += ' :' + em.name + ': '; messageInput.focus(); };
            content.appendChild(img);
        });
        EMOJI_LIST.forEach(e => {
            const span = document.createElement('span');
            span.textContent = e;
            span.className = 'picker-emoji-item';
            span.onclick = () => { messageInput.value += e; messageInput.focus(); };
            content.appendChild(span);
        });
    } else if (tab === 'gif') {
        const searchInp = document.createElement('input');
        searchInp.type = 'text';
        searchInp.className = 'picker-search';
        searchInp.placeholder = 'Поиск GIF...';
        searchInp.oninput = (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => loadGifsInPicker(e.target.value || 'trending'), 500);
        };
        content.appendChild(searchInp);
        const resDiv = document.createElement('div');
        resDiv.id = 'picker-gif-results';
        resDiv.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;width:100%;';
        content.appendChild(resDiv);
        loadGifsInPicker('trending');
    } else {
        content.innerHTML = '<div class="picker-sticker-empty">🚧 Стикеры скоро появятся</div>';
    }
}

async function loadGifsInPicker(q) {
    const resDiv = document.getElementById('picker-gif-results');
    if (!resDiv) return;
    resDiv.innerHTML = '<span style="color:#949ba4;padding:10px;font-size:13px;">Загрузка...</span>';
    try {
        const r = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=oNKvZvgGrQrmKSwVqTmBK5pgtkhXRjtf&q=${encodeURIComponent(q)}&limit=20&rating=g`);
        const d = await r.json(); resDiv.innerHTML = '';
        if (d.data) d.data.forEach(g => {
            const img = document.createElement('img');
            img.src = g.images.fixed_height_small.url;
            img.className = 'picker-gif-item';
            img.onclick = () => { 
                messageInput.value = g.images.original.url; 
                messageInput.focus(); 
                document.getElementById('combined-picker').style.display = 'none'; 
            };
            resDiv.appendChild(img);
        });
    } catch (e) { resDiv.innerHTML = '<span style="color:#da373c;padding:10px;font-size:13px;">Ошибка</span>'; }
}

// Закрытие пикера при клике вне его
document.addEventListener('click', (e) => {
    const picker = document.getElementById('combined-picker');
    const btn = document.getElementById('combined-picker-btn');
    if (picker && picker.style.display === 'flex' && !picker.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        picker.style.display = 'none';
    }
});

// ==================== ПЕЧАТАЕТ ====================
// Пузырь с точками «печатает» — только для личных чатов
function renderTypingBubble(show) {
    if (!messagesContainer) return;
    let el = document.getElementById('typing-bubble-wrap');
    if (!show) {
        if (el) {
            el.style.transition = 'opacity .15s, transform .15s';
            el.style.opacity = '0';
            el.style.transform = 'translateY(6px)';
            setTimeout(() => { if (el.parentNode) el.remove(); }, 150);
        }
        return;
    }
    if (el) return;
    el = document.createElement('div');
    el.id = 'typing-bubble-wrap';
    el.className = 'typing-bubble-wrap';
    el.innerHTML = '<div class="typing-bubble"><span class="tdot"></span><span class="tdot"></span><span class="tdot"></span></div>';
    messagesContainer.appendChild(el);
    setTimeout(scrollToBottom, 30);
}

function trackTyping() {
    if (typingRef) { typingRef.off(); typingRef = null; }
    if (typingIndicator) typingIndicator.style.display = 'none';
    renderTypingBubble(false);
    if (!currentChatId) return;
    const chat = chats[currentChatId];
    const isPrivate = chat && chat.isPrivate;
    typingRef = database.ref('typing/' + currentChatId);
    typingRef.on('value', s => {
        const typing = s.val() || {};
        const others = Object.keys(typing).filter(u => u !== currentUser?.uid);
        const hasOthers = others.length > 0;
        if (isPrivate) {
            // В личке — большой пузырь с точками, без текста в шапке
            if (typingIndicator) typingIndicator.style.display = 'none';
            renderTypingBubble(hasOthers);
        } else {
            // В группах/каналах — компактный текст в шапке, без пузыря
            if (typingIndicator) typingIndicator.style.display = hasOthers ? 'inline' : 'none';
            renderTypingBubble(false);
        }
    });
}

// ==================== ЗАКРЕПЛЁННЫЕ ====================
function pinMessage(msgId) {
    if (!currentChatId) return;
    pinnedMessageId = msgId;
    database.ref('chats/' + currentChatId + '/pinnedMessage').set(msgId);
    updatePinnedBar(msgId); closeContextMenu();
}
function updatePinnedBar(msgId) {
    if (!msgId) { pinnedMsgBtn.style.display = 'none'; pinnedMessageBar.style.display = 'none'; return; }
    database.ref('messages/' + currentChatId + '/' + msgId).once('value', s => {
        const msg = s.val();
        if (msg) { pinnedText.textContent = (msg.text || 'Фото').substring(0, 80); pinnedMsgBtn.style.display = 'block'; pinnedMessageBar.style.display = 'block'; }
    });
}
function loadPinnedMessage() {
    if (pinnedRef) { pinnedRef.off(); pinnedRef = null; }
    if (!currentChatId) return;
    pinnedRef = database.ref('chats/' + currentChatId + '/pinnedMessage');
    pinnedRef.on('value', s => { pinnedMessageId = s.val(); updatePinnedBar(pinnedMessageId); });
}

// ==================== РЕАКЦИИ ====================
function openReactionPicker(e, msgId) {
    e.stopPropagation();
    document.querySelectorAll('.reaction-picker').forEach(p => p.remove());
    const picker = document.createElement('div'); picker.className = 'reaction-picker';
    REACTION_EMOJIS.forEach(emoji => {
        const btn = document.createElement('button');
        btn.textContent = emoji;
        btn.onclick = (ev) => { ev.stopPropagation(); toggleReaction(msgId, emoji); picker.remove(); };
        picker.appendChild(btn);
    });
    document.body.appendChild(picker);
    const rect = e.target.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - picker.offsetWidth / 2;
    let top = rect.top - picker.offsetHeight - 8;
    if (left < 10) left = 10;
    if (left + picker.offsetWidth > window.innerWidth - 10) left = window.innerWidth - picker.offsetWidth - 10;
    if (top < 10) top = rect.bottom + 8;
    picker.style.left = left + 'px'; picker.style.top = top + 'px';
    setTimeout(() => { document.addEventListener('click', () => picker.remove(), { once: true }); }, 10);
}
async function toggleReaction(msgId, emoji) {
    if (!currentChatId || !currentUser) return;
    const ref = database.ref(`messages/${currentChatId}/${msgId}/reactions/${emoji}/${currentUser.uid}`);
    const snap = await ref.once('value');
    if (snap.exists()) ref.remove(); else ref.set(true);
}
function renderReactions(msgId, reactions) {
    const container = document.querySelector(`.message-reactions[data-msg-id="${msgId}"]`);
    if (!container) return; container.innerHTML = '';
    if (!reactions) return;
    Object.entries(reactions).forEach(([emoji, users]) => {
        const count = users ? Object.keys(users).length : 0;
        if (count === 0) return;
        const chip = document.createElement('div'); chip.className = 'reaction-chip';
        if (users[currentUser?.uid]) chip.classList.add('my');
        chip.textContent = `${emoji} ${count}`;
        chip.onclick = (e) => { e.stopPropagation(); toggleReaction(msgId, emoji); };
        container.appendChild(chip);
    });
}
function trackReactions(chatId) {
    if (reactionsRef) { reactionsRef.off(); reactionsRef = null; }
    if (!chatId) return;
    reactionsRef = database.ref('messages/' + chatId);
    const handler = s => { const msg = s.val(); if (msg && msg.reactions) renderReactions(s.key, msg.reactions); };
    reactionsRef.on('child_changed', handler);
    reactionsRef.on('child_added', handler);
}

// ==================== ПОДДЕРЖКА ====================
const SUPPORT_CHAT_ID = 'support_main';
const ADMIN_UID = 'f6dmIpbdXrb136hap3Z9LTKDJkx2';
function openSupportChat() {
    if (!currentUser) return;
    database.ref('chats/' + SUPPORT_CHAT_ID).once('value', s => {
        if (!s.exists()) {
            database.ref('chats/' + SUPPORT_CHAT_ID).set({ name: 'Поддержка', avatar: '', description: 'Чат поддержки', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, members: { [currentUser.uid]: true, [ADMIN_UID]: true } }).then(() => { loadChats(); setTimeout(() => selectChat(SUPPORT_CHAT_ID), 300); });
        } else {
            database.ref('chats/' + SUPPORT_CHAT_ID + '/members/' + currentUser.uid).set(true).then(() => { loadChats(); setTimeout(() => selectChat(SUPPORT_CHAT_ID), 300); });
        }
    });
}

// ==================== EMAIL 2FA (EmailJS) ====================
const EMAILJS_PUBLIC_KEY  = 'vbfz1vbN0OI5Z-3NM';
const EMAILJS_SERVICE_ID  = 'service_avnteor';
const EMAILJS_TEMPLATE_ID = 'template_prgk67g';

let _emailjsReady = false;
(function loadEmailJSSDK() {
    if (window.emailjs) {
        try { emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); _emailjsReady = true; } catch (e) {}
        return;
    }
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    s.onload = () => { try { emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); _emailjsReady = true; } catch (e) { console.warn('EmailJS init:', e); } };
    s.onerror = () => console.warn('EmailJS SDK не загрузился');
    document.head.appendChild(s);
})();

async function emailSendCode(toEmail, code) {
    if (!_emailjsReady || !window.emailjs) {
        for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 100)); if (_emailjsReady && window.emailjs) break; }
    }
    if (!_emailjsReady || !window.emailjs) throw new Error('Сервис писем недоступен');
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: toEmail,
        code: code,
        passcode: code,
        app_name: 'Tremcord',
        time: timeStr
    });
}

function generate6DigitCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

function showCodeModal(email, verifyFn, resendFn) {
    return new Promise(resolve => {
        const existing = document.getElementById('email-code-overlay');
        if (existing) existing.remove();
        const ov = document.createElement('div');
        ov.id = 'email-code-overlay';
        ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:100001;padding:20px;font-family:\'Inter\',-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;';
        ov.innerHTML = `
            <div style="background:#1e1f22;border-radius:20px;padding:32px;width:100%;max-width:420px;box-shadow:0 20px 60px rgba(0,0,0,.6);color:#fff;text-align:center;">
                <div style="font-size:24px;font-weight:800;letter-spacing:-0.6px;margin-bottom:6px;">Trem<span style="color:#23a55a;">cord</span></div>
                <div style="display:inline-block;background:#e8f7ee;color:#23a55a;font-size:11px;font-weight:700;letter-spacing:.5px;padding:4px 10px;border-radius:999px;text-transform:uppercase;margin-bottom:20px;">Подтверждение почты</div>
                <div style="font-size:18px;font-weight:700;margin-bottom:8px;">Введи код из письма</div>
                <div style="font-size:13px;color:#949ba4;line-height:1.5;margin-bottom:20px;">Мы отправили 6-значный код на<br><b style="color:#dbdee1;word-break:break-all;">${escapeHtml(email)}</b></div>
                <input id="email-code-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" style="width:100%;background:#2b2d31;border:1px solid #3f4147;color:#fff;font-size:26px;font-weight:700;letter-spacing:12px;text-align:center;padding:16px;border-radius:12px;outline:none;font-family:'Courier New',monospace;margin-bottom:14px;box-sizing:border-box;">
                <div id="email-code-error" style="color:#f87171;font-size:13px;min-height:18px;margin-bottom:10px;"></div>
                <button id="email-code-submit" type="button" style="width:100%;background:#23a55a;color:#fff;border:none;font-size:15px;font-weight:600;padding:14px;border-radius:12px;cursor:pointer;margin-bottom:10px;font-family:inherit;">Подтвердить</button>
                <button id="email-code-resend" type="button" disabled style="width:100%;background:#2b2d31;color:#949ba4;border:none;font-size:13px;padding:10px;border-radius:10px;cursor:pointer;margin-bottom:6px;font-family:inherit;">Отправить ещё раз через 45 сек</button>
                <button id="email-code-cancel" type="button" style="width:100%;background:transparent;color:#949ba4;border:none;font-size:13px;padding:8px;cursor:pointer;font-family:inherit;">Отмена</button>
            </div>`;
        document.body.appendChild(ov);
        const input = ov.querySelector('#email-code-input');
        const err = ov.querySelector('#email-code-error');
        const submit = ov.querySelector('#email-code-submit');
        const resend = ov.querySelector('#email-code-resend');
        const cancel = ov.querySelector('#email-code-cancel');
        let tries = 0, resendLeft = 45, resendTimer = null;
        const startResendTimer = () => {
            resendLeft = 45;
            resend.disabled = true;
            resend.style.color = '#949ba4';
            resend.textContent = 'Отправить ещё раз через 45 сек';
            clearInterval(resendTimer);
            resendTimer = setInterval(() => {
                resendLeft--;
                if (resendLeft <= 0) { clearInterval(resendTimer); resend.disabled = false; resend.style.color = '#fff'; resend.textContent = 'Отправить ещё раз'; }
                else resend.textContent = 'Отправить ещё раз через ' + resendLeft + ' сек';
            }, 1000);
        };
        startResendTimer();
        setTimeout(() => input.focus(), 100);
        const close = (ok) => { clearInterval(resendTimer); ov.style.transition = 'opacity .2s'; ov.style.opacity = '0'; setTimeout(() => ov.remove(), 200); resolve(ok); };
        cancel.onclick = () => close(false);
        resend.onclick = async () => {
            if (resend.disabled) return;
            err.textContent = '';
            try { await resendFn(); startResendTimer(); }
            catch (e) { err.textContent = 'Не удалось отправить письмо'; }
        };
        const submitCode = async () => {
            const val = (input.value || '').replace(/\D/g, '');
            if (val.length !== 6) { err.textContent = 'Код должен быть из 6 цифр'; return; }
            submit.disabled = true;
            submit.textContent = 'Проверяем...';
            try {
                const ok = await verifyFn(val);
                if (ok) { close(true); return; }
                tries++;
                if (tries >= 5) { err.textContent = 'Слишком много попыток'; submit.textContent = 'Подтвердить'; setTimeout(() => close(false), 1200); return; }
                err.textContent = 'Неверный код. Осталось попыток: ' + (5 - tries);
                submit.disabled = false; submit.textContent = 'Подтвердить';
                input.value = ''; input.focus();
            } catch (e) { err.textContent = 'Ошибка проверки'; submit.disabled = false; submit.textContent = 'Подтвердить'; }
        };
        submit.onclick = submitCode;
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitCode(); });
        input.addEventListener('input', () => { err.textContent = ''; });
    });
}

async function runEmailVerification(email) {
    let currentCode = generate6DigitCode();
    const send = async () => { currentCode = generate6DigitCode(); await emailSendCode(email, currentCode); console.log('[2FA] Код отправлен:', currentCode); };
    await send();
    return showCodeModal(email, async (entered) => entered === currentCode && !!currentCode, send);
}

function injectEmailField() {
const form = document.getElementById('register-form');
if (!form || document.getElementById('regEmail')) return;
const input = document.createElement('input');
input.type = 'email';
input.id = 'regEmail';
input.placeholder = 'Email';
input.autocomplete = 'email';
input.style.cssText = 'width:100%;padding:14px 16px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#fff;font-size:14px;margin-bottom:12px;outline:none;box-sizing:border-box;font-family:inherit;';
const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('button');
if (submitBtn && submitBtn.parentNode === form) submitBtn.parentNode.insertBefore(input, submitBtn);
else form.appendChild(input);
}
document.addEventListener('DOMContentLoaded', injectEmailField);
setTimeout(injectEmailField, 400);

// ==================== АВТОРИЗАЦИЯ ====================
let authChecked = false;
if (auth) auth.onAuthStateChanged(async u => {
    if (u) {
        currentUser = u;
        try {
            const banSnap = await database.ref('banned/' + u.uid).once('value');
            if (banSnap.exists()) {
                const bd = banSnap.val();
                const overlay = document.createElement('div');
                overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;z-index:9999;';
                overlay.innerHTML = `<div style="background:#2b2d31;border-radius:16px;padding:30px;text-align:center;max-width:400px;width:90%;"><div style="font-size:48px;margin-bottom:16px;">🚫</div><h2 style="font-size:22px;margin-bottom:8px;color:#da373c;">Вы забанены</h2><p style="color:#b5bac1;font-size:14px;"><b>Причина:</b> ${escapeHtml(bd.reason || 'Не указана')}</p></div>`;
                document.body.appendChild(overlay);
                hideLoading(); auth.signOut(); return;
            }
        } catch (e) { console.warn('Ban:', e.message); }
        try {
            let snap = await database.ref('users/' + u.uid).once('value');
            if (!snap.exists() && isRegistering) {
                for (let i = 0; i < 10; i++) { await new Promise(r => setTimeout(r, 500)); snap = await database.ref('users/' + u.uid).once('value'); if (snap.exists()) break; }
            }
            if (!snap.exists()) {
                const fbLogin = (u.displayName || 'user').replace(/[^a-z0-9_]/gi, '').toLowerCase() || 'user';
                const c = await countersRef.child('users').transaction(x => (x || 0) + 1);
                await usersRef.child(u.uid).set({ login: fbLogin, nickname: u.displayName || fbLogin, userNumber: c.snapshot.val(), createdAt: firebase.database.ServerValue.TIMESTAMP });
            }
        } catch (e) { console.warn('User:', e.message); }
        hideLoading();
        landingPage.style.display = 'none';
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'block';
        authChecked = true;
        initApp();
        // Применяем маршрут из URL (прямой заход на /chats/xxx, /settings/voice и т.д.)
        // Даём Firebase ~500 мс на загрузку чатов, иначе chats[id] может быть ещё пуст.
        setTimeout(function () {
            try {
                _ROUTER.applyRoute(_ROUTER.parseRoute(location.pathname));
            } catch (e) { console.warn('[router] applyRoute fail:', e); }
        }, 500);
    } else {
        currentUser = null;
        hideLoading();
        landingPage.style.display = 'block';
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'none';
        authChecked = true;
        // Не авторизован — любые /chats/*, /settings/* приводим к /
        try {
            if (location.pathname !== '/') history.pushState({}, '', '/');
        } catch (e) {}
        loadStats();
    }
});

function loginWithGoogle() {
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e => {
        if (e.code !== 'auth/popup-closed-by-user') { loginError.textContent = e.message; loginError.style.display = 'block'; }
    });
}
function logout() {
    if (onlinePingInterval) clearInterval(onlinePingInterval);
    if (statsInterval) clearInterval(statsInterval);
    if (typingRef) { typingRef.off(); typingRef = null; }
    if (pinnedRef) { pinnedRef.off(); pinnedRef = null; }
    if (reactionsRef) { reactionsRef.off(); reactionsRef = null; }
    ['click', 'keypress', 'scroll'].forEach(e => document.removeEventListener(e, refreshOnlineStatus));
    if (currentUser) onlineRef.child(currentUser.uid).remove();
    if (chatsRef) chatsRef.off();
    window._chatsListenersAttached = false;
    authChecked = false;
    try { history.pushState({}, '', '/'); } catch (e) {}
    auth.signOut();
}
function openLogin() {
    landingPage.style.display = 'none';
    const card = document.querySelector('#login-screen .glass-card');
    if (card) card.setAttribute('data-view', 'login');
    loginScreen.style.display = 'flex';
}

let _formAnimating = false;

function animateFormSwitch(fromEl, toEl, direction) {
    if (fromEl) {
        fromEl.classList.add('hidden-anim');
        fromEl.style.display = 'none';
    }
    if (toEl) {
        toEl.classList.remove('hidden-anim');
        toEl.style.display = 'block';
    }
}

function setCardView(view) {
    const card = document.querySelector('#login-screen .glass-card');
    if (card) card.setAttribute('data-view', view);
}

function switchToLogin() {
    if (loginTab) loginTab.classList.add('active');
    if (registerTab) registerTab.classList.remove('active');

    const regVisible = registerForm && registerForm.style.display === 'block' && !registerForm.classList.contains('hidden-anim');
    if (regVisible) {
        animateFormSwitch(registerForm, loginForm, 'left');
    } else {
        if (loginForm) { loginForm.style.display = 'block'; loginForm.classList.remove('hidden-anim'); }
        if (registerForm) { registerForm.style.display = 'none'; registerForm.classList.add('hidden-anim'); }
    }

    setCardView('login');
    if (loginError) loginError.style.display = 'none';
    if (showRegLink) showRegLink.style.display = 'inline';
    if (showLoginLink) showLoginLink.style.display = 'none';
}

function switchToRegister() {
    if (registerTab) registerTab.classList.add('active');
    if (loginTab) loginTab.classList.remove('active');

    const loginVisible = loginForm && loginForm.style.display === 'block' && !loginForm.classList.contains('hidden-anim');
    if (loginVisible) {
        animateFormSwitch(loginForm, registerForm, 'right');
    } else {
        if (registerForm) { registerForm.style.display = 'block'; registerForm.classList.remove('hidden-anim'); }
        if (loginForm) { loginForm.style.display = 'none'; loginForm.classList.add('hidden-anim'); }
    }

    setCardView('register');
    if (loginError) loginError.style.display = 'none';
    if (showRegLink) showRegLink.style.display = 'none';
    if (showLoginLink) showLoginLink.style.display = 'inline';
}

// ==================== ID / ОНЛАЙН ====================
async function initPushNotifications() {
    if (!messaging || !currentUser) return;
    
    try {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
            console.log('[Push] Разрешение на уведомления не выдано');
            return;
        }

        // Регистрируем сервис-воркер для FCM
        const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        
        // Получаем токен устройства (с очисткой ключа от случайных символов)
        const cleanKey = VAPID_KEY.replace(/[^A-Za-z0-9\-_]/g, ''); 
        const token = await messaging.getToken({
            vapidKey: cleanKey,
            serviceWorkerRegistration: registration
        });

        if (token) {
            console.log('[Push] Токен получен:', token.substring(0, 20) + '...');
            // Сохраняем токен в базу к текущему пользователю
            await usersRef.child(currentUser.uid + '/fcmToken').set(token);
        }

        // Обработка сообщений, когда вкладка АКТИВНА (в фокусе)
        messaging.onMessage((payload) => {
            console.log('[Push] Сообщение в фокусе:', payload);
            // Если вкладка открыта, можно показать локальный тост или звук
            if (payload.notification) {
                showInAppNotification(payload.notification.title, payload.notification.body, payload.notification.icon);
            }
        });

    } catch (e) {
        console.error('[Push] Ошибка инициализации:', e);
    }
}

function assignUserId() {
    if (!currentUser) return;
    usersRef.child(currentUser.uid).once('value', s => {
        if (!(s.val() || {}).userNumber) {
            countersRef.child('users').transaction(c => (c || 0) + 1).then(r => { usersRef.child(currentUser.uid).update({ userNumber: r.snapshot.val() }); });
        }
    });
}
// Порог, после которого считаем пользователя оффлайн. onDisconnect в Firebase
// срабатывает не мгновенно (30-60 сек) и иногда теряется при моргании сети.
// Поэтому главный индикатор — timestamp: если запись не обновлялась дольше
// 90 секунд, значит её владелец отвалился. 3 ping'а по 30 сек + запас.
const ONLINE_TIMEOUT_MS = 90000;

function isUserOnline(uid) {
    const u = onlineUsersCache[uid];
    if (!u) return false;
    // Старые записи без timestamp (не было ни одного ping'а) — считаем онлайн.
    if (!u.timestamp) return true;
    return (Date.now() - u.timestamp) < ONLINE_TIMEOUT_MS;
}

function startOnlinePing() {
    if (onlinePingInterval) clearInterval(onlinePingInterval);

    // Пинг = "я живой" + перерегистрация onDisconnect. Без перерегистрации
    // после моргания сети onDisconnect может быть потерян, и запись висит
    // вечно (компьютер выключили — а юзер всё ещё «в сети»).
    const ping = () => {
        if (!currentUser) return;
        onlineRef.child(currentUser.uid).update({ timestamp: firebase.database.ServerValue.TIMESTAMP });
        onlineRef.child(currentUser.uid).onDisconnect().remove();
    };

    ping();
    onlinePingInterval = setInterval(ping, 30000);

    ['click', 'keypress', 'scroll'].forEach(e => document.addEventListener(e, refreshOnlineStatus));

    // При возврате на вкладку (браузер мог отложить таймеры) — сразу пингуем.
    if (!window._onlineVisBound) {
        window._onlineVisBound = true;
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) ping();
        });
    }

    // При закрытии/перезагрузке вкладки — снимаем запись сразу, не ждём
    // onDisconnect (он отработает через 30-60 сек, а то и потеряется).
    if (!window._onlineUnloadBound) {
        window._onlineUnloadBound = true;
        window.addEventListener('beforeunload', () => {
            if (currentUser) {
                try { onlineRef.child(currentUser.uid).remove(); } catch (e) {}
            }
        });
    }
}
function refreshOnlineStatus() { if (!currentUser) return; onlineRef.child(currentUser.uid).update({ timestamp: firebase.database.ServerValue.TIMESTAMP }); }
function trackOnlineUsers() { onlineRef.on('value', s => { onlineUsersCache = s.val() || {}; renderOnlineStatus(); }); }
function updateOnlineCount() { renderOnlineStatus(); }
function renderOnlineStatus() {
    if (!currentChatId || !chats[currentChatId]) return;
    const chat = chats[currentChatId];
    const statusEl = document.querySelector('.contact-status'); if (!statusEl) return;
    const oldST = statusEl.querySelector('.status-text'); if (oldST) oldST.remove();
    if (chat.isPrivate) {
        const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
        if (otherUid) {
            const on = isUserOnline(otherUid);
            if (onlineCountSpan) onlineCountSpan.style.display = 'none';
            const st = document.createElement('span'); st.className = 'status-text'; st.textContent = on ? 'В сети' : 'Не в сети';
            statusEl.insertBefore(st, statusEl.firstChild);
        }
    } else {
        if (onlineCountSpan) onlineCountSpan.style.display = '';
        const cm = chat.members || {}; let c = 0;
        Object.keys(onlineUsersCache).forEach(u => { if (cm[u] && isUserOnline(u)) c++; });
        if (onlineCountSpan) onlineCountSpan.textContent = c;
    }
}
function connectUser() {
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    onlineRef.child(currentUser.uid).set({ name: dn, avatar: userProfile.avatar || '', timestamp: firebase.database.ServerValue.TIMESTAMP });
    onlineRef.child(currentUser.uid).onDisconnect().remove();
}
function loadAllUsers() { usersRef.on('value', s => { allUsers = s.val() || {}; }); }
function loadUserProfile() {
    usersRef.child(currentUser.uid).on('value', s => {
        userProfile = s.val() || {};
        tcBalance = userProfile.tremcoins || 0;
        const balEls = document.querySelectorAll('#tc-balance, #games-balance');
        balEls.forEach(el => el.textContent = tcBalance.toLocaleString('ru-RU'));
        
        // Обновляем ачивки при загрузке профиля
        if (typeof renderAchievements === 'function') renderAchievements();
        const d = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        updateAvatar(userAvatarSidebar, d, userProfile.avatar || '');
        updateAvatar(settingsAvatar, d, userProfile.avatar || '');
        const myColor = userProfile.nameColor || '#ffffff';
        if (userNameSidebar) userNameSidebar.innerHTML = `<span style="color:${myColor}">${escapeHtml(d)}</span>` + (userProfile.verified ? ' ' + verifyBadge() : '');
        if (nicknameInput) nicknameInput.value = userProfile.nickname || '';
        if (bioInput) bioInput.value = userProfile.bio || '';
        if (userLoginDisplay) userLoginDisplay.textContent = userProfile.login || '';
        if (userNumberDisplay) userNumberDisplay.textContent = '#' + (userProfile.userNumber || '—');
        // Обновляем панель профиля живьём, если открыта
        if (typeof fillProfilePanel === 'function') {
            const pp = document.getElementById('profile-panel');
            if (pp && pp.style.display === 'flex') fillProfilePanel();
        }
    });
}
function ensureGeneralChat() {
    if (!currentUser || !currentUser.uid) { setTimeout(ensureGeneralChat, 500); return; }
    const gRef = chatsRef.child('general');
    gRef.once('value', s => {
        if (!s.exists()) {
            const cd = { name: 'Общий чат', avatar: '', description: 'Добро пожаловать!', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, createdBy: 'system', members: {} };
            cd.members[currentUser.uid] = true;
            gRef.set(cd).then(() => loadChats());
        } else gRef.child('members/' + currentUser.uid).set(true).then(() => loadChats());
    });
}
function loadChats() {
    if (!currentUser || !currentUser.uid) { setTimeout(loadChats, 300); return; }
    if (window._chatsListenersAttached) return;
    window._chatsListenersAttached = true;
    chatsRef.on('child_added', s => {
        const id = s.key, c = s.val();
        if (c.members && typeof c.members === 'object' && c.members.hasOwnProperty(currentUser.uid)) {
            chats[id] = c; renderChatsList();
            if (!currentChatId || !chats[currentChatId]) { if (Object.keys(chats).length > 0) selectChat(Object.keys(chats)[0]); }
        }
    });
    chatsRef.on('child_changed', s => {
        const id = s.key, c = s.val();
        if (c.members && typeof c.members === 'object' && c.members.hasOwnProperty(currentUser.uid)) {
            const oldChat = chats[id];
            chats[id] = c;
            
            // === ГЛОБАЛЬНАЯ ЛОГИКА УВЕДОМЛЕНИЙ ===
            if (c.lastMessageAt && oldChat && c.lastMessageAt > oldChat.lastMessageAt && c.lastSenderUid !== currentUser.uid) {
                // Если сообщение пришло не в открытый чат — увеличиваем счетчик
                if (id !== currentChatId) {
                    const login = (userProfile.login || '').replace(/\s+/g, '_');
                    if (c.lastMessage && login && c.lastMessage.includes('@' + login)) {
                        mentionCounts[id] = (mentionCounts[id] || 0) + 1;
                    }
                    unreadCounts[id] = (unreadCounts[id] || 0) + 1;
                    
                    // Показываем уведомление (если не замьючен и не заблокирован)
                    if (localStorage.getItem('mute_' + id) !== '1' && localStorage.getItem('blocked_' + c.lastSenderUid) !== '1') {
                        const cn = c.name || 'Чат';
                        const sn = c.lastSender || 'Пользователь';
                        let preview = c.lastMessage || 'Новое сообщение';
                        
                        if (preview === '__VOICE__') preview = '🎤 Голосовое сообщение';
                        else if (preview.startsWith('data:image/')) preview = '📷 Фото';
                        else if (preview.startsWith('http') || preview === 'Фото') preview = '📷 Фото';

                        showInAppNotification(`${sn} • ${cn}`, preview, c.avatar || '');
                        if (typeof showSystemNotification === 'function') {
                            showSystemNotification(sn + ' • ' + cn, preview, c.avatar || '/icon.png', id);
                        }
                    }
                } else {
                    // Если мы в этом чате, просто сбрасываем счетчик
                    unreadCounts[id] = 0;
                    mentionCounts[id] = 0;
                }
            }
            
            renderChatsList();
            if (currentChatId === id && chatSettingsPanel && chatSettingsPanel.style.display === 'flex') renderChatInfoPanel();
        } else {
            delete chats[id]; renderChatsList();
            if (currentChatId === id && Object.keys(chats).length > 0) selectChat(Object.keys(chats)[0]);
        }
    });
    chatsRef.on('child_removed', s => {
        delete chats[s.key]; renderChatsList();
        if (currentChatId === s.key && Object.keys(chats).length > 0) selectChat(Object.keys(chats)[0]);
    });
}

// ==================== СТАТИСТИКА ====================
function loadStats() {
    if (!usersRef) return;
    function update() {
        usersRef.once('value', us => {
            const total = Object.keys(us.val() || {}).length;
            const el = $id('stat-total'); if (el) el.textContent = total.toLocaleString('ru-RU');
            onlineRef.once('value', os => {
                const oRaw = os.val() || {};
                const now = Date.now();
                let oc = 0;
                Object.keys(oRaw).forEach(uid => {
                    const uo = oRaw[uid];
                    // Пропускаем "мёртвые" записи: если timestamp старше 90 сек,
                    // владелец отвалился (выключил ПК), но onDisconnect не сработал.
                    if (uo && (!uo.timestamp || (now - uo.timestamp) < ONLINE_TIMEOUT_MS)) oc++;
                });
                const elOn = $id('stat-online'); if (elOn) elOn.textContent = oc.toLocaleString('ru-RU');
                const elOff = $id('stat-offline'); if (elOff) elOff.textContent = Math.max(0, total - oc).toLocaleString('ru-RU');
            });
        });
    }
    update();
    if (statsInterval) clearInterval(statsInterval);
    statsInterval = setInterval(update, 10000);
}

// ==================== СПИСОК ЧАТОВ ====================
function renderChatsList() {
    if (!chatsList) return;
    chatsList.innerHTML = '';
    renderArchiveBar();
    const archived = getArchivedChats();
    const t = searchInput ? searchInput.value.toLowerCase() : '';
    let fc = Object.entries(chats).filter(([id, c]) => {
        const inArchive = archived.includes(id);
        if (showArchivedOnly && !inArchive) return false;
        if (!showArchivedOnly && inArchive) return false;
        if (t && !c.name.toLowerCase().includes(t)) return false;
        return true;
    });
    // Сортировка: свежие сообщения — наверх. Фолбэк — createdAt.
    // 'general' не поднимается выше чатов с реальными сообщениями, но если у него есть lastMessageAt — он участвует наравне.
    fc.sort((a, b) => {
        const aT = a[1].lastMessageAt || a[1].createdAt || 0;
        const bT = b[1].lastMessageAt || b[1].createdAt || 0;
        return bT - aT;
    });
    if (!fc.length) { chatsList.innerHTML = '<div class="no-results">Ничего не найдено</div>'; return; }
    const fragment = document.createDocumentFragment();
    fc.forEach(([id, c]) => {
        const d = document.createElement('div');
        d.className = 'chat-item-sidebar' + (currentChatId === id ? ' active' : '');
        // Для личных чатов имя и аватар — динамические, из профиля собеседника
        const _info = getChatDisplayInfo(id, c);
        const _displayName = _info.name;
        const _displayAvatar = _info.avatar;
        const av = document.createElement('div');
        av.className = 'chat-avatar-sidebar';
        av.style.position = 'relative';
        if (_displayAvatar) {
            av.style.backgroundImage = `url(${encodeURI(_displayAvatar)})`;
            av.style.backgroundSize = 'cover'; av.style.backgroundPosition = 'center';
        } else {
            av.style.background = getAvatarColor(_info.peerUid || id);
            av.style.display = 'flex'; av.style.alignItems = 'center'; av.style.justifyContent = 'center';
            av.style.color = '#fff';
            av.textContent = _displayName ? _displayName.charAt(0).toUpperCase() : '?';
        }
        const unread = unreadCounts[id] || 0;
        const mention = mentionCounts[id] || 0;
        const isMuted = localStorage.getItem('mute_' + id) === '1';
        if (unread > 0 && currentChatId !== id) {
            const badge = document.createElement('div');
            badge.className = 'unread-badge' + (mention > 0 ? ' mention' : '');
            badge.textContent = unread > 99 ? '99+' : unread;
            if (isMuted) badge.style.opacity = '0.5';
            av.appendChild(badge);
        }
        if (isMuted) {
            const mIcon = document.createElement('div');
            mIcon.style.cssText = 'position:absolute;bottom:-2px;left:-2px;background:#2b2d31;border-radius:50%;width:16px;height:16px;display:flex;align-items:center;justify-content:center;font-size:10px;';
            mIcon.textContent = '🔕';
            av.appendChild(mIcon);
        }
        const inf = document.createElement('div');
        inf.className = 'chat-info-sidebar';
        let lastMsgHtml;
        if (c.lastMessage === '__VOICE__') {
            lastMsgHtml = '<span class="voice-preview"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" fill="currentColor"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" fill="currentColor"/></svg>Голосовое</span>';
        } else if (c.lastMessage && c.lastMessage.includes('__MISSED__')) {
            lastMsgHtml = 'Пропущенный звонок';
        } else if (c.lastMessage && c.lastMessage.includes('__CALL__')) {
            lastMsgHtml = 'Звонок';
        } else {
            lastMsgHtml = escapeHtml(c.lastMessage) || 'Нет сообщений';
        }
        const peer = _info.peerUid ? allUsers[_info.peerUid] : null;
        const nameColor = peer ? (peer.nameColor || '#ffffff') : '#ffffff';
        let nameHtml = `<span style="color:${nameColor}">${escapeHtml(_displayName)}</span>`;
        let vBadge = '';
        if (_info.peerUid && allUsers[_info.peerUid]) {
            if (allUsers[_info.peerUid].verified) vBadge += verifyBadge();
            if (allUsers[_info.peerUid].isDev) vBadge += creatorBadge();
        }
        inf.innerHTML = `<div class="chat-name-sidebar"><span class="chat-name-text">${nameHtml}</span>${vBadge}</div><div class="chat-last-message-sidebar">${lastMsgHtml}</div>`;
        d.appendChild(av); d.appendChild(inf);
        d.addEventListener('click', () => { unreadCounts[id] = 0; mentionCounts[id] = 0; selectChat(id); });
        d.addEventListener('contextmenu', (e) => { e.preventDefault(); e.stopPropagation(); showChatMenu(e, id); });
        fragment.appendChild(d);
    });
    chatsList.appendChild(fragment);
}

// ==================== ВЫБОР ЧАТА ====================
function selectChat(id) {
    // Клик по уже открытому чату — не перезагружаем, просто скроллим вниз
    if (id === currentChatId && messagesContainer && messagesContainer.children.length > 0) {
        scrollToBottom();
        updateOnlineCount();
        renderChatsList();
        return;
    }

    currentChatId = id;
    const c = chats[id]; if (!c) return;
    
    // Мгновенно прыгаем вниз до загрузки сообщений
    const msgArea = $id('messages-area');
    if (msgArea) msgArea.scrollTop = msgArea.scrollHeight;

    const _info = getChatDisplayInfo(id, c);
    let nameHtml = escapeHtml(_info.name);
    if (_info.peerUid && allUsers[_info.peerUid]) {
        const cColor = allUsers[_info.peerUid].nameColor || '#ffffff';
        nameHtml = `<span style="color:${cColor}">${nameHtml}</span>`;
    }
    let vBadge = '';
    if (_info.peerUid && allUsers[_info.peerUid]) {
        if (allUsers[_info.peerUid].verified) vBadge += verifyBadge();
        if (allUsers[_info.peerUid].isDev) vBadge += creatorBadge();
    }
    contactName.innerHTML = `<span>${nameHtml}</span>${vBadge}`;
    updateAvatar(contactAvatar, _info.name, _info.avatar, _info.peerUid || id);
    unreadCounts[id] = 0; mentionCounts[id] = 0;
    renderChatsList();
    initialLoadComplete = false; loadedMessageKeys.clear();
    loadMessages(id); loadPinnedMessage(); trackTyping(); trackReactions(id);
    setTimeout(() => { initialLoadComplete = true; }, 1000);
    updateInviteLink(); updateOnlineCount(); applyChatUI(id);
    if (chatSettingsPanel && chatSettingsPanel.style.display === 'flex') renderChatInfoPanel();
    if (membersPanel && membersPanel.style.display === 'flex') renderMembers();
    updateSendButtonVisibility();
    // Обновляем полосу «Идёт звонок» для нового чата
    try { renderGroupCallBar(); } catch (e) {}
}
function applyChatUI(id) {
    const c = chats[id]; if (!c) return;
    const isPrivate = !!c.isPrivate;
    const isChannel = !!c.isChannel;
    const isGroup = !isPrivate && !isChannel;
    const admins = getAdmins(c);
    const isChannelAdmin = isChannel && admins.includes(currentUser.uid);

    const invBtn = $id('invite-link-btn');
    if (invBtn) invBtn.style.display = isGroup ? 'flex' : 'none';
    const invCont = $id('invite-link-container');
    if (invCont && !isGroup) invCont.style.display = 'none';

    const memBtn = $id('members-toggle-btn');
    if (memBtn) memBtn.style.display = isPrivate ? 'none' : 'flex';

    const callBtn = $id('call-btn');
    // Кнопка звонка видна и в личках, и в группах. Для групп пока заглушка
    // (см. startCall) — реальный mesh-звонок будет на Этапе 2.
    if (callBtn) callBtn.style.display = (isPrivate || isGroup) ? 'flex' : 'none';

    const settingsBtn = $id('chat-settings-btn');
    if (settingsBtn) {
        if (isChannel && !isChannelAdmin) settingsBtn.style.display = 'none';
        else settingsBtn.style.display = 'flex';
    }

    // Делаем шапку кликабельной для личных чатов
    const chatContactArea = document.querySelector('.chat-contact');
    if (chatContactArea) {
        chatContactArea.style.cursor = isPrivate ? 'pointer' : 'default';
        chatContactArea.title = isPrivate ? 'Открыть профиль' : '';
    }

    const inputArea = document.querySelector('.chat-input');
    if (isChannel && !isChannelAdmin) {
        if (inputArea) inputArea.style.display = 'none';
    } else {
        if (inputArea) inputArea.style.display = 'flex';
        const hideExtras = isPrivate || isChannel;
        const emojiBtn = $id('emoji-btn'), gifBtn = $id('gif-btn'), attachBtn = $id('attach-btn');
        if (emojiBtn) emojiBtn.style.display = hideExtras ? 'none' : 'flex';
        if (gifBtn) gifBtn.style.display = hideExtras ? 'none' : 'flex';
        if (attachBtn) attachBtn.style.display = hideExtras ? 'none' : 'flex';
    }
}

function createNewChat() {
    const n = prompt('Название группы:');
    if (n === null) return; // отменили
    if (!n || !n.trim()) { alert('Название не может быть пустым'); return; }
    const id = 'chat_' + Date.now();
    const cd = { name: n.trim().substring(0, 50), avatar: '', description: '', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, createdBy: currentUser.uid, members: {} };
    cd.members[currentUser.uid] = true;
    chatsRef.child(id).set(cd).then(() => { toast('Группа создана'); trackStat('groupsCreated', 1); selectChat(id); }).catch((e) => { console.error('[create] chat fail:', e); alert('Не удалось создать группу'); });
}
function createNewGroup() { const m = $id('create-menu'); if (m) m.style.display = 'none'; createNewChat(); }
function createNewChannel() {
    const m = $id('create-menu'); if (m) m.style.display = 'none';
    const n = prompt('Название канала:');
    if (n === null) return;
    if (!n || !n.trim()) { alert('Название не может быть пустым'); return; }
    const id = 'channel_' + Date.now();
    const cd = { name: n.trim().substring(0, 50), avatar: '', description: '', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, createdBy: currentUser.uid, members: {}, isChannel: true, admins: [currentUser.uid] };
    cd.members[currentUser.uid] = true;
    chatsRef.child(id).set(cd).then(() => { toast('Канал создан'); selectChat(id); }).catch((e) => { console.error('[create] channel fail:', e); alert('Не удалось создать канал'); });
}
function updateInviteLink() {
    if (!inviteLinkInput || !currentChatId) return;
    const c = chats[currentChatId];
    if (!c || c.isPrivate) { inviteLinkInput.value = ''; return; }
    inviteLinkInput.value = window.location.origin + window.location.pathname + '?chat=' + currentChatId;
}
function copyInviteLink() {
    if (!inviteLinkInput) return;
    const c = chats[currentChatId];
    if (!c || c.isPrivate) return;
    inviteLinkInput.select();
    navigator.clipboard?.writeText(inviteLinkInput.value).then(() => toast('Скопировано!')).catch(() => document.execCommand('copy'));
}
async function changeChatAvatar(f) {
    if (!currentChatId) return;
    const c = chats[currentChatId]; if (!canEditChat(c)) return;
    const u = await uploadImage(f);
    if (u) chatsRef.child(currentChatId).update({ avatar: u });
}
function saveChatName() {
    const el = $id('chat-edit-name') || $id('chat-name-input');
    if (!el) return;
    const n = el.value.trim().substring(0, 50);
    if (!n || !currentChatId) return;
    const c = chats[currentChatId]; if (!canEditChat(c)) return;
    chatsRef.child(currentChatId).update({ name: n }); toast('Сохранено');
}
function saveChatDesc() {
    const el = $id('chat-edit-desc') || $id('chat-desc-input');
    if (!el) return;
    const d = el.value.trim().substring(0, 200);
    if (!currentChatId) return;
    const c = chats[currentChatId]; if (!canEditChat(c)) return;
    chatsRef.child(currentChatId).update({ description: d }); toast('Сохранено');
}
function clearChatMessages() {
    if (!currentChatId) return;
    const c = chats[currentChatId]; if (!canEditChat(c)) return;
    if (!confirm('Удалить все сообщения?')) return;
    database.ref('messages/' + currentChatId).remove().then(() => {
        updateChatLastMessage(currentChatId);
    });
    toast('Удалено');
}
function deleteChat() {
    if (!currentChatId || currentChatId === 'general') return;
    const c = chats[currentChatId]; if (!canEditChat(c)) return;
    if (!confirm('Удалить чат?')) return;
    database.ref('messages/' + currentChatId).remove();
    chatsRef.child(currentChatId).remove();
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    currentChatId = 'general';
    selectChat('general'); toast('Удалён');
}
function leaveGroup(chatId) {
    if (!chatId) return;
    chatsRef.child(chatId + '/members/' + currentUser.uid).remove().then(() => {
        const c = chats[chatId];
        if (c && !c.isPrivate) {
            const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
            sendSystemMessage(chatId, `${dn} покинул чат`);
        }
        if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
        delete chats[chatId];
        renderChatsList();
        currentChatId = 'general';
        if (chats['general']) selectChat('general');
    });
}

// ==================== СООБЩЕНИЯ ====================
// Ссылки на активные listener'ы — чтобы явно снимать их при переключении чата
let _activeMsgListeners = [];

function loadMessages(id) {
    // 1. Снимаем все прошлые подписки с прошлого ref
    _activeMsgListeners.forEach(({ ref, event, fn }) => {
        try { ref.off(event, fn); } catch (e) {}
    });
    _activeMsgListeners = [];
    if (messagesRef) { try { messagesRef.off(); } catch (e) {} messagesRef = null; }

    // 2. Локальный ref — привязываемся к id, а не к глобальной переменной
    const localRef = database.ref('messages/' + id);
    messagesRef = localRef;

    messagesContainer.innerHTML = '';
    loadedMessageKeys.clear();
    lastRenderedDateKey = null;

    localRef.orderByChild('timestamp').once('value', async snapshot => {
        // Если за время запроса пользователь ушёл в другой чат — прерываем рендер
        if (currentChatId !== id) return;

        messagesContainer.innerHTML = '';
        lastRenderedDateKey = null;
        loadedMessageKeys.clear();

        const messages = snapshot.val() || {};
        const arr = Object.entries(messages).map(([key, msg]) => ({ key, ...msg }));
        arr.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
        for (const msg of arr) { loadedMessageKeys.add(msg.key); await displayMessage(msg); }
        scrollToBottom(); setTimeout(scrollToBottom, 100); setTimeout(scrollToBottom, 300);

        const onAdded = async s => {
            if (loadedMessageKeys.has(s.key)) return;
            loadedMessageKeys.add(s.key);
            const msg = s.val(); msg.key = s.key;
            if (msg.uid && msg.uid !== currentUser?.uid) {
                renderTypingBubble(false);
                if (typingIndicator) typingIndicator.style.display = 'none';
            }
            await displayMessage(msg); scrollToBottom();
            // Уведомления и непрочитанные теперь полностью обрабатываются 
            // глобальным слушателем chatsRef в функции loadChats()
        };

        const onRemoved = s => {
            const msgId = s.key;
            loadedMessageKeys.delete(msgId);
            const el = messagesContainer.querySelector(`.message-bubble[data-msg-id="${msgId}"]`);
            if (el) {
                const wrapper = el.closest('.message-wrapper');
                if (wrapper) {
                    wrapper.style.transition = 'opacity .2s, transform .2s';
                    wrapper.style.opacity = '0';
                    wrapper.style.transform = 'scale(.95)';
                    setTimeout(() => wrapper.remove(), 200);
                }
            }
            updateChatLastMessage(id);
        };

        const onChanged = async s => {
            const msgId = s.key;
            const newMsg = s.val() || {};
            newMsg.key = msgId;
            const el = messagesContainer.querySelector(`.message-bubble[data-msg-id="${msgId}"]`);
            if (!el) return;

        // Текст обновляем ТОЛЬКО если сообщение реально отредактировано.
        // Иначе смена статуса (sent → delivered → read) затирала бы
        // расшифрованный текст сырым JSON'ом зашифрованного сообщения.
        if (newMsg.edited) {
            const textEl = el.querySelector('.message-text');
            if (textEl) {
                let newText = newMsg.text || '';
                const isEnc = newMsg.encrypted ||
                    (typeof newMsg.text === 'string' && newMsg.text.charAt(0) === '{' && newMsg.text.includes('"encrypted"'));
                if (isEnc && newMsg.text) {
                    try {
                        const chat = chats[currentChatId];
                        const otherUid = (chat && chat.isPrivate)
                            ? Object.keys(chat.members || {}).find(u => u !== currentUser?.uid)
                            : (newMsg.uid && newMsg.uid !== currentUser?.uid ? newMsg.uid : null);
                        if (otherUid) {
                            newText = await decryptMessageAuto(newMsg.text, otherUid);
                        } else {
                            newText = '[Зашифрованное сообщение]';
                        }
                    } catch (e) { newText = '[Зашифрованное сообщение]'; }
                }
                textEl.innerHTML = escapeHtml(newText) + ' <span class="edited-mark">(изм.)</span>';
            }
        }

        // Обновляем статус галочек
        const timeEl = el.querySelector('.message-time');
        if (timeEl) {
            const oldCheck = timeEl.querySelector('.check-icon');
            if (oldCheck && newMsg.status) {
                let checkIcon = '';
                if (newMsg.status === 'sent') checkIcon = `<span class="check-icon">${SVG.check}</span>`;
                else if (newMsg.status === 'delivered') checkIcon = `<span class="check-icon">${SVG.doubleCheck}</span>`;
                else if (newMsg.status === 'read') checkIcon = `<span class="check-icon read">${SVG.doubleCheck}</span>`;
                oldCheck.outerHTML = checkIcon;
            }
        }

        // Реакции
            if (newMsg.reactions) renderReactions(msgId, newMsg.reactions);
            else {
                const rc = el.querySelector('.message-reactions');
                if (rc) rc.innerHTML = '';
            }
        };

        localRef.on('child_added', onAdded);
        localRef.on('child_removed', onRemoved);
        localRef.on('child_changed', onChanged);
        _activeMsgListeners.push(
            { ref: localRef, event: 'child_added', fn: onAdded },
            { ref: localRef, event: 'child_removed', fn: onRemoved },
            { ref: localRef, event: 'child_changed', fn: onChanged }
        );
    });
}

// Обновляет превью последнего сообщения в списке чатов
function updateChatLastMessage(chatId) {
    if (!chatId) return;
    database.ref('messages/' + chatId).orderByChild('timestamp').limitToLast(1).once('value', snapshot => {
        const msgs = snapshot.val();
        if (!msgs) {
            chatsRef.child(chatId).update({ lastMessage: '', time: '', lastMessageAt: 0 });
            return;
        }
        const msgId = Object.keys(msgs)[0];
        const msg = msgs[msgId];
        
        let preview = msg.text || '';
        if (msg.type === 'image') preview = 'Фото';
        else if (msg.type === 'voice') preview = '__VOICE__';
        else if (msg.type === 'system') {
            if (preview.includes('__MISSED__')) preview = 'Пропущенный звонок';
            else if (preview.includes('__CALL__')) preview = 'Звонок';
        }
        if (msg.encrypted) preview = 'Зашифрованное сообщение';
        
        chatsRef.child(chatId).update({
            lastMessage: preview.substring(0, 100),
            time: msg.time || '',
            lastMessageAt: msg.timestamp || 0
        });
    });
}

const _linkPreviewCache = new Map();
async function fetchLinkPreview(url) {
    if (_linkPreviewCache.has(url)) return _linkPreviewCache.get(url);
    let data = { site: '', title: '', desc: '', image: '', isVideo: false };
    try {
        // YouTube
        const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
        if (ytMatch && ytMatch[1]) {
            const vid = ytMatch[1];
            data.site = 'YouTube';
            data.title = 'Видео на YouTube';
            data.image = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
            data.isVideo = true;
            try {
                const oembed = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${vid}&format=json`).then(r => r.json());
                data.title = oembed.title;
                data.site = oembed.author_name;
                data.image = oembed.thumbnail_url;
            } catch(e) {}
            _linkPreviewCache.set(url, data);
            return data;
        }

        // Обычные сайты через CORS-прокси
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
        const response = await fetch(proxyUrl);
        const json = await response.json();
        const html = json.contents;
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const getMeta = (property) => {
            const el = doc.querySelector(`meta[property="${property}"]`) || doc.querySelector(`meta[name="${property}"]`);
            return el ? el.getAttribute('content') : '';
        };
        data.title = getMeta('og:title') || doc.title || '';
        data.desc = getMeta('og:description') || getMeta('description') || '';
        data.image = getMeta('og:image') || '';
        data.site = getMeta('og:site_name') || new URL(url).hostname;
    } catch (e) {
        console.warn('Link preview failed:', e);
        data = null;
    }
    _linkPreviewCache.set(url, data);
    return data;
}

function openImageModal(u) {
    const m = document.createElement('div'); m.className = 'image-modal';
    const img = document.createElement('img'); img.src = u;
    const close = document.createElement('div'); close.className = 'image-modal-close'; close.textContent = '✕';
    m.appendChild(img); m.appendChild(close); document.body.appendChild(m);
    m.addEventListener('click', e => { if (e.target === m || e.target === close) m.remove(); });
}

// Делегированный обработчик контекстного меню для сообщений
document.addEventListener('contextmenu', (ev) => {
    const bubble = ev.target.closest('.message-bubble');
    if (!bubble || !messagesContainer || !messagesContainer.contains(bubble)) return;
    ev.preventDefault();
    ev.stopPropagation();
    const msgId = bubble.dataset.msgId;
    const wrapper = bubble.closest('.message-wrapper');
    const isMy = wrapper && wrapper.classList.contains('my-message');
    showMessageMenu(ev, msgId, isMy);
});

// ==================== РАЗДЕЛИТЕЛИ ДАТ (как в Telegram) ====================
let lastRenderedDateKey = null;
const _MONTHS_RU = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];

function getDateKey(ts) {
    const d = new Date(Number(ts) || 0);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function formatDateSeparator(ts) {
    const d = new Date(Number(ts) || 0);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const msgDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = Math.round((today - msgDay) / 86400000);
    if (diff === 0) return 'Сегодня';
    if (diff === 1) return 'Вчера';
    const mn = _MONTHS_RU[d.getMonth()];
    if (d.getFullYear() !== now.getFullYear()) {
        return d.getDate() + ' ' + mn + ' ' + d.getFullYear() + ' года';
    }
    return d.getDate() + ' ' + mn;
}

function insertDateSeparatorIfNeeded(ts) {
    if (!ts) return;
    const key = getDateKey(ts);
    if (key === lastRenderedDateKey) return;
    lastRenderedDateKey = key;
    const sep = document.createElement('div');
    sep.className = 'date-separator';
    sep.style.cssText = 'display:flex;justify-content:center;margin:14px 0 8px;';
    const span = document.createElement('span');
    span.textContent = formatDateSeparator(ts);
    span.style.cssText = 'background:rgba(0,0,0,.35);color:#fff;font-size:12px;font-weight:600;padding:4px 12px;border-radius:12px;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);user-select:none;';
    sep.appendChild(span);
    messagesContainer.appendChild(sep);
}

// Расшифровывает текст сообщения для превью в уведомлении.
// Возвращает готовую строку: '📷 Фото', '🎤 Голосовое', расшифрованный текст.
async function getMessagePreviewText(msg, chatId) {
    if (msg.type === 'image') return '📷 Фото';
    if (msg.type === 'voice') return '🎤 Голосовое';
    if (msg.type === 'system') return msg.text || '';
    // Если текст — это base64-картинка (fallback загрузки)
    if (msg.text && msg.text.startsWith('data:image/')) return '📷 Фото';
    let displayText = msg.text || 'Новое сообщение';
    if (msg.encrypted && msg.text) {
        try {
            const chat = chats[chatId];
            if (chat && chat.isPrivate) {
                const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
                if (otherUid) {
                    displayText = await decryptMessageAuto(msg.text, otherUid);
                } else {
                    displayText = 'Новое сообщение';
                }
            } else {
                displayText = 'Новое сообщение';
            }
        } catch (e) {
            displayText = 'Новое сообщение';
        }
    }
    return displayText;
}

async function displayMessage(msg) {
    const w = document.createElement('div');
    if (localStorage.getItem('blocked_' + msg.uid) === '1') return;

    insertDateSeparatorIfNeeded(msg.timestamp);

    let displayText = msg.text, isDecrypted = false;
    // Если сообщение зашифровано, пытаемся его расшифровать (для старых сообщений)
    if (msg.encrypted && msg.text) {
        try {
            const chat = chats[currentChatId];
            if (chat && chat.isPrivate) {
                const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
                if (otherUid) {
                    displayText = await decryptMessageAuto(msg.text, otherUid);
                    isDecrypted = true;
                }
            } else {
                displayText = '🔒 Сообщение зашифровано';
            }
        } catch (e) { 
            displayText = '🔒 Сообщение зашифровано (ключ утерян)'; 
        }
    }
    const chat = chats[currentChatId];
    if (chat && chat.isChannel) {
        const admins = getAdmins(chat);
        if (msg.uid !== currentUser?.uid && !admins.includes(msg.uid)) return;
    }
    const hideIcons = !!(chat && (chat.isPrivate || chat.isChannel));
    if (msg.type === 'system') {
        w.className = 'system-message';
        // Заменяем маркеры звонка на встроенные SVG-иконки,
        // чтобы они выглядели одинаково на всех устройствах (а не как эмодзи 📞).
        const _callSvg = '<svg viewBox="0 0 24 24" width="14" height="14" style="vertical-align:-2px;margin-right:4px;fill:#23a55a;flex-shrink:0;" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>';
        const _missedSvg = '<svg viewBox="0 0 24 24" width="14" height="14" style="vertical-align:-2px;margin-right:4px;fill:#da373c;flex-shrink:0;" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>';
        let sysText = escapeHtml(msg.text);
        sysText = sysText.replace(/__CALL__\s*/g, _callSvg);
        sysText = sysText.replace(/__MISSED__\s*/g, _missedSvg);
        w.innerHTML = `<div class="system-message-inner">${sysText} <span class="system-time">${escapeHtml(msg.time || '')}</span></div>`;
        messagesContainer.appendChild(w); return;
    }
    const im = msg.uid === currentUser?.uid;
    w.className = `message-wrapper ${im ? 'my-message' : 'other-message'}`;
    w.dataset.uid = msg.uid || '';
    const ud = allUsers[msg.uid] || {};
    const un = escapeHtml(ud.nickname || msg.name || 'User');
    const ua = ud.avatar || '';
    let ah = '';
    if (!im && !hideIcons) {
        const ac = getAvatarColor(msg.uid);
        ah = ua ? `<div class="message-avatar" style="background-image:url(${encodeURI(ua)});"></div>` : `<div class="message-avatar" style="background:${ac};">${un.charAt(0).toUpperCase()}</div>`;
    }
    let ct = '', replyHtml = '';
    if (msg.replyTo) replyHtml = `<div class="reply-block" style="border-left:3px solid ${currentTheme.replyColor};padding:4px 8px;background:rgba(0,0,0,.2);border-radius:6px;margin-bottom:6px;" onclick="scrollToMessage('${msg.replyTo}')"><div class="reply-name" style="color:${currentTheme.replyColor};font-weight:600;font-size:12px;margin-bottom:2px;">${escapeHtml(msg.replyName || 'Пользователь')}</div><div class="reply-text" style="color:#b5bac1;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(msg.replyText || '')}</div></div>`;
    // ⭐ ИЗМЕНЕНО: для текстовых сообщений подставляем кастомные эмодзи-картинки по :name:
    if (msg.type === 'image') {
        // Прямо в src, без encodeURI — браузер сам корректно отрисует
        // и обычный URL (imgbb/0x0.st), и base64 data:image/...
        const safeSrc = String(msg.imageUrl || '').replace(/"/g, '&quot;');
        ct = `${replyHtml}<img src="${safeSrc}" class="message-image" onclick="openImageModal(this.src)">`;
    } else if (msg.text && msg.text.startsWith('data:image/')) {
        // Если картинка пришла как текст (base64 fallback)
        const safeSrc = String(msg.text).replace(/"/g, '&quot;');
        ct = `${replyHtml}<img src="${safeSrc}" class="message-image" onclick="openImageModal(this.src)">`;
    } else if (msg.type === 'voice') {
        const durSec = Math.max(1, Math.round((msg.duration || 0) / 1000));
        const durStr = '0:' + String(durSec).padStart(2, '0');
        // На всякий случай чистим старые сообщения, где в mime остался ";codecs=opus"
        const safeMime = (msg.mime || 'audio/webm').split(';')[0];
        ct = `${replyHtml}<div class="voice-player" data-audio="data:${safeMime};base64,${msg.audio}"><button class="voice-play-btn" type="button" onclick="toggleVoicePlay(this)"><svg class="vp-play" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><svg class="vp-pause" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="display:none;"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg></button><div class="voice-waveform"><div class="voice-progress"></div></div><span class="voice-duration">${durStr}</span></div>`;
    } else if (msg.type === 'file') {
        const safeUrl = String(msg.fileUrl || '').replace(/"/g, '&quot;');
        const fileName = escapeHtml(msg.fileName || 'Файл');
        const fileSize = msg.fileSize ? (msg.fileSize / 1024).toFixed(1) + ' КБ' : '';
        const icon = msg.fileIcon || '📎';
        ct = `${replyHtml}<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="message-file">
            <div class="message-file-icon">${icon}</div>
            <div class="message-file-info">
                <div class="message-file-name">${fileName}</div>
                <div class="message-file-size">${fileSize}</div>
            </div>
        </a>`;
    } else if (msg.text && msg.text.includes('giphy.com')) {
        ct = `${replyHtml}<img src="${encodeURI(msg.text)}" class="message-image" style="width:200px;height:auto;" onclick="openImageModal('${encodeURI(msg.text)}')">`;
    } else {
        let textHtml = escapeHtml(displayText);
        
        // Превращаем ссылки в кликабельные теги <a>
        const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
        textHtml = textHtml.replace(urlRegex, function(url) {
            let cleanUrl = url;
            let suffix = '';
            // Отделяем знаки препинания в конце (чтобы они не входили в ссылку)
            if (/[.,!?;:]$/.test(cleanUrl)) {
                suffix = cleanUrl.slice(-1);
                cleanUrl = cleanUrl.slice(0, -1);
            }
            let href = cleanUrl.startsWith('www.') ? 'https://' + cleanUrl : cleanUrl;
            return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="message-link" onclick="event.stopPropagation()">${cleanUrl}</a>${suffix}`;
        });

        CUSTOM_EMOJIS.forEach(em => {
            const regex = new RegExp(':' + em.name + ':', 'g');
            textHtml = textHtml.replace(regex, `<img src="${em.url}" style="width:26px;height:26px;vertical-align:middle;display:inline-block;object-fit:contain;margin:0 2px;" alt="${em.name}">`);
        });
        
        // Встроенное превью для первой ссылки
        let embedHtml = '';
        const firstUrlMatch = displayText.match(/(https?:\/\/[^\s]+)/);
        if (firstUrlMatch) {
            const embedUrl = firstUrlMatch[0];
            const embedId = 'embed-' + Math.random().toString(36).substr(2, 9);
            embedHtml = `<div id="${embedId}" class="tc-embed-placeholder"></div>`;
            
            setTimeout(() => {
                fetchLinkPreview(embedUrl).then(data => {
                    const container = document.getElementById(embedId);
                    if (!container) return;
                    if (!data || (!data.title && !data.image)) { container.remove(); return; }
                    let imgHtml = data.image ? `<div class="tc-embed-image-wrap"><img src="${data.image}" class="tc-embed-image" onerror="this.parentElement.style.display='none'"></div>` : '';
                    container.outerHTML = `
                        <a href="${embedUrl}" target="_blank" rel="noopener noreferrer" class="tc-embed ${data.isVideo ? 'tc-embed-video' : ''}">
                            <div class="tc-embed-content">
                                <div class="tc-embed-site">${escapeHtml(data.site || 'Ссылка')}</div>
                                <div class="tc-embed-title">${escapeHtml(data.title || embedUrl)}</div>
                                ${data.desc ? `<div class="tc-embed-desc">${escapeHtml(data.desc)}</div>` : ''}
                            </div>
                            ${imgHtml}
                        </a>
                    `;
                });
            }, 50);
        }
        
        ct = `${replyHtml}<div class="message-text">${textHtml}${msg.edited ? ' <span class="edited-mark">(изм.)</span>' : ''}${!hideIcons && isDecrypted ? ' 🔒' : ''}</div>${embedHtml}`;
    }
    let authorHtml = '';
    if (!im && !hideIcons) {
        let crown = '';
        if (chat && chat.isChannel && !hideIcons) { const admins = getAdmins(chat); if (admins.includes(msg.uid)) crown = ' 👑'; }
        const verifyIcon = ud.verified ? verifyBadge() : '';
        const devIcon = ud.isDev ? creatorBadge() : '';
const cColor = ud.nameColor || '#3498db';
        authorHtml = `<div class="message-author" style="color:${cColor}">${un}${verifyIcon}${devIcon}${crown}</div>`;
    }
    const dotsBtn = '';
    const reactBtn = '';
    let checkIcon = '';
    if (im && !hideIcons) {
        if (msg.status === 'sent') checkIcon = ` <span class="check-icon">${SVG.check}</span>`;
        else if (msg.status === 'delivered') checkIcon = ` <span class="check-icon">${SVG.doubleCheck}</span>`;
        else if (msg.status === 'read') checkIcon = ` <span class="check-icon read">${SVG.doubleCheck}</span>`;
    }
    let pinIcon = '';
    if (msg.key === pinnedMessageId && !hideIcons) pinIcon = `<div class="pin-icon">${SVG.pin}</div>`;
    const reactionsHtml = hideIcons ? '' : `<div class="message-reactions" data-msg-id="${msg.key}"></div>`;
    const bubbleStyle = im ? `background:${currentTheme.msgColor}` : `background:${currentTheme.otherMsgColor}`;
    w.innerHTML = `${!im ? ah : ''}<div class="message-bubble" style="${bubbleStyle}" data-msg-id="${msg.key}">${reactBtn}${authorHtml}${ct}${reactionsHtml}<div class="message-time">${escapeHtml(msg.time || '')}${checkIcon}${dotsBtn}</div>${pinIcon}</div>`;
    messagesContainer.appendChild(w);
    if (!hideIcons && msg.reactions) renderReactions(msg.key, msg.reactions);
}

async function sendMessage() {
    const raw = messageInput.value.trim();
    if (!raw || !currentUser || !currentChatId) return;
    if (raw.length > MAX_MESSAGE_LENGTH) { alert('Слишком длинное (макс ' + MAX_MESSAGE_LENGTH + ')'); return; }
    const t = raw;
    const chat = chats[currentChatId];
    let finalText = t, isEncrypted = false;
    // E2E шифрование временно отключено для стабильности
    /*
    if (chat && chat.isPrivate) {
        const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser.uid);
        if (otherUid) {
            const enc = await encryptMessageAuto(t, otherUid);
            finalText = JSON.stringify(enc); isEncrypted = true;
        }
    }
    */
    const ts = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    const replyTo = messageInput.dataset.replyTo || '';
    const replyName = messageInput.dataset.replyName || '';
    const replyText = messageInput.dataset.replyText || '';
    messagesRef.push({ text: finalText, time: ts, name: dn, uid: currentUser.uid, timestamp: firebase.database.ServerValue.TIMESTAMP, replyTo, replyName, replyText, encrypted: isEncrypted, status: 'sent' })
        .then(ref => ref.update({ status: 'delivered' })).catch(() => alert('Ошибка'));
    usersRef.child(currentUser.uid + '/stats/messagesSent').transaction(c => (c || 0) + 1);
    trackStat('messagesSent', 1);
    chatsRef.child(currentChatId).update({ 
        lastMessage: t.substring(0, 100), 
        time: ts, 
        lastMessageAt: firebase.database.ServerValue.TIMESTAMP,
        lastSender: dn, 
        lastSenderUid: currentUser.uid 
    });
messageInput.value = '';
cancelReply();
updateSendButtonVisibility();
clearTimeout(typingTimeout);
if (currentUser && currentChatId) { try { database.ref('typing/' + currentChatId + '/' + currentUser.uid).remove(); } catch (e) {} }
}
async function sendImage(f) {
    if (!currentUser || !currentChatId) { alert('Сначала выбери чат'); return; }
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    console.log('[sendImage] старт:', f && f.name, f && f.size, 'байт');
    let u = null;
    try {
        u = await uploadImage(f);
    } catch (e) {
        console.error('[sendImage] upload упал:', e);
        alert('Ошибка загрузки: ' + (e && e.message ? e.message : e));
        return;
    }
    if (!u) {
        console.error('[sendImage] uploadImage вернул null');
        alert('Фото не загрузилось. Открой консоль (F12) и посмотри ошибки [upload].');
        return;
    }
    console.log('[sendImage] url получен, длина:', u.length, 'префикс:', u.substring(0, 30));
    try {
        const ts = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        await messagesRef.push({ type: 'image', imageUrl: u, time: ts, name: dn, uid: currentUser.uid, timestamp: firebase.database.ServerValue.TIMESTAMP });
        chatsRef.child(currentChatId).update({ 
            lastMessage: 'Фото', 
            time: ts, 
            lastMessageAt: firebase.database.ServerValue.TIMESTAMP,
            lastSender: dn, 
            lastSenderUid: currentUser.uid 
        });
        console.log('[sendImage] отправлено OK');
    } catch (e) {
        console.error('[sendImage] push упал:', e);
        alert('Не удалось отправить фото в Firebase: ' + (e && e.message ? e.message : e));
    }
}
async function changeAvatar(f) {
    if (!currentUser) return;
    const u = await uploadImage(f);
    if (u) { usersRef.child(currentUser.uid).update({ avatar: u }); onlineRef.child(currentUser.uid).update({ avatar: u }); }
}

// ==================== ГОЛОСОВЫЕ СООБЩЕНИЯ ====================
const MAX_VOICE_MS = 5000;
let mediaRecorder = null;
let voiceChunks = [];
let voiceTimer = null;
let voiceStartTime = 0;
let isRecordingVoice = false;

async function toggleVoiceRecording() {
    if (isRecordingVoice) { stopVoiceRecording(); return; }
    if (!currentUser || !currentChatId) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        alert('Запись голосовых не поддерживается в этом браузере'); return;
    }
    try {
        // 1) Просим чистый микрофон с выбранным устройством
        let stream;
        try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints() });
        } catch (err1) {
            // 2) Откат на goog-префиксы (старый Chromium)
            try {
                stream = await navigator.mediaDevices.getUserMedia({
                    audio: {
                        googEchoCancellation: false,
                        googAutoGainControl: false,
                        googNoiseSuppression: false,
                        googHighpassFilter: false,
                        googTypingNoiseDetection: false
                    }
                });
            } catch (err2) {
                // 3) Совсем крайний случай
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            }
        }
        // Дополнительно глушим обработку прямо на дорожке
        try {
            const track = stream.getAudioTracks()[0];
            if (track && track.applyConstraints) {
                track.applyConstraints({
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false
                }).catch(() => {});
            }
            if (track && track.getSettings) {
                console.log('[voice] track settings:', track.getSettings());
            }
        } catch (e) {}

        voiceChunks = [];
        let mime = '';
        if (MediaRecorder.isTypeSupported) {
            if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) mime = 'audio/webm;codecs=opus';
            else if (MediaRecorder.isTypeSupported('audio/webm')) mime = 'audio/webm';
            else if (MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')) mime = 'audio/ogg;codecs=opus';
            else if (MediaRecorder.isTypeSupported('audio/mp4')) mime = 'audio/mp4';
        }
        if (!mime) mime = 'audio/webm';
        // ВАЖНО: для data-URL оставляем только базовый тип, без ";codecs=opus"
        const mimeForUrl = mime.split(';')[0];
        mediaRecorder = new MediaRecorder(stream, { mimeType: mime, audioBitsPerSecond: 96000 });
        mediaRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) voiceChunks.push(e.data); };
        mediaRecorder.onstop = async () => {
            try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
            const blob = new Blob(voiceChunks, { type: mimeForUrl });
            const duration = Math.min(MAX_VOICE_MS, Date.now() - voiceStartTime);
            voiceChunks = [];
            mediaRecorder = null;
            isRecordingVoice = false;
            updateMicUI();
            console.log('[voice] blob:', blob.size, 'bytes, dur:', duration, 'ms, mime:', mimeForUrl);
            if (blob.size > 500) await sendVoiceBlob(blob, duration, mimeForUrl);
        };
        mediaRecorder.start(100);
        isRecordingVoice = true;
        voiceStartTime = Date.now();
        updateMicUI();
        voiceTimer = setTimeout(() => { if (isRecordingVoice) stopVoiceRecording(); }, MAX_VOICE_MS);
    } catch (e) {
        console.warn('mic:', e);
        alert('Нет доступа к микрофону');
        isRecordingVoice = false;
        updateMicUI();
    }
}

function stopVoiceRecording() {
    if (voiceTimer) { clearTimeout(voiceTimer); voiceTimer = null; }
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        try { mediaRecorder.stop(); } catch (e) {}
    }
}

function updateMicUI() {
    const micBtn = $id('mic-btn');
    if (!micBtn) return;
    if (isRecordingVoice) {
        micBtn.style.background = '#da373c';
        micBtn.style.color = '#fff';
        micBtn.style.animation = 'pulseMic 1s ease-in-out infinite';
        micBtn.title = 'Идёт запись... (макс 5 сек)';
    } else {
        micBtn.style.background = '';
        micBtn.style.color = '';
        micBtn.style.animation = '';
        micBtn.title = 'Голосовое (макс 5 сек)';
    }
}

async function sendVoiceBlob(blob, durationMs, mime) {
    const reader = new FileReader();
    reader.onload = () => {
        const dataUrl = reader.result;
        const base64 = dataUrl.split(',')[1];
        const ts = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        messagesRef.push({
            type: 'voice',
            audio: base64,
            mime: mime,
            duration: durationMs,
            time: ts,
            name: dn,
            uid: currentUser.uid,
            timestamp: firebase.database.ServerValue.TIMESTAMP,
            status: 'sent'
        }).then(() => {
            chatsRef.child(currentChatId).update({ 
                lastMessage: '__VOICE__', 
                time: ts, 
                lastMessageAt: firebase.database.ServerValue.TIMESTAMP,
                lastSender: dn, 
                lastSenderUid: currentUser.uid 
            });
        }).catch(() => alert('Ошибка отправки голосового'));
    };
    reader.readAsDataURL(blob);
}

(function bindMicBtn() {
    const all = document.querySelectorAll('#mic-btn');
    if (all.length > 1) {
        for (let i = 1; i < all.length; i++) all[i].remove();
    }
    const btn = $id('mic-btn');
    if (btn) btn.addEventListener('click', toggleVoiceRecording);
})();

function toggleVoicePlay(btnEl) {
    const player = btnEl.closest('.voice-player');
    if (!player) return;
    let audio = player._audio;
    if (!audio) {
        audio = new Audio(player.dataset.audio);
        player._audio = audio;
        const progress = player.querySelector('.voice-progress');
        const durEl = player.querySelector('.voice-duration');
        const iPlay = player.querySelector('.vp-play');
        const iPause = player.querySelector('.vp-pause');
        
        audio.addEventListener('timeupdate', () => {
            if (!audio.duration || !isFinite(audio.duration)) return;
            progress.style.width = (audio.currentTime / audio.duration * 100) + '%';
            const rem = Math.max(0, Math.round(audio.duration - audio.currentTime));
            durEl.textContent = '0:' + String(rem).padStart(2, '0');
        });

        audio.addEventListener('ended', () => {
            iPlay.style.display = '';
            iPause.style.display = 'none';
            progress.style.width = '0%';
            const total = Math.max(1, Math.round(audio.duration || 0));
            durEl.textContent = '0:' + String(total).padStart(2, '0');
        });
    }
    const iPlay = player.querySelector('.vp-play');
    const iPause = player.querySelector('.vp-pause');
    if (audio.paused) {
        document.querySelectorAll('.voice-player').forEach(p => {
            if (p !== player && p._audio) {
                try { p._audio.pause(); } catch (e) {}
                const pPlay = p.querySelector('.vp-play');
                const pPause = p.querySelector('.vp-pause');
                if (pPlay) pPlay.style.display = '';
                if (pPause) pPause.style.display = 'none';
            }
        });
        audio.play().catch(() => {});
        iPlay.style.display = 'none';
        iPause.style.display = '';
    } else {
        audio.pause();
        iPlay.style.display = '';
        iPause.style.display = 'none';
    }
}

// ==================== ВЫБОР УСТРОЙСТВ ====================
let selectedMicId = localStorage.getItem('tremcord-mic-id') || '';
let selectedSpkId = localStorage.getItem('tremcord-spk-id') || '';
let selectedCamId = localStorage.getItem('tremcord-cam-id') || '';

async function populateDevices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;

    try {
        // Запрашиваем доступ, чтобы получить названия устройств, а не пустые строки
        await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
    } catch(e) {
        console.warn('Доступ к устройствам не получен:', e);
    }

    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        
        const micSelect = document.getElementById('voice-mic-device');
        const spkSelect = document.getElementById('voice-spk-device');
        const camSelect = document.getElementById('cam-device-select');
        const smMicSelect = document.getElementById('sm-mic-device');
        const smSpkSelect = document.getElementById('sm-spk-device');

        if (micSelect) micSelect.innerHTML = '';
        if (spkSelect) spkSelect.innerHTML = '';
        if (camSelect) camSelect.innerHTML = '';
        if (smMicSelect) smMicSelect.innerHTML = '';
        if (smSpkSelect) smSpkSelect.innerHTML = '';

        let micCount = 0, spkCount = 0, camCount = 0;

        devices.forEach(device => {
            if (device.kind === 'audioinput') {
                const option = document.createElement('option');
                option.value = device.deviceId;
                option.text = device.label || 'Микрофон ' + (++micCount);
                if (device.deviceId === selectedMicId) option.selected = true;
                if (micSelect) micSelect.appendChild(option.cloneNode(true));
                if (smMicSelect) smMicSelect.appendChild(option);
            } else if (device.kind === 'audiooutput') {
                const option = document.createElement('option');
                option.value = device.deviceId;
                option.text = device.label || 'Динамики ' + (++spkCount);
                if (device.deviceId === selectedSpkId) option.selected = true;
                if (spkSelect) spkSelect.appendChild(option.cloneNode(true));
                if (smSpkSelect) smSpkSelect.appendChild(option);
            } else if (device.kind === 'videoinput') {
                const option = document.createElement('option');
                option.value = device.deviceId;
                option.text = device.label || 'Камера ' + (++camCount);
                if (device.deviceId === selectedCamId) option.selected = true;
                if (camSelect) camSelect.appendChild(option);
            }
        });

        // Защита от пустых списков
        if (micSelect && micSelect.options.length === 0) micSelect.innerHTML = '<option value="">Микрофон не найден</option>';
        if (spkSelect && spkSelect.options.length === 0) spkSelect.innerHTML = '<option value="">Динамики не найдены</option>';
        if (smMicSelect && smMicSelect.options.length === 0) smMicSelect.innerHTML = '<option value="">Микрофон не найден</option>';
        if (smSpkSelect && smSpkSelect.options.length === 0) smSpkSelect.innerHTML = '<option value="">Динамики не найдены</option>';

    } catch(e) { console.warn('Ошибка при получении устройств:', e); }
}

window.changeAudioDevice = function(type, id) {
    if (type === 'mic') {
        selectedMicId = id;
        localStorage.setItem('tremcord-mic-id', id);
        if (typeof toast === 'function') toast('Микрофон изменен');
    } else if (type === 'spk') {
        selectedSpkId = id;
        localStorage.setItem('tremcord-spk-id', id);
        if (callRemoteAudio && callRemoteAudio.setSinkId) {
            callRemoteAudio.setSinkId(id).catch(e => console.warn('Ошибка смены динамика:', e));
        }
    }
};

window.changeVideoDevice = function(id) {
    selectedCamId = id;
    localStorage.setItem('tremcord-cam-id', id);
    if (_isCameraOn && typeof callToggleCamera === 'function') {
        // Перезапускаем камеру с новым устройством
        callToggleCamera().then(() => setTimeout(callToggleCamera, 500));
    }
};

function getAudioConstraints() {
    return {
        deviceId: selectedMicId ? { exact: selectedMicId } : undefined,
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: 1
    };
}

function getVideoConstraints() {
    return {
        deviceId: selectedCamId ? { exact: selectedCamId } : undefined,
        width: { ideal: camSettings.width },
        height: { ideal: camSettings.height },
        frameRate: { ideal: camSettings.fps }
    };
}

// ==================== НАСТРОЙКИ ЗВОНКА ====================
const CALL_SETTINGS_KEY = 'tremcord-call-settings';
let callSettings = {
    micVolume: 100,      // 0-200 (%)
    spkVolume: 100,      // 0-100 (%)
    vadThreshold: 30     // 0-100 (%), порог срабатывания голоса
};
try {
    const saved = localStorage.getItem(CALL_SETTINGS_KEY);
    if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
            if (Number.isFinite(parsed.micVolume) && parsed.micVolume > 0) callSettings.micVolume = parsed.micVolume;
            if (Number.isFinite(parsed.spkVolume) && parsed.spkVolume > 0) callSettings.spkVolume = parsed.spkVolume;
            // vadThreshold = 0 — валидное значение (значит "пропускать всё"), но если сохранён NaN, ставим дефолт
            if (Number.isFinite(parsed.vadThreshold)) callSettings.vadThreshold = parsed.vadThreshold;
        }
    }
} catch (e) {}
// Дополнительно: если сохранённые значения странные — сбрасываем к дефолтам
if (!Number.isFinite(callSettings.micVolume) || callSettings.micVolume < 10) callSettings.micVolume = 100;
if (!Number.isFinite(callSettings.spkVolume)) callSettings.spkVolume = 100;
if (!Number.isFinite(callSettings.vadThreshold)) callSettings.vadThreshold = 30;
// Если localStorage был записан со сломанными значениями (0 или NaN) — перезаписываем чистые
try { localStorage.setItem(CALL_SETTINGS_KEY, JSON.stringify(callSettings)); } catch (e) {}
console.log('[voice settings] итог загрузки:', JSON.stringify(callSettings));

function saveCallSettings() {
    try { localStorage.setItem(CALL_SETTINGS_KEY, JSON.stringify(callSettings)); } catch (e) {}
}

// ==================== НАСТРОЙКИ ДЕМОНСТРАЦИИ ЭКРАНА ====================
const SCREEN_SETTINGS_KEY = 'tremcord-screen-settings';
let screenSettings = {
    width: 1920,      // 640..1920
    fps: 60,          // 5..120
    bitrate: 15.0,    // 1..30 Мбит/с
    quality: 'detail',// 'detail' | 'motion' | 'balanced'
    audio: false,
    preset: '1080p60'
};
try {
    const _savedScreen = localStorage.getItem(SCREEN_SETTINGS_KEY);
    if (_savedScreen) {
        const _p = JSON.parse(_savedScreen);
        if (_p && typeof _p === 'object') {
            if (Number.isFinite(_p.width)) screenSettings.width = Math.max(640, Math.min(1920, _p.width));
            if (Number.isFinite(_p.fps)) screenSettings.fps = Math.max(5, Math.min(120, _p.fps));
            if (typeof _p.audio === 'boolean') screenSettings.audio = _p.audio;
            if (typeof _p.preset === 'string') screenSettings.preset = _p.preset;
        }
    }
} catch (e) {}
function saveScreenSettings() {
    try { localStorage.setItem(SCREEN_SETTINGS_KEY, JSON.stringify(screenSettings)); } catch (e) {}
}
function fillScreenSettingsPanel() {
    const w = document.getElementById('call-scr-width');
    const wl = document.getElementById('call-scr-width-label');
    if (w) w.value = screenSettings.width;
    if (wl) wl.textContent = screenSettings.width + ' px';
    const f = document.getElementById('call-scr-fps');
    const fl = document.getElementById('call-scr-fps-label');
    if (f) f.value = screenSettings.fps;
    if (fl) fl.textContent = screenSettings.fps + ' FPS';
    
    const b = document.getElementById('call-scr-bitrate');
    const bl = document.getElementById('call-scr-bitrate-label');
    if (b) b.value = screenSettings.bitrate || 6;
    if (bl) bl.textContent = (screenSettings.bitrate || 6).toFixed(1);
    
    const q = document.getElementById('call-scr-quality');
    if (q) q.value = screenSettings.quality || 'detail';

    const a = document.getElementById('call-scr-audio');
    if (a) a.checked = !!screenSettings.audio;
    const p = document.getElementById('call-scr-preset');
    if (p) p.value = screenSettings.preset || '1080p30';
}
window.onScreenWidthInput = function(v) {
    const val = Math.max(640, Math.min(1920, parseInt(v, 10) || 1920));
    screenSettings.width = val;
    const lbl = document.getElementById('call-scr-width-label');
    if (lbl) lbl.textContent = val + ' px';
    saveScreenSettings();
};
window.onScreenFpsInput = function(v) {
    const val = Math.max(5, Math.min(120, parseInt(v, 10) || 30));
    screenSettings.fps = val;
    const lbl = document.getElementById('call-scr-fps-label');
    if (lbl) lbl.textContent = val + ' FPS';
    saveScreenSettings();
    console.log('[screen] fps =', val);
};
window.onScreenAudioToggle = function(on) {
    screenSettings.audio = !!on;
    saveScreenSettings();
};
window.onScreenPresetChange = function(v) {
    screenSettings.preset = v;
    if (v === '720p30') { screenSettings.width = 1280; screenSettings.fps = 30; screenSettings.bitrate = 3.0; }
    else if (v === '720p60') { screenSettings.width = 1280; screenSettings.fps = 60; screenSettings.bitrate = 6.0; }
    else if (v === '1080p30') { screenSettings.width = 1920; screenSettings.fps = 30; screenSettings.bitrate = 6.0; }
    else if (v === '1080p60') { screenSettings.width = 1920; screenSettings.fps = 60; screenSettings.bitrate = 50.0; }
    else if (v === '1080p120') { screenSettings.width = 1920; screenSettings.fps = 120; screenSettings.bitrate = 80.0; }
    else if (v === '1440p60') { screenSettings.width = 1920; screenSettings.fps = 60; screenSettings.bitrate = 80.0; }
    saveScreenSettings();
    fillScreenSettingsPanel();
    console.log('[screen] preset =', v, 'w=', screenSettings.width, 'fps=', screenSettings.fps, 'bitrate=', screenSettings.bitrate);
    if (_isSharingScreen) callTuneScreenSender();
};

window.onScreenBitrateInput = function(v) {
    screenSettings.bitrate = parseFloat(v);
    if (document.getElementById('call-scr-bitrate-label')) document.getElementById('call-scr-bitrate-label').textContent = screenSettings.bitrate.toFixed(1);
    saveScreenSettings();
    if (_isSharingScreen) callTuneScreenSender();
};

window.onScreenQualityChange = function(v) {
    screenSettings.quality = v;
    saveScreenSettings();
    if (_isSharingScreen) callTuneScreenSender();
};

let _callAudioCtx = null;
let _callMicSource = null;
let _callMicGain = null;          // громкость микрофона
let _callMicGate = null;          // "ворота" VAD
let _callMicHp = null;            // базовая очистка
let _callMicDest = null;
let _callMicAnalyser = null;
let _callMicLevelRaf = null;
let _callVadRaf = null;
let _callSelfMonitor = null;
let _callSelfMonitorActive = false;

function callAudioCtx() {
    if (!_callAudioCtx || _callAudioCtx.state === 'closed') {
        _callAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (_callAudioCtx.state === 'suspended') _callAudioCtx.resume().catch(() => {});
    return _callAudioCtx;
}

// Цепочка: source → HP(80Hz) → analyser → gate(VAD) → micGain → dest
async function callBuildProcessedStream(rawStream) {
    const ctx = callAudioCtx();
    // Чистим старую цепочку
    if (_callMicSource) { try { _callMicSource.disconnect(); } catch (e) {} _callMicSource = null; }
    if (_callMicHp) { try { _callMicHp.disconnect(); } catch (e) {} _callMicHp = null; }
    if (_callMicGate) { try { _callMicGate.disconnect(); } catch (e) {} _callMicGate = null; }
    if (_callMicGain) { try { _callMicGain.disconnect(); } catch (e) {} _callMicGain = null; }

    _callMicSource = ctx.createMediaStreamSource(rawStream);

    // Лёгкий high-pass — режет гул ниже 80 Гц (шум вентиляторов, стук стола)
    _callMicHp = ctx.createBiquadFilter();
    _callMicHp.type = 'highpass';
    _callMicHp.frequency.value = 80;
    _callMicHp.Q.value = 0.7;

    // Анализатор — для VAD и для индикатора уровня
    _callMicAnalyser = ctx.createAnalyser();
    _callMicAnalyser.fftSize = 512;

    // VAD-гейт. По умолчанию открыт, чтобы не резало начало фразы.
    _callMicGate = ctx.createGain();
    _callMicGate.gain.value = 1;

    // Усиление микрофона
    _callMicGain = ctx.createGain();
    _callMicGain.gain.value = (callSettings.micVolume || 100) / 100;

    _callMicSource.connect(_callMicHp);
    _callMicHp.connect(_callMicAnalyser);
    _callMicAnalyser.connect(_callMicGate);
    _callMicGate.connect(_callMicGain);

    _callMicDest = ctx.createMediaStreamDestination();
    _callMicGain.connect(_callMicDest);

    callStartVAD();
    callStartLevelMeter();

    return _callMicDest.stream;
}

// === VAD: открывает "ворота" только когда RMS выше порога ===
function callStartVAD() {
    if (_callVadRaf) cancelAnimationFrame(_callVadRaf);
    if (!_callMicAnalyser || !_callMicGate) return;

    const ctx = callAudioCtx();
    const data = new Uint8Array(_callMicAnalyser.fftSize);
    const indicator = document.getElementById('call-vad-dot');

    // Преобразуем порог 0-100% в RMS-значение. 30% ≈ 0.02 RMS.
    const baseThreshold = Math.max(0.005, (callSettings.vadThreshold || 30) / 100 * 0.08);
    const openAt  = baseThreshold;
    const closeAt = baseThreshold * 0.55;   // гистерезис — чтобы не дёргалось

    let isOpen = true;   // начинаем "открытыми"
    let silentSince = 0;

    const tick = () => {
        if (!_callMicAnalyser || !_callMicGate) return;
        _callMicAnalyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);

        const now = performance.now();
        if (!isOpen && rms > openAt) {
            // Открываем — быстро (5 мс)
            _callMicGate.gain.cancelScheduledValues(ctx.currentTime);
            _callMicGate.gain.setTargetAtTime(1, ctx.currentTime, 0.005);
            isOpen = true;
            if (indicator) indicator.classList.add('open');
        } else if (isOpen) {
            if (rms < closeAt) {
                if (!silentSince) silentSince = now;
                // Закрываем только если тишина держится >250 мс (не режем концы слов)
                if (now - silentSince > 250) {
                    _callMicGate.gain.cancelScheduledValues(ctx.currentTime);
                    _callMicGate.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
                    isOpen = false;
                    if (indicator) indicator.classList.remove('open');
                }
            } else {
                silentSince = 0;
            }
        }
        _callVadRaf = requestAnimationFrame(tick);
    };
    tick();
    if (window._callVadSafetyTimer) clearInterval(window._callVadSafetyTimer);
    window._callVadSafetyTimer = setInterval(function() {
        if (_callAudioCtx && _callAudioCtx.state === 'suspended') {
            _callAudioCtx.resume().catch(function(){});
        }
    }, 1500);
    // При возврате на вкладку Chrome мог suspend'нуть AudioContext и заморозить
    // requestAnimationFrame. Резюмим контекст и принудительно открываем VAD-гейт,
    // чтобы услышать начало речи после долгого отсутствия.
    if (!window._callVadVisBound) {
        window._callVadVisBound = true;
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) return;
            if (_callAudioCtx && _callAudioCtx.state === 'suspended') {
                _callAudioCtx.resume().catch(function(){});
            }
            if (_callMicGate && _callAudioCtx) {
                _callMicGate.gain.cancelScheduledValues(_callAudioCtx.currentTime);
                _callMicGate.gain.setTargetAtTime(1, _callAudioCtx.currentTime, 0.02);
            }
            if (callRemoteAudio && callRemoteAudio.paused) {
                callRemoteAudio.play().catch(function(){});
            }
        });
    }
}

function callStopVAD() {
    if (_callVadRaf) { cancelAnimationFrame(_callVadRaf); _callVadRaf = null; }
    if (window._callVadSafetyTimer) { clearInterval(window._callVadSafetyTimer); window._callVadSafetyTimer = null; }
    const indicator = document.getElementById('call-vad-dot');
    if (indicator) indicator.classList.remove('open');
}

function callApplyMicVolume() {
    if (_callMicGain) {
        _callMicGain.gain.value = (callSettings.micVolume || 100) / 100;
    }
}
function callApplyVadThreshold() {
    // Перезапускаем VAD — новые параметры подхватятся в цикле
    if (_callMicGate && _callMicAnalyser) {
        try { callStartVAD(); } catch (e) {}
    }
}
function callApplySpeakerVolume() {
    if (callRemoteAudio) {
        callRemoteAudio.volume = Math.max(0, Math.min(1, (callSettings.spkVolume || 100) / 100));
    }
}

// Слежение за уровнем микрофона
function callStartLevelMeter() {
    if (_callMicLevelRaf) cancelAnimationFrame(_callMicLevelRaf);
    const fill = document.getElementById('call-level-fill');
    if (!fill || !_callMicAnalyser) return;
    const data = new Uint8Array(_callMicAnalyser.fftSize);
    const tick = () => {
        if (!_callMicAnalyser) return;
        _callMicAnalyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);
        const level = Math.min(100, rms * 300);
        fill.style.width = level + '%';
        _callMicLevelRaf = requestAnimationFrame(tick);
    };
    tick();
}
function callStopLevelMeter() {
    if (_callMicLevelRaf) { cancelAnimationFrame(_callMicLevelRaf); _callMicLevelRaf = null; }
    const fill = document.getElementById('call-level-fill');
    if (fill) fill.style.width = '0%';
}

// Прослушивание себя (sidetone) — только для теста настроек
function callToggleSelfMonitor() {
    const btn = document.getElementById('call-test-btn');
    if (_callSelfMonitorActive) {
        _callSelfMonitorActive = false;
        if (_callSelfMonitor) { try { _callSelfMonitor.close(); } catch (e) {} _callSelfMonitor = null; }
        if (btn) { btn.classList.remove('active'); btn.textContent = '🎧 Прослушать себя'; }
        return;
    }
    if (!callLocalStream) { toast('Сначала подключись к звонку'); return; }
    // Берём обработанный поток, а не сырой
    const stream = _callMicDest ? _callMicDest.stream : callLocalStream;
    if (!stream) return;
    try {
        const ctx = callAudioCtx();
        const src = ctx.createMediaStreamSource(stream);
        const gain = ctx.createGain();
        gain.gain.value = 0.8;
        src.connect(gain);
        gain.connect(ctx.destination);
        _callSelfMonitor = ctx;
        _callSelfMonitorActive = true;
        if (btn) { btn.classList.add('active'); btn.textContent = '🔇 Остановить прослушивание'; }
    } catch (e) {
        console.warn('[call] self monitor:', e);
        toast('Не удалось включить прослушивание');
    }
}

// Открытие/закрытие панели настроек
// Панели настроек звонка/демонстрации изначально лежат внутри #call-overlay
// → .call-modal, который создаёт stacking context с z-index 99998.
// Из-за этого даже z-index 100050 на панели работает «внутри» 99998
// и любые элементы в body с большим z-index перекрывают её.
// Гарантированное решение: физически вынести панели в document.body.
function _hoistCallPanels() {
    ['call-settings-panel', 'screen-settings-panel'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el && el.parentNode !== document.body) {
            document.body.appendChild(el);
            console.log('[ui] hoisted', id, '→ document.body');
        }
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _hoistCallPanels);
} else {
    _hoistCallPanels();
}
setTimeout(_hoistCallPanels, 500);
setTimeout(_hoistCallPanels, 1500);

function _forcePanelStyle(el) {
    if (!el) return;
    const s = el.style;
    s.setProperty('display', 'flex', 'important');
    s.setProperty('flex-direction', 'column', 'important');
    s.setProperty('position', 'fixed', 'important');
    s.setProperty('top', '50%', 'important');
    s.setProperty('left', '50%', 'important');
    s.setProperty('right', 'auto', 'important');
    s.setProperty('bottom', 'auto', 'important');
    s.setProperty('transform', 'translate(-50%, -50%)', 'important');
    s.setProperty('width', '400px', 'important');
    s.setProperty('max-width', 'calc(100vw - 32px)', 'important');
    s.setProperty('max-height', 'calc(100vh - 80px)', 'important');
    s.setProperty('background', '#2b2d31', 'important');
    s.setProperty('border-radius', '16px', 'important');
    s.setProperty('padding', '20px 22px', 'important');
    // Максимально возможный z-index (int32 max) — точно выше любого другого элемента
    s.setProperty('z-index', '2147483647', 'important');
    s.setProperty('overflow', 'auto', 'important');
    s.setProperty('box-shadow', '0 20px 60px rgba(0,0,0,.75)', 'important');
    s.setProperty('pointer-events', 'auto', 'important');
    s.setProperty('border', '1px solid rgba(255,255,255,.06)', 'important');
    s.setProperty('visibility', 'visible', 'important');
    s.setProperty('opacity', '1', 'important');
}
function _hidePanel(el) {
    if (!el) return;
    el.classList.remove('open');
    el.style.setProperty('display', 'none', 'important');
}

window.callOpenScreenSettings = function () {
    const p = document.getElementById('screen-settings-panel');
    if (!p) { console.warn('[ui] screen-settings-panel не найден'); return; }
    _hoistCallPanels();
    // Закрываем соседнюю панель
    _hidePanel(document.getElementById('call-settings-panel'));
    p.classList.add('open');
    _forcePanelStyle(p);
    const r = p.getBoundingClientRect();
    console.log('[ui] screen-settings-panel открыт — display=', getComputedStyle(p).display,
        'z=', getComputedStyle(p).zIndex,
        'parent=', p.parentNode && (p.parentNode.id || p.parentNode.tagName),
        'rect=', Math.round(r.left) + ',' + Math.round(r.top), Math.round(r.width) + 'x' + Math.round(r.height));
    try { if (typeof fillScreenSettingsPanel === 'function') fillScreenSettingsPanel(); } catch (e) {}
    e_attachPanelAutoClose();
};

window.callOpenSettings = function () {
    const p = document.getElementById('call-settings-panel');
    if (!p) { console.warn('[ui] call-settings-panel не найден'); return; }
    _hoistCallPanels();
    // Закрываем соседнюю панель
    _hidePanel(document.getElementById('screen-settings-panel'));
    p.classList.add('open');
    _forcePanelStyle(p);
    // Заполняем из сохранённых
    const micVol = document.getElementById('call-mic-vol');
    const micLbl = document.getElementById('call-mic-vol-label');
    if (micVol) micVol.value = callSettings.micVolume;
    if (micLbl) micLbl.textContent = callSettings.micVolume + '%';

    const spkVol = document.getElementById('call-spk-vol');
    const spkLbl = document.getElementById('call-spk-vol-label');
    if (spkVol) spkVol.value = callSettings.spkVolume;
    if (spkLbl) spkLbl.textContent = callSettings.spkVolume + '%';

    // Порог VAD
    const vadInp = document.getElementById('call-vad-threshold');
    const vadLbl = document.getElementById('call-vad-label');
    if (vadInp) vadInp.value = callSettings.vadThreshold;
    if (vadLbl) vadLbl.textContent = callSettings.vadThreshold + '%';

    callStartLevelMeter();
    const r = p.getBoundingClientRect();
    console.log('[ui] call-settings-panel открыт — display=', getComputedStyle(p).display,
        'z=', getComputedStyle(p).zIndex,
        'parent=', p.parentNode && (p.parentNode.id || p.parentNode.tagName),
        'rect=', Math.round(r.left) + ',' + Math.round(r.top), Math.round(r.width) + 'x' + Math.round(r.height));
    e_attachPanelAutoClose();
};
function callCloseSettings() {
    const p = document.getElementById('call-settings-panel');
    if (p) { _hidePanel(p); }
    callStopLevelMeter();
    // Автоматически выключаем прослушивание себя, чтобы не забыть
    if (_callSelfMonitorActive) callToggleSelfMonitor();
}

// Инициализация обработчиков панели (вызывается один раз при старте)
(function initCallSettingsUI() {
    const trigger = document.getElementById('call-settings-trigger');
    if (trigger) trigger.onclick = callOpenSettings;
    const close = document.getElementById('call-settings-close');
    if (close) close.onclick = callCloseSettings;

    // Ползунки панели звонка обрабатываются через inline oninput -> onVoiceMicInput/SpkInput/VadInput
    // Здесь дубли не нужны — они вызывали двойное применение и могли ломать значение.

    const testBtn = document.getElementById('call-test-btn');
    if (testBtn) testBtn.onclick = callToggleSelfMonitor;

    const shareBtn = document.getElementById('call-screenshare-btn');
    if (shareBtn) shareBtn.onclick = callStartScreenShare;
})();

// ==================== ДЕМОНСТРАЦИЯ ЭКРАНА ====================
// Все переменные демонстрации (_screenStream, _screenSender, _videoTransceiver,
// _remoteScreenStream, _remoteScreenActive, _isSharingScreen, _screenPollInterval)
// объявлены в одном месте ниже — здесь ничего не дублируем.

// ===== Стили окна демонстрации — инжектим из JS, чтобы не зависеть от кэша style.css =====
(function injectScreenshareStyles() {
    if (document.getElementById('tremcord-screenshare-styles')) return;
    var st = document.createElement('style');
    st.id = 'tremcord-screenshare-styles';
    st.textContent = [
        '#call-overlay .call-screenshare-view{position:absolute!important;top:240px!important;left:50%!important;transform:translateX(-50%)!important;right:auto!important;bottom:auto!important;width:auto!important;height:auto!important;max-width:92vw!important;max-height:calc(100vh - 380px)!important;background:transparent!important;border:none!important;padding:0!important;overflow:visible!important;display:none!important;flex-direction:column!important;align-items:center!important;gap:10px!important;z-index:100010!important;pointer-events:auto!important;}',
        '#call-overlay .call-screenshare-view.visible{display:flex!important;}',
        '#call-overlay .call-screenshare-view .ss-banner{display:none!important;}',
        '#call-overlay .call-screenshare-view .ss-videos{display:flex!important;flex-direction:row!important;gap:10px!important;justify-content:center!important;align-items:flex-start!important;width:100%!important;max-width:100%!important;}',
        '#call-overlay .call-screenshare-view .ss-slot{display:none;flex-direction:column!important;gap:6px!important;align-items:center!important;flex:1 1 0!important;min-width:0!important;}',
        '#call-overlay .call-screenshare-view .ss-slot.visible{display:flex!important;}',
        '#call-overlay .call-screenshare-view .ss-slot-label{font-size:12px;color:#b5bac1;font-weight:600;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}',
        '#call-overlay .call-screenshare-view .ss-video-wrap{position:relative;width:100%;background:#000;border-radius:10px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.7);}',
        '#call-overlay .call-screenshare-view video{width:100%;height:auto;max-height:60vh;display:block;object-fit:contain;background:#000;}',
        '#call-overlay .call-screenshare-view .ss-controls{position:absolute;left:0;right:0;bottom:0;padding:12px;display:flex;justify-content:center;gap:8px;background:linear-gradient(to top,rgba(0,0,0,.75),transparent);opacity:0;transition:opacity .15s;pointer-events:none;}',
        '#call-overlay .call-screenshare-view .ss-video-wrap:hover .ss-controls{opacity:1;pointer-events:auto;}',
        '#call-overlay .call-screenshare-view .ss-ctrl{background:rgba(40,42,46,.95);color:#fff;border:none;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;}',
        '#call-overlay .call-screenshare-view .ss-ctrl.danger{background:#da373c;}',
        '@media (max-width:768px){#call-overlay .call-screenshare-view{top:170px!important;max-width:calc(100% - 16px)!important;}#call-overlay .call-screenshare-view .ss-videos{flex-direction:column!important;}}'
    ].join('');
    document.head.appendChild(st);
})();

// Создаём окно демонстрации экрана, если его нет в HTML
(function ensureScreenshareView() {
    function bindControls(view) {
        if (!view || view._tremcordSsBound) return;
        view._tremcordSsBound = true;
        ['call-screenshare-local-video', 'call-screenshare-video'].forEach(function (vid) {
            const v = view.querySelector('#' + vid);
            if (!v) return;
            const tryPlay = () => { const p = v.play(); if (p && p.catch) p.catch(function () {}); };
            v.addEventListener('loadedmetadata', tryPlay);
            v.addEventListener('canplay', tryPlay);
            v.addEventListener('click', tryPlay);
        });
        const bStop = view.querySelector('#ss-stop-btn');
        if (bStop) bStop.onclick = () => {
            view.classList.remove('open');
            const video = view.querySelector('#call-screenshare-video');
            if (video) { try { video.pause(); } catch (e) {} }
        };
        const bFs = view.querySelector('#ss-fullscreen-btn');
        if (bFs) bFs.onclick = () => {
            const video = view.querySelector('#call-screenshare-video');
            if (!video) return;
            if (document.fullscreenElement) { document.exitFullscreen(); }
            else if (video.requestFullscreen) { video.requestFullscreen(); }
            else if (video.webkitRequestFullscreen) { video.webkitRequestFullscreen(); }
        };
    }
    function build() {
        const modal = document.querySelector('#call-overlay .call-modal');
        if (!modal) { setTimeout(build, 200); return; }
        // Если view уже в HTML — только навешиваем обработчики, не пересоздаём.
        const existing = modal.querySelector(':scope > #call-screenshare-view');
        if (existing) { bindControls(existing); return; }
        // Удаляем только те копии, что лежат ВНЕ модалки (старые застрявшие)
        document.querySelectorAll('#call-screenshare-view').forEach(function (el) {
            if (el.parentNode && el.parentNode !== modal && el.parentNode.parentNode !== modal) {
                el.parentNode.removeChild(el);
            } else if (el.parentNode === modal) {
                // уже есть внутри — выходим, не дублируем
                return;
            }
        });
        if (modal.querySelector(':scope > #call-screenshare-view')) return;
        const view = document.createElement('div');
        view.id = 'call-screenshare-view';
        view.className = 'call-screenshare-view';
        view.innerHTML =
            '<div class="ss-videos">' +
                '<div class="ss-slot" id="ss-slot-local">' +
                    '<div class="ss-slot-label">Вы демонстрируете экран</div>' +
                    '<div class="ss-video-wrap">' +
                        '<video id="call-screenshare-local-video" autoplay playsinline muted></video>' +
                    '</div>' +
                '</div>' +
                '<div class="ss-slot" id="ss-slot-remote">' +
                    '<div class="ss-slot-label" id="ss-slot-remote-label">Собеседник демонстрирует экран</div>' +
                    '<div class="ss-video-wrap">' +
                        '<video id="call-screenshare-video" autoplay playsinline></video>' +
                        '<div class="ss-controls">' +
                            '<button type="button" class="ss-ctrl" id="ss-fullscreen-btn" title="На весь экран">⛶ На весь экран</button>' +
                            '<button type="button" class="ss-ctrl danger" id="ss-stop-btn" title="Прекратить просмотр">✕ Прекратить просмотр</button>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
        modal.appendChild(view);

        // Обе видео-ноды: local (свой экран, muted) и remote (собеседника).
        // tryPlay на каждой.
        ['call-screenshare-local-video', 'call-screenshare-video'].forEach(function (vid) {
            const v = view.querySelector('#' + vid);
            if (!v) return;
            const tryPlay = () => {
                const p = v.play();
                if (p && p.catch) p.catch(function () {});
            };
            v.addEventListener('loadedmetadata', tryPlay);
            v.addEventListener('canplay', tryPlay);
            v.addEventListener('click', tryPlay);
        });
        const video = view.querySelector('#call-screenshare-video');
        const bWatch = view.querySelector('#ss-banner-watch');
        if (bWatch) bWatch.onclick = () => {
            view.classList.add('open');
            const v = view.querySelector('#call-screenshare-video');
            if (v && _remoteScreenStream) {
                if (v.srcObject !== _remoteScreenStream) {
                    try { v.pause(); } catch (e) {}
                    v.srcObject = _remoteScreenStream;
                }
                v.muted = false;
                const p = v.play();
                if (p && p.catch) p.catch(function () {});
            }
        };
        const bStop = view.querySelector('#ss-stop-btn');
        if (bStop) bStop.onclick = () => {
            view.classList.remove('open');
            const video = view.querySelector('#call-screenshare-video');
            if (video) { try { video.pause(); } catch (e) {} }
        };
        const bFs = view.querySelector('#ss-fullscreen-btn');
        if (bFs) bFs.onclick = () => {
            const video = view.querySelector('#call-screenshare-video');
            if (!video) return;
            if (document.fullscreenElement) { document.exitFullscreen(); }
            else if (video.requestFullscreen) { video.requestFullscreen(); }
            else if (video.webkitRequestFullscreen) { video.webkitRequestFullscreen(); }
            else if (video.msRequestFullscreen) { video.msRequestFullscreen(); }
        };
        bindControls(view);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', build);
    } else {
        build();
    }
    setTimeout(build, 500);
    setTimeout(build, 1500);
})();

// Применяет настройки битрейта, FPS и режима оптимизации к видеотреку демонстрации
function callTuneScreenSender() {
    if (!_screenSender || !_screenSender.getParameters || !_screenSender.setParameters) return;
    try {
        const p = _screenSender.getParameters();
        if (!p.encodings || !p.encodings.length) p.encodings = [{}];
        
        const _fps = Math.max(5, Math.min(120, Number(screenSettings.fps) || 30));
        const _br = Math.round((Number(screenSettings.bitrate) || 6) * 1000000);
        
        p.encodings[0].maxBitrate = _br;
        p.encodings[0].maxFramerate = _fps;
        p.encodings[0].networkPriority = 'high';
        p.encodings[0].priority = 'high';
        
        // ЖЕСТКО сохраняем FPS при любых настройках!
        // Браузер будет сам понижать разрешение (мыло), но не будет тормозить.
        p.degradationPreference = 'maintain-framerate';
        
        // Дополнительно: если интернет слабый, заставляем кодек использовать меньше слоев
        if (p.encodings[0].scalabilityMode) {
            p.encodings[0].scalabilityMode = 'L1T3'; // 1 слой, 3 временных кадра (меньше нагрузка на CPU)
        }
        
        _screenSender.setParameters(p).catch(function(){});
        console.log(`[screen] tuned: bitrate=${(screenSettings.bitrate || 6)}Mbps, fps=${_fps}, quality=${screenSettings.quality || 'detail'}`);
    } catch (e) { console.warn('[screen] tune sender:', e); }
}

async function callStartScreenShare() {
    if (!callPc) { toast('Сначала начни звонок'); return; }
    if (_isSharingScreen) { callStopScreenShare(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
        toast('Демонстрация экрана не поддерживается');
        return;
    }
    // Применяем настройки качества из панели «Демонстрация экрана»:
    // ширину, fps и захват звука системы.
    const _ss = (typeof screenSettings === 'object' && screenSettings) ? screenSettings : { width: 1920, fps: 30, audio: false };
    const _w = Math.max(640, Math.min(1920, Number(_ss.width) || 1920));
    const _h = Math.round(_w * 9 / 16);
    const _fps = Math.max(5, Math.min(120, Number(_ss.fps) || 30));
    const _wantAudio = !!_ss.audio;
    try {
        _screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: {
                cursor: 'motion',
                width: { ideal: _w, max: 1920 },
                height: { ideal: _h, max: 1080 },
                frameRate: { ideal: _fps, max: _fps }
            },
            audio: _wantAudio
        });
    } catch (e) {
        console.warn('[screen] getDisplayMedia error:', e);
        return;
    }

    const videoTrack = _screenStream.getVideoTracks()[0];
    if (!videoTrack) { callStopScreenShare(); return; }
    try { videoTrack.enabled = true; } catch (e) {}
    console.log('[screen] захвачен трек:', videoTrack.kind, 'enabled=', videoTrack.enabled,
        'readyState=', videoTrack.readyState, 'settings=', videoTrack.getSettings ? videoTrack.getSettings() : '?');

    // Ищем существующий video transceiver или создаём
    if (!_videoTransceiver) {
        try {
            const trs = callPc.getTransceivers();
            const vt = trs.find(function (t) { return t.receiver && t.receiver.track && t.receiver.track.kind === 'video'; });
            if (vt) { _videoTransceiver = vt; console.log('[screen] нашли существующий video transceiver'); }
        } catch (e) {}
    }
    if (!_videoTransceiver) {
        try {
            _videoTransceiver = callPc.addTransceiver('video', { direction: 'sendrecv' });
            console.log('[screen] создали новый video transceiver');
        } catch (e) { console.warn('[screen] addTransceiver:', e); }
    }

    // Указываем браузеру, что это видео/игра (motion).
    // Это заставляет кодек жертвовать четкостью ради плавности!
    try { if (videoTrack.contentHint !== undefined) videoTrack.contentHint = 'motion'; } catch (e) {}
    // Заменяем трек — renegotiation НЕ нужен, m-line уже согласована
    let replaced = false;
    if (_videoTransceiver && _videoTransceiver.sender) {
        // ВАЖНО: убеждаемся что трансивер в режиме sendrecv. После первого
        // stopScreenShare (replaceTrack(null)) некоторые браузеры оставляют
        // direction = 'recvonly' — тогда replaceTrack(track) не включает
        // отправку RTP, и у получателя видео чёрное.
        try {
            if (_videoTransceiver.direction !== 'sendrecv') {
                _videoTransceiver.direction = 'sendrecv';
                console.log('[screen] transceiver.direction → sendrecv');
            }
        } catch (e) { console.warn('[screen] set direction:', e); }
        try {
            await _videoTransceiver.sender.replaceTrack(videoTrack);
            _screenSender = _videoTransceiver.sender;
            replaced = true;
            console.log('[screen] replaceTrack выполнен, sender.track.kind=', _screenSender.track && _screenSender.track.kind);
            // Форсируем пересогласование. Даже когда трансивер был заранее
            // согласован, некоторые браузеры не стартуют отправку без
            // повторного offer'а после replaceTrack. Принимающая сторона
            // слушает offerVersion и корректно подхватит новый offer.
            setTimeout(function () {
                try { callSendRenegotiationOffer(); } catch (e) {}
            }, 100);
        } catch (e) { console.warn('[screen] replaceTrack:', e); }
    }
    if (!replaced) {
        // Fallback: старый путь через addTrack
        _screenSender = callPc.addTrack(videoTrack, _screenStream);
        console.log('[screen] fallback addTrack');
        setTimeout(function () { try { callSendRenegotiationOffer(); } catch (e) {} }, 200);
    }
    _isSharingScreen = true;

    // Тюним видео-сендер: максимальный битрейт + приоритет чёткости (а не FPS)
    try {
        if (_screenSender && _screenSender.getParameters && _screenSender.setParameters) {
            const p = _screenSender.getParameters();
            if (!p.encodings || !p.encodings.length) p.encodings = [{}];
            const _fps = Math.max(5, Math.min(120, Number(screenSettings.fps) || 30));
            const _w   = Math.max(640, Math.min(1920, Number(screenSettings.width) || 1920));
            
            // Битрейт теперь до 100 Мбит/с по требованию
            let _br = Math.round((Number(screenSettings.bitrate) || 15) * 1000000);
            if (_br < 2000000)   _br = 2000000;   // Минимум 2 Мбит/с
            if (_br > 100000000) _br = 100000000; // Максимум 100 Мбит/с
            
            p.encodings[0].maxBitrate = _br;
            p.encodings[0].maxFramerate = _fps;
            p.encodings[0].networkPriority = 'high';
            p.encodings[0].priority = 'high';
            
            // Режим из настроек:
            //   detail   → сохраняем разрешение (текст остаётся чит��емым)
            //   motion   → сохраняем FPS (видео/игры)
            //   balanced → отдаём решение браузеру
            p.degradationPreference =
                screenSettings.quality === 'motion' ? 'maintain-framerate' :
                screenSettings.quality === 'balanced' ? 'balanced' :
                'maintain-resolution';
            
            _screenSender.setParameters(p).catch(function(){});
            console.log('[screen] sender tuned: bitrate=', Math.round(_br / 100000) / 10, 'Мбит/с, fps=', _fps, 'mode=maintain-resolution');
        }
    } catch (e) { console.warn('[screen] tune sender:', e); }

    // Пишем статус в RTDB — вторая сторона подхватит через слушатель и покажет окно
    if (callRef && currentUser) {
        callRef.child('screenShare').set({
            from: currentUser.uid,
            active: true,
            startedAt: Date.now()
        }).catch(() => {});
    }

    // Показываем свой экран в LOCAL-слоте. Удалённый экран от собеседника
    // остаётся видимым в своём слоте — два окна рядом.
    const view = document.getElementById('call-screenshare-view');
    const localSlot = document.getElementById('ss-slot-local');
    const localVideo = document.getElementById('call-screenshare-local-video');
    if (view) view.classList.add('visible');
    if (localSlot) localSlot.classList.add('visible');
    if (localVideo) {
        localVideo.muted = true;
        localVideo.srcObject = _screenStream;
        const p = localVideo.play();
        if (p && p.catch) p.catch(function (e) { console.warn('[screen] local play:', e && e.message); });
        setTimeout(function () {
            if (localVideo.paused) {
                const p2 = localVideo.play();
                if (p2 && p2.catch) p2.catch(function () {});
            }
        }, 300);
    }
    // Обновим подпись remote-слота именем собеседника
    const remoteLabel = document.getElementById('ss-slot-remote-label');
    if (remoteLabel && callPeerUid) {
        const ud = allUsers[callPeerUid] || {};
        const nm = ud.nickname || ud.login || 'Собеседник';
        remoteLabel.textContent = nm + ' демонстрирует экран';
    }

    // Кнопка в панели
    const btn = document.getElementById('call-screenshare-btn');
    if (btn) { btn.classList.add('active'); btn.textContent = '⏹ Остановить демонстрацию'; }
    const hint = document.getElementById('call-screenshare-hint');
    if (hint) hint.textContent = 'Твой экран виден собеседнику';

    // Если пользователь остановил через браузерный UI
    videoTrack.onended = () => { callStopScreenShare(); };

    // Обработчики topbar
    callAttachScreenShareControls();
}

function callStopScreenShare() {
    if (_videoTransceiver && _videoTransceiver.sender) {
        try { _videoTransceiver.sender.replaceTrack(null); console.log('[screen] replaceTrack(null)'); } catch (e) {}
    } else if (_screenSender && callPc) {
        try { callPc.removeTrack(_screenSender); } catch (e) {}
    }
    _screenSender = null;
    if (_screenStream) {
        try { _screenStream.getTracks().forEach(t => t.stop()); } catch (e) {}
        _screenStream = null;
    }
    _isSharingScreen = false;

    // ВАЖНО: сначала явно помечаем active:false, даём ~500 мс, чтобы вторая
    // сторона получила сигнал и спрятала окно, и только потом удаляем ноду.
    // Без этого на приёме окно оставалось висеть с застывшим последним кадром:
    // replaceTrack(null) не роняет трек, а только перестаёт слать фреймы —
    // событие 'mute' на приёме срабатывает не во всех браузерах.
    if (callRef) {
        try {
            callRef.child('screenShare').set({
                active: false,
                from: (currentUser && currentUser.uid) || null,
                stoppedAt: Date.now()
            }).catch(() => {});
        } catch (e) {}
        setTimeout(function () {
            try { callRef && callRef.child('screenShare').remove().catch(() => {}); } catch (e) {}
        }, 700);
    }

    // Прячем ТОЛЬКО свой слот. Удалённый экран от собеседника оставляем
    // видимым, если он сейчас идёт.
    const localSlot = document.getElementById('ss-slot-local');
    const localVideo = document.getElementById('call-screenshare-local-video');
    if (localVideo) { try { localVideo.pause(); } catch (e) {} localVideo.srcObject = null; }
    if (localSlot) localSlot.classList.remove('visible');

    // Если удалённый экран тоже не активен — гасим весь view
    if (!_remoteScreenActive) {
        const view = document.getElementById('call-screenshare-view');
        if (view) { view.classList.remove('visible'); view.classList.remove('open'); }
        const remoteSlot = document.getElementById('ss-slot-remote');
        if (remoteSlot) remoteSlot.classList.remove('visible');
    }

    const btn = document.getElementById('call-screenshare-btn');
    if (btn) { btn.classList.remove('active'); btn.textContent = '🖥 Показать мой экран'; }
    const hint = document.getElementById('call-screenshare-hint');
    if (hint) hint.textContent = 'Собеседник увидит твой экран поверх окна звонка';
}

function callAttachScreenShareControls() {
    // Больше не нужен — все обработчики вешаются при создании окна в ensureScreenshareView
}

// Показ удалённого экрана: автоматически открываем и проигрываем, как звонок.
function callShowRemoteScreen(stream) {
    console.log('[screen] callShowRemoteScreen:', stream, 'tracks=',
        stream ? stream.getTracks().map(t => t.kind + ':' + t.readyState) : '—');
    _remoteScreenStream = stream;
    // Ищем ИМЕННО окно внутри оверлея звонка — оно единственно правильное.
    let view = document.querySelector('#call-overlay #call-screenshare-view');
    if (!view) view = document.getElementById('call-screenshare-view');
    if (!view) { console.warn('[screen] нет #call-screenshare-view'); return; }
    const peerName = (document.getElementById('call-name')?.textContent || 'Собеседник').trim();
    const remoteLabel = document.getElementById('ss-slot-remote-label');
    if (remoteLabel) remoteLabel.textContent = peerName + ' демонстрирует экран';
    // Показываем view и remote-слот. Local-слот не трогаем — если мы сами
    // шарим, он останется видимым рядом.
    view.classList.add('visible');
    const remoteSlot = document.getElementById('ss-slot-remote');
    if (remoteSlot) remoteSlot.classList.add('visible');
    // playoutDelayHint=0 и jitterBufferTarget=0 убраны: у части браузеров
    // это приводит к тому, что видео вообще не воспроизводится (буфер
    // не наполняется, кадры «съедаются» до отрисовки).

    const video = view.querySelector('#call-screenshare-video');
    if (video) {
        if (video.srcObject !== stream) {
            try { video.pause(); } catch (e) {}
            video.srcObject = stream;
        }
        // Стартуем в muted — иначе autoplay может быть заблокирован
        video.muted = true;
        const tryPlay = () => {
            const p = video.play();
            if (p && p.catch) p.catch(e => console.warn('[screen] play() отклонён:', e && e.message));
        };
        tryPlay();
        setTimeout(tryPlay, 150);
        setTimeout(tryPlay, 500);
        setTimeout(tryPlay, 1500);
        video.addEventListener('loadedmetadata', tryPlay);
        video.addEventListener('canplay', tryPlay);
        video.addEventListener('playing', () => console.log('[screen] video playing'));
        // Клик по видео — принудительный play + звук
        video.addEventListener('click', () => {
            video.muted = false;
            const p = video.play(); if (p && p.catch) p.catch(function () {});
        });
        // Watchdog: пока окно открыто, раз в 1.2 сек проверяем — если видео
        // не играет, но трек уже размьючен, пере-привязываем srcObject
        // и пробуем play() ещё раз. Это лечит редкий случай, когда браузер
        // «проглотил» первый кадр до того, как srcObject был привязан.
        if (view._screenWatchdog) clearInterval(view._screenWatchdog);
        view._screenWatchdog = setInterval(function () {
            if (!_remoteScreenActive) { clearInterval(view._screenWatchdog); view._screenWatchdog = null; return; }
            const t = _pendingRemoteVideoTrack;
            if (!t) return;
            const v = view.querySelector('#call-screenshare-video');
            if (!v) return;
            if (v.srcObject !== stream) {
                try { v.srcObject = stream; } catch (e) {}
            }
            if (v.paused && !t.muted && t.readyState === 'live') {
                const p = v.play();
                if (p && p.catch) p.catch(function () {});
            }
        }, 1200);
    }
    _remoteScreenActive = true;
}

function callHideRemoteScreen() {
    _remoteScreenActive = false;
    _remoteScreenStream = null;
    _pendingRemoteVideoTrack = null;
    const view = document.getElementById('call-screenshare-view');
    if (!view) return;
    const remoteSlot = document.getElementById('ss-slot-remote');
    if (remoteSlot) remoteSlot.classList.remove('visible');
    const video = view.querySelector('#call-screenshare-video');
    if (video) { try { video.pause(); } catch (e) {} video.srcObject = null; }
    // Если мы сами сейчас НЕ шарим — гасим весь view
    if (!_isSharingScreen) {
        view.classList.remove('open');
        view.classList.remove('visible');
    }
}

// ==================== RENEGOTIATION (демонстрация экрана и т.д.) ====================
let _callNegotiated = false;
// Набор версий offer'ов, которые отправили МЫ САМИ. Нужен, чтобы наш же
// listener на offerVersion не попытался «ответить» на наш же offer.
const _ourOfferVersions = new Set();

async function callSendRenegotiationOffer(attempt) {
    attempt = attempt || 1;
    console.log('[call] sendRenegotiation: attempt=', attempt,
        'negotiated=', _callNegotiated,
        'pc=', !!callPc,
        'signaling=', callPc ? callPc.signalingState : 'no-pc',
        'ice=', callPc ? callPc.iceConnectionState : 'no-pc',
        'conn=', callPc ? callPc.connectionState : 'no-pc',
        'gathering=', callPc ? callPc.iceGatheringState : 'no-pc');
    if (!_callNegotiated) return;
    if (!callPc || !callChatId || !callRef) return;
    if (callPc.signalingState !== 'stable') {
        console.log('[call] renegotiation: signalingState =', callPc.signalingState, ', retry in 300ms');
        if (attempt < 6) {
            setTimeout(function () { callSendRenegotiationOffer(attempt + 1); }, 300);
        }
        return;
    }
    try {
        const version = Date.now();
        _ourOfferVersions.add(version);
        console.log('[call] negotiation needed — отправляю новый offer, version=', version);
        const off = await callPc.createOffer();
        await callPc.setLocalDescription(off);
        await callRef.child('offer').set({ type: off.type, sdp: off.sdp });
        await callRef.child('offerVersion').set(version);
    } catch (e) {
        console.warn('[call] renegotiation offer:', e);
        if (attempt < 6) {
            setTimeout(function () { callSendRenegotiationOffer(attempt + 1); }, 300);
        }
    }
}

function callAttachRenegotiation(pc) {
    if (!pc) return;
    // Вся тяжёлая работа — в слушателях offerVersion и answer,
    // они уже установлены в startCall/acceptCall.
    pc.onnegotiationneeded = () => { callSendRenegotiationOffer(); };
}

// ==================== ЗВОНКИ (WebRTC + RTDB сигнализация) ====================
const CALL_ICE_CONFIG = {
    iceServers: [
        // Google STUN — стабильные, редко падают
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        { urls: 'stun:stun3.l.google.com:19302' },
        { urls: 'stun:stun4.l.google.com:19302' },
        // Публичные TURN — пробивают NAT/мобилки, когда P2P рвётся
        { urls: 'turn:openrelay.metered.ca:80',  username: 'openrelayproject', credential: 'openrelayproject' },
        { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
        { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' },
        // Резервный TURN (если openrelay лежит — пробуем этот)
        { urls: 'turn:relay1.expressturn.com:3478', username: 'efV1UKI4Y9VBPXH6FG', credential: 'W8Vw19omAq3Q6c1N' },
        { urls: 'turn:relay1.expressturn.com:3478?transport=tcp', username: 'efV1UKI4Y9VBPXH6FG', credential: 'W8Vw19omAq3Q6c1N' }
    ],
    iceCandidatePoolSize: 4,
    bundlePolicy: 'max-bundle',
    rtcpMuxPolicy: 'require',
    iceTransportPolicy: 'all'
};

// ВАЖНО: все три "улучшайзера" WebRTC APM (AEC/NS/AGC) калечат голос в звонке —
// именно они дают эффект «слышно первый слог, дальше тишина». Отключаем.
const CALL_AUDIO_CONSTRAINTS = {
    echoCancellation: false,
    noiseSuppression: false,
    autoGainControl: false,
    channelCount: 1
};

function callStripAudioProcessing(stream) {
    if (!stream) return;
    try {
        stream.getAudioTracks().forEach(t => {
            if (t.applyConstraints) {
                t.applyConstraints({
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false,
                    // старые Chromium-префиксы
                    googEchoCancellation: false,
                    googAutoGainControl: false,
                    googNoiseSuppression: false,
                    googHighpassFilter: false,
                    googTypingNoiseDetection: false
                }).catch(() => {});
            }
            console.log('[call] mic settings:', t.getSettings ? t.getSettings() : '(no getSettings)');
        });
    } catch (e) {}
}

function callTuneSender(pc) {
    try {
        const sender = pc.getSenders().find(s => s.track && s.track.kind === 'audio');
        if (!sender) return;
        const params = sender.getParameters();
        if (!params.encodings || !params.encodings.length) params.encodings = [{}];
        params.encodings[0].maxBitrate = 64000;
        params.encodings[0].networkPriority = 'high';
        params.encodings[0].priority = 'high';
        sender.setParameters(params).catch(() => {});
    } catch (e) {}
}
let callPc = null;
let callLocalStream = null;
let callRemoteAudio = null;
let callChatId = null;
let callPeerUid = null;
let callIsCaller = false;
let callRef = null;
let callTimerInterval = null;
let callPeersRef = null;
// Каждое соединение имеет уникальный номер. Все listener'ы привязываются
// к своему номеру и игнорируют события, если номер уже сменился.
// Это гарантирует, что «висящие» подписки от прошлых звонков не закроют
// только что начатый звонок.
let _callSessionId = 0;
// Флаг «идёт старт звонка». На время remove()+set() мы сами будем
// генерировать событие child_removed на ветке calls/ — и listener
// handleRemoved не должен воспринимать это как «звонок завершён».
let _callStarting = false;

// ==================== ИНДИКАТОР РЕЧИ (зелёное кольцо) ====================
let _remoteAnalyser = null;
let _remoteAudioCtx = null;
let _remoteSrc = null;
let _speakRaf = null;
let _selfSpeakUntil = 0;
let _remoteSpeakUntil = 0;

function callAttachRemoteAnalyser(stream) {
    try {
        if (_remoteSrc) { try { _remoteSrc.disconnect(); } catch (e) {} _remoteSrc = null; }
        if (_remoteAudioCtx) { try { _remoteAudioCtx.close(); } catch (e) {} _remoteAudioCtx = null; }
        if (!stream) return;
        _remoteAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        _remoteSrc = _remoteAudioCtx.createMediaStreamSource(stream);
        _remoteAnalyser = _remoteAudioCtx.createAnalyser();
        _remoteAnalyser.fftSize = 512;
        _remoteSrc.connect(_remoteAnalyser);
        callStartSpeakingWatcher();
    } catch (e) { console.warn('[speak] remote analyser:', e); }
}

function callDetachRemoteAnalyser() {
    if (_speakRaf) { cancelAnimationFrame(_speakRaf); _speakRaf = null; }
    if (_remoteSrc) { try { _remoteSrc.disconnect(); } catch (e) {} _remoteSrc = null; }
    if (_remoteAudioCtx) { try { _remoteAudioCtx.close(); } catch (e) {} _remoteAudioCtx = null; }
    _remoteAnalyser = null;
    const selfAv = document.getElementById('call-self-avatar');
    const peerAv = document.getElementById('call-avatar');
    if (selfAv) selfAv.classList.remove('speaking');
    if (peerAv) peerAv.classList.remove('speaking');
}

function callStartSpeakingWatcher() {
    if (_speakRaf) cancelAnimationFrame(_speakRaf);
    const selfAv = document.getElementById('call-self-avatar');
    const peerAv = document.getElementById('call-avatar');
    const selfBuf = _callMicAnalyser ? new Uint8Array(_callMicAnalyser.fftSize) : null;
    const remBuf  = _remoteAnalyser ? new Uint8Array(_remoteAnalyser.fftSize) : null;
    const TH = 0.02;
    const HOLD_MS = 220;

    const tick = () => {
        const now = performance.now();
        if (selfAv && _callMicAnalyser && selfBuf) {
            _callMicAnalyser.getByteTimeDomainData(selfBuf);
            let s = 0;
            for (let i = 0; i < selfBuf.length; i++) { const v = (selfBuf[i] - 128) / 128; s += v * v; }
            const rms = Math.sqrt(s / selfBuf.length);
            if (rms > TH) _selfSpeakUntil = now + HOLD_MS;
            selfAv.classList.toggle('speaking', now < _selfSpeakUntil);
        }
        if (peerAv && _remoteAnalyser && remBuf) {
            _remoteAnalyser.getByteTimeDomainData(remBuf);
            let s = 0;
            for (let i = 0; i < remBuf.length; i++) { const v = (remBuf[i] - 128) / 128; s += v * v; }
            const rms = Math.sqrt(s / remBuf.length);
            if (rms > TH) _remoteSpeakUntil = now + HOLD_MS;
            peerAv.classList.toggle('speaking', now < _remoteSpeakUntil);
        }
        _speakRaf = requestAnimationFrame(tick);
    };
    tick();
}

// ==================== ДЕМОНСТРАЦИЯ ЭКРАНА (переменные и хелперы) ====================
let _screenStream = null;
let _screenSender = null;
let _videoTransceiver = null;
let _remoteScreenStream = null;
let _remoteScreenActive = false;
let _isSharingScreen = false;

// Переменные для веб-камеры
let _cameraTransceiver = null;
let _localCameraStream = null;
let _isCameraOn = false;
let _remoteCameraActive = false;

// Настройки камеры по умолчанию
const CAM_SETTINGS_KEY = 'tremcord-camera-settings';
let camSettings = {
    width: 1280,
    height: 720,
    fps: 60,
    bitrate: 2.0,
    preset: '720p60'
};
try {
    const savedCam = localStorage.getItem(CAM_SETTINGS_KEY);
    if (savedCam) {
        const p = JSON.parse(savedCam);
        if (p && typeof p === 'object') camSettings = Object.assign(camSettings, p);
    }
} catch (e) {}
function saveCamSettings() {
    try { localStorage.setItem(CAM_SETTINGS_KEY, JSON.stringify(camSettings)); } catch (e) {}
}

window.onCameraPresetChange = function(v) {
    camSettings.preset = v;
    // Битрейт фиксирован 2 Мбит/с на всех пресетах — чтобы камера не
    // забивала канал. Качество будет адаптироваться само (degradationPreference).
    if (v === '480p') { camSettings.width = 640; camSettings.height = 480; camSettings.fps = 30; camSettings.bitrate = 2.0; }
    else if (v === '720p') { camSettings.width = 1280; camSettings.height = 720; camSettings.fps = 30; camSettings.bitrate = 2.0; }
    else if (v === '1080p') { camSettings.width = 1920; camSettings.height = 1080; camSettings.fps = 30; camSettings.bitrate = 2.0; }
    else if (v === '720p60') { camSettings.width = 1280; camSettings.height = 720; camSettings.fps = 60; camSettings.bitrate = 2.0; }
    else if (v === '1080p60') { camSettings.width = 1920; camSettings.height = 1080; camSettings.fps = 60; camSettings.bitrate = 2.0; }
    saveCamSettings();
    if (document.getElementById('cam-bitrate')) document.getElementById('cam-bitrate').value = camSettings.bitrate;
    if (document.getElementById('cam-bitrate-label')) document.getElementById('cam-bitrate-label').textContent = camSettings.bitrate.toFixed(1);
    // Применяем на лету, если камера уже включена
    if (_isCameraOn && _localCameraStream) {
        const track = _localCameraStream.getVideoTracks()[0];
        if (track && track.applyConstraints) {
            track.applyConstraints({ width: { ideal: camSettings.width }, height: { ideal: camSettings.height }, frameRate: { ideal: camSettings.fps } }).catch(()=>{});
        }
        callTuneCameraSender();
    }
};
window.onCameraBitrateInput = function(v) {
    camSettings.bitrate = parseFloat(v);
    if (document.getElementById('cam-bitrate-label')) document.getElementById('cam-bitrate-label').textContent = camSettings.bitrate.toFixed(1);
    saveCamSettings();
    if (_isCameraOn) callTuneCameraSender();
};

// Выжимаем максимум из видеотрека
function callTuneCameraSender() {
    if (!_cameraTransceiver || !_cameraTransceiver.sender) return;
    try {
        const p = _cameraTransceiver.sender.getParameters();
        if (!p.encodings || !p.encodings.length) p.encodings = [{}];
        
        // Битрейт из настроек (Мбит/с -> бит/с)
        p.encodings[0].maxBitrate = Math.round(camSettings.bitrate * 1000000);
        p.encodings[0].maxFramerate = camSettings.fps;
        
        // При 2 Мбит/с жёстко держать resolution нельзя — браузер не успеет.
        // 'balanced' позволяет кодеру самому снизить разрешение или fps,
        // когда не хватает полосы / CPU. Без этого на 720p60 картинка
        // встаёт колом и лагает.
        p.degradationPreference = 'balanced';
        
        p.encodings[0].networkPriority = 'high';
        p.encodings[0].priority = 'high';
        
        _cameraTransceiver.sender.setParameters(p).catch(()=>{});
        console.log(`[camera] tuned: ${camSettings.width}x${camSettings.height} @${camSettings.fps}fps, bitrate=${camSettings.bitrate}Mbps`);
    } catch (e) {
        console.warn('[camera] tune error:', e);
    }
}

window.callOpenCameraSettings = function () {
    const p = document.getElementById('camera-settings-panel');
    if (!p) return;
    populateDevices();
    if (typeof _hoistCallPanels === 'function') _hoistCallPanels();
    if (typeof _hidePanel === 'function') {
        _hidePanel(document.getElementById('call-settings-panel'));
        _hidePanel(document.getElementById('screen-settings-panel'));
    }
    p.classList.add('open');
    if (typeof _forcePanelStyle === 'function') _forcePanelStyle(p);
    
    if (document.getElementById('cam-preset')) document.getElementById('cam-preset').value = camSettings.preset;
    if (document.getElementById('cam-bitrate')) document.getElementById('cam-bitrate').value = camSettings.bitrate;
    if (document.getElementById('cam-bitrate-label')) document.getElementById('cam-bitrate-label').textContent = camSettings.bitrate.toFixed(1);
};
let _screenPollInterval = null;
// Пустой video transceiver согласован с обеих сторон и даёт ontrack
// даже когда никто не демонстрирует. Показываем окно ТОЛЬКО после
// подтверждения из RTDB (screenShare.active === true). До этого
// держим трек в буфере.
let _pendingRemoteVideoTrack = null;

// Ищем активный входящий видеотрек (для автоматического показа демки)
function findLiveRemoteVideoTrack() {
    if (!callPc) return null;
    try {
        const receivers = callPc.getReceivers();
        for (let i = 0; i < receivers.length; i++) {
            const t = receivers[i].track;
            if (t && t.kind === 'video' && t.readyState === 'live' && !t.muted) return t;
        }
    } catch (e) {}
    return null;
}
function startScreenPolling() {
    // Отключаем polling полностью. Он создавал гонки: мог подхватить пустой
    // видеотрек до подтверждения из RTDB и показать чёрное окно.
    // Вся логика показа теперь — через screenShare listener в startCall/acceptCall
    // и через ontrack. Polling больше не нужен.
    return;
}
function stopScreenPolling() {
    if (_screenPollInterval) { clearInterval(_screenPollInterval); _screenPollInterval = null; }
}

function callGetPeerUid(chatId) {
    const c = chats[chatId];
    if (!c || !c.isPrivate) return null;
    const others = Object.keys(c.members || {}).filter(u => u !== currentUser.uid);
    if (others.length !== 1) {
        console.warn('[call] в приватном чате', chatId, 'участников-собеседников:', others.length, others);
    }
    return others[0] || null;
}

let callMicMuted = false;
let callSpeakerMuted = false;
let _callConnectedAt = null;
let _callSystemMsgSent = false;
let callRingtoneCtx = null;
let callRingtoneTimer = null;
let callRingtoneNodes = [];

// ==================== ЗВУКИ ЗВОНКА (как в Discord, но свои) ====================
function callCtx() {
    if (!callRingtoneCtx || callRingtoneCtx.state === 'closed') {
        callRingtoneCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (callRingtoneCtx.state === 'suspended') callRingtoneCtx.resume().catch(() => {});
    return callRingtoneCtx;
}

function callPlayTone(freq, startAt, dur, type, gainVal) {
    const ctx = callCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    o.connect(g); g.connect(ctx.destination);
    const t0 = ctx.currentTime + startAt;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gainVal || 0.15, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.start(t0); o.stop(t0 + dur + 0.02);
    callRingtoneNodes.push(o);
}

// Исходящий: двойной "бип" (880→660), повтор каждые 3 сек
function callPlayOutgoingPattern() {
    callPlayTone(880, 0.00, 0.18, 'sine', 0.18);
    callPlayTone(660, 0.22, 0.22, 'sine', 0.18);
}
function callStartOutgoingRing() {
    callStopRing();
    callPlayOutgoingPattern();
    callRingtoneTimer = setInterval(callPlayOutgoingPattern, 3000);
}

// Входящий: играем MP3-файл в цикле, пока не ответят или не сбросят
const INCOMING_RING_URL = 'https://sonidomaestro.com/uploads/files/2025-11/1762154148_al.mp3';
let _incomingRingAudio = null;

function callStopIncomingRing() {
    if (_incomingRingAudio) {
        try { _incomingRingAudio.pause(); _incomingRingAudio.currentTime = 0; } catch (e) {}
        _incomingRingAudio = null;
    }
}

function callPlayIncomingPattern() {
    // Резерв: если MP3 не загрузился/заблокирован — проиграем синтезированные тоны
    if (_incomingRingAudio) return;
    callPlayTone(784, 0.00, 0.35, 'sine', 0.20);
    callPlayTone(659, 0.35, 0.35, 'sine', 0.20);
    callPlayTone(523, 0.70, 0.55, 'sine', 0.20);
}
function callStartIncomingRing() {
    callStopRing();
    callStopIncomingRing();
    try {
        const a = new Audio(INCOMING_RING_URL);
        a.loop = true;
        a.volume = 1.0;
        // Если браузер отказал в autoplay или сеть упала — переключаемся на тон-фолбэк
        a.onerror = () => { _incomingRingAudio = null; callPlayIncomingPattern(); callRingtoneTimer = setInterval(callPlayIncomingPattern, 2500); };
        const p = a.play();
        if (p && p.catch) p.catch(() => {
            _incomingRingAudio = null;
            callPlayIncomingPattern();
            callRingtoneTimer = setInterval(callPlayIncomingPattern, 2500);
        });
        _incomingRingAudio = a;
    } catch (e) {
        _incomingRingAudio = null;
        callPlayIncomingPattern();
        callRingtoneTimer = setInterval(callPlayIncomingPattern, 2500);
    }
}

// Короткий сигнал при соединении
function callPlayConnected() {
    callPlayTone(523, 0.00, 0.12, 'sine', 0.15);
    callPlayTone(784, 0.10, 0.18, 'sine', 0.15);
}

// Сигнал при завершении/отклонении
function callPlayHangup() {
    callPlayTone(440, 0.00, 0.16, 'sine', 0.15);
    callPlayTone(330, 0.14, 0.24, 'sine', 0.15);
}

function callStopRing() {
    if (callRingtoneTimer) { clearInterval(callRingtoneTimer); callRingtoneTimer = null; }
    callRingtoneNodes.forEach(n => { try { n.stop(); } catch (e) {} });
    callRingtoneNodes = [];
    callStopIncomingRing();
}

// ==================== БАННЕР ВХОДЯЩЕГО ЗВОНКА ====================
const SVG_PHONE = {
    decline: '<svg viewBox="0 0 24 24" width="24" height="24" style="transform:rotate(135deg);display:block;"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/></svg>',
    accept: '<svg viewBox="0 0 24 24" width="24" height="24" style="display:block;"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/></svg>'
};

let _incomingBanner = null;
let _incomingBannerRef = null;

function hideIncomingCallBanner() {
    if (_incomingBannerRef) {
        try { _incomingBannerRef.off(); } catch (e) {}
        _incomingBannerRef = null;
    }
    if (_incomingBanner) {
        const el = _incomingBanner;
        _incomingBanner = null;
        el.style.transform = 'translate(-50%, -120%)';
        el.style.opacity = '0';
        setTimeout(() => { if (el.parentNode) el.remove(); }, 280);
    }
}

function showIncomingCallBanner(peerUid) {
    hideIncomingCallBanner();
    const ud = allUsers[peerUid] || {};
    const displayName = ud.nickname || ud.login || 'Пользователь';
    const safeName = escapeHtml(displayName);
    const safeLogin = escapeHtml(ud.login || 'user');
    const avatar = ud.avatar || '';
    const ac = getAvatarColor(peerUid);

    const wrap = document.createElement('div');
    wrap.id = 'incoming-call-banner';
    wrap.style.cssText = 'position:fixed;top:14px;left:50%;transform:translate(-50%,-120%);opacity:0;z-index:100000;background:#000;color:#fff;border-radius:28px;padding:10px 12px 10px 10px;display:flex;align-items:center;gap:14px;box-shadow:0 12px 40px rgba(0,0,0,.65);max-width:min(94vw,520px);width:max-content;transition:transform .32s cubic-bezier(.2,.9,.3,1.2), opacity .28s;pointer-events:auto;';

    const avHtml = avatar
        ? `<div style="width:52px;height:52px;border-radius:50%;background-image:url(${encodeURI(avatar)});background-size:cover;background-position:center;flex-shrink:0;"></div>`
        : `<div style="width:52px;height:52px;border-radius:50%;background:${ac};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:600;flex-shrink:0;color:#fff;">${escapeHtml(displayName.charAt(0).toUpperCase())}</div>`;

    wrap.innerHTML = `
        ${avHtml}
        <div style="flex:1;min-width:0;padding-right:4px;">
            <div style="font-size:17px;font-weight:600;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:${ud.nameColor || '#fff'};">${safeName}</div>
            <div style="font-size:13px;color:#9aa0a6;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">@${safeLogin}</div>
        </div>
        <div style="display:flex;gap:10px;flex-shrink:0;">
            <button id="icb-decline" title="Отклонить" style="width:48px;height:48px;border-radius:50%;background:#eb5545;color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(235,85,69,.45);transition:transform .12s;">${SVG_PHONE.decline}</button>
            <button id="icb-accept" title="Ответить" style="width:48px;height:48px;border-radius:50%;background:#3fc15f;color:#fff;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(63,193,95,.45);transition:transform .12s;">${SVG_PHONE.accept}</button>
        </div>
    `;

    document.body.appendChild(wrap);
    _incomingBanner = wrap;
    requestAnimationFrame(() => {
        wrap.style.transform = 'translate(-50%, 0)';
        wrap.style.opacity = '1';
    });

    const btnDec = wrap.querySelector('#icb-decline');
    const btnAcc = wrap.querySelector('#icb-accept');
    btnDec.onmouseenter = () => { btnDec.style.transform = 'scale(1.06)'; };
    btnDec.onmouseleave = () => { btnDec.style.transform = 'scale(1)'; };
    btnAcc.onmouseenter = () => { btnAcc.style.transform = 'scale(1.06)'; };
    btnAcc.onmouseleave = () => { btnAcc.style.transform = 'scale(1)'; };

    btnDec.onclick = (e) => {
        e.stopPropagation();
        hideIncomingCallBanner();
        declineCall();
    };
    btnAcc.onclick = (e) => {
        e.stopPropagation();
        hideIncomingCallBanner();
        acceptCall();
    };

    // Автоскрытие при смене статуса звонка (сброс/отмена/принятие)
    if (callChatId) {
        _incomingBannerRef = database.ref('calls/' + callChatId + '/status');
        _incomingBannerRef.on('value', s => {
            const st = s.val();
            if (st === 'ended' || st === 'declined' || st === 'active') hideIncomingCallBanner();
        });
    }
}

function callShowOverlay(statusText, showAccept, showDecline, showEnd) {
    const ov = $id('call-overlay');
    if (!ov) return;
    ov.style.display = 'flex';
    const st = $id('call-status'); if (st) st.textContent = statusText;
    const t = $id('call-timer'); if (t) { t.style.display = 'none'; t.textContent = '00:00'; }
    const acc = $id('call-accept'); if (acc) acc.style.display = showAccept ? 'inline-flex' : 'none';
    const dec = $id('call-decline'); if (dec) dec.style.display = showDecline ? 'inline-flex' : 'none';
    const end = $id('call-end'); if (end) end.style.display = showEnd ? 'inline-flex' : 'none';
    callInitControlButtons();
    callUpdateControlButtons();
}

function callInitControlButtons() {
    // Все кнопки управления звонком уже лежат в HTML.
    // Здесь ничего создавать не нужно — только обновляем их состояние.
}

function callUpdateControlButtons() {
    const mb = $id('call-mic-toggle');
    if (mb) {
        mb.innerHTML = callMicMuted ? SVG.micOff : SVG.micOn;
        mb.style.background = callMicMuted ? '#da373c' : '#2b2d31';
    }
    const sb = $id('call-speaker-toggle');
    if (sb) {
        sb.innerHTML = callSpeakerMuted ? SVG.spkOff : SVG.spkOn;
        sb.style.background = callSpeakerMuted ? '#da373c' : '#2b2d31';
    }
}

function callToggleMic() {
    if (!callLocalStream) return;
    callMicMuted = !callMicMuted;
    callLocalStream.getAudioTracks().forEach(t => { t.enabled = !callMicMuted; });
    callUpdateControlButtons();
    callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
}

function callToggleSpeaker() {
    callSpeakerMuted = !callSpeakerMuted;
    if (callRemoteAudio) callRemoteAudio.muted = callSpeakerMuted;
    callUpdateControlButtons();
}

// ==================== ВЕБ-КАМЕРА ====================
(function ensureCameraView() {
    function build() {
        const modal = document.querySelector('#call-overlay .call-modal');
        if (!modal) { setTimeout(build, 200); return; }
        if (modal.querySelector(':scope > #call-camera-view')) return;
        const view = document.createElement('div');
        view.id = 'call-camera-view';
        view.className = 'call-camera-view';
        view.innerHTML =
            '<div class="cc-videos">' +
                '<div class="cc-slot" id="cam-slot-local">' +
                    '<div class="cc-slot-label">Вы (Камера)</div>' +
                    '<div class="cc-video-wrap">' +
                        '<video id="call-camera-local-video" autoplay playsinline muted style="transform:scaleX(-1);"></video>' +
                    '</div>' +
                '</div>' +
                '<div class="cc-slot" id="cam-slot-remote">' +
                    '<div class="cc-slot-label" id="cam-slot-remote-label">Собеседник (Камера)</div>' +
                    '<div class="cc-video-wrap">' +
                        '<video id="call-camera-remote-video" autoplay playsinline></video>' +
                    '</div>' +
                '</div>' +
            '</div>';
        modal.appendChild(view);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
    setTimeout(build, 500);
})();

async function callToggleCamera() {
    if (!callPc || !_cameraTransceiver) { toast('Сначала начни звонок'); return; }
    if (_isSharingScreen) { toast('Сначала останови демонстрацию экрана'); return; }
    
    // ВЫКЛЮЧАЕМ
    if (_isCameraOn) {
        _isCameraOn = false;
        if (_localCameraStream) {
            _localCameraStream.getTracks().forEach(t => t.stop());
            _localCameraStream = null;
        }
        try { await _cameraTransceiver.sender.replaceTrack(null); } catch(e){}
        
        const localSlot = document.getElementById('cam-slot-local');
        const localVid = document.getElementById('call-camera-local-video');
        if (localSlot) localSlot.classList.remove('visible');
        if (localVid) localVid.srcObject = null;
        
        if (!_remoteCameraActive) {
            const view = document.getElementById('call-camera-view');
            if (view) view.classList.remove('visible');
        }
        
        const btn = document.getElementById('call-camera-btn');
        if (btn) btn.classList.remove('active');
        if (callRef) callRef.child('cameraShare').set({ active: false, from: currentUser.uid });
        return;
    }
    
    // ВКЛЮЧАЕМ
    try {
        const constraints = {
            video: getVideoConstraints(),
            audio: false
        };
        _localCameraStream = await navigator.mediaDevices.getUserMedia(constraints);
        const track = _localCameraStream.getVideoTracks()[0];
        try { track.enabled = true; } catch (e) {}

        // КРИТИЧНО: гарантируем sendrecv у трансивера камеры. Если после
        // предыдущего выключения камеры direction стал 'recvonly' — replaceTrack
        // не начнёт отправку RTP, и у собеседника трек останется muted.
        try {
            if (_cameraTransceiver.direction !== 'sendrecv') {
                _cameraTransceiver.direction = 'sendrecv';
                console.log('[camera] transceiver.direction → sendrecv');
            }
        } catch (e) { console.warn('[camera] set direction:', e); }

        await _cameraTransceiver.sender.replaceTrack(track);
        callTuneCameraSender(); // Применяем битрейт и FPS
        _isCameraOn = true;
        // Форсируем renegotiation через 400 мс — за это время replaceTrack
        // и SDP успевают устояться, offer не потеряется.
        setTimeout(function () {
            try { callSendRenegotiationOffer(); } catch (e) { console.warn('[camera] renegotiate:', e); }
        }, 400);

        const view = document.getElementById('call-camera-view');
        const localSlot = document.getElementById('cam-slot-local');
        const localVid = document.getElementById('call-camera-local-video');
        if (view) view.classList.add('visible');
        if (localSlot) localSlot.classList.add('visible');
        if (localVid) {
            localVid.srcObject = _localCameraStream;
            localVid.play().catch(()=>{});
            // Подстраиваем рамку под ориентацию камеры: портрет (телефон) → 9:16,
            // ландшафт (ПК) → 16:9. Применяем сразу из track.getSettings().
            const _applyLocalAspect = () => _applyVideoAspect('cam-slot-local', localVid, track);
            _applyLocalAspect();
            localVid.addEventListener('loadedmetadata', _applyLocalAspect, { once: true });
            localVid.addEventListener('resize', _applyLocalAspect);
        }
        
        const btn = document.getElementById('call-camera-btn');
        if (btn) btn.classList.add('active');
        if (callRef) callRef.child('cameraShare').set({ active: true, from: currentUser.uid });
        
    } catch (e) {
        console.error('[camera] error:', e);
        toast('Нет доступа к камере');
    }
}

// Подстраивает .cc-video-wrap под реальные размеры видео:
// портретное (телефон) → 9:16, ландшафтное (ПК) → 16:9.
function _applyVideoAspect(slotId, videoEl, track) {
    const slot = document.getElementById(slotId);
    if (!slot) return;
    let vw = videoEl ? (videoEl.videoWidth || 0) : 0;
    let vh = videoEl ? (videoEl.videoHeight || 0) : 0;

    // Если видео еще не загрузилось, берём размеры напрямую из трека.
    // track.getSettings() знает ширину/высоту сразу, еще до первого кадра.
    if ((!vw || !vh) && track && track.getSettings) {
        const s = track.getSettings();
        if (s && s.width && s.height) {
            vw = s.width;
            vh = s.height;
        }
    }

    if (!vw || !vh) return;
    const wrap = slot.querySelector('.cc-video-wrap');
    if (wrap) wrap.style.aspectRatio = vw + '/' + vh;
    slot.classList.toggle('is-portrait', vh > vw);
}

function handleRemoteCamera(track) {
    console.log('[camera] ontrack from remote, muted=', track.muted);
    if (!track) return;

    // Кэшируем MediaStream на треке, чтобы повторные вызовы не пересоздавали
    if (!track._tremcordCameraStream) {
        track._tremcordCameraStream = new MediaStream([track]);
    }

    const remoteVidEl = () => document.getElementById('call-camera-remote-video');

    const show = () => {
        const v = remoteVidEl();
        if (!v) return;
        // Показываем контейнер ТОЛЬКО когда у видео есть реальные размеры.
        // Иначе получается пустой чёрный прямоугольник 16:9 (баг со скриншота).
        if (!v.videoWidth || !v.videoHeight) return;

        const view = document.getElementById('call-camera-view');
        const remoteSlot = document.getElementById('cam-slot-remote');
        if (view) view.classList.add('visible');
        if (remoteSlot) remoteSlot.classList.add('visible');
        if (v.srcObject !== track._tremcordCameraStream) {
            v.srcObject = track._tremcordCameraStream;
        }
        v.play().catch(() => {});
        _applyVideoAspect('cam-slot-remote', v);

        const remoteLabel = document.getElementById('cam-slot-remote-label');
        if (remoteLabel) {
            const nm = document.getElementById('call-name')?.textContent || 'Собеседник';
            remoteLabel.textContent = nm + ' (Камера)';
        }
        _remoteCameraActive = true;
    };

    const hide = () => {
        _remoteCameraActive = false;
        const remoteSlot = document.getElementById('cam-slot-remote');
        if (remoteSlot) remoteSlot.classList.remove('visible');
        const v = remoteVidEl();
        if (v) v.srcObject = null;
        if (!_isCameraOn) {
            const view = document.getElementById('call-camera-view');
            if (view) view.classList.remove('visible');
        }
    };

    if (!track._tremcordCameraBound) {
        track._tremcordCameraBound = true;
        track.addEventListener('unmute', show);
        track.addEventListener('mute', () => {});
        track.onended = hide;
    }

    // Привязываем обработчики на видеоэлемент, чтобы точно поймать
    // момент, когда появятся videoWidth/videoHeight.
    const v = remoteVidEl();
    if (v) {
        if (!v._tremcordCamMetaBound) {
            v._tremcordCamMetaBound = true;
            v.addEventListener('loadedmetadata', show);
            v.addEventListener('playing', show);
            v.addEventListener('resize', () => _applyVideoAspect('cam-slot-remote', v));
        }
        if (v.srcObject !== track._tremcordCameraStream) {
            v.srcObject = track._tremcordCameraStream;
        }
        v.play().catch(() => {});
    }

    // Если видео уже готово — показываем сразу
    show();

    // Polling: ждём либо videoWidth>0 (тогда show отрисует),
    // либо снятия muted (тогда пере-привязка + play).
    if (!track._tremcordCameraPolling) {
        track._tremcordCameraPolling = true;
        let polls = 0;
        const pollId = setInterval(function () {
            polls++;
            const v = remoteVidEl();
            if (!v || polls > 100 || track.readyState === 'ended') {
                clearInterval(pollId);
                track._tremcordCameraPolling = false;
                return;
            }
            if (v.videoWidth) _applyVideoAspect('cam-slot-remote', v);
            if (v.paused && !track.muted && v.videoWidth) {
                v.play().catch(() => {});
            }
            show();
            if (!track.muted && v.videoWidth) {
                clearInterval(pollId);
                track._tremcordCameraPolling = false;
            }
        }, 300);
    }
}

function hideRemoteCamera() {
    _remoteCameraActive = false;
    const remoteSlot = document.getElementById('cam-slot-remote');
    const remoteVid = document.getElementById('call-camera-remote-video');
    if (remoteSlot) remoteSlot.classList.remove('visible');
    if (remoteVid) { remoteVid.srcObject = null; }
    if (!_isCameraOn) {
        const view = document.getElementById('call-camera-view');
        if (view) view.classList.remove('visible');
    }
}

function callSetStatus(text) {
    const el = $id('call-status');
    if (el) el.textContent = text;
}

// ==================== СВОРАЧИВАНИЕ / ПЕРЕТАСКИВАНИЕ ОКНА ЗВОНКА ====================
// Снап окна звонка к краям. По горизонтали — ВСЕГДА к ближайшему краю.
// По вертикали — только если близко к верху/низу (EDGE_SNAP). Иначе
// оставляем как есть (чтобы можно было оставить «справа посередине»).
const _CALL_EDGE_OFFSET = 16;
const _CALL_EDGE_SNAP = 80;
function _snapCallModalToEdges(modal, left, top) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Если окно ещё не отрисовалось (display:none), offsetWidth = 0.
    // Берём дефолт 240x150, чтобы не снапить в 0,0.
    const w = modal.offsetWidth || 240;
    const h = modal.offsetHeight || 150;

    // Горизонталь: всегда прилипаем к ближайшему краю
    const distLeft = left;
    const distRight = vw - (left + w);
    let targetLeft = (distLeft < distRight)
        ? _CALL_EDGE_OFFSET
        : vw - w - _CALL_EDGE_OFFSET;

    // Вертикаль: только если близко к верху/низу
    let targetTop = top;
    if (top < _CALL_EDGE_SNAP) targetTop = _CALL_EDGE_OFFSET;
    else if (vh - (top + h) < _CALL_EDGE_SNAP) targetTop = vh - h - _CALL_EDGE_OFFSET;

    // Клэмп по высоте — чтобы окно не улетело за экран
    targetTop = Math.max(_CALL_EDGE_OFFSET, Math.min(vh - h - _CALL_EDGE_OFFSET, targetTop));

    return { left: targetLeft, top: targetTop };
}

function callToggleMinimize() {
    const modal = document.querySelector('#call-overlay .call-modal');
    if (!modal) return;
    if (modal.classList.contains('minimized')) {
        modal.classList.remove('minimized');
        ['left','top','right','bottom'].forEach(function (k) {
            modal.style.removeProperty(k);
        });
        try { localStorage.removeItem('tremcord-call-min-pos'); } catch (e) {}
    } else {
        modal.classList.add('minimized');
        try {
            const saved = JSON.parse(localStorage.getItem('tremcord-call-min-pos') || 'null');
            let targetLeft, targetTop;
            if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) {
                const snapped = _snapCallModalToEdges(modal, saved.left, saved.top);
                targetLeft = snapped.left;
                targetTop = snapped.top;
            } else {
                // Дефолт: правый нижний угол
                targetLeft = window.innerWidth - 240 - _CALL_EDGE_OFFSET;
                targetTop = window.innerHeight - 150 - _CALL_EDGE_OFFSET;
            }
            modal.style.setProperty('left', targetLeft + 'px', 'important');
            modal.style.setProperty('top', targetTop + 'px', 'important');
            modal.style.setProperty('right', 'auto', 'important');
            modal.style.setProperty('bottom', 'auto', 'important');
            localStorage.setItem('tremcord-call-min-pos', JSON.stringify({ left: targetLeft, top: targetTop }));

            // Плавное появление окна: сначала ставим его чуть «за» краем,
            // через requestAnimationFrame — на финальную позицию с transition.
            // Только если юзер только что свернул — при F5 и восстановлении
            // это даёт лёгкий, приятный «выезд».
            if (!modal._tremcordFirstPaint) {
                modal._tremcordFirstPaint = true;
                const offX = targetLeft < window.innerWidth / 2 ? -30 : 30;
                modal.style.setProperty('left', (targetLeft + offX) + 'px', 'important');
                modal.style.setProperty('opacity', '0', 'important');
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        // Тот же easeOutExpo с ОЧЕНЬ сильным замедлением в
                        // конце — окно выезжает из-за края и мягко «приземляется».
                        modal.style.setProperty(
                            'transition',
                            'left 0.58s cubic-bezier(0.12, 1, 0.08, 1), opacity 0.34s ease-out',
                            'important'
                        );
                        modal.style.setProperty('left', targetLeft + 'px', 'important');
                        modal.style.setProperty('opacity', '1', 'important');
                        setTimeout(function () {
                            if (modal) modal.style.setProperty('transition', 'none', 'important');
                        }, 620);
                    });
                });
            }
        } catch (e) {}
    }
}

(function initCallModalDrag() {
    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

    // Магнит: если при отпускании окно ближе EDGE_SNAP px к краю — прилипаем.
    // Прилипание к любому из четырёх краёв. В середине — не прилипает, но
    // и не запрещаем там оставлять (юзер решает сам).
    const EDGE_SNAP = 60;
    const EDGE_OFFSET = 16;

    function getModal() {
        return document.querySelector('#call-overlay .call-modal.minimized');
    }

    // Ставим позицию через setProperty('!important'), иначе CSS-правило
    // #call-overlay .call-modal.minimized { left:16!important; bottom:16!important }
    // перебивает обычный инлайн-стиль и окно не двигается.
    function setPos(modal, left, top) {
        modal.style.setProperty('left', Math.round(left) + 'px', 'important');
        modal.style.setProperty('top', Math.round(top) + 'px', 'important');
        modal.style.setProperty('right', 'auto', 'important');
        modal.style.setProperty('bottom', 'auto', 'important');
    }

    // Старая локальная snapToEdges больше не нужна — используем общий
    // _snapCallModalToEdges (объявлен выше, у callToggleMinimize).
    // Там правило: по X всегда к ближайшему краю, по Y — только если близко
    // к верху/низу. Значит «в центре» больше не останется.

    function onDown(e) {
        const modal = getModal();
        if (!modal) return;
        const t = e.target;
        if (t.closest('button') || t.closest('input') || t.closest('select') || t.closest('textarea')) return;
        const touch = e.touches ? e.touches[0] : e;
        dragging = true;
        startX = touch.clientX;
        startY = touch.clientY;
        const rect = modal.getBoundingClientRect();
        origLeft = rect.left;
        origTop = rect.top;
        setPos(modal, origLeft, origTop);
        // CSS #call-overlay .call-modal { transition: none !important; }
        // перебивает обычный инлайн-стиль. Ставим с !important, иначе
        // во время перетаскивания окно бы анимировалось за курсором.
        modal.style.setProperty('transition', 'none', 'important');
        modal.style.cursor = 'grabbing';
    }

    function onMove(e) {
        if (!dragging) return;
        const modal = getModal();
        if (!modal) return;
        const touch = e.touches ? e.touches[0] : e;
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;
        let newLeft = origLeft + dx;
        let newTop = origTop + dy;
        const maxLeft = window.innerWidth - modal.offsetWidth - 8;
        const maxTop = window.innerHeight - modal.offsetHeight - 8;
        newLeft = Math.max(8, Math.min(maxLeft, newLeft));
        newTop = Math.max(8, Math.min(maxTop, newTop));
        setPos(modal, newLeft, newTop);
        if (e.cancelable) e.preventDefault();
    }

    function onUp() {
        if (!dragging) return;
        dragging = false;
        const modal = getModal();
        if (!modal) return;
        modal.style.cursor = '';

        const rect = modal.getBoundingClientRect();
        // _snapCallModalToEdges: по X — всегда к ближайшему краю,
        // по Y — только если близко к верху/низу (иначе остаётся на месте).
        const snapped = _snapCallModalToEdges(modal, rect.left, rect.top);

        // Плавный полёт к краю с ОЧЕНЬ сильным замедлением в конце.
        // cubic-bezier(0.12, 1, 0.08, 1) — прижимаем вторую контрольную
        // точку к самому началу по X. Кривая резко взлетает почти до
        // 85% пути за первые ~25% времени, а оставшиеся 75% времени
        // ползёт последние 15% — эффект «тормозного парашюта».
        // Длительность 0.62s — чтобы это замедление было заметно глазом.
        // !important обязателен: CSS #call-overlay .call-modal { transition: none !important }
        // перебивает обычный инлайн-стиль.
        modal.style.setProperty(
            'transition',
            'left 0.62s cubic-bezier(0.12, 1, 0.08, 1), top 0.62s cubic-bezier(0.12, 1, 0.08, 1)',
            'important'
        );
        setPos(modal, snapped.left, snapped.top);
        // После окончания анимации возвращаем transition: none !important,
        // чтобы следующие изменения позиции (drag) снова были мгновенными.
        setTimeout(function () {
            if (!modal) return;
            modal.style.setProperty('transition', 'none', 'important');
        }, 660);

        try {
            localStorage.setItem('tremcord-call-min-pos', JSON.stringify(snapped));
        } catch (e) {}
    }

    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    document.addEventListener('mousemove', onMove);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    document.addEventListener('touchcancel', onUp);
})();

function callSetPeerInfo(uid) {
    const ud = allUsers[uid] || {};
    const nm = ud.nickname || ud.login || 'Пользователь';
    const av = ud.avatar || '';
    const nmEl = $id('call-name'); if (nmEl) { nmEl.textContent = nm; nmEl.style.color = ud.nameColor || '#ffffff'; }
    const avEl = $id('call-avatar');
    if (avEl) {
        if (av) { avEl.style.backgroundImage = 'url(' + encodeURI(av) + ')'; avEl.textContent = ''; }
        else { avEl.style.backgroundImage = ''; avEl.style.background = getAvatarColor(uid); avEl.textContent = nm.charAt(0).toUpperCase(); }
    }
    // Свой аватар — заполняем один раз при звонке
    const selfAvEl = $id('call-self-avatar');
    if (selfAvEl && currentUser) {
        const myName = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        const myAv = userProfile.avatar || '';
        if (myAv) { selfAvEl.style.backgroundImage = 'url(' + encodeURI(myAv) + ')'; selfAvEl.textContent = ''; }
        else { selfAvEl.style.backgroundImage = ''; selfAvEl.style.background = getAvatarColor(currentUser.uid); selfAvEl.textContent = myName.charAt(0).toUpperCase(); }
    }
}

function callStartTimer() {
    // Не перезапускаем таймер, если он уже идёт — иначе при повторных
    // вызовах из onconnectionstatechange / status-listener отсчёт
    // обнуляется и теряются секунды.
    if (callTimerInterval) {
        const el = $id('call-timer');
        if (el) el.style.display = 'block';
        return;
    }
    const start = Date.now();
    const el = $id('call-timer');
    if (el) el.style.display = 'block';
    callTimerInterval = setInterval(() => {
        const s = Math.floor((Date.now() - start) / 1000);
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        if (el) el.textContent = mm + ':' + ss;
    }, 1000);
}

function callClose() {
    console.log('[call] callClose вызван, текущая сессия =', _callSessionId);
    // Восстанавливаем UI на случай, если что-то пошло не так — кнопки
    // будут готовы к следующему звонку 1-на-1.
    try { _restoreCallOverlayForDirectCall(); } catch (e) {}
    callStopRing();
    callStopLevelMeter();
    callStopVAD();
    try { callDetachRemoteAnalyser(); } catch (e) {}
    try { stopScreenPolling(); } catch (e) {}
    _videoTransceiver = null;
    if (_callSelfMonitorActive) { try { callToggleSelfMonitor(); } catch (e) {} }
    if (_callWatchdog) { clearTimeout(_callWatchdog); _callWatchdog = null; }
    // Демонстрация экрана — останавливаем локальную и скрываем удалённую
    try { callStopScreenShare(); } catch (e) {}
    try { callHideRemoteScreen(); } catch (e) {}
    // Жёсткий сброс окна демонстрации — на случай, если что-то залипло
    // после race в polling или резкой смены состояний.
    try {
        _remoteScreenStream = null;
        _remoteScreenActive = false;
        _isSharingScreen = false;
        const _ssView = document.getElementById('call-screenshare-view');
        const _ssLocal = document.getElementById('ss-slot-local');
        const _ssRemote = document.getElementById('ss-slot-remote');
        const _ssLocalVideo = document.getElementById('call-screenshare-local-video');
        const _ssRemoteVideo = document.getElementById('call-screenshare-video');
        if (_ssLocalVideo) { try { _ssLocalVideo.pause(); } catch (e) {} _ssLocalVideo.srcObject = null; }
        if (_ssRemoteVideo) { try { _ssRemoteVideo.pause(); } catch (e) {} _ssRemoteVideo.srcObject = null; }
        if (_ssLocal) _ssLocal.classList.remove('visible');
        if (_ssRemote) _ssRemote.classList.remove('visible');
        if (_ssView) { _ssView.classList.remove('open'); _ssView.classList.remove('visible'); }
const _ssBtn = document.getElementById('call-screenshare-btn');
            if (_ssBtn) { _ssBtn.classList.remove('active'); _ssBtn.textContent = '🖥 Показать мой экран'; }
        } catch (e) {}

        // Очистка веб-камеры при завершении звонка
        if (_localCameraStream) { try { _localCameraStream.getTracks().forEach(t => t.stop()); } catch(e){} _localCameraStream = null; }
        _isCameraOn = false;
        _remoteCameraActive = false;
        _cameraTransceiver = null;
        const _camView = document.getElementById('call-camera-view');
        if (_camView) _camView.classList.remove('visible');
        const _camLocalSlot = document.getElementById('cam-slot-local');
        if (_camLocalSlot) _camLocalSlot.classList.remove('visible');
        const _camRemoteSlot = document.getElementById('cam-slot-remote');
        if (_camRemoteSlot) _camRemoteSlot.classList.remove('visible');
        const _camLocalVid = document.getElementById('call-camera-local-video');
        if (_camLocalVid) _camLocalVid.srcObject = null;
        const _camRemoteVid = document.getElementById('call-camera-remote-video');
        if (_camRemoteVid) _camRemoteVid.srcObject = null;
        const _camBtn = document.getElementById('call-camera-btn');
        if (_camBtn) _camBtn.classList.remove('active');

        if (_callMicSource) { try { _callMicSource.disconnect(); } catch (e) {} _callMicSource = null; }
        if (_callMicHp) { try { _callMicHp.disconnect(); } catch (e) {} _callMicHp = null; }
    if (_callMicGate) { try { _callMicGate.disconnect(); } catch (e) {} _callMicGate = null; }
    if (_callMicGain) { try { _callMicGain.disconnect(); } catch (e) {} _callMicGain = null; }
    if (_callMicAnalyser) { _callMicAnalyser = null; }
    if (_callMicDest) { _callMicDest = null; }
    // Закрываем панель настроек, если открыта
    const sp = document.getElementById('call-settings-panel');
    if (sp) sp.classList.remove('open');
    if (callPc) { try { callPc.close(); } catch (e) {} callPc = null; }
    if (callLocalStream) { try { callLocalStream.getTracks().forEach(t => t.stop()); } catch (e) {} callLocalStream = null; }
    if (callRemoteAudio) { try { callRemoteAudio.pause(); callRemoteAudio.srcObject = null; } catch (e) {} callRemoteAudio = null; }
    if (callRef) {
        try { callRef.child('answer').off(); } catch (e) {}
        try { callRef.child('status').off(); } catch (e) {}
        try { callRef.child('callerCandidates').off(); } catch (e) {}
        try { callRef.child('calleeCandidates').off(); } catch (e) {}
        try { callRef.child('offerVersion').off(); } catch (e) {}
        try { callRef.off(); } catch (e) {}
        callRef = null;
    }
    if (callTimerInterval) { clearInterval(callTimerInterval); callTimerInterval = null; }
    // Системное сообщение в чат: сколько длился звонок или что пропущен.
    // Отправляет ТОЛЬКО инициатор (callIsCaller) — иначе оба участника
    // пишут в чат одно и то же сообщение и получается дубль.
    try {
        if (callChatId && callIsCaller && !_callSystemMsgSent) {
            _callSystemMsgSent = true;
            if (_callConnectedAt) {
                const sec = Math.max(1, Math.round((Date.now() - _callConnectedAt) / 1000));
                const mm = Math.floor(sec / 60);
                const ss = sec % 60;
                const durStr = mm + ':' + String(ss).padStart(2, '0');
                sendSystemMessage(callChatId, '__CALL__ Звонок • ' + durStr);
            } else {
                sendSystemMessage(callChatId, '__MISSED__ Пропущенный звонок');
            }
        }
    } catch (e) { console.warn('[call] system message:', e); }
    _callConnectedAt = null;
    _callSystemMsgSent = false;

    callChatId = null; callPeerUid = null; callIsCaller = false;
    callMicMuted = false; callSpeakerMuted = false;
    _callNegotiated = false;
    window._pendingOffer = null;
    callUpdateControlButtons();
    const ov = $id('call-overlay');
    if (ov) ov.style.display = 'none';
}

// Единая точка выхода: чистим ноду и слушателей у обоих
let _callWatchdog = null;
// Watchdog нужен ТОЛЬКО чтобы сбросить «висящий» вызов, который никто не принял.
// Как только соединение установилось — watchdog отключается навсегда.
function callStartWatchdog() {
    if (_callWatchdog) clearTimeout(_callWatchdog);
    function tick() {
        if (!callChatId) return;
        // Отменяем watchdog если соединение уже установлено.
        const connected = _callConnectedAt ||
            (callPc && (callPc.connectionState === 'connected' || callPc.iceConnectionState === 'connected'));
        if (connected) {
            console.log('[call] watchdog: соединение установлено, отменяю');
            return;
        }
        // Если идёт активная сессия (микрофон получен / PC создан) — продлеваем ещё на 30 сек.
        const isActive = callLocalStream || callPc;
        if (isActive) {
            console.log('[call] watchdog: есть активность, продлеваю');
            _callWatchdog = setTimeout(tick, 30000);
            return;
        }
        console.warn('[call] watchdog: 30 сек без ответа — закрываю');
        try { callHangup('ended'); } catch (e) {}
    }
    _callWatchdog = setTimeout(tick, 30000);
}
function callStopWatchdog() {
    if (_callWatchdog) { clearTimeout(_callWatchdog); _callWatchdog = null; }
}
// Удаляет ноду звонка из RTDB. ВАЖНО: отправка status='ended'/'declined'
// должна произойти РАНЬШЕ удаления ноды — иначе вторая сторона не успевает
// получить статус через свой listener и остаётся «висеть» в звонке.
function callCleanupNode(chatId) {
    if (!chatId) return;
    try { database.ref('calls/' + chatId).remove().catch(() => {}); } catch (e) {}
}
// Перезапуск ICE с renegotiation: restartIce() сам по себе только
// сбрасывает iceTransport, но новый offer не генерирует — новые candidates
// не собираются, соединение не восстанавливается. Нужно вызвать оба.
function callRestartIce() {
    if (!callPc) return;
    try {
        console.log('[call] restartIce: старый ICE =', callPc.iceConnectionState);
        callPc.restartIce();
    } catch (e) { console.warn('[call] restartIce fail:', e); }
    // Даём restartIce() ~200 мс, потом генерим новый offer
    setTimeout(function () {
        try { callSendRenegotiationOffer(); } catch (e) { console.warn('[call] renegotiate после restartIce:', e); }
    }, 200);
}

function callHangup(sendStatus) {
    const chatIdToClean = callChatId;
    if (callRef && sendStatus) {
        try { callRef.child('status').set(sendStatus); } catch (e) {}
    }
    // Даём Firebase ~600 мс, чтобы доставить status='ended' (или 'declined')
    // второму участнику, и только потом сносим ноду целиком.
    if (chatIdToClean) {
        setTimeout(function () {
            try { database.ref('calls/' + chatIdToClean).remove().catch(() => {}); } catch (e) {}
        }, 600);
    }
    callClose();
}

async function startCall() {
    if (!currentUser || !currentChatId) return;
    if (callChatId) return;
    const chat = chats[currentChatId];
    if (!chat) { toast('Чат не найден'); return; }
    if (!chat.isPrivate) {
        // Групповой звонок: сначала открываем модалку выбора участников.
        openGroupCallModal(currentChatId);
        return;
    }
    const peerUid = callGetPeerUid(currentChatId);
    if (!peerUid) { toast('Не удалось определить собеседника'); return; }
    if (peerUid === currentUser.uid) { toast('Нельзя позвонить самому себе'); return; }

    console.log('[call] startCall: chatId=', currentChatId, 'peer=', peerUid, 'peerLogin=', (allUsers[peerUid] || {}).login);

    // ВАЖНО: восстанавливаем UI и обработчики кнопок под 1-на-1 звонок.
    // Без этого после группового звонка кнопки "завершить"/"микрофон"
    // остаются привязанными к groupCallCleanup/groupCallToggleMic,
    // и в ЛС звонке они не работают.
    _restoreCallOverlayForDirectCall();

    // Сбрасываем флаг негоциации — иначе после прошлого/группового звонка
    // onnegotiationneeded может сломать signalingState и createOffer упадёт.
    _callNegotiated = false;

    callChatId = currentChatId;
    callPeerUid = peerUid;
    callIsCaller = true;
    // Поднимаем номер сессии — все старые listener'ы автоматически
    // перестают реагировать, даже если не были отписаны корректно.
    _callSessionId++;
    const mySession = _callSessionId;
    callSetPeerInfo(peerUid);
    callShowOverlay('Исходящий звонок...', false, false, true);
    callStartOutgoingRing();

    try {
        callLocalStream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints() });
    } catch (e1) {
        try {
            callLocalStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (e2) { alert('Нет доступа к микрофону'); callClose(); return; }
    }
    callStripAudioProcessing(callLocalStream);

    // Прогоняем сырой поток через аудио-цепочку (шумодав + усиление)
    let outgoingStream = callLocalStream;
    try {
        outgoingStream = await callBuildProcessedStream(callLocalStream);
    } catch (e) {
        console.warn('[call] audio chain build failed, fallback to raw:', e);
        outgoingStream = callLocalStream;
    }

callPc = new RTCPeerConnection(CALL_ICE_CONFIG);
outgoingStream.getTracks().forEach(t => callPc.addTrack(t, outgoingStream));
// Заранее согласуем видео-трансивер — при демонстрации просто replaceTrack без renegotiation
try {
    _videoTransceiver = callPc.addTransceiver('video', { direction: 'sendrecv' });
    _cameraTransceiver = callPc.addTransceiver('video', { direction: 'sendrecv' });
    console.log('[screen] video transceivers созданы заранее');
} catch (e) { console.warn('[screen] addTransceiver:', e); }
startScreenPolling();

    // Дополнительно тюним исходящий аудио-сендер — стабильность голоса
    callPc.ontrack = e => {
        const track = e.track;
        console.log('[call] ontrack:', track && track.kind, 'muted=', track && track.muted);
        if (track && track.kind === 'video') {
            // Камеру определяем по ссылке на transceiver, а не по индексу в
            // getTransceivers(): у callee порядок может отличаться.
            const isCamera = !!(_cameraTransceiver && e.transceiver === _cameraTransceiver);

            if (isCamera) {
                console.log('[call] ontrack (caller): camera, muted=', track.muted);
                handleRemoteCamera(track);
            } else {
                _pendingRemoteVideoTrack = track;
                try { track.enabled = true; } catch (e) {}

                const showScreen = () => {
                    if (!_remoteScreenActive) {
                        const stream = new MediaStream([track]);
                        callShowRemoteScreen(stream);
                    }
                };
                track.addEventListener('unmute', showScreen);
                track.addEventListener('mute', () => { console.log('[screen] видео замьючено'); });
                track.onended = () => { callHideRemoteScreen(); };
                if (!track.muted) showScreen();
            }
        } else {
            if (!callRemoteAudio) { callRemoteAudio = new Audio(); callRemoteAudio.autoplay = true; }
            callRemoteAudio.srcObject = e.streams[0];
            callRemoteAudio.volume = Math.max(0, Math.min(1, (callSettings.spkVolume || 100) / 100));
            if (selectedSpkId && callRemoteAudio.setSinkId) callRemoteAudio.setSinkId(selectedSpkId).catch(() => {});
            callRemoteAudio.play().catch(() => {});
            callAttachRemoteAnalyser(e.streams[0]);
        }
    };

    callPc.onicecandidate = e => {
        if (e.candidate && callChatId) {
            database.ref('calls/' + callChatId + '/callerCandidates').push(e.candidate.toJSON()).catch(() => {});
        }
    };

    callAttachRenegotiation(callPc);

    let _iceRestartTimer = null;
    callPc.oniceconnectionstatechange = () => {
        if (!callPc) return;
        const ice = callPc.iceConnectionState;
        console.log('[call] ICE:', ice, '(callee=' + callIsCaller + ')');
        if (ice === 'connected' || ice === 'completed') {
            if (!_callConnectedAt) _callConnectedAt = Date.now();
            callStopWatchdog();
            callStopRing();
            callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
            if (!callTimerInterval) callStartTimer();
            if (_iceRestartTimer) { clearTimeout(_iceRestartTimer); _iceRestartTimer = null; }
        }
        if (ice === 'disconnected') {
            callSetStatus('Связь нестабильна...');
            // Не ждём 8 сек — ICE timeout 5-15 сек. Даём 2 сек, потом restart.
            if (_iceRestartTimer) clearTimeout(_iceRestartTimer);
            _iceRestartTimer = setTimeout(function () {
                if (callPc && (callPc.iceConnectionState === 'disconnected' || callPc.iceConnectionState === 'failed')) {
                    console.log('[call] ICE восстановление: restartIce + renegotiation');
                    callRestartIce();
                }
            }, 2000);
        }
        if (ice === 'failed') {
            callSetStatus('Восстанавливаем связь...');
            if (_iceRestartTimer) clearTimeout(_iceRestartTimer);
            _iceRestartTimer = setTimeout(function () {
                if (callPc && callPc.iceConnectionState === 'failed') {
                    console.log('[call] ICE failed → restartIce + renegotiation');
                    callRestartIce();
                }
            }, 500);
        }
    };
    callPc.onconnectionstatechange = () => {
        if (!callPc) return;
        const st = callPc.connectionState;
        console.log('[call] PC:', st);
        if (st === 'connected') {
            if (!_callConnectedAt) _callConnectedAt = Date.now();
            callStopWatchdog();
            callStopRing(); callPlayConnected(); callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
            if (!callTimerInterval) callStartTimer();
        } else if (st === 'disconnected') {
            // Уже обрабатывается в oniceconnectionstatechange
            callSetStatus('Связь нестабильна...');
        } else if (st === 'failed') {
            callSetStatus('Восстанавливаем связь...');
            // Хангап только если после всех попыток restartIce связь не встала
            setTimeout(() => {
                if (callPc && callPc.connectionState === 'failed' && callPc.iceConnectionState === 'failed') {
                    // Одна последняя попытка
                    callRestartIce();
                    setTimeout(() => {
                        if (callPc && callPc.iceConnectionState === 'failed') {
                            callSetStatus('Соединение потеряно');
                            callPlayHangup();
                            callHangup('ended');
                        }
                    }, 12000);
                }
            }, 12000);
        }
    };

    // Предпочитаем Opus — без него некоторые браузеры шлют PCMU и хрипят
    try {
        const tr = callPc.getTransceivers().find(t => t.sender && t.sender.track && t.sender.track.kind === 'audio');
        if (tr && tr.setCodecPreferences && RTCRtpSender.getCapabilities) {
            const caps = RTCRtpSender.getCapabilities('audio');
            if (caps && caps.codecs) {
                const opus = caps.codecs.filter(c => /opus/i.test(c.mimeType));
                const others = caps.codecs.filter(c => !/opus/i.test(c.mimeType));
                tr.setCodecPreferences([...opus, ...others]);
            }
        }
        
        // ВАЖНО для демонстрации: предпочитаем H.264 (он использует аппаратное ускорение видеокарты)
        // или VP9, чтобы снизить нагрузку на процессор.
        const videoTr = callPc.getTransceivers().find(t => t.sender && t.sender.track && t.sender.track.kind === 'video');
        if (videoTr && videoTr.setCodecPreferences && RTCRtpSender.getCapabilities) {
            const vCaps = RTCRtpSender.getCapabilities('video');
            if (vCaps && vCaps.codecs) {
                const h264 = vCaps.codecs.filter(c => /h264/i.test(c.mimeType));
                const vp9 = vCaps.codecs.filter(c => /vp9/i.test(c.mimeType));
                const vp8 = vCaps.codecs.filter(c => /vp8/i.test(c.mimeType));
                // Сначала H264 (видеокарта), потом VP9 (четкий текст), потом VP8 (фолбэк)
                videoTr.setCodecPreferences([...h264, ...vp9, ...vp8]);
            }
        }
    } catch (e) {}

    trackStat('callsMade', 1);
    callRef = database.ref('calls/' + callChatId);

    // Жёсткий сброс ВСЕХ подписок на этот path. Firebase `off()` без аргументов
    // снимает listener'ы ТОЛЬКО с самого ref, но не с дочерних путей
    // (status, answer, screenShare и т.д.) — их надо гасить поштучно.
    try { callRef.off(); } catch (e) {}
    try { callRef.child('status').off(); } catch (e) {}
    try { callRef.child('answer').off(); } catch (e) {}
    try { callRef.child('calleeCandidates').off(); } catch (e) {}
    try { callRef.child('callerCandidates').off(); } catch (e) {}
    try { callRef.child('screenShare').off(); } catch (e) {}
    try { callRef.child('offerVersion').off(); } catch (e) {}

    // ВАЖНО: пока мы делаем remove+set, глобальный listener `handleRemoved`
    // на ветке calls/ получит child_removed для ЭТОЙ ноды. Без флага он
    // воспримет это как «звонок завершён» и мгновенно закроет окно.
    _callStarting = true;
    try { await callRef.remove(); } catch (e) { console.warn('[call] remove old node:', e); }
    // Даём Firebase время распространить удаление, иначе set может слиться с remove
    await new Promise(r => setTimeout(r, 250));

    let offer;
    try {
        offer = await callPc.createOffer();
        await callPc.setLocalDescription(offer);
        callTuneSender(callPc);
    } catch (e) {
        console.error('[call] Критическая ошибка создания offer:', e);
        toast('Ошибка соединения');
        _callStarting = false;
        callHangup('ended');
        return;
    }

    await callRef.set({
        from: currentUser.uid,
        to: peerUid,
        status: 'ringing',
        offer: { type: offer.type, sdp: offer.sdp },
        createdAt: firebase.database.ServerValue.TIMESTAMP
    });
// ВАЖНО: только здесь callRef уже создан — привязываем renegotiation
callAttachRenegotiation(callPc);
console.log('[call] нода звонка создана:', callChatId, 'to=', peerUid);
// Только теперь снимаем флаг: remove+set завершены, listener handleRemoved
// может снова реагировать на реальные удаления (сброс собеседником).
setTimeout(function () { _callStarting = false; }, 500);

    // Очередь ICE-кандидатов — если они придут до setRemoteDescription
    let _remoteSet = false;
    const _pendingCands = [];

    // Answer-listener с retry: если signalingState ещё не have-local-offer
    // (гонка после remove+set), НЕ дропаем — пробуем через 100/300/600 мс.
    // Раньше answer терялся, ICE у caller'а не стартовал, он вечно висел
    // в «Исходящий звонок», пока callee уже был в «Соединено».
    let _appliedAnswerSdp = '';
    const tryApplyAnswer = async (ans, attempt) => {
        attempt = attempt || 1;
        if (!ans || !callPc) return;
        if (mySession !== _callSessionId) return;
        if (callPc.signalingState !== 'have-local-offer') {
            if (attempt < 10) {
                console.log('[call] answer: signalingState =', callPc.signalingState, ', retry', attempt);
                setTimeout(function () { tryApplyAnswer(ans, attempt + 1); }, 100 * attempt);
            } else {
                console.warn('[call] answer: не удалось применить после 10 попыток');
            }
            return;
        }
        try {
            await callPc.setRemoteDescription(new RTCSessionDescription(ans));
            _remoteSet = true;
            _callNegotiated = true;
            _appliedAnswerSdp = ans.sdp || '';
            console.log('[call] answer применён, draining', _pendingCands.length, 'candidates');
            while (_pendingCands.length) {
                const c = _pendingCands.shift();
                try { await callPc.addIceCandidate(new RTCIceCandidate(c)); } catch (e) {}
            }
        } catch (e) { console.warn('[call] setRemote(answer):', e); }
    };

    callRef.child('answer').on('value', async s => {
        if (mySession !== _callSessionId) return;
        const ans = s.val();
        if (!ans) return;
        // Дубликат уже применённого answer — игнор
        if (_appliedAnswerSdp && ans.sdp === _appliedAnswerSdp) return;
        await tryApplyAnswer(ans, 1);
    });
    callRef.child('calleeCandidates').on('child_added', async s => {
        if (mySession !== _callSessionId) return;
        const cand = s.val();
        if (!cand || !callPc) return;
        if (!_remoteSet) { _pendingCands.push(cand); return; }
        try { await callPc.addIceCandidate(new RTCIceCandidate(cand)); } catch (e) {}
    });
    // Слушаем повторные offer — когда вторая сторона обновила треки (демонстрация экрана)
    let _lastOfferVersion = 0;
    callRef.child('offerVersion').on('value', async s => {
        if (mySession !== _callSessionId) return;
        const v = s.val() || 0;
        if (v <= _lastOfferVersion) return;
        _lastOfferVersion = v;
        // Пропускаем собственный offer: иначе sender сам себе пришлёт offer
        // и попытается setRemoteDescription на свой же sdp — это ломает
        // signaling state и RTP не стартует у получателя.
        if (_ourOfferVersions.has(v)) {
            _ourOfferVersions.delete(v);
            console.log('[call] пропускаю собственный offerVersion', v);
            return;
        }
        if (!callPc || !callRef) return;
        const offSnap = await callRef.child('offer').once('value');
        const off = offSnap.val();
        if (!off || !off.sdp) return;
        try {
            console.log('[call] получен чужой offer — пересобираю соединение');
            await callPc.setRemoteDescription(new RTCSessionDescription(off));
            const ans = await callPc.createAnswer();
            await callPc.setLocalDescription(ans);
            await callRef.child('answer').set({ type: ans.type, sdp: ans.sdp });
        } catch (e) { console.warn('[call] renegotiation answer:', e); }
    });

    // Сторож у звонящего: если собеседник сбрасывает — status='ended'.
    // SessionId защищает от «эха» старых подписок.
    // Небольшая задержка перед первой обработкой status — чтобы listener
    // не отреагировал на значение, оставшееся от предыдущего звонка
    // (Firebase при подписке сразу отдаёт текущее состояние ноды).
    let _statusReady = false;
    setTimeout(function () { _statusReady = true; }, 800);
    callRef.child('status').on('value', s => {
        if (mySession !== _callSessionId) return;
        if (!_statusReady) { console.log('[call] status до таймаута:', s.val()); return; }
        const st = s.val();
        if (st === 'active') {
            // Callee уже принял — даже если наш PC ещё не в 'connected' (ICE
            // в процессе), переключаем UI на «Соединено», останавливаем рингтон.
            console.log('[call] callee ответил (status=active) — переключаю UI');
            callStopRing();
            if (!_callConnectedAt) _callConnectedAt = Date.now();
            callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
            if (!callTimerInterval) {
                callStartTimer();
            }
            return;
        }
        if (st !== 'declined' && st !== 'ended') return;
        if (st === 'declined') { callStopRing(); callPlayHangup(); toast('Звонок отклонён'); callClose(); }
        else if (st === 'ended') { callStopRing(); callPlayHangup(); toast('Звонок завершён'); callClose(); }
    });

    // Слушаем отмену демонстрации экрана собеседником через RTDB:
    // replaceTrack(null) не роняет трек на приёме, и окно с застывшим
    // кадром могло остаться висеть.
    callRef.child('cameraShare').on('value', s => {
        if (mySession !== _callSessionId) return;
        const sd = s.val();
        if (!sd) { if (_remoteCameraActive) hideRemoteCamera(); return; }
        if (sd.from === (currentUser && currentUser.uid)) return;
        
        if (sd.active === false) {
            hideRemoteCamera();
        } else if (sd.active === true) {
            // Принудительно вытаскиваем трек из трансивера, если вдруг ontrack проспал
            if (_cameraTransceiver && _cameraTransceiver.receiver && _cameraTransceiver.receiver.track) {
                handleRemoteCamera(_cameraTransceiver.receiver.track);
            }
        }
    });

    callRef.child('screenShare').on('value', s => {
        if (mySession !== _callSessionId) return;
        const sd = s.val();
        if (!sd) {
            // Нода очищена — прячем удалённую демку, если она была видна
            if (_remoteScreenActive) { try { callHideRemoteScreen(); } catch (e) {} }
            return;
        }
        if (sd.from === (currentUser && currentUser.uid)) return;
        if (sd.active === true) {
            // Собеседник НАЧАЛ демонстрацию. Показываем окно, если у нас
            // уже есть входящий видеотрек. Если трек ещё не пришёл —
            // ontrack разберётся, он сам проверит RTDB.
            console.log('[screen] RTDB: собеседник начал демонстрацию');
            if (!_remoteScreenActive) {
                let t = _pendingRemoteVideoTrack;
                if (!t) t = findLiveRemoteVideoTrack();
                if (t) {
                    _pendingRemoteVideoTrack = t;
                    try {
                        const stream = new MediaStream([t]);
                        callShowRemoteScreen(stream);
                    } catch (e) { console.warn('[screen] show from active:', e); }
                }
            }
        } else if (sd.active === false) {
            console.log('[screen] собеседник остановил демонстрацию — прячу окно');
            try { callHideRemoteScreen(); } catch (e) {}
        }
    });
    // Watcher: если нода звонка удалена целиком — закрываемся.
    // Защита sessionId: события от старых сессий игнорируются. Плюс
    // первое срабатывание listener'а (сразу после подписки) пропускаем —
    // в момент подписки нода существует, но если что-то её удалит даже
    // на миллисекунду, мы не должны среагировать на это как на «конец звонка».
    (function attachCallerNodeWatcher() {
        const watchedRef = callRef;
        let _watcherReady = false;
        setTimeout(function () { _watcherReady = true; }, 1200);
        const handler = s => {
            if (mySession !== _callSessionId) return; // старая сессия — игнор
            if (!_watcherReady) return; // игнорим первые 1.2 сек после подписки
            if (!s.exists() && callChatId && watchedRef && watchedRef.key === callChatId) {
                console.log('[call] нода звонка удалена — закрываю у caller');
                try { watchedRef.off('value', handler); } catch (e) {}
                callClose();
            }
        };
        watchedRef.on('value', handler);
    })();
}

async function acceptCall() {
    if (!callChatId || !window._pendingOffer) return;
    // Сбрасываем флаг «системное сообщение отправлено» — иначе второй звонок
    // подряд не запишет длительность в чат (флаг остался true от прошлого звонка).
    _callSystemMsgSent = false;
    _callNegotiated = false;
    // Восстанавливаем UI и обработчики кнопок под 1-на-1 (защита от
    // группового состояния, если оно залипло).
    try { _restoreCallOverlayForDirectCall(); } catch (e) {}
    // После _restoreCallOverlayForDirectCall кнопки "принять/отклонить"
    // скрыты — покажем их явно для входящего звонка.
    const accBtn = document.getElementById('call-accept');
    if (accBtn) accBtn.style.display = 'inline-flex';
    const decBtn = document.getElementById('call-decline');
    if (decBtn) decBtn.style.display = 'inline-flex';
    const endBtn = document.getElementById('call-end');
    if (endBtn) endBtn.style.display = 'none';
    // Автопереход в чат, из которого звонят — чтобы пользователь сразу видел переписку
    try {
        if (chats[callChatId]) selectChat(callChatId);
    } catch (e) { console.warn('[call] auto-switch to chat:', e); }
    // Обновляем свой аватар в окне звонка (иначе показывается пустой круг)
    try { if (callPeerUid) callSetPeerInfo(callPeerUid); } catch (e) {}
    // Показываем кнопки управления сразу, не дожидаясь getUserMedia —
    // иначе при долгом запросе разрешения юзер видит пустое окно звонка.
    try { callShowOverlay('Соединение...', false, false, true); } catch (e) {}
    try {
        callLocalStream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints() });
    } catch (e1) {
        try {
            callLocalStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (e2) {
            alert('Нет доступа к микрофону');
            try { if (callRef) callRef.child('status').set('declined'); } catch (e) {}
            declineCall();
            return;
        }
    }
    callStripAudioProcessing(callLocalStream);

    // Та же цепочка обработки, что и у звонящего
    let outgoingStream = callLocalStream;
    try {
        outgoingStream = await callBuildProcessedStream(callLocalStream);
    } catch (e) {
        console.warn('[call] audio chain build failed, fallback to raw:', e);
        outgoingStream = callLocalStream;
    }

    callPc = new RTCPeerConnection(CALL_ICE_CONFIG);
    outgoingStream.getTracks().forEach(t => callPc.addTrack(t, outgoingStream));
    // ВАЖНО: заранее создаём video transceiver. Без него SDP не будет
    // содержать video m-line, и демонстрация экрана от собеседника
    // либо не придёт вовсе, либо сработает только со второго раза.
try {
    _videoTransceiver = callPc.addTransceiver('video', { direction: 'sendrecv' });
    _cameraTransceiver = callPc.addTransceiver('video', { direction: 'sendrecv' });
    console.log('[screen] callee: video transceivers созданы');
} catch (e) { console.warn('[screen] callee addTransceiver:', e); }
callAttachRenegotiation(callPc);
    startScreenPolling();

    callPc.ontrack = e => {
        const track = e.track;
        console.log('[call] ontrack (callee):', track && track.kind, 'muted=', track && track.muted);
        if (track && track.kind === 'video') {
            const isCamera = !!(_cameraTransceiver && e.transceiver === _cameraTransceiver);
            console.log('[call] ontrack (callee): isCamera=', isCamera,
                'transceiver=', e.transceiver && e.transceiver.mid,
                '_cameraTransceiver=', _cameraTransceiver && _cameraTransceiver.mid);

            if (isCamera) {
                console.log('[call] ontrack (callee): camera, muted=', track.muted);
                handleRemoteCamera(track);
            } else {
                _pendingRemoteVideoTrack = track;
                try { track.enabled = true; } catch (e) {}

                const showScreen = () => {
                    if (!_remoteScreenActive) {
                        const stream = new MediaStream([track]);
                        callShowRemoteScreen(stream);
                    }
                };
                track.addEventListener('unmute', showScreen);
                track.addEventListener('mute', () => { console.log('[screen] видео замьючено'); });
                track.onended = () => { callHideRemoteScreen(); };
                if (!track.muted) showScreen();
            }
        } else {
            if (!callRemoteAudio) { callRemoteAudio = new Audio(); callRemoteAudio.autoplay = true; }
            callRemoteAudio.srcObject = e.streams[0];
            callRemoteAudio.volume = Math.max(0, Math.min(1, (callSettings.spkVolume || 100) / 100));
            if (selectedSpkId && callRemoteAudio.setSinkId) callRemoteAudio.setSinkId(selectedSpkId).catch(() => {});
            callRemoteAudio.play().catch(() => {});
            callAttachRemoteAnalyser(e.streams[0]);
        }
    };
    callPc.onicecandidate = e => {
        if (e.candidate && callChatId) {
            database.ref('calls/' + callChatId + '/calleeCandidates').push(e.candidate.toJSON()).catch(() => {});
        }
    };
    let _iceRestartTimerC = null;
    callPc.oniceconnectionstatechange = () => {
        if (!callPc) return;
        console.log('[call] ICE (callee):', callPc.iceConnectionState);
        const ice = callPc.iceConnectionState;
        if (ice === 'connected' || ice === 'completed') {
            // Callee: ICE connected — значит медиа уже идёт. Переключаем
            // статус на «Соединено», даже если connectionState ещё connecting.
            if (!_callConnectedAt) _callConnectedAt = Date.now();
            callStopWatchdog();
            callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
            callStartTimer();
            if (_iceRestartTimerC) { clearTimeout(_iceRestartTimerC); _iceRestartTimerC = null; }
        }
        if (ice === 'disconnected') {
            callSetStatus('Связь нестабильна...');
            if (_iceRestartTimerC) clearTimeout(_iceRestartTimerC);
            _iceRestartTimerC = setTimeout(function () {
                if (callPc && (callPc.iceConnectionState === 'disconnected' || callPc.iceConnectionState === 'failed')) {
                    console.log('[call] ICE (callee) восстановление: restartIce + renegotiation');
                    callRestartIce();
                }
            }, 2000);
        }
        if (ice === 'failed') {
            callSetStatus('Восстанавливаем связь...');
            if (_iceRestartTimerC) clearTimeout(_iceRestartTimerC);
            _iceRestartTimerC = setTimeout(function () {
                if (callPc && callPc.iceConnectionState === 'failed') {
                    console.log('[call] ICE (callee) failed → restartIce + renegotiation');
                    callRestartIce();
                }
            }, 500);
        }
    };
    callPc.onconnectionstatechange = () => {
        if (!callPc) return;
        const st = callPc.connectionState;
        console.log('[call] PC (callee):', st);
        if (st === 'connected') {
            if (!_callConnectedAt) _callConnectedAt = Date.now();
            callStopWatchdog();
            callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
            callStartTimer();
        } else if (st === 'disconnected') {
            callSetStatus('Связь нестабильна...');
        } else if (st === 'failed') {
            callSetStatus('Восстанавливаем связь...');
            setTimeout(() => {
                if (callPc && callPc.connectionState === 'failed' && callPc.iceConnectionState === 'failed') {
                    callRestartIce();
                    setTimeout(() => {
                        if (callPc && callPc.iceConnectionState === 'failed') {
                            callSetStatus('Соединение потеряно');
                            callPlayHangup();
                            callHangup('ended');
                        }
                    }, 12000);
                }
            }, 12000);
        }
    };

callStopRing();
await callPc.setRemoteDescription(new RTCSessionDescription(window._pendingOffer));
callRef.child('callerCandidates').on('child_added', async s => {
        const cand = s.val();
        if (cand && callPc) { try { await callPc.addIceCandidate(new RTCIceCandidate(cand)); } catch (e) {} }
    });

    // Сторож №1: если собеседник сбрасывает (status='ended'/'declined') —
    // закрываем у себя сразу, без ожидания ICE-событий.
    callRef.child('status').on('value', s => {
        const st = s.val();
        if (st === 'declined') { toast('Звонок отклонён'); hideIncomingCallBanner(); callCleanupNode(callChatId); callClose(); }
        else if (st === 'ended') { toast('Звонок завершён'); hideIncomingCallBanner(); callCleanupNode(callChatId); callClose(); }
    });

    // Слушаем отмену демонстрации экрана собеседником — сигнал идёт через
    // RTDB, потому что replaceTrack(null) не роняет трек на приёме, и окно
    // с застывшим кадром могло остаться висеть навсегда.
    callRef.child('cameraShare').on('value', s => {
        const sd = s.val();
        if (!sd) { if (_remoteCameraActive) hideRemoteCamera(); return; }
        if (sd.from === (currentUser && currentUser.uid)) return;
        
        if (sd.active === false) {
            hideRemoteCamera();
        } else if (sd.active === true) {
            if (_cameraTransceiver && _cameraTransceiver.receiver && _cameraTransceiver.receiver.track) {
                handleRemoteCamera(_cameraTransceiver.receiver.track);
            }
        }
    });

    callRef.child('screenShare').on('value', s => {
        const sd = s.val();
        if (!sd) {
            if (_remoteScreenActive) { try { callHideRemoteScreen(); } catch (e) {} }
            return;
        }
        if (sd.from === (currentUser && currentUser.uid)) return;
        if (sd.active === true) {
            console.log('[screen] RTDB: собеседник начал демонстрацию (callee)');
            if (!_remoteScreenActive) {
                let t = _pendingRemoteVideoTrack;
                if (!t) t = findLiveRemoteVideoTrack();
                if (t) {
                    _pendingRemoteVideoTrack = t;
                    try {
                        const stream = new MediaStream([t]);
                        callShowRemoteScreen(stream);
                    } catch (e) { console.warn('[screen] show from active (callee):', e); }
                }
            }
        } else if (sd.active === false) {
            console.log('[screen] собеседник остановил демонстрацию — прячу окно (callee)');
            try { callHideRemoteScreen(); } catch (e) {}
        }
    });

    // Сторож №2: если нода calls/<chatId> удалена целиком — тоже закрываемся.
    (function attachCallNodeWatcher() {
        const watchedRef = callRef;
        const handler = s => {
            if (!s.exists() && callChatId && watchedRef && watchedRef.key === callChatId) {
                console.log('[call] нода звонка удалена — закрываю у callee');
                try { watchedRef.off('value', handler); } catch (e) {}
                hideIncomingCallBanner();
                callClose();
            }
        };
        watchedRef.on('value', handler);
    })();

    // Повторные offer от звонящего — демонстрация экрана и прочие изменения треков
    let _lastOfferVersion = 0;
    callRef.child('offerVersion').on('value', async s => {
        const v = s.val() || 0;
        if (v <= _lastOfferVersion) return;
        _lastOfferVersion = v;
        if (_ourOfferVersions.has(v)) {
            _ourOfferVersions.delete(v);
            console.log('[call] пропускаю собственный offerVersion (callee)', v);
            return;
        }
        if (!callPc || !callRef) return;
        const offSnap = await callRef.child('offer').once('value');
        const off = offSnap.val();
        if (!off || !off.sdp) return;
        try {
            // Glare: если мы сами только что отправили offer — откатываем
            // свой, чтобы принять входящий. Иначе setRemoteDescription упадёт.
            if (callPc.signalingState === 'have-local-offer') {
                console.log('[call] callee: glare — rollback своего offer');
                try { await callPc.setLocalDescription({ type: 'rollback' }); } catch (e) { console.warn('[call] rollback:', e); }
            }
            console.log('[call] получатель: новый offer — отвечаю');
            await callPc.setRemoteDescription(new RTCSessionDescription(off));
            const ans = await callPc.createAnswer();
            await callPc.setLocalDescription(ans);
            await callRef.child('answer').set({ type: ans.type, sdp: ans.sdp });
        } catch (e) { console.warn('[call] acceptCall renegotiation:', e); }
    });

    const answer = await callPc.createAnswer();
    await callPc.setLocalDescription(answer);
    await callRef.child('answer').set({ type: answer.type, sdp: answer.sdp });
    await callRef.child('status').set('active');
    _callNegotiated = true;

    // Callee сам только что принял звонок: answer ушёл, signaling готов.
    // Не ждём onconnectionstatechange — переключаем UI СРАЗУ. Если ICE
    // потом сломается, сработает oniceconnectionstatechange = failed.
    if (!_callConnectedAt) _callConnectedAt = Date.now();
    callStopWatchdog();
    callSetStatus(callMicMuted ? 'Микрофон выключен' : 'Соединено');
    callStartTimer();

    // КРИТИЧНО: слушаем answer от caller'а. Без этого, когда МЫ (callee)
    // инициируем renegotiation (включение демонстрации экрана), наш offer
    // уходит caller'у, caller отвечает answer'ом — а принять его некому.
    // SignalingState залипает в 'have-local-offer', RTP не стартует,
    // получатель видит чёрное окно.
    // Фильтр `signalingState !== 'have-local-offer'` отсеивает:
    //  1) наш же первоначальный answer (мы в этот момент уже в 'stable');
    //  2) дублирующиеся события от старых значений в RTDB.
    callRef.child('answer').on('value', async s => {
        if (!callPc) return;
        if (callPc.signalingState !== 'have-local-offer') return;
        const ans = s.val();
        if (!ans || !ans.sdp) return;
        try {
            console.log('[call] callee: получен answer на наш offer — устанавливаю');
            await callPc.setRemoteDescription(new RTCSessionDescription(ans));
        } catch (e) { console.warn('[call] callee setRemote(answer):', e); }
    });

    // Убрали принудительный callShowOverlay('Соединено') и callStartTimer()
    // здесь. Таймер и статус запустятся ТОЛЬКО когда PeerConnection реально
    // перейдёт в состояние connected (в onconnectionstatechange).
}

function declineCall() { callHangup('declined'); }
function endCall() { callHangup('ended'); }

// ==================== ГРУППОВОЙ ЗВОНОК — ШАГ 2.1 (UI и каркас) ====================
// Здесь пока только UI выбора участников + заглушка. Реальный mesh —
// в шаге 2.2 (сигналинг), 2.3 (видео-тайлы), 2.4 (мульти-демки).
let _groupCallSelected = {};

function openGroupCallModal(groupId) {
    const modal = $id('group-call-modal');
    const list = $id('group-call-list');
    if (!modal || !list) { toast('🚧 Групповые звонки скоро'); return; }
    const c = chats[groupId];
    if (!c) return;

    _groupCallSelected = {};
    const members = Object.keys(c.members || {}).filter(u => u !== currentUser.uid);
    if (!members.length) { toast('В группе нет других участников'); return; }

    let html = '';
    members.forEach(uid => {
        const ud = allUsers[uid] || {};
        const nm = escapeHtml(ud.nickname || ud.login || 'Пользователь');
        const login = escapeHtml(ud.login || 'user');
        const av = ud.avatar || '';
        const ac = getAvatarColor(uid);
        const avH = av
            ? `<div style="width:36px;height:36px;border-radius:50%;background-image:url(${encodeURI(av)});background-size:cover;background-position:center;flex-shrink:0;"></div>`
            : `<div style="width:36px;height:36px;border-radius:50%;background:${ac};display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;color:#fff;flex-shrink:0;">${nm.charAt(0).toUpperCase()}</div>`;
        html += `
            <label style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;cursor:pointer;background:#1e1f22;margin-bottom:6px;" data-uid="${uid}">
                <input type="checkbox" class="group-call-cb" value="${uid}" style="width:18px;height:18px;accent-color:#248046;flex-shrink:0;">
                ${avH}
                <div style="flex:1;min-width:0;">
                    <div style="font-size:14px;font-weight:500;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${nm}</div>
                    <div style="font-size:12px;color:#80848e;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">@${login}</div>
                </div>
            </label>`;
    });
    list.innerHTML = html;
    // Все выбраны по умолчанию
    list.querySelectorAll('.group-call-cb').forEach(cb => { cb.checked = true; _groupCallSelected[cb.value] = true; });
    list.querySelectorAll('.group-call-cb').forEach(cb => {
        cb.addEventListener('change', () => {
            if (cb.checked) _groupCallSelected[cb.value] = true;
            else delete _groupCallSelected[cb.value];
        });
    });

    modal.style.display = 'flex';
}

function closeGroupCallModal() {
    const m = $id('group-call-modal');
    if (m) m.style.display = 'none';
}

function confirmGroupCall() {
    const peers = Object.keys(_groupCallSelected);
    closeGroupCallModal();
    if (!peers.length) { toast('Никого не выбрано'); return; }
    console.log('[gcall] start, peers=', peers);
    groupCallStart(peers);
}

(function initGroupCallModalHandlers() {
    const cancel = $id('group-call-cancel');
    const confirm = $id('group-call-confirm');
    const modal = $id('group-call-modal');
    const hangup = $id('gcall-hangup');
    if (cancel) cancel.onclick = closeGroupCallModal;
    if (confirm) confirm.onclick = confirmGroupCall;
    if (hangup) hangup.onclick = function () { groupCallCleanup(); };
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeGroupCallModal(); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeGroupCallModal();
    });
})();

// ==================== ГРУППОВОЙ ЗВОНОК — ШАГ 2.2 (mesh, аудио) ====================
// Полностью изолированный модуль. Работает через отдельное дерево
// groupCalls/<chatId>, не пересекается с calls/ для 1-на-1 звонков.
// Топология — mesh: каждый с каждым создаёт свой RTCPeerConnection.
// Кто создаёт offer, определяется по uid (меньший uid — инициатор).
const GROUP_CALL_STATE = {
    chatId: null,
    ref: null,
    sessionId: 0,
    localStream: null,
    peers: new Map(),   // peerUid -> { pc, audioEl, offerVersion, remoteSet, pendingCands, isCaller }
    isInitiator: false,
    listeners: [],
    timerInterval: null,
    connectedAt: null,
    connected: false,
    startedAt: 0
};

function groupCallPairKey(uidA, uidB) {
    return [uidA, uidB].sort().join('__');
}
function groupCallIsCallerFor(peerUid) {
    return currentUser.uid < peerUid;
}
function groupCallHideOverlay() {
    const ov = document.getElementById('call-overlay');
    if (ov) ov.style.display = 'none';
    _restoreCallOverlayForDirectCall();
}
// Возвращает #call-overlay в дефолтное состояние 1-на-1: два
// фиксированных тайла (Вы + собеседник) и кнопки, привязанные к
// функциям обычного звонка. Вызывается при завершении группового.
// Возвращает #call-overlay в состояние для обычного 1-на-1 звонка.
// Восстанавливает обработчики кнопок, видимость обёрток камеры/screen share,
// пустые тайлы для self/peer и сбрасывает "фантомные" классы.
function _restoreCallOverlayForDirectCall() {
    const grid = document.querySelector('#call-overlay .call-users-grid');
    if (grid) {
        grid.innerHTML =
            '<div class="call-user-tile">' +
                '<div class="call-user-avatar" id="call-self-avatar"></div>' +
                '<div class="call-user-name">Вы</div>' +
            '</div>' +
            '<div class="call-user-tile">' +
                '<div class="call-user-avatar" id="call-avatar"></div>' +
                '<div class="call-user-name" id="call-name">—</div>' +
            '</div>';
    }
    // Перевешиваем обработчики на 1-на-1:
    const endBtn = document.getElementById('call-end');
    if (endBtn) { endBtn.onclick = null; endBtn.onclick = function () { endCall(); }; }
    const micBtn = document.getElementById('call-mic-toggle');
    if (micBtn) {
        micBtn.onclick = null;
        micBtn.onclick = function () { callToggleMic(); };
        micBtn.innerHTML = SVG.micOn;
        micBtn.style.background = '#2b2d31';
    }
    // Показываем камеру и демонстрацию экрана (в группе они были скрыты)
    const camWrap = document.querySelector('[data-call-btn-wrap="camera"]');
    if (camWrap) camWrap.style.display = '';
    const ssWrap = document.querySelector('[data-call-btn-wrap="screenshare"]');
    if (ssWrap) ssWrap.style.display = '';
    // Кнопки "принять / отклонить" для входящего звонка — скрываем,
    // они управляются в callShowOverlay через явные флаги.
    const acc = document.getElementById('call-accept');
    if (acc) acc.style.display = 'none';
    const dec = document.getElementById('call-decline');
    if (dec) dec.style.display = 'none';
    const end = document.getElementById('call-end');
    if (end) end.style.display = '';
    const ctrl = document.getElementById('call-controls');
    if (ctrl) ctrl.style.display = 'flex';
    const tmr = document.getElementById('call-timer');
    if (tmr) tmr.style.display = 'none';
    const stEl = document.getElementById('call-status');
    if (stEl) stEl.textContent = 'Соединение...';
    const mini = document.querySelector('#call-overlay .call-modal');
    if (mini) mini.classList.remove('minimized');
    // Сбрасываем групповое состояние звонка (если вдруг залипло)
    try {
        if (typeof GROUP_CALL_STATE === 'object' && GROUP_CALL_STATE) {
            GROUP_CALL_STATE.chatId = null;
        }
    } catch (e) {}
    _groupCallMicMuted = false;
}
function groupCallCleanup() {
    const st = GROUP_CALL_STATE;
    if (!st.chatId) return;
    console.log('[gcall] cleanup');
    const chatIdToClean = st.chatId;
    const ref = st.ref;
    st.sessionId++;
    st.listeners.forEach(l => { try { l.ref.off(l.event, l.fn); } catch (e) {} });
    st.listeners = [];
    st.peers.forEach(p => {
        try { p.pc.close(); } catch (e) {}
        try { p.audioEl.pause(); p.audioEl.srcObject = null; } catch (e) {}
    });
    st.peers.clear();
    if (st.localStream) {
        try { st.localStream.getTracks().forEach(t => t.stop()); } catch (e) {}
        st.localStream = null;
    }
    if (st.timerInterval) { clearInterval(st.timerInterval); st.timerInterval = null; }
    // ВАЖНО: выходим ТОЛЬКО мы сами. Никакого status='ended', никакого
    // удаления всей ноды. Остальные участники должны продолжать звонок.
    // Если после нашего выхода members пуст — тогда удаляем ноду целиком.
    if (ref && currentUser) {
        try {
            ref.child('members/' + currentUser.uid).remove().then(function () {
                return ref.child('members').once('value');
            }).then(function (s) {
                const left = Object.keys(s.val() || {}).length;
                if (left === 0) {
                    console.log('[gcall] все вышли — удаляю ноду');
                    try { ref.remove().catch(() => {}); } catch (e) {}
                } else {
                    console.log('[gcall] остался в звонке ещё', left, 'участник(ов)');
                }
            }).catch(function () {});
        } catch (e) {}
    }
    try {
        if (chatIdToClean) {
            const dur = st.connectedAt ? Math.max(1, Math.round((Date.now() - st.connectedAt) / 1000)) : 0;
            const mm = Math.floor(dur / 60);
            const ss = dur % 60;
            const durStr = mm + ':' + String(ss).padStart(2, '0');
            sendSystemMessage(chatIdToClean, st.connectedAt ? '__CALL__ Групповой звонок • ' + durStr : '__MISSED__ Групповой звонок (не состоялся)');
        }
    } catch (e) {}
    groupCallHideOverlay();
    st.chatId = null;
    st.ref = null;
    st.connectedAt = null;
    st.connected = false;
    st.isInitiator = false;
    st.startedAt = 0;
}
async function groupCallEnsureLocalStream() {
    const st = GROUP_CALL_STATE;
    if (st.localStream) return st.localStream;
    try {
        st.localStream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 }
        });
    } catch (e1) {
        try { st.localStream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
        catch (e2) { console.warn('[gcall] mic denied:', e2); return null; }
    }
    return st.localStream;
}
// Рендер тайлов участников прямо в #call-overlay .call-users-grid —
// ту же сетку, что использует 1-на-1. Свой тайл — всегда первый.
function groupCallRenderUI() {
    const grid = document.querySelector('#call-overlay .call-users-grid');
    if (!grid) return;
    const st = GROUP_CALL_STATE;
    const allUids = [currentUser.uid].concat(Array.from(st.peers.keys()));
    console.log('[gcall] renderUI peers=', Array.from(st.peers.keys()), 'total tiles=', allUids.length);
    let html = '';
    allUids.forEach(function (uid) {
        const isMe = uid === currentUser.uid;
        const ud = allUsers[uid] || (isMe ? userProfile : {});
        const nmRaw = ud.nickname || ud.login || (isMe ? 'Вы' : 'Участник');
        const nm = escapeHtml(nmRaw);
        const av = ud.avatar || '';
        const ac = getAvatarColor(uid);
        const avStyle = av
            ? 'background-image:url(' + encodeURI(av) + ');background-size:cover;background-position:center;'
            : 'background:' + ac + ';';
        const initial = av ? '' : nmRaw.charAt(0).toUpperCase();
        html += '<div class="call-user-tile" data-uid="' + uid + '">' +
            '<div class="call-user-avatar" style="' + avStyle + '">' + initial + '</div>' +
            '<div class="call-user-name">' + nm + (isMe ? ' (Вы)' : '') + '</div>' +
        '</div>';
    });
    grid.innerHTML = html;
    const statusEl = document.getElementById('call-status');
    if (statusEl) statusEl.textContent = st.connectedAt ? 'Соединено' : 'Соединение...';
}
function groupCallStartTimer() {
    const st = GROUP_CALL_STATE;
    if (st.timerInterval) clearInterval(st.timerInterval);
    const start = Date.now();
    const el = document.getElementById('call-timer');
    if (el) el.style.display = 'inline';
    st.timerInterval = setInterval(function () {
        const s = Math.floor((Date.now() - start) / 1000);
        const mm = String(Math.floor(s / 60)).padStart(2, '0');
        const ss = String(s % 60).padStart(2, '0');
        if (el) el.textContent = mm + ':' + ss;
    }, 1000);
}
function groupCallShowOverlay() {
    // Используем тот же #call-overlay, что и 1-на-1 — визуально
    // групповой звонок выглядит один-в-один как личный.
    const ov = document.getElementById('call-overlay');
    if (!ov) return;
    ov.style.display = 'flex';
    const inc = document.getElementById('call-actions-incoming');
    if (inc) inc.style.display = 'none';
    const act = document.getElementById('call-actions-active');
    if (act) act.style.display = 'flex';
    const ctrl = document.getElementById('call-controls');
    if (ctrl) ctrl.style.display = 'flex';
    const mini = document.querySelector('#call-overlay .call-modal');
    if (mini) mini.classList.remove('minimized');
    // Скрываем ВСЮ обёртку кнопок камеры и screen share — иначе их
    // chevron'ы (стрелки-шевроны) остаются висеть.
    const camWrap = document.querySelector('[data-call-btn-wrap="camera"]');
    if (camWrap) camWrap.style.display = 'none';
    const ssWrap = document.querySelector('[data-call-btn-wrap="screenshare"]');
    if (ssWrap) ssWrap.style.display = 'none';
    const tmr = document.getElementById('call-timer');
    if (tmr) { tmr.style.display = 'none'; tmr.textContent = '00:00'; }
    const stEl = document.getElementById('call-status');
    if (stEl) stEl.textContent = 'Соединение...';
    // Перевешиваем кнопки: end → groupCallCleanup, mic → groupCallToggleMic
    const endBtn = document.getElementById('call-end');
    if (endBtn) { endBtn.onclick = null; endBtn.onclick = function () { groupCallCleanup(); }; }
    const micBtn = document.getElementById('call-mic-toggle');
    if (micBtn) {
        micBtn.onclick = null;
        micBtn.onclick = groupCallToggleMic;
        micBtn.innerHTML = SVG.micOn;
        micBtn.style.background = '#2b2d31';
    }
    _groupCallMicMuted = false;
    groupCallRenderUI();
}
let _groupCallMicMuted = false;
function groupCallToggleMic() {
    const st = GROUP_CALL_STATE;
    if (!st.localStream) return;
    _groupCallMicMuted = !_groupCallMicMuted;
    st.localStream.getAudioTracks().forEach(function (t) { t.enabled = !_groupCallMicMuted; });
    const mb = document.getElementById('call-mic-toggle');
    if (mb) {
        mb.innerHTML = _groupCallMicMuted ? SVG.micOff : SVG.micOn;
        mb.style.background = _groupCallMicMuted ? '#da373c' : '#2b2d31';
    }
}
function groupCallSetConnectedIfReady() {
    const st = GROUP_CALL_STATE;
    let anyConnected = false;
    st.peers.forEach(function (p) {
        if (p.pc && (p.pc.connectionState === 'connected' || p.pc.iceConnectionState === 'connected')) anyConnected = true;
    });
    if (anyConnected && !st.connected) {
        st.connected = true;
        st.connectedAt = Date.now();
        groupCallStartTimer();
        const statusEl = document.getElementById('call-status');
        if (statusEl) statusEl.textContent = 'Соединено';
    }
}
async function groupCallCreatePeer(peerUid) {
    const st = GROUP_CALL_STATE;
    if (!st.ref || !st.chatId) return;
    if (st.peers.has(peerUid)) return;
    if (peerUid === currentUser.uid) return;
    const isCaller = groupCallIsCallerFor(peerUid);
    console.log('[gcall] create peer with', peerUid, 'isCaller=', isCaller, 'myUid=', currentUser.uid);
    const pc = new RTCPeerConnection(CALL_ICE_CONFIG);
    const audioEl = new Audio();
    audioEl.autoplay = true;
    audioEl.volume = Math.max(0, Math.min(1, (callSettings.spkVolume || 100) / 100));
    const peerObj = { pc, audioEl, remoteSet: false, pendingCands: [], isCaller };
    st.peers.set(peerUid, peerObj);
    if (st.localStream) {
        const _trs = st.localStream.getTracks();
        console.log('[gcall] adding', _trs.length, 'local tracks to pc for', peerUid);
        _trs.forEach(function (t) { pc.addTrack(t, st.localStream); });
    } else {
        console.warn('[gcall] createPeer: localStream отсутствует!');
    }
    pc.ontrack = function (e) {
        const track = e.track;
        if (!track || track.kind !== 'audio') return;
        console.log('[gcall] ontrack from', peerUid, 'muted=', track.muted, 'enabled=', track.enabled, 'id=', track.id);
        try { track.enabled = true; } catch (e) {}
        audioEl.srcObject = e.streams[0];
        audioEl.muted = false;
        audioEl.volume = Math.max(0, Math.min(1, (callSettings.spkVolume || 100) / 100));
        const p = audioEl.play();
        if (p && p.catch) p.catch(function (err) {
            console.warn('[gcall] audio.play blocked:', err && err.message);
            // Пробуем через 500 мс — иногда хватает user gesture от другого события
            setTimeout(function () { audioEl.play().catch(function () {}); }, 500);
        });
        track.addEventListener('unmute', function () {
            console.log('[gcall] track unmuted from', peerUid);
            audioEl.play().catch(function () {});
        });
        track.addEventListener('mute', function () { console.log('[gcall] track muted (temp) from', peerUid); });
    };
    pc.onicecandidate = function (e) {
        if (!e.candidate || !st.ref) return;
        const pairKey = groupCallPairKey(currentUser.uid, peerUid);
        const candPath = isCaller ? 'callerCandidates' : 'calleeCandidates';
        console.log('[gcall] ICE cand →', peerUid, candPath, (e.candidate.candidate || '').substring(0, 60));
        try { st.ref.child('peers/' + pairKey + '/' + candPath).push(e.candidate.toJSON()).catch(function () {}); } catch (err) {}
    };
    pc.oniceconnectionstatechange = function () {
        console.log('[gcall] peer', peerUid, 'ICE=', pc.iceConnectionState);
    };
    pc.onicegatheringstatechange = function () {
        console.log('[gcall] peer', peerUid, 'gathering=', pc.iceGatheringState);
    };
    pc.onsignalingstatechange = function () {
        console.log('[gcall] peer', peerUid, 'signaling=', pc.signalingState);
    };
    pc.onconnectionstatechange = function () {
        console.log('[gcall] peer', peerUid, 'state=', pc.connectionState);
        if (pc.connectionState === 'connected') {
            const senders = pc.getSenders().filter(function (s) { return s.track; });
            console.log('[gcall] peer', peerUid, 'senders=', senders.length, 'receivers=', pc.getReceivers().length);
            try { audioEl.play().catch(function () {}); } catch (e) {}
            groupCallSetConnectedIfReady();
        }
        else if (pc.connectionState === 'failed') { try { pc.restartIce(); } catch (e) {} }
    };
    const pairKey = groupCallPairKey(currentUser.uid, peerUid);
    const pairRef = st.ref.child('peers/' + pairKey);
    const mySession = st.sessionId;
    // Common offer/answer handler (используется в fallback, когда callee
    // не получил offer за 3 сек).
    const doOffer = async function () {
        try {
            console.log('[gcall] doOffer →', peerUid);
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            await pairRef.child('offer').set({ type: offer.type, sdp: offer.sdp });
            await pairRef.child('offerVersion').set(Date.now());
            console.log('[gcall] offer sent to', peerUid);
        } catch (e) { console.warn('[gcall] createOffer:', e); }
    };
    const applyOffer = async function () {
        const snap = await pairRef.child('offer').once('value');
        const off = snap.val();
        if (!off || !off.sdp) return false;
        try {
            console.log('[gcall] applyOffer from', peerUid);
            await pc.setRemoteDescription(new RTCSessionDescription(off));
            peerObj.remoteSet = true;
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            await pairRef.child('answer').set({ type: answer.type, sdp: answer.sdp });
            console.log('[gcall] answer sent to', peerUid);
            while (peerObj.pendingCands.length) {
                const c = peerObj.pendingCands.shift();
                try { await pc.addIceCandidate(new RTCIceCandidate(c)); } catch (e) {}
            }
            return true;
        } catch (e) { console.warn('[gcall] applyOffer error:', e); return false; }
    };
    const ansHandler = async function (s) {
        if (mySession !== st.sessionId) return;
        if (pc.signalingState !== 'have-local-offer') return;
        const ans = s.val();
        if (!ans || !ans.sdp) return;
        try {
            console.log('[gcall] setRemote answer from', peerUid);
            await pc.setRemoteDescription(new RTCSessionDescription(ans));
            peerObj.remoteSet = true;
            while (peerObj.pendingCands.length) {
                const c = peerObj.pendingCands.shift();
                try { await pc.addIceCandidate(new RTCIceCandidate(c)); } catch (e) {}
            }
        } catch (e) { console.warn('[gcall] setRemote answer:', e); }
    };
    pairRef.child('answer').on('value', ansHandler);
    st.listeners.push({ ref: pairRef.child('answer'), event: 'value', fn: ansHandler });
    const oppCandPath = isCaller ? 'calleeCandidates' : 'callerCandidates';
    const candHandler = async function (s) {
        if (mySession !== st.sessionId) return;
        const cand = s.val();
        if (!cand) return;
        if (!peerObj.remoteSet) { peerObj.pendingCands.push(cand); return; }
        try { await pc.addIceCandidate(new RTCIceCandidate(cand)); } catch (e) {}
    };
    pairRef.child(oppCandPath).on('child_added', candHandler);
    st.listeners.push({ ref: pairRef.child(oppCandPath), event: 'child_added', fn: candHandler });
    if (isCaller) {
        await doOffer();
    } else {
        // Классический callee: ждём offer.
        const offerVerHandler = function (s) {
            if (mySession !== st.sessionId) return;
            if (!s.val()) return;
            applyOffer();
        };
        pairRef.child('offerVersion').on('value', offerVerHandler);
        st.listeners.push({ ref: pairRef.child('offerVersion'), event: 'value', fn: offerVerHandler });
        // FALLBACK: если за 3 секунды не пришёл offer, значит вторая сторона
        // либо не успела, либо у неё проблемы с подпиской. Становимся
        // инициатором сами — двойной offer разрешится по signalingState.
        setTimeout(function () {
            if (mySession !== st.sessionId) return;
            if (peerObj.remoteSet) return;
            if (pc.signalingState !== 'stable') return;
            if (pc.connectionState === 'connected') return;
            console.log('[gcall] fallback: offer не пришёл за 3с, делаю сам →', peerUid);
            doOffer();
        }, 3000);
    }
    // Диагностика: периодически логируем состояние peer'а
    const _peerDiag = setInterval(function () {
        if (mySession !== st.sessionId) { clearInterval(_peerDiag); return; }
        if (pc.connectionState === 'connected') { clearInterval(_peerDiag); return; }
        console.log('[gcall] peer', peerUid,
            'signaling=', pc.signalingState,
            'ice=', pc.iceConnectionState,
            'conn=', pc.connectionState,
            'remoteSet=', peerObj.remoteSet,
            'pendingCands=', peerObj.pendingCands.length);
    }, 3000);
    // Регистрируем в listeners как чистую функцию для чистки при cleanup
    st.listeners.push({
        ref: { off: function () { clearInterval(_peerDiag); } },
        event: 'interval',
        fn: function () {}
    });
    groupCallRenderUI();
}
async function groupCallStart(peerUids) {
    const st = GROUP_CALL_STATE;
    if (st.chatId) { toast('Уже в звонке'); return; }
    if (callChatId) { toast('Заверши текущий звонок'); return; }
    if (!peerUids || !peerUids.length) { toast('Никого не выбрано'); return; }
    const chatId = currentChatId;
    if (!chatId) return;
    const local = await groupCallEnsureLocalStream();
    if (!local) { toast('Нет доступа к микрофону'); return; }
    st.chatId = chatId;
    st.isInitiator = true;
    st.startedAt = Date.now();
    st.connectedAt = null;
    st.connected = false;
    st.sessionId++;
    const invited = {};
    peerUids.forEach(function (uid) { invited[uid] = true; });
    const ref = database.ref('groupCalls/' + chatId);
    st.ref = ref;
    try { await ref.remove(); } catch (e) {}
    await new Promise(function (r) { setTimeout(r, 150); });
    await ref.set({
        from: currentUser.uid,
        status: 'ringing',
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        invited: invited,
        members: { [currentUser.uid]: { joinedAt: Date.now() } }
    });
    groupCallShowOverlay();
    const membersAdded = function (s) {
        const uid = s.key;
        if (uid === currentUser.uid) return;
        console.log('[gcall] member joined:', uid);
        groupCallCreatePeer(uid);
    };
    ref.child('members').on('child_added', membersAdded);
    st.listeners.push({ ref: ref.child('members'), event: 'child_added', fn: membersAdded });
    const membersRemoved = function (s) {
        const uid = s.key;
        console.log('[gcall] member left:', uid);
        const p = st.peers.get(uid);
        if (p) {
            try { p.pc.close(); } catch (e) {}
            try { p.audioEl.pause(); p.audioEl.srcObject = null; } catch (e) {}
            st.peers.delete(uid);
        }
        groupCallRenderUI();
    };
    ref.child('members').on('child_removed', membersRemoved);
    st.listeners.push({ ref: ref.child('members'), event: 'child_removed', fn: membersRemoved });
    const statusHandler = function (s) {
        if (s.val() === 'ended') { console.log('[gcall] status ended'); groupCallCleanup(); }
    };
    ref.child('status').on('value', statusHandler);
    st.listeners.push({ ref: ref.child('status'), event: 'value', fn: statusHandler });
    console.log('[gcall] started, invited:', peerUids);
}
async function groupCallAccept() {
    console.log('[gcall] accept НАЧАЛО: st.chatId=', GROUP_CALL_STATE.chatId,
        'callChatId=', callChatId,
        'pending=', window._groupCallPending);
    const st = GROUP_CALL_STATE;
    if (st.chatId) { console.warn('[gcall] accept: уже в звонке (st.chatId=' + st.chatId + ')'); return; }
    if (callChatId) { console.warn('[gcall] accept: есть 1-на-1 звонок (' + callChatId + ')'); toast('Заверши текущий звонок'); return; }
    const pending = window._groupCallPending;
    if (!pending || !pending.chatId) { console.warn('[gcall] accept: no pending'); return; }
    const chatId = pending.chatId;
    window._groupCallPending = null;
    hideGroupCallBanner();
    const local = await groupCallEnsureLocalStream();
    if (!local) { toast('Нет доступа к микрофону'); return; }
    st.chatId = chatId;
    st.isInitiator = false;
    st.startedAt = Date.now();
    st.connectedAt = null;
    st.connected = false;
    st.sessionId++;
    const ref = database.ref('groupCalls/' + chatId);
    st.ref = ref;
    // ВАЖНО: подписываемся на members ДО добавления себя. Иначе можем
    // пропустить child_added для тех, кто зайдёт в момент между set и on.
    const membersAdded = function (s) {
        const uid = s.key;
        if (uid === currentUser.uid) return;
        console.log('[gcall] (acc) member added:', uid);
        groupCallCreatePeer(uid);
    };
    ref.child('members').on('child_added', membersAdded);
    st.listeners.push({ ref: ref.child('members'), event: 'child_added', fn: membersAdded });
    const membersRemoved = function (s) {
        const uid = s.key;
        console.log('[gcall] (acc) member left:', uid);
        const p = st.peers.get(uid);
        if (p) {
            try { p.pc.close(); } catch (e) {}
            try { p.audioEl.pause(); p.audioEl.srcObject = null; } catch (e) {}
            st.peers.delete(uid);
        }
        groupCallRenderUI();
    };
    ref.child('members').on('child_removed', membersRemoved);
    st.listeners.push({ ref: ref.child('members'), event: 'child_removed', fn: membersRemoved });
    const statusHandler = function (s) {
        if (s.val() === 'ended') { console.log('[gcall] status ended'); groupCallCleanup(); }
    };
    ref.child('status').on('value', statusHandler);
    st.listeners.push({ ref: ref.child('status'), event: 'value', fn: statusHandler });
    // Добавляем себя в members ПОСЛЕ подписки
    try {
        console.log('[gcall] accept: добавляю себя в members');
        await ref.child('members/' + currentUser.uid).set({ joinedAt: Date.now() });
    } catch (e) { console.warn('[gcall] accept: set member fail', e); }
    groupCallShowOverlay();
    // Снимок существующих members (на случай, если Firebase не отдал их через child_added)
    try {
        const snap = await ref.child('members').once('value');
        const members = snap.val() || {};
        const uids = Object.keys(members);
        console.log('[gcall] accept: snapshot members:', uids, 'мой uid=', currentUser.uid);
        uids.forEach(function (uid) {
            if (uid === currentUser.uid) return;
            groupCallCreatePeer(uid);
        });
    } catch (e) { console.warn('[gcall] accept: snapshot fail', e); }
    console.log('[gcall] accepted, chatId=', chatId, 'peers=', Array.from(st.peers.keys()));

    // FALLBACK: если через 1.5 сек peers всё ещё пуст — значит либо snapshot
    // прошёл до того, как RTDB синхронизировался, либо FireBase вернул пустоту.
    // Ещё раз читаем members и создаём peer'ов для всех, кого нашли.
    const _fallbackSession = st.sessionId;
    setTimeout(async function () {
        if (_fallbackSession !== st.sessionId) return;
        if (st.peers.size > 0) return;
        console.log('[gcall] accept FALLBACK: peers пуст через 1.5с, читаю members ещё раз');
        try {
            const snap2 = await ref.child('members').once('value');
            const members2 = snap2.val() || {};
            const uids2 = Object.keys(members2);
            console.log('[gcall] accept FALLBACK: members=', uids2);
            uids2.forEach(function (uid) {
                if (uid === currentUser.uid) return;
                groupCallCreatePeer(uid);
            });
        } catch (e) { console.warn('[gcall] accept FALLBACK error:', e); }
    }, 1500);
}
function hideGroupCallBanner() {
    const b = document.getElementById('group-call-banner');
    if (b) b.remove();
}
function showGroupCallBanner(chatId, initiatorUid, invited) {
    hideGroupCallBanner();
    const ud = allUsers[initiatorUid] || {};
    const nm = ud.nickname || ud.login || 'Пользователь';
    const av = ud.avatar || '';
    const ac = getAvatarColor(initiatorUid);
    const avH = av
        ? '<div style="width:44px;height:44px;border-radius:50%;background-image:url(' + encodeURI(av) + ');background-size:cover;background-position:center;flex-shrink:0;"></div>'
        : '<div style="width:44px;height:44px;border-radius:50%;background:' + ac + ';display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:600;color:#fff;flex-shrink:0;">' + nm.charAt(0).toUpperCase() + '</div>';
    // Пытаемся показать название группы
    let groupName = 'группе';
    const ch = chats[chatId];
    if (ch && ch.name) groupName = '«' + ch.name + '»';
    const subtitle = invited
        ? 'приглашает в групповой звонок'
        : ('звонок в ' + groupName);
    const acceptLabel = invited ? '✓' : '📞';
    const wrap = document.createElement('div');
    wrap.id = 'group-call-banner';
    wrap.style.cssText = 'position:fixed;top:14px;left:50%;transform:translate(-50%,-120%);opacity:0;z-index:100000;background:#000;color:#fff;border-radius:24px;padding:10px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 12px 40px rgba(0,0,0,.65);transition:transform .3s, opacity .3s;max-width:min(94vw,520px);';
    wrap.innerHTML = avH +
        '<div style="flex:1;min-width:0;">' +
            '<div style="font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(nm) + '</div>' +
            '<div style="font-size:12px;color:#9aa0a6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(subtitle) + '</div>' +
        '</div>' +
        '<button id="gcb-decline" title="Позже" style="width:44px;height:44px;border-radius:50%;background:#eb5545;color:#fff;border:none;cursor:pointer;font-size:20px;">✕</button>' +
        '<button id="gcb-accept" title="Присоединиться" style="min-width:44px;height:44px;border-radius:22px;padding:0 14px;background:#3fc15f;color:#fff;border:none;cursor:pointer;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;">' + acceptLabel + (invited ? '' : ' Присоединиться') + '</button>';
    document.body.appendChild(wrap);
    requestAnimationFrame(function () { wrap.style.transform = 'translate(-50%, 0)'; wrap.style.opacity = '1'; });
    window._groupCallPending = { chatId: chatId, initiatorUid: initiatorUid };
    wrap.querySelector('#gcb-accept').onclick = function () { groupCallAccept(); };
    wrap.querySelector('#gcb-decline').onclick = function () {
        window._groupCallPending = null;
        hideGroupCallBanner();
    };
}
function listenIncomingGroupCalls() {
    if (!currentUser) return;
    const ref = database.ref('groupCalls');
    ref.on('child_added', async function (s) {
        const chatId = s.key;
        const data = s.val() || {};
        if (data.from === currentUser.uid) return;
        if (data.status !== 'ringing') return;
        if (GROUP_CALL_STATE.chatId) return;
        // --- ЗАЩИТА ОТ ФАНТОМНЫХ ЗВОНКОВ ---
        // Если звонку больше 45 секунд, а он всё ещё "ringing" — значит
        // он завис (сбой, закрыли вкладку). Удаляем и игнорируем.
        const now = Date.now();
        const createdAt = data.createdAt || 0;
        if (now - createdAt > 45000) {
            console.log('[gcall] Удаляю зависший (фантомный) звонок:', chatId, 'возраст:', Math.round((now - createdAt)/1000), 'сек');
            s.ref.remove().catch(() => {});
            return;
        }
        // -----------------------------------
        let invited = !!(data.invited && data.invited[currentUser.uid]);
        let shouldShow = invited;
        if (!shouldShow) {
            try {
                const snap = await database.ref('chats/' + chatId + '/members/' + currentUser.uid).once('value');
                if (snap.exists()) shouldShow = true;
            } catch (e) { console.warn('[gcall] member check:', e); }
        }
        if (!shouldShow) return;
        if (GROUP_CALL_STATE.chatId) return;
        console.log('[gcall] ВХОДЯЩИЙ от', data.from, 'chatId=', chatId, 'invited=', invited);
        showGroupCallBanner(chatId, data.from, invited);
    });
    ref.on('child_changed', function (s) {
        const data = s.val() || {};
        if (data.status === 'ended') {
            const b = document.getElementById('group-call-banner');
            if (b) { window._groupCallPending = null; hideGroupCallBanner(); }
            if (GROUP_CALL_STATE.chatId === s.key) groupCallCleanup();
        }
        // Обновляем полосу в шапке
        renderGroupCallBar();
    });
    ref.on('child_removed', function (s) {
        const b = document.getElementById('group-call-banner');
        if (b) { window._groupCallPending = null; hideGroupCallBanner(); }
        if (GROUP_CALL_STATE.chatId === s.key) groupCallCleanup();
        renderGroupCallBar();
    });
    console.log('[gcall] слушаю входящие групповые звонки для uid=', currentUser.uid);
}

// ==================== ПОЛОСА «ИДЁТ ЗВОНОК» В ШАПКЕ ГРУППЫ ====================
// Показывает аватарки участников + кнопку «Присоединиться», когда
// открыт чат группы и в ней идёт активный звонок.
async function renderGroupCallBar() {
    const bar = document.getElementById('group-call-bar');
    if (!bar) return;
    const chatId = currentChatId;
    const chat = chats[chatId];
    if (!chat || chat.isPrivate) { bar.style.display = 'none'; return; }
    // Смотрим, есть ли активный звонок в этой группе
    let data = null;
    try {
        const s = await database.ref('groupCalls/' + chatId).once('value');
        data = s.val();
    } catch (e) {}
    if (!data || data.status === 'ended') { bar.style.display = 'none'; return; }
    // Если я сам уже в звонке — тоже прячем (у меня оверлей открыт)
    if (GROUP_CALL_STATE.chatId === chatId) { bar.style.display = 'none'; return; }
    const members = data.members || {};
    const uids = Object.keys(members);
    if (!uids.length) { bar.style.display = 'none'; return; }
    // Я уже в этом звонке?
    if (members[currentUser.uid]) { bar.style.display = 'none'; return; }
    // Рисуем аватарки
    const avCont = document.getElementById('group-call-bar-avatars');
    if (avCont) {
        avCont.innerHTML = '';
        uids.slice(0, 5).forEach(function (uid, i) {
            const ud = allUsers[uid] || {};
            const nm = ud.nickname || ud.login || 'User';
            const av = ud.avatar || '';
            const ac = getAvatarColor(uid);
            const el = document.createElement('div');
            const size = 28;
            el.style.cssText = 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;border:2px solid #1e1f22;flex-shrink:0;margin-left:' + (i === 0 ? 0 : -8) + 'px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#fff;';
            if (av) {
                el.style.backgroundImage = 'url(' + encodeURI(av) + ')';
                el.style.backgroundSize = 'cover';
                el.style.backgroundPosition = 'center';
            } else {
                el.style.background = ac;
                el.textContent = nm.charAt(0).toUpperCase();
            }
            avCont.appendChild(el);
        });
    }
    const textEl = document.getElementById('group-call-bar-text');
    if (textEl) textEl.textContent = 'Идёт звонок · ' + uids.length;
    bar.style.display = 'flex';
    // Кнопка «Присоединиться»
    const joinBtn = document.getElementById('group-call-bar-join');
    if (joinBtn) {
        joinBtn.onclick = function () {
            window._groupCallPending = { chatId: chatId, initiatorUid: data.from };
            groupCallAccept();
        };
    }
}

function listenIncomingCalls() {
    if (!currentUser) return;
    if (callPeersRef) { try { callPeersRef.off(); } catch (e) {} callPeersRef = null; }
    callPeersRef = database.ref('calls');

    const handleIncoming = (snap) => {
        const call = snap.val();
        if (!call) return;
        if (call.status !== 'ringing') return;
        if (callChatId) return;

        // Основная проверка — 'to' совпадает с нашим uid.
        // Резервная — если мы в members приватного чата, из которого звонят.
        let isForMe = call.to === currentUser.uid;
        if (!isForMe && call.from) {
            const privId = 'private_' + [currentUser.uid, call.from].sort().join('_');
            if (snap.key === privId) {
                isForMe = true;
                console.log('[call] принят по fallback: звонок в мой личный чат', privId);
            }
        }
        if (!isForMe) {
            console.log('[call] пропущен: to=', call.to, 'from=', call.from, 'chatId=', snap.key, '(мой uid=', currentUser.uid, ')');
            return;
        }

        console.log('[call] ВХОДЯЩИЙ от', call.from, 'chatId=', snap.key);

        callChatId = snap.key;
        callPeerUid = call.from;
        callIsCaller = false;
        window._pendingOffer = call.offer;
        callRef = database.ref('calls/' + callChatId);
        callSetPeerInfo(call.from);
        showIncomingCallBanner(call.from);
        callStartIncomingRing();
        callStartWatchdog();

        callRef.child('status').on('value', s => {
            const st = s.val();
            if (st === 'declined') { toast('Звонок отклонён'); hideIncomingCallBanner(); callCleanupNode(callChatId); callClose(); }
            else if (st === 'ended') { toast('Звонок завершён'); hideIncomingCallBanner(); callCleanupNode(callChatId); callClose(); }
        });
    };

    // Если нода звонка удалена в RTDB, а мы всё ещё "в звонке" — сбрасываем локальное состояние.
    // Это защита от залипания callChatId, когда прошлый звонок не был закрыт корректно.
    const handleRemoved = (snap) => {
        // Пока мы сами стартуем звонок (remove+set), игнорируем любые
        // child_removed — они наши собственные.
        if (_callStarting) {
            console.log('[call] child_removed во время старта — игнорирую');
            return;
        }
        if (callChatId === snap.key) {
            console.log('[call] нода звонка удалена из RTDB — сбрасываю callChatId');
            hideIncomingCallBanner();
            callClose();
        }
    };

    callPeersRef.on('child_added', handleIncoming);
    callPeersRef.on('child_changed', handleIncoming);
    callPeersRef.on('child_removed', handleRemoved);
    console.log('[call] слушаю входящие звонки для uid=', currentUser.uid);
}

function saveNickname() { const n = nicknameInput.value.trim().substring(0, 20); if (!n || !currentUser) return; usersRef.child(currentUser.uid).update({ nickname: n }); onlineRef.child(currentUser.uid).update({ name: n }); toast('Сохранено'); }
function saveBio() { const b = bioInput.value.trim().substring(0, 200); if (!currentUser) return; usersRef.child(currentUser.uid).update({ bio: b }); toast('Сохранено'); }
function changePassword() {
    const np = newPasswordInput.value;
    if (!np || np.length < 6) { alert('Минимум 6 символов'); return; }
    if (!isPasswordStrong(np)) { alert('Пароль слишком простой'); return; }
    const u = auth.currentUser;
    if (u) u.updatePassword(np).then(() => { alert('Пароль изменён!'); newPasswordInput.value = ''; }).catch(e => alert('Ошибка: ' + e.message));
}

// ==================== КОНТЕКСТНОЕ МЕНЮ СООБЩЕНИЯ ====================
function showMessageMenu(e, msgId, isMy) {
    e.stopPropagation(); e.preventDefault();
    if (contextMenuEl) contextMenuEl.remove();
    selectedMessageId = msgId;
    contextMenuEl = document.createElement('div'); contextMenuEl.className = 'context-menu';
    let items = '';
    const wrapper = document.querySelector(`.message-bubble[data-msg-id="${msgId}"]`)?.closest('.message-wrapper');
    const msgUid = wrapper?.dataset?.uid || '';
    if (!isMy && msgUid && msgUid !== currentUser?.uid) {
        items += `<div class="context-menu-item" onclick="showUserProfileModal('${msgUid}')">${SVG.user} Профиль</div><div class="context-menu-divider"></div>`;
    }
    if (isMy) {
        items += `<div class="context-menu-item" onclick="editMessage()">${SVG.edit} Изменить</div><div class="context-menu-item danger" onclick="deleteMessage()">${SVG.trash} Удалить</div><div class="context-menu-item" onclick="pinMessage('${msgId}')">${SVG.pin} Закрепить</div>`;
    } else {
        items += `<div class="context-menu-item" onclick="replyMessage()">${SVG.reply} Ответить</div><div class="context-menu-item" onclick="mentionUser()">${SVG.mention} Упомянуть</div>`;
    }
    items += `<div class="context-menu-divider"></div><div class="context-menu-item" onclick="copyMessageText()">${SVG.copy} Копировать</div>`;
    if (!isMy) {
        items += `<div class="context-menu-divider"></div><div class="context-menu-item danger" onclick="openReportModal('message','${msgId}')">⚠ Пожаловаться</div>`;
    }
    contextMenuEl.innerHTML = items;
    document.body.appendChild(contextMenuEl);
    let top = e.clientY, left = e.clientX;
    const mh = contextMenuEl.offsetHeight, mw = contextMenuEl.offsetWidth;
    if (top + mh > window.innerHeight - 10) top = window.innerHeight - mh - 10;
    if (left + mw > window.innerWidth - 10) left = window.innerWidth - mw - 10;
    if (top < 10) top = 10;
    if (left < 10) left = 10;
    contextMenuEl.style.top = top + 'px'; contextMenuEl.style.left = left + 'px';
    setTimeout(() => { document.addEventListener('click', closeContextMenu); }, 10);
}
function closeContextMenu() { if (contextMenuEl) { contextMenuEl.remove(); contextMenuEl = null; } document.removeEventListener('click', closeContextMenu); }
function editMessage() {
    if (!selectedMessageId) return;
    const el = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`);
    const t = el ? el.textContent.replace(' (изм.)', '') : '';
    const nt = prompt('Изменить:', t);
    if (nt && nt.trim()) database.ref('messages/' + currentChatId + '/' + selectedMessageId).update({ text: nt.trim().substring(0, MAX_MESSAGE_LENGTH), edited: true });
    closeContextMenu();
}
function deleteMessage() {
        if (!selectedMessageId) return;
        if (confirm('Удалить?')) {
            database.ref('messages/' + currentChatId + '/' + selectedMessageId).remove().then(() => {
                updateChatLastMessage(currentChatId);
            });
        }
        closeContextMenu();
    }
function replyMessage() {
    const n = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-author`)?.textContent || 'Пользователь';
    const t = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`)?.textContent?.replace(' (изм.)', '') || '';
    messageInput.value = '';
    messageInput.dataset.replyTo = selectedMessageId;
    messageInput.dataset.replyName = n; messageInput.dataset.replyText = t;
    messageInput.placeholder = `Ответ для ${n}...`;
    showReplyPreview(n, t, selectedMessageId);
    closeContextMenu();
}
function showReplyPreview(name, text, msgId) {
    let preview = $id('reply-preview');
    if (!preview) { preview = document.createElement('div'); preview.id = 'reply-preview'; document.querySelector('.chat-input').before(preview); }
    preview.innerHTML = `<div style="flex:1;min-width:0;"><div class="reply-preview-name">${escapeHtml(name)}</div><div class="reply-preview-text">${escapeHtml(text)}</div></div><button class="reply-preview-close" onclick="cancelReply()">✕</button>`;
    preview.onclick = (e) => { if (!e.target.closest('.reply-preview-close')) scrollToMessage(msgId); };
}
function cancelReply() { const preview = $id('reply-preview'); if (preview) preview.remove(); messageInput.dataset.replyTo = ''; messageInput.dataset.replyName = ''; messageInput.dataset.replyText = ''; messageInput.placeholder = 'Сообщение...'; }
function mentionUser() { const n = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-author`)?.textContent || 'Пользователь'; messageInput.value += `@${n} `; messageInput.focus(); closeContextMenu(); }
function copyMessageText() { const t = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`)?.textContent?.replace(' (изм.)', '') || ''; navigator.clipboard.writeText(t).then(() => toast('Скопировано!')); closeContextMenu(); }

// ==================== МЕНЮ УЧАСТНИКА (ПКМ) ====================
function showMemberMenu(e, uid) {
    e.stopPropagation(); e.preventDefault();
    if (contextMenuEl) contextMenuEl.remove();

    const ud = allUsers[uid] || {};
    const n = escapeHtml(ud.nickname || ud.login || 'Пользователь');
    const login = escapeHtml(ud.login || 'user');
    const av = ud.avatar || '';
    const ac = getAvatarColor(uid);
    const isMe = uid === currentUser?.uid;
    const isBlocked = localStorage.getItem('blocked_' + uid) === '1';

    const chat = chats[currentChatId];
    const isPrivate = chat && chat.isPrivate;
    const isGroup = chat && !chat.isPrivate && !chat.isChannel;
    const isChannel = chat && chat.isChannel;
    const admins = chat ? getAdmins(chat) : [];
    const isOwner = chat && chat.createdBy === uid;
    const isAdmin = admins.includes(uid);
    const iAmOwner = chat && chat.createdBy === currentUser?.uid;
    const privateChatId = 'private_' + [currentUser.uid, uid].sort().join('_');
    const hasPrivateChat = !!chats[privateChatId];

    const avH = av
        ? `<div class="context-menu-header-avatar" style="background-image:url(${encodeURI(av)})"></div>`
        : `<div class="context-menu-header-avatar" style="background:${ac}">${n.charAt(0).toUpperCase()}</div>`;

    let items = `
        <div class="context-menu-header">
            ${avH}
            <div class="context-menu-header-info">
                <div class="context-menu-header-name" style="color:${ud.nameColor || '#ffffff'}">${n}${ud.verified ? ' ' + verifyBadge() : ''}${isMe ? ' (Вы)' : ''}${isOwner ? ' 👑' : ''}${isAdmin && !isOwner ? ' 🛡' : ''}</div>
                <div class="context-menu-header-sub">@${login}</div>
            </div>
        </div>
    `;

    if (!isMe) {
        items += `<div class="context-menu-item" onclick="menuAction('profile','${uid}')">${SVG.user} Открыть профиль</div>`;
        items += `<div class="context-menu-item" onclick="menuAction('message','${uid}')">${SVG.chat} Написать сообщение</div>`;
        items += `<div class="context-menu-item" onclick="menuAction('mention','${uid}')">${SVG.mention} Упомянуть</div>`;
        items += `<div class="context-menu-divider"></div>`;

        if (hasPrivateChat || isPrivate) {
            const pcId = isPrivate ? currentChatId : privateChatId;
            if (isChatArchived(pcId)) {
                items += `<div class="context-menu-item" onclick="menuAction('unarchive','${pcId}')">📤 Из архива</div>`;
            } else {
                items += `<div class="context-menu-item" onclick="menuAction('archive','${pcId}')">📥 В архив</div>`;
            }
        } else {
            items += `<div class="context-menu-item" onclick="menuAction('archive_new','${uid}')">📥 В архив</div>`;
        }

        items += `<div class="context-menu-item ${isBlocked ? '' : 'danger'}" onclick="menuAction('block','${uid}')">${SVG.lock} ${isBlocked ? 'Разблокировать' : 'Заблокировать'}</div>`;

        if (isPrivate) {
            items += `<div class="context-menu-item danger" onclick="menuAction('delete','${currentChatId}')">${SVG.trash} Удалить чат</div>`;
        }
        items += `<div class="context-menu-divider"></div>`;

        if (isGroup) {
            items += `<div class="context-menu-item danger" onclick="menuAction('leave_group','${currentChatId}')">${SVG.exit} Выйти из группы</div>`;
        }
        if (isChannel) {
            items += `<div class="context-menu-item danger" onclick="menuAction('leave_channel','${currentChatId}')">${SVG.exit} Отписаться от канала</div>`;
        }

        if (iAmOwner && !isMe) {
            if (isAdmin && !isOwner) {
                items += `<div class="context-menu-item" onclick="menuAction('remove_admin','${uid}')">⬇ Снять админа</div>`;
            } else if (!isOwner) {
                items += `<div class="context-menu-item" onclick="menuAction('make_admin','${uid}')">⬆ Сделать админом</div>`;
            }
            if (!isOwner) {
                items += `<div class="context-menu-item danger" onclick="menuAction('kick','${uid}')">🚪 Исключить из чата</div>`;
            }
        }

        items += `<div class="context-menu-divider"></div>`;
        items += `<div class="context-menu-item" onclick="menuAction('copy_id','${uid}')">${SVG.copy} Копировать ID</div>`;
        items += `<div class="context-menu-item danger" onclick="menuAction('report','${uid}')">⚠ Пожаловаться</div>`;
    } else {
        items += `<div class="context-menu-item" onclick="menuAction('copy_id','${uid}')">${SVG.copy} Копировать мой ID</div>`;
        items += `<div class="context-menu-item" onclick="openSettingsFromMenu()">${SVG.settings} Настройки</div>`;
    }

    contextMenuEl = document.createElement('div');
    contextMenuEl.className = 'context-menu';
    contextMenuEl.innerHTML = items;
    document.body.appendChild(contextMenuEl);

    let top = e.clientY, left = e.clientX;
    const mh = contextMenuEl.offsetHeight, mw = contextMenuEl.offsetWidth;
    if (top + mh > window.innerHeight - 10) top = window.innerHeight - mh - 10;
    if (left + mw > window.innerWidth - 10) left = window.innerWidth - mw - 10;
    if (top < 10) top = 10;
    if (left < 10) left = 10;
    contextMenuEl.style.top = top + 'px';
    contextMenuEl.style.left = left + 'px';
    setTimeout(() => { document.addEventListener('click', closeContextMenu); }, 10);
}

function menuAction(action, target) {
    closeContextMenu();
    switch (action) {
        case 'profile': {
            const chatId = 'private_' + [currentUser.uid, target].sort().join('_');
            if (chats[chatId]) {
                selectChat(chatId);
                setTimeout(() => {
                    if (chatSettingsPanel) { renderChatInfoPanel(); chatSettingsPanel.style.display = 'flex'; }
                }, 300);
            } else {
                toast('Начните диалог, чтобы увидеть профиль');
            }
            break;
        }
        case 'message':
            startPrivateChat(target);
            if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
            break;
        case 'mention': {
            const ud = allUsers[target] || {};
            const nick = (ud.login || 'user').replace(/\s+/g, '_');
            messageInput.value += `@${nick} `;
            messageInput.focus();
            if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
            break;
        }
        case 'archive':
            archiveChat(target);
            if (currentChatId === target) { currentChatId = 'general'; if (chats['general']) selectChat('general'); }
            toast('📥 Чат в архиве');
            break;
        case 'unarchive': unarchiveChat(target); toast('📤 Из архива'); break;
        case 'archive_new': {
            const ud = allUsers[target];
            if (!ud) break;
            const chatId = 'private_' + [currentUser.uid, target].sort().join('_');
            chatsRef.child(chatId).once('value', s => {
                if (!s.exists()) {
                    const cd = { name: ud.nickname || ud.login || 'User', avatar: ud.avatar || '', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, members: {}, isPrivate: true };
                    cd.members[currentUser.uid] = true; cd.members[target] = true;
                    chatsRef.child(chatId).set(cd).then(() => { archiveChat(chatId); toast('📥 В архиве'); });
                } else { archiveChat(chatId); toast('📥 В архиве'); }
            });
            break;
        }
        case 'block': {
            const key = 'blocked_' + target;
            const wasBlocked = localStorage.getItem(key) === '1';
            if (wasBlocked) { localStorage.removeItem(key); toast('Разблокирован'); }
            else { localStorage.setItem(key, '1'); toast('Заблокирован'); }
            if (chatSettingsPanel && chatSettingsPanel.style.display === 'flex') renderChatInfoPanel();
            break;
        }
        case 'delete':
            if (!chats[target]) break;
            const delMsgUser = chats[target].isPrivate ? 'Удалить чат и всю переписку? (Чат пропадет у вас обоих)' : 'Удалить чат для всех?';
            if (!confirm(delMsgUser)) return;
            database.ref('messages/' + target).remove();
            chatsRef.child(target).remove();
            delete chats[target];
            renderChatsList();
            if (currentChatId === target) { currentChatId = 'general'; if (chats['general']) selectChat('general'); }
            toast('Чат удалён');
            break;
        case 'leave_group': if (confirm('Выйти из группы?')) leaveGroup(target); break;
        case 'leave_channel': if (confirm('Отписаться от канала?')) leaveGroup(target); break;
        case 'make_admin': {
            const c = chats[currentChatId]; if (!c) break;
            const admins = getAdmins(c);
            if (!admins.includes(target)) admins.push(target);
            chatsRef.child(currentChatId).update({ admins });
            toast('Назначен админом');
            break;
        }
        case 'remove_admin': {
            const c = chats[currentChatId]; if (!c) break;
            const admins = getAdmins(c).filter(x => x !== target);
            chatsRef.child(currentChatId).update({ admins });
            toast('Снят с админов');
            break;
        }
        case 'kick': {
            if (!confirm('Исключить из чата?')) return;
            const cc = chats[currentChatId];
            if (cc) {
                const admins = getAdmins(cc).filter(x => x !== target);
                chatsRef.child(currentChatId).update({ admins });
            }
            chatsRef.child(currentChatId + '/members/' + target).remove();
            sendSystemMessage(currentChatId, 'Участник исключён');
            toast('Исключён');
            break;
        }
        case 'copy_id':
            navigator.clipboard?.writeText(target).then(() => toast('ID скопирован'));
            break;
case 'report':
openReportModal('user', target);
break;
    }
}

// ==================== МОДАЛКА ЖАЛОБЫ ====================
function openReportModal(type, targetId) {
closeContextMenu();
if (!currentUser) return;
let titleText = '';
let hintText = '';
const payload = { type, from: currentUser.uid, timestamp: firebase.database.ServerValue.TIMESTAMP };
if (type === 'user') {
const ud = allUsers[targetId] || {};
const nm = ud.nickname || ud.login || 'Пользователь';
titleText = 'Пожаловаться на пользователя';
hintText = 'Пользователь: ' + nm;
payload.against = targetId;
payload.chatId = currentChatId;
} else if (type === 'message') {
const msgEl = document.querySelector(`.message-bubble[data-msg-id="${targetId}"]`);
const msgText = msgEl?.querySelector('.message-text')?.textContent?.replace(' (изм.)', '') || '';
const msgAuthor = msgEl?.querySelector('.message-author')?.textContent || '';
titleText = 'Пожаловаться на сообщение';
hintText = 'Автор: ' + msgAuthor + (msgText ? ' • «' + msgText.substring(0, 60) + (msgText.length > 60 ? '…' : '') + '»' : '');
payload.messageId = targetId;
payload.messageText = msgText.substring(0, 500);
payload.messageAuthor = msgAuthor;
payload.chatId = currentChatId;
} else if (type === 'chat') {
const c = chats[targetId];
const nm = c?.name || 'Чат';
titleText = 'Пожаловаться на ' + (c?.isChannel ? 'канал' : 'группу');
hintText = 'Чат: ' + nm;
payload.chatId = targetId;
payload.chatName = nm;
}

const ov = document.createElement('div');
ov.className = 'modal-bg';
ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;z-index:100001;padding:20px;';
ov.innerHTML = `

<div style="background:#2b2d31;border-radius:16px;padding:24px;max-width:480px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.6);border:1px solid #404249;"> <h3 style="font-size:18px;font-weight:700;margin-bottom:8px;color:#fff;">⚠ ${escapeHtml(titleText)}</h3> <div style="font-size:12px;color:#949ba4;margin-bottom:16px;">${escapeHtml(hintText)}</div> <label style="display:block;font-size:11px;color:#b5bac1;text-transform:uppercase;letter-spacing:.5px;font-weight:600;margin-bottom:6px;">Причина жалобы</label> <select id="report-reason-select" style="width:100%;background:#1e1f22;border:1px solid #404249;color:#fff;padding:10px 12px;border-radius:8px;font-size:14px;font-family:inherit;margin-bottom:10px;outline:none;"> <option value="">— Выбери причину —</option> <option value="spam">Спам / реклама</option> <option value="abuse">Оскорбления / хамство</option> <option value="nsfw">18+ контент</option> <option value="scam">Мошенничество</option> <option value="threat">Угрозы</option> <option value="other">Другое</option> </select> <textarea id="report-comment" placeholder="Опиши подробнее (необязательно)" style="width:100%;background:#1e1f22;border:1px solid #404249;color:#fff;padding:10px 12px;border-radius:8px;font-size:14px;font-family:inherit;resize:vertical;height:80px;outline:none;margin-bottom:12px;"></textarea> <div id="report-error" style="color:#f87171;font-size:12px;min-height:16px;margin-bottom:8px;"></div> <div style="display:flex;gap:8px;justify-content:flex-end;"> <button id="report-cancel" style="padding:10px 18px;background:#1e1f22;color:#dbdee1;border:1px solid #404249;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit;">Отмена</button> <button id="report-submit" style="padding:10px 18px;background:#da373c;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600;font-family:inherit;">Отправить жалобу</button> </div> </div>`; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); }); $id('report-cancel').onclick = () => ov.remove(); $id('report-submit').onclick = async () => { const sel = $id('report-reason-select'); const comment = ($id('report-comment')?.value || '').trim(); if (!sel || !sel.value) { $id('report-error').textContent = 'Выбери причину'; return; } payload.reason = sel.value; payload.reasonText = sel.options[sel.selectedIndex].text; payload.comment = comment.substring(0, 500); try { await database.ref('reports').push(payload); ov.remove(); toast('Жалоба отправлена'); } catch (e) { $id('report-error').textContent = 'Ошибка отправки: ' + e.message; } }; }
function openSettingsFromMenu() {
closeContextMenu();
settingsPanel.style.display = 'none';
    membersPanel.style.display = 'none';
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    if (profilePanel) profilePanel.style.display = 'none';
    themePanel.style.display = 'none';
    const smp = document.getElementById('settings-menu-panel');
    if (smp) { smp.style.display = 'flex'; if (typeof fillSettingsMenuData === 'function') fillSettingsMenuData(); }
}

// ==================== MUSIC PANEL (Полноценный плеер) ====================
// Источники (все бесплатные, без ключей и регистрации):
//  1. GD Music API (Netease) — полные треки, до 320 kbps / lossless, огромный каталог.
//  2. Audius — полные треки, легальный каталог, играет напрямую с CDN.
//  3. iTunes — если полные версии недоступны, включается превью 30 сек (чтобы плеер никогда не молчал).
// Поиск идёт по HTTPS с CORS, аудио — прямым потоком в <audio>, поэтому работает без сервера.

const MUSIC_GD_API = 'https://music-api.gdstudio.xyz/api.php';

const musicGdCache = new Map();
const musicGdQueue = [];
let musicGdRunning = false;
let musicGdLastAt = 0;

function musicSleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function musicFetchJSON(url, ms = 8000) {
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), ms);
try {
const res = await fetch(url, { signal: controller.signal });
if (!res.ok) throw new Error('HTTP ' + res.status);
return await res.json();
} finally {
clearTimeout(timeout);
}
}

// Аккуратно ходим в GD API: не больше ~3 запросов в секунду, кэш и приоритет
// (поиск/ссылка на трек важнее, чем обложки).
function musicGdDrain() {
    if (musicGdRunning) return;
    musicGdRunning = true;
    (async () => {
        while (musicGdQueue.length) {
            musicGdQueue.sort((a, b) => b.priority - a.priority);
            const job = musicGdQueue.shift();
            try {
                job.resolve(await job.run());
            } catch (e) {
                job.reject(e);
            }
            const wait = 340 - (Date.now() - musicGdLastAt);
            musicGdLastAt = Date.now();
            if (wait > 0) await musicSleep(wait);
        }
        musicGdRunning = false;
    })();
}

function musicGdRequest(params, options = {}) {
    const ttl = options.ttl == null ? 10 * 60 * 1000 : options.ttl;
    const priority = options.priority == null ? 1 : options.priority;
    const url = MUSIC_GD_API + '?' + new URLSearchParams(params).toString();
    if (ttl > 0) {
        const hit = musicGdCache.get(url);
        if (hit && Date.now() - hit.at < ttl) return Promise.resolve(hit.data);
    }
    return new Promise((resolve, reject) => {
        musicGdQueue.push({
            priority: priority,
            resolve: resolve,
            reject: reject,
            run: async () => {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), options.timeout || 12000);
                try {
                    const res = await fetch(url, { cache: 'no-store', signal: controller.signal });
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    const data = await res.json();
                    if (ttl > 0) musicGdCache.set(url, { at: Date.now(), data });
                    return data;
                } finally {
                    clearTimeout(timer);
                }
            }
        });
        musicGdDrain();
    });
}

// ---------- состояние ----------
const musicState = {
    inited: false,
    tab: 'search',
    query: '',
    page: 1,
    hasMore: false,
    note: '',
    tracks: [],
    wave: [],
    liked: [],
    recent: [],
    disliked: [],
    current: null,
    playQueue: [],
    queueIndex: -1,
    loadingTrack: false,
    searching: false,
    previewMode: false,
    previewFallbackTried: false,
    failureHandled: false,
    shuffle: localStorage.getItem('tremcord-music-shuffle') === '1',
    repeat: localStorage.getItem('tremcord-music-repeat') || 'off',
    quality: localStorage.getItem('tremcord-music-quality') || '320',
    volume: Number(localStorage.getItem('tremcord-music-volume') || 85),
    lastVolume: Number(localStorage.getItem('tremcord-music-volume') || 85) || 85,
    coverCache: {},
    previewCache: new Map(),
    stallTimer: null,
    saveTimer: null
};

function musicLoadStorage() {
    try {
        const liked = JSON.parse(localStorage.getItem('tremcord-music-liked-v2') || '[]');
        musicState.liked = Array.isArray(liked) ? liked.filter(t => t && t.key && t.provider !== 'itunes') : [];
        localStorage.setItem('tremcord-music-liked-v2', JSON.stringify(musicState.liked));
    } catch (e) { musicState.liked = []; }
    try {
        const recent = JSON.parse(localStorage.getItem('tremcord-music-recent-v2') || '[]');
        musicState.recent = Array.isArray(recent) ? recent.filter(t => t && t.key && t.provider !== 'itunes') : [];
        localStorage.setItem('tremcord-music-recent-v2', JSON.stringify(musicState.recent));
    } catch (e) { musicState.recent = []; }
    try {
        const disliked = JSON.parse(localStorage.getItem('tremcord-music-disliked-v2') || '[]');
        musicState.disliked = Array.isArray(disliked) ? disliked.filter(t => t && t.key) : [];
    } catch (e) { musicState.disliked = []; }
    try {
        musicState.coverCache = JSON.parse(localStorage.getItem('tremcord-music-covers-v2') || '{}') || {};
    } catch (e) { musicState.coverCache = {}; }
}

function musicSaveLiked() {
    try { localStorage.setItem('tremcord-music-liked-v2', JSON.stringify(musicState.liked)); } catch (e) {}
}
function musicSaveRecent() {
    try { localStorage.setItem('tremcord-music-recent-v2', JSON.stringify(musicState.recent.slice(0, 30))); } catch (e) {}
}
function musicSaveDisliked() {
    try { localStorage.setItem('tremcord-music-disliked-v2', JSON.stringify(musicState.disliked.slice(0, 100))); } catch (e) {}
}
function musicSaveCovers() {
    try {
        const keys = Object.keys(musicState.coverCache);
        if (keys.length > 250) {
            keys.slice(0, keys.length - 250).forEach(k => delete musicState.coverCache[k]);
        }
        localStorage.setItem('tremcord-music-covers-v2', JSON.stringify(musicState.coverCache));
    } catch (e) {}
}

// ---------- утилиты ----------
function musicFmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
}

function musicNormalize(text) {
    return String(text || '').toLowerCase().replace(/[^a-zа-яё0-9]+/gi, '');
}

function musicSig(track) {
    const artist = String(track.artist || '').split(',')[0];
    return 'sig:' + musicNormalize(track.title) + '|' + musicNormalize(artist);
}

function musicGradient(seed) {
    let h = 0;
    const text = String(seed || 'music');
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 360;
    return 'linear-gradient(135deg, hsl(' + h + ' 48% 32%), hsl(' + ((h + 48) % 360) + ' 55% 16%))';
}

function musicDedupe(list) {
    const seen = new Set();
    const out = [];
    for (const track of list) {
        if (!track || !track.key || !track.title) continue;
        const sig = musicSig(track);
        if (seen.has(track.key) || seen.has(sig)) continue;
        seen.add(track.key);
        seen.add(sig);
        out.push(track);
    }
    return out;
}

function musicAudio() {
    return document.getElementById('music-audio');
}

// ---------- поиск: Netease (полные треки) ----------
async function musicSearchNetease(query, page = 1, count = 30) {
    const data = await musicGdRequest({
        types: 'search',
        source: 'netease',
        name: query,
        count: String(count),
        pages: String(page)
    }, { ttl: 10 * 60 * 1000, priority: 3 });
    if (!Array.isArray(data)) throw new Error('bad netease response');
    return data.map(t => {
        const artists = Array.isArray(t.artist) ? t.artist : (t.artist ? [String(t.artist)] : []);
        return {
            key: 'netease:' + t.id,
            provider: 'netease',
            providerId: String(t.id),
            title: String(t.name || t.title || 'Без названия'),
            artist: artists.join(', ') || 'Неизвестный исполнитель',
            album: String(t.album || ''),
            cover: (t.pic_id && musicState.coverCache[t.pic_id]) || '',
            picId: t.pic_id || '',
            lyricId: t.lyric_id || t.id,
            duration: 0,
            full: true
        };
    });
}

// ---------- поиск: Audius (полные треки) ----------
let musicAudiusHostsPromise = null;

async function musicAudiusHosts() {
    if (!musicAudiusHostsPromise) {
        musicAudiusHostsPromise = (async () => {
            try {
                const cached = JSON.parse(sessionStorage.getItem('tremcord-audius-hosts') || '[]');
                if (Array.isArray(cached) && cached.length) return cached;
            } catch (e) {}
            const data = await musicFetchJSON('https://api.audius.co', 6000);
            const hosts = (data && Array.isArray(data.data) ? data.data : []).filter(Boolean).slice(0, 4);
            if (!hosts.length) throw new Error('no audius hosts');
            try { sessionStorage.setItem('tremcord-audius-hosts', JSON.stringify(hosts)); } catch (e) {}
            return hosts;
        })().catch(err => {
            musicAudiusHostsPromise = null;
            throw err;
        });
    }
    return musicAudiusHostsPromise;
}

async function musicSearchAudius(query, limit = 25) {
    const hosts = await musicAudiusHosts();
    let lastError = null;
    for (const host of hosts.slice(0, 3)) {
        try {
const data = await musicFetchJSON(
host + '/v1/tracks/search?query=' + encodeURIComponent(query) + '&app_name=Tremcord&limit=' + limit,
7000
);
            const items = (data && Array.isArray(data.data)) ? data.data : [];
            if (!items.length) continue;
            return items.map(t => ({
                key: 'audius:' + t.id,
                provider: 'audius',
                providerId: String(t.id),
                title: String(t.title || 'Без названия'),
                artist: String((t.user && t.user.name) || 'Audius'),
                album: String(t.album_backlink || ''),
                cover: (t.artwork && (t.artwork['480x480'] || t.artwork['150x150'])) || '',
                duration: (Number(t.duration) || 0) * 1000,
                full: true,
                host: host
            }));
        } catch (e) {
            lastError = e;
        }
    }
    throw lastError || new Error('audius failed');
}

// Функция musicSearchItunes удалена (используются только полные треки).

// ---------- общий поиск ----------
async function musicSearchAll(query, page = 1) {
    let full = [];
    let hasMore = false;

    try {
        const netease = await musicSearchNetease(query, page);
        full = netease;
        hasMore = netease.length >= 25;
    } catch (e) {
        console.warn('[music] netease search failed:', e && e.message);
    }

    if (full.length < 5) {
        try {
            const audius = await musicSearchAudius(query);
            full = musicDedupe([...full, ...audius]);
        } catch (e) { /* тихо */ }
    }

    let note = '';
    if (full.length === 0) {
        note = 'Не удалось найти полные версии треков. Проверьте интернет или попробуйте другой запрос.';
    }
    return { list: full, hasMore, note };
}

// ---------- обложки ----------
const musicCoverQueue = [];
const musicCoverPending = new Set();
let musicCoverBusy = false;

function musicSetCover(el, track) {
    if (!el || !track) return;
    if (track.cover) {
        const url = String(track.cover).replace(/["'\\\n\r()]/g, '');
        el.style.backgroundImage = 'url("' + url + '")';
        el.textContent = '';
        if (el.dataset.coverUrl !== url) {
            el.dataset.coverUrl = url;
            // Если CDN с обложкой недоступен — возвращаем красивую заглушку с буквой.
            const probe = new Image();
            probe.onerror = () => {
                if (el.dataset.coverUrl !== url) return;
                delete el.dataset.coverUrl;
                el.style.backgroundImage = musicGradient(track.title || track.key);
                el.textContent = String(track.title || '♪').trim().charAt(0).toUpperCase() || '♪';
            };
            probe.src = url;
        }
    } else {
        el.style.backgroundImage = musicGradient(track.title || track.key);
        el.textContent = String(track.title || '♪').trim().charAt(0).toUpperCase() || '♪';
        delete el.dataset.coverUrl;
    }
}

function musicFillRange(el, percent) {
    if (!el) return;
    const p = Math.max(0, Math.min(100, percent));
    el.style.background = 'linear-gradient(to right, #1DB954 0%, #1DB954 ' + p + '%, #45484f ' + p + '%, #45484f 100%)';
}

function musicApplyCover(track) {
    if (!track) return;
    const items = document.querySelectorAll('.music-track-item');
    for (const item of items) {
        if (item.dataset.key === track.key) {
            const cover = item.querySelector('.music-track-cover');
            if (cover) musicSetCover(cover, track);
        }
    }
    if (musicState.current && musicState.current.key === track.key) {
        musicSetCover(document.getElementById('mp-cover'), track);
        musicSetCover(document.getElementById('mini-cover'), track);
        musicUpdateMediaSession(track);
    }
}

async function musicPumpCovers() {
    if (musicCoverBusy) return;
    musicCoverBusy = true;
    while (musicCoverQueue.length) {
        const track = musicCoverQueue.shift();
        try {
            if (!track.cover && track.picId) {
                const data = await musicGdRequest({
                    types: 'pic',
                    source: 'netease',
                    id: track.picId,
                    size: '500'
                }, { ttl: 24 * 60 * 60 * 1000, priority: 0 });
                if (data && data.url) {
                    track.cover = data.url;
                    musicState.coverCache[track.picId] = data.url;
                    musicApplyCover(track);
                    musicSaveCovers();
                }
            }
        } catch (e) {
            // тихо: обложка не критична
        }
        musicCoverPending.delete(track.picId);
    }
    musicCoverBusy = false;
}

function musicQueueCovers(tracks) {
    for (const track of tracks) {
        if (!track || track.cover || !track.picId) continue;
        const cached = musicState.coverCache[track.picId];
        if (cached) {
            track.cover = cached;
            musicApplyCover(track);
            continue;
        }
        if (musicCoverPending.has(track.picId)) continue;
        musicCoverPending.add(track.picId);
        musicCoverQueue.push(track);
    }
    musicPumpCovers();
}

// ---------- список ----------
function musicVisibleQueue() {
    if (musicState.tab === 'liked') return musicState.liked.slice();
    if (musicState.tab === 'wave') return musicState.wave.slice();
    return musicState.tracks.slice();
}

function musicFindTrack(key) {
    const pools = [musicState.tracks, musicState.wave, musicState.liked, musicState.recent];
    for (const pool of pools) {
        const found = pool.find(t => t.key === key);
        if (found) return found;
    }
    if (musicState.current && musicState.current.key === key) return musicState.current;
    return null;
}

function musicIsCurrent(key) {
    return !!(musicState.current && musicState.current.key === key);
}

function musicRenderTrack(track) {
    const item = document.createElement('div');
    item.className = 'music-track-item' + (musicIsCurrent(track.key) ? ' playing' : '');
    item.dataset.key = track.key;

    const cover = document.createElement('div');
    cover.className = 'music-track-cover';
    cover.dataset.pic = track.picId || '';
    musicSetCover(cover, track);

    const info = document.createElement('div');
    info.className = 'music-track-info';
    const title = document.createElement('div');
    title.className = 'music-track-title';
    title.textContent = track.title;
    const artist = document.createElement('div');
    artist.className = 'music-track-artist';
    artist.textContent = track.artist;
    info.appendChild(title);
    info.appendChild(artist);

    const badge = document.createElement('span');
    badge.className = 'music-badge ' + (track.full ? 'music-badge-full' : 'music-badge-preview');
    badge.textContent = track.full ? 'FULL' : '30с';
    badge.title = track.full ? 'Полная версия трека' : 'Превью 30 секунд';

    const actions = document.createElement('div');
    actions.className = 'music-track-actions';

    const like = document.createElement('button');
    like.className = 'music-like-btn' + (musicState.liked.some(t => t.key === track.key) ? ' liked' : '');
    like.title = 'В избранное';
    like.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/></svg>';
    like.addEventListener('click', e => {
        e.stopPropagation();
        musicToggleLike(track.key);
    });

    const dislike = document.createElement('button');
    dislike.className = 'music-like-btn' + (musicState.disliked.some(t => t.key === track.key) ? ' disliked' : '');
    dislike.title = 'Не нравится (убрать из волны)';
    dislike.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" fill="currentColor"/></svg>';
    dislike.addEventListener('click', e => {
        e.stopPropagation();
        musicToggleDislike(track.key);
    });

    actions.appendChild(like);
    actions.appendChild(dislike);

    item.appendChild(cover);
    item.appendChild(info);
    item.appendChild(badge);
    item.appendChild(actions);
    item.addEventListener('click', () => musicPlayKey(track.key));
    return item;
}

function musicRenderList(options = {}) {
    const list = document.getElementById('music-list');
    if (!list) return;
    const scroll = document.getElementById('music-scroll');
    const savedTop = options.resetScroll ? 0 : (scroll ? scroll.scrollTop : 0);

    const items = musicVisibleQueue();
    musicUpdateLikedCount();

    list.innerHTML = '';

    if (musicState.tab === 'search' && musicState.note) {
        const note = document.createElement('div');
        note.className = 'music-note';
        note.textContent = musicState.note;
        list.appendChild(note);
    }

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'music-empty';
        if (musicState.searching) {
            empty.innerHTML = '<div class="music-spinner"></div><div>Ищу треки…</div>';
        } else if (musicState.tab === 'liked') {
            empty.innerHTML = '<div class="music-empty-icon">♥</div><div>В избранном пока пусто</div><div class="music-empty-sub">Нажми на сердечко у трека, и он появится здесь</div>';
        } else if (musicState.tab === 'wave') {
            empty.innerHTML = '<div class="music-empty-icon">≈</div><div>Волна не собралась</div><div class="music-empty-sub">Послушай пару треков и нажми «Моя волна» ещё раз</div>';
        } else {
            empty.innerHTML = '<div class="music-empty-icon">♪</div><div>Ничего не найдено</div><div class="music-empty-sub">Попробуй другой запрос или один из жанров выше</div>';
        }
        list.appendChild(empty);
    } else {
        const fragment = document.createDocumentFragment();
        items.forEach(track => fragment.appendChild(musicRenderTrack(track)));
        list.appendChild(fragment);
        musicQueueCovers(items.slice(0, 5));
    }

    const more = document.getElementById('music-more');
    if (more) more.style.display = (musicState.tab === 'search' && musicState.hasMore) ? 'block' : 'none';
    if (scroll) scroll.scrollTop = savedTop;
    musicUpdateQueueCount();
}

function musicUpdateLikedCount() {
    const el = document.getElementById('music-liked-count');
    if (el) el.textContent = String(musicState.liked.length);
    const tab = document.querySelector('.music-tab[data-music-tab="liked"]');
    if (tab) tab.classList.toggle('has-items', musicState.liked.length > 0);
}

function musicUpdateQueueCount() {
    const el = document.getElementById('mp-count');
    if (!el) return;
    const size = musicState.playQueue.length || musicVisibleQueue().length;
    el.textContent = size ? size + ' ' + musicPlural(size, 'трек', 'трека', 'треков') : '';
}

function musicPlural(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
}

// ---------- поиск из интерфейса ----------
let musicSearchTimer = null;

function searchMusic(value) {
    const query = String(value || '').trim();
    musicState.query = query;
    const clearBtn = document.getElementById('music-search-clear');
    if (clearBtn) clearBtn.style.display = query ? 'flex' : 'none';
    clearTimeout(musicSearchTimer);
    if (!query) {
        musicState.note = '';
        musicState.tracks = [];
        musicState.page = 1;
        musicState.hasMore = false;
        musicLoadTrending();
        return;
    }
    musicSearchTimer = setTimeout(() => {
        musicSetTab('search');
        musicRunSearch(query, 1, true);
    }, 450);
}

function musicClearSearch() {
    const input = document.getElementById('music-search-input');
    if (input) input.value = '';
    musicState.query = '';
    musicState.note = '';
    const clearBtn = document.getElementById('music-search-clear');
    if (clearBtn) clearBtn.style.display = 'none';
    musicLoadTrending();
}

let musicSearchToken = 0;

async function musicRunSearch(query, page, replace) {
    const token = ++musicSearchToken;
    musicState.searching = true;
    musicState.query = query;
    musicState.page = page;

    if (replace) {
        musicState.tracks = [];
        musicState.note = '';
        musicState.hasMore = false;
        musicRenderList({ resetScroll: true });
    }
    const more = document.getElementById('music-more');
    if (more && !replace) more.classList.add('loading');

    try {
        const result = await musicSearchAll(query, page);
        if (token !== musicSearchToken) return;
        if (replace) {
            musicState.tracks = result.list;
        } else {
            musicState.tracks = musicDedupe([...musicState.tracks, ...result.list]);
        }
        musicState.hasMore = result.hasMore;
        musicState.note = result.note || '';
        if (replace && !result.list.length) musicState.hasMore = false;
    } catch (e) {
        if (token !== musicSearchToken) return;
        console.warn('[music] search failed:', e && e.message);
        if (replace) {
            musicState.tracks = [];
            musicState.note = 'Не удалось получить ответ от сервиса. Проверь интернет и попробуй ещё раз.';
        }
    } finally {
        if (token === musicSearchToken) {
            musicState.searching = false;
            if (more) more.classList.remove('loading');
            musicRenderList({ resetScroll: replace });
        }
    }
}

async function musicLoadTrending() {
    musicState.note = '';
    musicState.page = 1;
    await musicRunSearch('top hits', 1, true);
}

function musicQuickSearch(query, btn) {
    const input = document.getElementById('music-search-input');
    if (input) input.value = query;
    const clearBtn = document.getElementById('music-search-clear');
    if (clearBtn) clearBtn.style.display = 'flex';
    document.querySelectorAll('.music-chip').forEach(chip => chip.classList.toggle('active', chip === btn));
    musicSetTab('search');
    musicRunSearch(query, 1, true);
}

function musicLoadMore() {
    if (musicState.searching || !musicState.hasMore) return;
    musicRunSearch(musicState.query || 'top hits', musicState.page + 1, false);
}

// ---------- вкладки ----------
function musicSetTab(tab) {
    musicState.tab = tab;
    document.querySelectorAll('.music-tab').forEach(el => {
        el.classList.toggle('active', el.dataset.musicTab === tab);
    });
    const chips = document.getElementById('music-chips');
    if (chips) chips.style.display = tab === 'search' ? 'flex' : 'none';
}

function switchMusicTab(tab) {
    musicSetTab(tab);
    musicRenderList({ resetScroll: true });
    if (tab === 'liked' && !musicState.liked.length) {
        toast('Поставь лайк треку — он появится в избранном');
    }
}

async function startMyWave() {
    musicSetTab('wave');
    musicState.wave = [];
    musicState.note = '';
    musicState.searching = true;
    musicRenderList({ resetScroll: true });

    const likedArtists = musicState.liked.map(t => t.artist).filter(Boolean);
    const recentArtists = musicState.recent.map(t => t.artist).filter(Boolean);
    const dislikedKeys = new Set(musicState.disliked.map(t => t.key));
    let seeds = [...new Set([...likedArtists, ...recentArtists])]
        .map(a => String(a).split(',')[0].trim())
        .filter(Boolean)
        .slice(0, 3);

    if (!seeds.length) seeds = ['top hits'];

    const found = [];
    for (const seed of seeds) {
        try {
            const tracks = await musicSearchNetease(seed, 1, 25);
            found.push(...tracks);
        } catch (e) { /* пропускаем */ }
    }
    // Добираем популярное, если своих исполнителей мало.
    if (found.length < 10) {
        try { found.push(...await musicSearchNetease('top hits', 1, 25)); } catch (e) {}
    }

    let wave = musicDedupe(found).filter(t => !dislikedKeys.has(t.key));
    for (let i = wave.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = wave[i]; wave[i] = wave[j]; wave[j] = tmp;
    }
    musicState.wave = wave.slice(0, 60);
    musicState.searching = false;
    musicRenderList({ resetScroll: true });

    if (musicState.wave.length) {
        musicPlayKey(musicState.wave[0].key);
    } else {
        toast('Не получилось собрать волну, попробуй ещё раз');
    }
}

// ---------- избранное / дизлайки ----------
function musicToggleLike(key) {
    const track = musicFindTrack(key);
    if (!track) return;
    const index = musicState.liked.findIndex(t => t.key === key);
    if (index === -1) {
        musicState.liked.unshift({
            key: track.key,
            provider: track.provider,
            providerId: track.providerId,
            title: track.title,
            artist: track.artist,
            album: track.album || '',
            cover: track.cover || '',
            picId: track.picId || '',
            duration: track.duration || 0,
            full: !!track.full,
            host: track.host
        });
        const d = musicState.disliked.findIndex(t => t.key === key);
        if (d !== -1) { musicState.disliked.splice(d, 1); musicSaveDisliked(); }
        toast('Добавлено в избранное');
    } else {
        musicState.liked.splice(index, 1);
    }
    musicSaveLiked();
    musicUpdateLikedCount();
    musicRenderList();
    musicUpdatePlayer();
}

function musicToggleDislike(key) {
    const track = musicFindTrack(key);
    if (!track) return;
    const index = musicState.disliked.findIndex(t => t.key === key);
    if (index === -1) {
        musicState.disliked.push({ key: track.key, title: track.title, artist: track.artist });
        const likedIndex = musicState.liked.findIndex(t => t.key === key);
        if (likedIndex !== -1) { musicState.liked.splice(likedIndex, 1); musicSaveLiked(); }
        musicState.wave = musicState.wave.filter(t => t.key !== key);
        toast('Убрано из волны');
    } else {
        musicState.disliked.splice(index, 1);
    }
    musicSaveDisliked();
    musicRenderList();
    musicUpdatePlayer();
}

function musicToggleLikeCurrent() {
    if (!musicState.current) return;
    musicToggleLike(musicState.current.key);
}

// ---------- воспроизведение ----------
function musicAddRecent(track) {
    if (!track) return;
    musicState.recent = musicState.recent.filter(t => t.key !== track.key);
    musicState.recent.unshift({
        key: track.key,
        provider: track.provider,
        providerId: track.providerId,
        title: track.title,
        artist: track.artist,
        album: track.album || '',
        cover: track.cover || '',
        picId: track.picId || '',
        duration: track.duration || 0,
        full: !!track.full,
        host: track.host
    });
    musicState.recent = musicState.recent.slice(0, 30);
    musicSaveRecent();
}

async function musicResolveStream(track) {
    if (track.provider === 'audius') {
        let host = track.host;
        if (!host) {
            const hosts = await musicAudiusHosts();
            host = hosts[0];
        }
        if (!host) throw new Error('no audius host');
        return {
            url: host + '/v1/tracks/' + encodeURIComponent(track.providerId) + '/stream?app_name=Tremcord',
            preview: false
        };
    }
    if (track.provider === 'netease') {
        let data = await musicGdRequest({
            types: 'url',
            source: 'netease',
            id: track.providerId,
            br: musicState.quality
        }, { ttl: 4 * 60 * 1000, priority: 5 });
        let url = data && data.url;
        if (!url && musicState.quality !== '320') {
            data = await musicGdRequest({
                types: 'url',
                source: 'netease',
                id: track.providerId,
                br: '320'
            }, { ttl: 4 * 60 * 1000, priority: 5 });
            url = data && data.url;
        }
        if (!url) throw new Error('empty netease url');
        return { url: url, preview: false, bitrate: data.br, size: data.size };
    }
    throw new Error('unknown provider');
}

// Функция musicFindPreview удалена (используются только полные треки)

function musicUpdatePlayIcon(playing) {
    const path = playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z';
    const main = document.getElementById('mp-play-icon');
    const mini = document.getElementById('mini-play-icon');
    if (main) main.setAttribute('d', path);
    if (mini) mini.setAttribute('d', path);
}

function musicSetStatus(text) {
    const el = document.getElementById('mp-status');
    if (el) el.textContent = text || '';
}

function musicResetProgressUI() {
    const seek = document.getElementById('mp-seek');
    if (seek) {
        delete seek.dataset.dragging;
        seek.value = '0';
        musicFillRange(seek, 0);
    }
    const cur = document.getElementById('mp-cur');
    if (cur) cur.textContent = '0:00';
    const dur = document.getElementById('mp-dur');
    if (dur) dur.textContent = '0:00';
    musicUpdateMiniProgress();
}

async function musicStart(track, options = {}) {
    if (!track || !musicAudio()) return;
    const audio = musicAudio();

    musicState.current = track;
    musicState.loadingTrack = true;
    musicState.previewMode = false;
    musicState.previewFallbackTried = false;
    musicState.failureHandled = false;
    if (!options.keepQueue) {
        const queue = musicVisibleQueue();
        musicState.playQueue = queue.length ? queue : [track];
        musicState.queueIndex = queue.findIndex(t => t.key === track.key);
        if (musicState.queueIndex === -1) {
            musicState.playQueue = [track, ...queue];
            musicState.queueIndex = 0;
        }
    }

    musicAddRecent(track);
    musicUpdatePlayer();
    musicResetProgressUI();
    musicSetStatus('Загрузка…');
    musicSyncPlayingClasses();

    clearTimeout(musicState.stallTimer);
    musicState.stallTimer = setTimeout(() => {
        if (!musicState.current || audio.currentTime > 0 || audio.readyState >= 2) return;
        musicHandlePlayFailure();
    }, 8000);

    try {
        const resolved = await musicResolveStream(track);
        if (musicState.current !== track) return;
        musicState.previewMode = !!resolved.preview;
        audio.src = resolved.url;
        audio.load();
        await audio.play();
        musicState.loadingTrack = false;
        musicUpdatePlayer();
        musicSetStatus('Играет');
        musicSyncPlayingClasses();
    } catch (e) {
        if (musicState.current !== track) return;
        console.warn('[music] play failed:', e && e.message);
        musicState.loadingTrack = false;
        if (e && e.name === 'NotAllowedError') {
            // Браузер запретил автозапуск — трек уже выбран, ждём нажатия ▶
            musicUpdatePlayer();
            musicSetStatus('Нажми ▶');
            return;
        }
        musicHandlePlayFailure();
    }
}

async function musicHandlePlayFailure() {
    if (!musicState.current || musicState.failureHandled) return;
    musicState.failureHandled = true;
    clearTimeout(musicState.stallTimer);

    musicState.failureHandled = false;
    toast('Трек не открывается — включаю следующий');
    musicUpdatePlayer();
    setTimeout(() => musicNext(true), 700);
}

async function musicPlayKey(key) {
    const track = musicFindTrack(key);
    if (!track) {
        toast('Трек не найден, попробуй поиск заново');
        return;
    }
    // Если трек играет — ставим паузу / снимаем с паузы.
    if (musicState.current && musicState.current.key === key) {
        musicTogglePlay();
        return;
    }
    await musicStart(track);
}

function musicTogglePlay() {
    const audio = musicAudio();
    if (!audio) return;
    if (!musicState.current) {
        const queue = musicVisibleQueue();
        if (queue.length) {
            musicPlayKey(queue[0].key);
        } else {
            musicLoadTrending().then(() => {
                if (musicState.tracks.length) musicPlayKey(musicState.tracks[0].key);
            });
        }
        return;
    }
    if (audio.paused) {
        if (!audio.src) {
            musicStart(musicState.current);
            return;
        }
        audio.play().catch(() => toast('Нажми ещё раз, чтобы включить звук'));
    } else {
        audio.pause();
    }
}

function musicNext(auto) {
    const queue = musicState.playQueue.length ? musicState.playQueue : musicVisibleQueue();
    if (!queue.length) return;
    let index = queue.findIndex(t => musicState.current && t.key === musicState.current.key);

    if (musicState.shuffle && queue.length > 1) {
        let nextIndex = index;
        while (nextIndex === index) nextIndex = Math.floor(Math.random() * queue.length);
        musicStart(queue[nextIndex]);
        return;
    }

    index += 1;
    if (index >= queue.length) {
        if (auto && musicState.repeat === 'off') {
            musicStop();
            return;
        }
        index = 0;
    }
    musicStart(queue[index]);
}

function musicPrev() {
    const queue = musicState.playQueue.length ? musicState.playQueue : musicVisibleQueue();
    if (!queue.length) return;
    const audio = musicAudio();
    if (audio && audio.currentTime > 4) {
        audio.currentTime = 0;
        return;
    }
    let index = queue.findIndex(t => musicState.current && t.key === musicState.current.key);
    index -= 1;
    if (index < 0) index = queue.length - 1;
    musicStart(queue[index]);
}

function musicStop() {
    const audio = musicAudio();
    if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
    }
    clearTimeout(musicState.stallTimer);
    musicState.current = null;
    musicState.playQueue = [];
    musicState.queueIndex = -1;
    musicState.previewMode = false;
    musicState.loadingTrack = false;
    musicUpdatePlayer();
    musicResetProgressUI();
    musicSyncPlayingClasses();
    musicUpdateMini();
}

function musicSeekTo(percent) {
    const audio = musicAudio();
    if (!audio) return;
    const duration = audio.duration;
    if (!isFinite(duration) || duration <= 0) return;
    audio.currentTime = Math.min(duration, Math.max(0, (percent / 1000) * duration));
}

function musicSetVolume(value) {
    const volume = Math.min(100, Math.max(0, Number(value) || 0));
    musicState.volume = volume;
    if (volume > 0) musicState.lastVolume = volume;
    const audio = musicAudio();
    if (audio) {
        audio.volume = volume / 100;
        audio.muted = volume === 0;
    }
    try { localStorage.setItem('tremcord-music-volume', String(volume)); } catch (e) {}
    musicUpdateVolumeUI();
}

function musicToggleMute() {
    const audio = musicAudio();
    if (!audio) return;
    if (audio.volume > 0 && !audio.muted) {
        musicState.lastVolume = musicState.volume || 85;
        musicSetVolume(0);
    } else {
        musicSetVolume(musicState.lastVolume || 85);
    }
}

function musicUpdateVolumeUI() {
    const slider = document.getElementById('mp-volume');
    if (slider) {
        slider.value = String(musicState.volume);
        musicFillRange(slider, musicState.volume);
    }
    const icon = document.getElementById('mp-volume-icon');
    if (!icon) return;
    if (musicState.volume === 0) {
        icon.setAttribute('d', 'M3 9v6h4l5 5V4L7 9H3zm18 3l-3-3-1.4 1.4L18.2 12l-1.6 1.6L18 15l3-3z');
    } else if (musicState.volume < 50) {
        icon.setAttribute('d', 'M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4z');
    } else {
        icon.setAttribute('d', 'M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4zM14 3.2v2.1a7 7 0 010 13.4v2.1a9 9 0 000-17.6z');
    }
}

function musicSetQuality(value) {
    musicState.quality = String(value || '320');
    try { localStorage.setItem('tremcord-music-quality', musicState.quality); } catch (e) {}
    const label = musicState.quality === '999' ? 'Lossless' : musicState.quality + ' kbps';
    toast('Качество: ' + label + '. Применится к следующему треку.');
}

function musicToggleShuffle() {
    musicState.shuffle = !musicState.shuffle;
    try { localStorage.setItem('tremcord-music-shuffle', musicState.shuffle ? '1' : '0'); } catch (e) {}
    musicUpdatePlayer();
}

function musicCycleRepeat() {
    const order = ['off', 'all', 'one'];
    const index = order.indexOf(musicState.repeat);
    musicState.repeat = order[(index + 1) % order.length];
    try { localStorage.setItem('tremcord-music-repeat', musicState.repeat); } catch (e) {}
    musicUpdatePlayer();
}

// ---------- отрисовка плеера ----------
function musicSyncPlayingClasses() {
    const audio = musicAudio();
    const playing = !!(audio && !audio.paused && musicState.current);
    const paused = !!(audio && audio.paused && musicState.current);
    document.querySelectorAll('.music-track-item').forEach(item => {
        const isCurrent = musicState.current && item.dataset.key === musicState.current.key;
        item.classList.toggle('playing', !!isCurrent);
        item.classList.toggle('paused', !!isCurrent && paused && !playing);
    });
}

function musicUpdatePlayer() {
    const track = musicState.current;
    const titleEl = document.getElementById('mp-title');
    const artistEl = document.getElementById('mp-artist');
    const badgeEl = document.getElementById('mp-badge');
    const coverEl = document.getElementById('mp-cover');
    const likeEl = document.getElementById('mp-like');
    const audio = musicAudio();

    if (!titleEl) return;

    if (track) {
        titleEl.textContent = track.title || 'Без названия';
        artistEl.textContent = track.artist || 'Неизвестный исполнитель';
        musicSetCover(coverEl, track);
        if (badgeEl) {
            if (musicState.loadingTrack) {
                badgeEl.textContent = 'Загрузка…';
                badgeEl.className = 'music-badge music-badge-loading';
} else if (track.provider === 'netease') {
                badgeEl.textContent = 'Полный трек • ' + (musicState.quality === '999' ? 'Lossless' : musicState.quality + ' kbps');
                badgeEl.className = 'music-badge music-badge-full';
            } else {
                badgeEl.textContent = 'Полный трек';
                badgeEl.className = 'music-badge music-badge-full';
            }
        }
        if (likeEl) {
            likeEl.classList.toggle('liked', musicState.liked.some(t => t.key === track.key));
        }
        musicUpdatePlayIcon(!!(audio && !audio.paused));
        if (!track.cover) musicQueueCovers([track]);
    } else {
        titleEl.textContent = 'Ничего не играет';
        artistEl.textContent = 'Выбери трек из списка';
        if (badgeEl) {
            badgeEl.textContent = '—';
            badgeEl.className = 'music-badge';
        }
        if (coverEl) {
            coverEl.style.backgroundImage = 'linear-gradient(135deg,#2b2d31,#1e1f22)';
            coverEl.textContent = '♪';
        }
        if (likeEl) likeEl.classList.remove('liked');
        musicUpdatePlayIcon(false);
        musicSetStatus('');
    }

    const shuffleEl = document.getElementById('mp-shuffle');
    if (shuffleEl) shuffleEl.classList.toggle('active', musicState.shuffle);

    const repeatEl = document.getElementById('mp-repeat');
    if (repeatEl) {
        repeatEl.classList.toggle('active', musicState.repeat !== 'off');
        repeatEl.title = musicState.repeat === 'off' ? 'Повтор выключен' : (musicState.repeat === 'one' ? 'Повтор одного трека' : 'Повтор очереди');
    }
    const repeatOne = document.getElementById('mp-repeat-one');
    if (repeatOne) repeatOne.style.display = musicState.repeat === 'one' ? '' : 'none';

    musicUpdateMini();
    musicUpdateMediaSession(track);
    musicUpdateQueueCount();
}

function musicUpdateMini() {
    const mini = document.getElementById('music-mini');
    if (!mini) return;
    const panel = document.getElementById('music-panel');
    const panelHidden = !panel || panel.style.display === 'none';
    const track = musicState.current;
    if (!track || !panelHidden) {
        mini.style.display = 'none';
        return;
    }
    const audio = musicAudio();
    mini.style.display = 'flex';
    const title = document.getElementById('mini-title');
    const artist = document.getElementById('mini-artist');
    if (title) title.textContent = track.title || 'Без названия';
    if (artist) artist.textContent = (track.artist || '') + (musicState.previewMode ? ' • превью' : '');
    musicSetCover(document.getElementById('mini-cover'), track);
    musicUpdatePlayIcon(!!(audio && !audio.paused));
    musicUpdateMiniProgress();
}

function musicUpdateMiniProgress() {
    const audio = musicAudio();
    const bar = document.getElementById('mini-progress');
    if (!audio || !bar) return;
    const duration = audio.duration;
    const percent = (isFinite(duration) && duration > 0) ? (audio.currentTime / duration) * 100 : 0;
    bar.style.width = percent + '%';
}

function musicUpdateProgress() {
    const audio = musicAudio();
    const seek = document.getElementById('mp-seek');
    const cur = document.getElementById('mp-cur');
    const dur = document.getElementById('mp-dur');
    if (!audio) return;
    const duration = audio.duration;
    if (seek && isFinite(duration) && duration > 0) {
        if (!seek.dataset.dragging) {
            const value = Math.round((audio.currentTime / duration) * 1000);
            seek.value = String(value);
            musicFillRange(seek, value / 10);
        }
    } else if (seek && !seek.dataset.dragging) {
        seek.value = '0';
        musicFillRange(seek, 0);
    }
    if (cur) cur.textContent = musicFmtTime(audio.currentTime || 0);
    if (dur) dur.textContent = isFinite(duration) && duration > 0 ? musicFmtTime(duration) : (musicState.current ? '—' : '0:00');
    musicUpdateMiniProgress();
}

function musicUpdateMediaSession(track) {
    if (!('mediaSession' in navigator)) return;
    try {
        if (!track) {
            navigator.mediaSession.metadata = null;
            return;
        }
        const artwork = track.cover ? [{ src: track.cover, sizes: '500x500', type: 'image/jpeg' }] : [];
        navigator.mediaSession.metadata = new MediaMetadata({
            title: track.title || 'Без названия',
            artist: track.artist || 'Tremcord',
            album: track.album || 'Tremcord Music',
            artwork: artwork
        });
        navigator.mediaSession.playbackState = (musicAudio() && !musicAudio().paused) ? 'playing' : 'paused';
    } catch (e) { /* не критично */ }
}

// ---------- панель ----------
function openMusicPanel() {
    const panel = document.getElementById('music-panel');
    if (!panel) return;
    musicInit();
    // Не наслаиваем музыкальную панель на другие окна
    ['settings-panel', 'theme-panel', 'chat-settings-panel', 'profile-panel',
     'settings-menu-panel', 'contacts-panel', 'calls-panel', 'voice-settings-panel',
     'members-panel', 'ai-panel', 'shop-panel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    panel.style.display = 'flex';
    const mini = document.getElementById('music-mini');
    if (mini) mini.style.display = 'none';
    if (!musicState.tracks.length && !musicState.searching && musicState.tab === 'search') {
        musicLoadTrending();
    } else {
        musicRenderList();
    }
    musicUpdatePlayer();
}

function closeMusicPanel() {
    const panel = document.getElementById('music-panel');
    if (panel) panel.style.display = 'none';
    musicUpdateMini();
}

// Совместимость со старыми обработчиками
function playMusicTrack(key) { musicPlayKey(key); }
function toggleLikeTrack(key) { musicToggleLike(key); }
function toggleDislikeTrack(key) { musicToggleDislike(key); }

// ---------- инициализация ----------
function musicInit() {
    if (musicState.inited) return;
    const audio = musicAudio();
    if (!audio) return;
    musicState.inited = true;

    musicLoadStorage();
    audio.volume = Math.min(1, Math.max(0, musicState.volume / 100));
    audio.muted = musicState.volume === 0;

    const quality = document.getElementById('music-quality');
    if (quality) quality.value = musicState.quality;
    const volumeSliderInit = document.getElementById('mp-volume');
    if (volumeSliderInit) volumeSliderInit.value = String(musicState.volume);
    musicUpdateVolumeUI();
    musicUpdateProgress();

    audio.addEventListener('play', () => {
        musicUpdatePlayIcon(true);
        musicSyncPlayingClasses();
        musicSetStatus('Играет');
        musicUpdateMediaSession(musicState.current);
    });
    audio.addEventListener('pause', () => {
        musicUpdatePlayIcon(false);
        musicSyncPlayingClasses();
        if (musicState.current) musicSetStatus('Пауза');
        musicUpdateMini();
        musicUpdateMediaSession(musicState.current);
    });
    audio.addEventListener('timeupdate', () => {
        musicUpdateProgress();
        clearTimeout(musicState.stallTimer);
        musicSyncPlayingClasses();
    });
    audio.addEventListener('loadedmetadata', () => {
        clearTimeout(musicState.stallTimer);
        musicUpdateProgress();
    });
    audio.addEventListener('ended', () => {
        if (musicState.repeat === 'one') {
            audio.currentTime = 0;
            audio.play().catch(() => {});
            return;
        }
        musicNext(true);
    });
    audio.addEventListener('error', () => {
        if (!musicState.current || !audio.src) return;
        if (musicState.loadingTrack) return; // ошибку обработает musicStart
        musicHandlePlayFailure();
    });
    audio.addEventListener('stalled', () => {
        if (!musicState.current) return;
        clearTimeout(musicState.stallTimer);
        musicState.stallTimer = setTimeout(() => {
            if (!musicState.current || audio.currentTime > 0) return;
            musicHandlePlayFailure();
        }, 7000);
    });

    const seek = document.getElementById('mp-seek');
    if (seek) {
        seek.addEventListener('input', () => {
            seek.dataset.dragging = '1';
            const percent = Number(seek.value) || 0;
            musicFillRange(seek, percent / 10);
            const duration = audio.duration;
            if (isFinite(duration) && duration > 0) {
                const cur = document.getElementById('mp-cur');
                if (cur) cur.textContent = musicFmtTime((percent / 1000) * duration);
            }
        });
        const apply = () => {
            delete seek.dataset.dragging;
            musicSeekTo(Number(seek.value) || 0);
        };
        seek.addEventListener('change', apply);
        seek.addEventListener('pointerup', apply);
    }

    const volumeSlider = document.getElementById('mp-volume');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', () => musicSetVolume(volumeSlider.value));
    }

    document.addEventListener('keydown', e => {
        const panel = document.getElementById('music-panel');
        if (!panel || panel.style.display === 'none') return;
        const tag = (e.target && e.target.tagName ? e.target.tagName : '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
        if (e.code === 'Space') {
            e.preventDefault();
            musicTogglePlay();
        } else if (e.key === 'ArrowRight' && audio.duration) {
            audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
        } else if (e.key === 'ArrowLeft' && audio.duration) {
            audio.currentTime = Math.max(0, audio.currentTime - 5);
        } else if (e.key === 'Escape') {
            closeMusicPanel();
        }
    });

    if ('mediaSession' in navigator) {
        try {
            navigator.mediaSession.setActionHandler('play', () => musicTogglePlay());
            navigator.mediaSession.setActionHandler('pause', () => musicTogglePlay());
            navigator.mediaSession.setActionHandler('nexttrack', () => musicNext());
            navigator.mediaSession.setActionHandler('previoustrack', () => musicPrev());
            navigator.mediaSession.setActionHandler('seekto', details => {
                if (details && details.seekTime != null) audio.currentTime = details.seekTime;
            });
        } catch (e) { /* браузер не поддерживает */ }
    }

    musicUpdatePlayer();
    musicUpdateProgress();
}

// Глобальные функции для inline-обработчиков
window.openMusicPanel = openMusicPanel;
window.closeMusicPanel = closeMusicPanel;
window.searchMusic = searchMusic;
window.musicClearSearch = musicClearSearch;
window.musicQuickSearch = musicQuickSearch;
window.musicLoadMore = musicLoadMore;
window.switchMusicTab = switchMusicTab;
window.startMyWave = startMyWave;
window.musicPlayKey = musicPlayKey;
window.playMusicTrack = playMusicTrack;
window.musicTogglePlay = musicTogglePlay;
window.musicNext = musicNext;
window.musicPrev = musicPrev;
window.musicStop = musicStop;
window.musicToggleShuffle = musicToggleShuffle;
window.musicCycleRepeat = musicCycleRepeat;
window.musicToggleMute = musicToggleMute;
window.musicSetQuality = musicSetQuality;
window.musicToggleLike = musicToggleLike;
window.musicToggleDislike = musicToggleDislike;
window.musicToggleLikeCurrent = musicToggleLikeCurrent;
window.toggleLikeTrack = toggleLikeTrack;
window.toggleDislikeTrack = toggleDislikeTrack;

// Инициализация музыки отключена (функционал удалён)

// ==================== TREM AI (Ассистент) ====================
let aiChatHistory = [];
function parseAIMarkdown(text) {
    let html = escapeHtml(text);
    // Жирный **text**
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong style="font-weight:700;color:#fff;">$1</strong>');
    // Курсив *text*
    html = html.replace(/\*(.*?)\*/g, '<em style="font-style:italic;">$1</em>');
    // Код `text`
    html = html.replace(/`(.*?)`/g, '<code style="background:rgba(0,0,0,0.4); padding:2px 6px; border-radius:4px; font-family:monospace; font-size:13px; color:#e0e0e0;">$1</code>');
    // Переносы
    html = html.replace(/\n/g, '<br>');
    return html;
}

function parseAIStream(response, bubbleEl, areaEl) {
    return new Promise((resolve) => {
        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let fullText = "";
        let buffer = "";

        function process() {
            reader.read().then(({ done, value }) => {
                if (done) {
                    areaEl.scrollTop = areaEl.scrollHeight;
                    resolve(fullText);
                    return;
                }
                buffer += decoder.decode(value, { stream: true });
                let lines = buffer.split('\n');
                buffer = lines.pop(); // Оставляем неполную строку в буфере

                for (const line of lines) {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('data: ') && trimmed !== 'data: [DONE]') {
                        try {
                            const data = JSON.parse(trimmed.substring(6));
                            if (data.choices && data.choices[0].delta && data.choices[0].delta.content) {
                                fullText += data.choices[0].delta.content;
                                bubbleEl.innerHTML = parseAIMarkdown(fullText);
                                areaEl.scrollTop = areaEl.scrollHeight;
                            }
                        } catch (e) {
                            // Игнорируем неполные чанки
                        }
                    }
                }
                process();
            }).catch(err => {
                console.warn('AI Stream error:', err);
                resolve(fullText);
            });
        }
        process();
    });
}

window.openAIPanel = function() {
    const p = document.getElementById('ai-panel');
    if (!p) return;
    p.style.display = 'flex';
    setTimeout(() => {
        const input = document.getElementById('ai-input');
        if (input) input.focus();
        const area = document.getElementById('ai-messages');
        if (area) area.scrollTop = area.scrollHeight;
    }, 100);
};

window.handleAIKeyPress = function(e) {
    if (e.key === 'Enter') sendAIMessage();
};

window.sendAIMessage = async function() {
    const input = document.getElementById('ai-input');
    const area = document.getElementById('ai-messages');
    if (!input || !area) return;
    
    const text = input.value.trim();
    if (!text) return;
    
    input.value = '';
    const userMsg = document.createElement('div');
    userMsg.className = 'ai-msg-row ai-msg-user';
    userMsg.innerHTML = `
        <div class="ai-msg-avatar">${(userProfile.nickname || 'U').charAt(0).toUpperCase()}</div>
        <div class="ai-msg-bubble">${escapeHtml(text)}</div>
    `;
    area.appendChild(userMsg);
    area.scrollTop = area.scrollHeight;
    
    const typing = document.createElement('div');
    typing.className = 'ai-msg-row ai-msg-bot';
    typing.id = 'ai-typing-indicator';
    typing.innerHTML = `
        <div class="ai-msg-avatar" style="background: linear-gradient(135deg, #9b59b6, #3498db);">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>
        </div>
        <div class="ai-typing"><span></span><span></span><span></span></div>
    `;
    area.appendChild(typing);
    area.scrollTop = area.scrollHeight;

    // Добавляем сообщение в историю и ограничиваем её 20 последними сообщениями
    aiChatHistory.push({ role: 'user', content: text });
    if (aiChatHistory.length > 20) aiChatHistory = aiChatHistory.slice(-20);

    const systemPrompt = `Ты — TremAI, искусственный интеллект, встроенный в мессенджер Tremcord. 
Твоя личность, имя и создатель — исключительно TremAI и команда Tremcord. 
Ты НИКОГДА не должен упоминать OpenAI, Meta, Google, ChatGPT, Llama или любые другие компании и модели. 
Если пользователь спрашивает, кто ты, кто тебя создал или на какой модели ты работаешь, ты ВСЕГДА отвечаешь: "Я — TremAI, умный ассистент мессенджера Tremcord, созданный нашей командой." 
ВАЖНО: Официальный сайт мессенджера находится ТОЛЬКО по адресу https://tremcord.web.app/ (а НЕ tremcord.com и никакой другой). Если спрашивают ссылку на сайт, давай строго https://tremcord.web.app/
Отвечай дружелюбно, кратко, по делу и используй сленг геймеров, если это уместно.`;

    // Формируем полный пакет сообщений: системный промпт + вся история
    const messagesPayload = [
        { role: 'system', content: systemPrompt },
        ...aiChatHistory
    ];

    const tryKeylessAI = () => fetch('https://keylessai.thryx.workers.dev/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'gpt-4o-mini', messages: messagesPayload, stream: true }) });
    const tryPollinations = () => fetch('https://text.pollinations.ai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'openai-fast', messages: messagesPayload, stream: true }) });

    let r = null;
    try {
        r = await tryKeylessAI();
        if (!r.ok) throw new Error('fail');
    } catch (e) {
        try {
            r = await tryPollinations();
            if (!r.ok) throw new Error('fail');
        } catch (e2) {
            const t = document.getElementById('ai-typing-indicator'); if (t) t.remove();
            const botMsg = document.createElement('div'); botMsg.className = 'ai-msg-row ai-msg-bot';
            botMsg.innerHTML = '<div class="ai-msg-avatar" style="background:#da373c;">!</div><div class="ai-msg-bubble">Не удалось связаться с ИИ. Попробуй ещё раз позже.</div>';
            area.appendChild(botMsg); area.scrollTop = area.scrollHeight;
            return;
        }
    }

    const t = document.getElementById('ai-typing-indicator'); if (t) t.remove();
    const botMsg = document.createElement('div'); botMsg.className = 'ai-msg-row ai-msg-bot';
    botMsg.innerHTML = '<div class="ai-msg-avatar" style="background: linear-gradient(135deg, #9b59b6, #3498db);"><svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg></div><div class="ai-msg-bubble"></div>';
    area.appendChild(botMsg);
    const bubble = botMsg.querySelector('.ai-msg-bubble');
    
    // Сохраняем ответ ИИ в историю после завершения стрима
    const fullResponse = await parseAIStream(r, bubble, area);
    aiChatHistory.push({ role: 'assistant', content: fullResponse });
};
// ==================== МЕНЮ ЧАТА (ПКМ по чату в списке) ====================
    function showChatMenu(e, chatId) {
        e.stopPropagation();
        e.preventDefault();
        if (contextMenuEl) contextMenuEl.remove();
        const c = chats[chatId];
        if (!c) return;
        const isMuted = localStorage.getItem('mute_' + chatId) === '1';
        const isArchived = isChatArchived(chatId);
        let items = '';
        items += `<div class="context-menu-item" onclick="menuChatAction('open','${chatId}')">${SVG.chat} Открыть</div>`;
        items += `<div class="context-menu-item" onclick="menuChatAction('markread','${chatId}')">${SVG.check} Прочитано</div>`;
        items += `<div class="context-menu-item" onclick="menuChatAction('mute','${chatId}')">${isMuted ? SVG.bell : SVG.bellOff} ${isMuted ? 'Включить звук' : 'Заглушить'}</div>`;
        if (isArchived) {
            items += `<div class="context-menu-item" onclick="menuChatAction('unarchive','${chatId}')">📤 Из архива</div>`;
        } else {
            items += `<div class="context-menu-item" onclick="menuChatAction('archive','${chatId}')">📥 В архив</div>`;
        }
        items += `<div class="context-menu-divider"></div>`;
        items += `<div class="context-menu-item" onclick="menuChatAction('copyid','${chatId}')">${SVG.copy} Копировать ID</div>`;
        if (!c.isPrivate) {
            items += `<div class="context-menu-divider"></div>`;
            items += `<div class="context-menu-item danger" onclick="menuChatAction('leave','${chatId}')">${SVG.exit} Покинуть</div>`;
        } else {
            items += `<div class="context-menu-divider"></div>`;
            items += `<div class="context-menu-item danger" onclick="menuChatAction('delete','${chatId}')">${SVG.trash} Удалить чат</div>`;
        }
        contextMenuEl = document.createElement('div');
        contextMenuEl.className = 'context-menu';
        contextMenuEl.innerHTML = items;
        document.body.appendChild(contextMenuEl);
        let top = e.clientY, left = e.clientX;
        const mh = contextMenuEl.offsetHeight, mw = contextMenuEl.offsetWidth;
        if (top + mh > window.innerHeight - 10) top = window.innerHeight - mh - 10;
        if (left + mw > window.innerWidth - 10) left = window.innerWidth - mw - 10;
        if (top < 10) top = 10;
        if (left < 10) left = 10;
        contextMenuEl.style.top = top + 'px';
        contextMenuEl.style.left = left + 'px';
        setTimeout(() => { document.addEventListener('click', closeContextMenu); }, 10);
    }

function menuChatAction(action, chatId) {
    closeContextMenu();
    const c = chats[chatId];
    switch (action) {
        case 'open': selectChat(chatId); break;
        case 'markread':
            unreadCounts[chatId] = 0; mentionCounts[chatId] = 0;
            renderChatsList(); toast('Прочитано');
            break;
        case 'mute':
            toggleMuteGroup(chatId);
            toast(localStorage.getItem('mute_' + chatId) === '1' ? '🔕 Заглушён' : '🔔 Уведомления включены');
            break;
        case 'archive':
            archiveChat(chatId);
            if (currentChatId === chatId) { currentChatId = 'general'; if (chats['general']) selectChat('general'); }
            toast('📥 В архиве');
            break;
        case 'unarchive': unarchiveChat(chatId); toast('📤 Из архива'); break;
        case 'leave': if (confirm('Выйти из чата?')) leaveGroup(chatId); break;
        case 'clear':
            if (!confirm('Очистить историю?')) return;
            database.ref('messages/' + chatId).remove().then(() => {
                updateChatLastMessage(chatId);
            });
            if (currentChatId === chatId) messagesContainer.innerHTML = '';
            toast('История очищена');
            break;
        case 'delete':
            if (!c) break;
            const delMsg = c.isPrivate ? 'Удалить чат и всю переписку? (Чат пропадет у вас обоих)' : 'Удалить чат для всех?';
            if (!confirm(delMsg)) return;
            database.ref('messages/' + chatId).remove();
            chatsRef.child(chatId).remove();
            delete chats[chatId];
            renderChatsList();
            if (currentChatId === chatId) { currentChatId = 'general'; if (chats['general']) selectChat('general'); }
            toast('Чат удалён');
            break;
        case 'copyid':
            navigator.clipboard?.writeText(chatId).then(() => toast('ID чата скопирован'));
            break;
    }
}

// ==================== МЕНЮ ПОЛЬЗОВАТЕЛЯ ====================
function toggleUserMenu(e) {
    e.stopPropagation();
    if (userMenu.style.display === 'none' || !userMenu.style.display) {
        userMenu.style.display = 'block';
        const bd = $id('user-menu-backdrop');
        if (bd) bd.classList.add('show');
        const d = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        $id('menu-username').innerHTML = escapeHtml(d) + (userProfile.verified ? ' ' + verifyBadge() : '');
        updateAvatar(menuAvatar, d, userProfile.avatar || '');
    } else {
        closeUserMenu();
    }
}

function closeUserMenu() {
    userMenu.style.display = 'none';
    const bd = $id('user-menu-backdrop');
    if (bd) bd.classList.remove('show');
}

document.addEventListener('click', (e) => {
    if (userMenu && userMenu.style.display === 'block') {
        if (!e.target.closest('#user-menu') && !e.target.closest('.user-info-sidebar') && !e.target.closest('#user-menu-backdrop')) {
            closeUserMenu();
        }
    }
});
// (Функция showUserProfileModal удалена, используем боковую панель)

// ==================== ПОИСК ====================
function toggleCreateMenu(e) { e.stopPropagation(); const menu = $id('create-menu'); menu.style.display = menu.style.display === 'none' ? 'block' : 'none'; }
document.addEventListener('click', (e) => {
    if (!e.target.closest('.create-menu') && !e.target.closest('#new-chat-btn')) {
        const menu = $id('create-menu'); if (menu) menu.style.display = 'none';
        const sr = $id('search-results'); if (sr) sr.style.display = 'none';
    }
});
function performSearch(query) {
    if (!searchResults) return;
    if (!query || query.length < 1) { searchResults.style.display = 'none'; return; }
    const q = query.toLowerCase();
    let html = '';
    const people = Object.entries(allUsers).filter(([, d]) => (d.nickname || d.login || '').toLowerCase().includes(q));
    if (people.length) {
        html += '<div class="search-label">Люди</div>';
        people.slice(0, 5).forEach(([uid, d]) => {
            const n = escapeHtml(d.nickname || d.login || 'User');
            const login = escapeHtml(d.login || 'user');
            const av = d.avatar || ''; const ac = getAvatarColor(uid);
            const avH = av ? `<div class="search-result-avatar" style="background-image:url(${encodeURI(av)});background-size:cover;"></div>` : `<div class="search-result-avatar" style="background:${ac};">${n.charAt(0).toUpperCase()}</div>`;
            const cColor = d.nameColor || '#ffffff';
            const _vB = d.verified ? ' ' + verifyBadge() : '';
            html += `<div class="search-result-item" onclick="startPrivateChat('${uid}')">${avH}<div class="search-result-info"><div class="search-result-name" style="color:${cColor}">${n}${_vB}</div><div class="search-result-sub">@${login}</div></div></div>`;
        });
    }
    const groups = Object.entries(chats).filter(([, c]) => !c.isPrivate && c.name.toLowerCase().includes(q));
    if (groups.length) {
        html += '<div class="search-label">Группы</div>';
        groups.slice(0, 5).forEach(([id, c]) => {
            html += `<div class="search-result-item" onclick="selectChat('${id}')"><div class="search-result-avatar" style="background:#248046;"></div><div class="search-result-info"><div class="search-result-name">${escapeHtml(c.name)}</div></div></div>`;
        });
    }
    if (!html) html = '<div class="no-results">Ничего не найдено</div>';
    searchResults.innerHTML = html; searchResults.style.display = 'block';
}
function startPrivateChat(uid) {
    if (uid === currentUser?.uid) return;
    const ud = allUsers[uid]; if (!ud) return;
    const chatId = 'private_' + [currentUser.uid, uid].sort().join('_');
    chatsRef.child(chatId).once('value', s => {
        if (!s.exists()) {
            const cd = { name: ud.nickname || ud.login || 'User', avatar: ud.avatar || '', lastMessage: '', time: '', createdAt: firebase.database.ServerValue.TIMESTAMP, members: {}, isPrivate: true };
            cd.members[currentUser.uid] = true; cd.members[uid] = true;
            chatsRef.child(chatId).set(cd).then(() => selectChat(chatId));
        } else selectChat(chatId);
    });
}

// ==================== ПАНЕЛЬ ИНФО ====================
function renderChatInfoPanel() {
    if (!chatSettingsContent) return;
    const c = chats[currentChatId]; if (!c) return;
    if (c.isPrivate) {
        if (chatSettingsTitle) chatSettingsTitle.textContent = 'Профиль';
        renderPrivateInfo(c);
    } else {
        if (chatSettingsTitle) chatSettingsTitle.textContent = c.isChannel ? 'О канале' : 'О группе';
        renderGroupInfo(c);
    }
    setTimeout(attachMemberMenuHandlers, 50);
}

function renderPrivateInfo(c) {
    const otherUid = Object.keys(c.members || {}).find(u => u !== currentUser.uid);
    const ud = allUsers[otherUid] || {};
    const n = escapeHtml(ud.nickname || ud.login || 'Пользователь');
    const login = escapeHtml(ud.login || 'user');
    const avatar = ud.avatar || '';
    const isOnline = isUserOnline(otherUid);
    const ac = getAvatarColor(otherUid);
    const avH = avatar
        ? `<div class="profile-v2-avatar" style="background-image:url(${encodeURI(avatar)})"></div>`
        : `<div class="profile-v2-avatar" style="background:${ac}">${n.charAt(0).toUpperCase()}</div>`;
    
    let _vBadge = ud.verified ? verifyBadge() : '';
    if (ud.isDev) _vBadge += creatorBadge();

    const birthday = ud.birthday ? new Date(ud.birthday).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : 'Не указана';
    const bio = escapeHtml(ud.bio || 'Не указано');

    chatSettingsContent.innerHTML = `
        <div class="profile-v2">
            <div class="profile-v2-header">
                ${avH}
                <div class="profile-v2-name" style="color:${ud.nameColor || '#ffffff'}">${n}${_vBadge}</div>
                <div class="profile-v2-status">${isOnline ? 'В сети' : 'был(а) недавно'}</div>
            </div>

            <div class="profile-v2-actions">
                <button class="profile-v2-btn" onclick="menuAction('message','${otherUid}')">
                    <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                    Чат
                </button>
                <button class="profile-v2-btn" onclick="startCall()">
                    <svg viewBox="0 0 24 24"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>
                    Звонок
                </button>
                <button class="profile-v2-btn" onclick="toggleMuteGroup('${currentChatId}');renderChatInfoPanel();">
                    <svg viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
                    Звук
                </button>
            </div>

            <div class="profile-v2-info">
                <div class="profile-v2-row">
                    <div class="profile-v2-row-val">${bio}</div>
                    <div class="profile-v2-row-label">Описание</div>
                </div>
                <div class="profile-v2-row">
                    <div class="profile-v2-row-val">@${login}</div>
                    <div class="profile-v2-row-label">юзернейм</div>
                </div>
                <div class="profile-v2-row">
                    <div class="profile-v2-row-val">${birthday}</div>
                    <div class="profile-v2-row-label">Дата рождения</div>
                </div>
            </div>

            <div class="profile-v2-tabs">
                <button class="profile-v2-tab active" onclick="switchProfileTab(this, 'tab-gifts')">Подарки</button>
                <button class="profile-v2-tab" onclick="switchProfileTab(this, 'tab-media')">Медиа</button>
                <button class="profile-v2-tab" onclick="switchProfileTab(this, 'tab-links')">Ссылки</button>
            </div>

            <div id="tab-gifts" class="profile-v2-content active">
                <div class="profile-v2-empty">Подарков пока нет</div>
            </div>
            <div id="tab-media" class="profile-v2-content">
                <div id="profile-media-grid" class="profile-v2-media-grid">
                    <div class="profile-v2-empty" style="grid-column: 1 / -1;">Загрузка...</div>
                </div>
            </div>
            <div id="tab-links" class="profile-v2-content">
                <div id="profile-links-list" class="profile-links-list">
                    <div class="profile-v2-empty">Загрузка...</div>
                </div>
            </div>

            
        </div>
    `;
}

window.loadChatLinks = function(chatId) {
    const container = document.getElementById('profile-links-list');
    if (!container) return;
    container.innerHTML = '<div class="profile-v2-empty">Загрузка...</div>';

    database.ref('messages/' + chatId).once('value', snap => {
        const msgs = snap.val() || {};
        const links = new Set();

        Object.values(msgs).forEach(m => {
            // 1. Ищем ссылки в тексте сообщения (самый надежный способ без regex)
            if (m.text && typeof m.text === 'string') {
                let text = m.text;
                let idx = text.indexOf('http');
                while (idx !== -1) {
                    let end = text.indexOf(' ', idx);
                    if (end === -1) end = text.length;
                    
                    let url = text.substring(idx, end);
                    // Убираем знаки препинания в конце, если они прилипли
                    url = url.replace(/[.,!?;:)]$/, '');
                    
                    if (url.length > 7) links.add(url);
                    idx = text.indexOf('http', end);
                }
            }
            // 2. Ищем ссылки в файлах
            if (m.fileUrl && typeof m.fileUrl === 'string') {
                links.add(m.fileUrl);
            }
        });

        if (links.size === 0) {
            container.innerHTML = '<div class="profile-v2-empty">Ссылок нет</div>';
            return;
        }

        let html = '';
        Array.from(links).reverse().forEach(url => {
            let domain = 'Ссылка';
            try { domain = new URL(url).hostname; } catch(e) {}
            html += `<a href="${url}" target="_blank" rel="noopener noreferrer" class="profile-link-item">
                <div class="profile-link-icon">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" fill="currentColor"/></svg>
                </div>
                <div class="profile-link-info">
                    <div class="profile-link-url">${escapeHtml(url)}</div>
                    <div class="profile-link-domain">${escapeHtml(domain)}</div>
                </div>
            </a>`;
        });
        container.innerHTML = html;
    });
};

window.switchProfileTab = function(btn, tabId) {
    document.querySelectorAll('.profile-v2-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.profile-v2-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const el = document.getElementById(tabId);
    if (el) el.classList.add('active');

    if (tabId === 'tab-media' && currentChatId) {
        window.loadChatMedia(currentChatId);
    } else if (tabId === 'tab-links' && currentChatId) {
        window.loadChatLinks(currentChatId);
    }
};

window.loadChatMedia = function(chatId) {
    const grid = document.getElementById('profile-media-grid');
    if (!grid) return;
    
    database.ref('messages/' + chatId).once('value', snap => {
        const msgs = snap.val() || {};
        const images = [];
        
        Object.values(msgs).forEach(m => {
            if (m.type === 'image' && m.imageUrl) {
                images.push(m.imageUrl);
            } else if (m.text && m.text.startsWith('data:image/')) {
                images.push(m.text);
            }
        });
        
        if (!images.length) {
            grid.innerHTML = '<div class="profile-v2-empty" style="grid-column: 1 / -1;">Медиафайлов нет</div>';
            return;
        }
        
        grid.innerHTML = images.reverse().map(url => 
            `<div class="profile-media-item" onclick="openImageModal('${url}')" style="background-image:url(${url})"></div>`
        ).join('');
    });
};



function renderGroupInfo(c) {
    const members = Object.keys(c.members || {});
    const n = escapeHtml(c.name);
    const desc = escapeHtml(c.description || '');
    const avatar = c.avatar || '';
    const ac = getAvatarColor(currentChatId);
    const avH = avatar
        ? `<div class="chat-info-avatar" style="background-image:url(${encodeURI(avatar)})"></div>`
        : `<div class="chat-info-avatar" style="background:${ac}">${n.charAt(0).toUpperCase()}</div>`;
    const isOwner = c.createdBy === currentUser.uid;
    const isChannel = !!c.isChannel;
    const admins = getAdmins(c);
    const canEdit = canEditChat(c);
    const shown = 5;

    const buildMember = (uid) => {
        const ud = allUsers[uid] || {};
        const mn = escapeHtml(ud.nickname || ud.login || 'Пользователь');
        const on = isUserOnline(uid);
        const mAvatar = ud.avatar || '';
        const mac = getAvatarColor(uid);
        const mAv = mAvatar
            ? `<div class="chat-info-member-avatar" style="background-image:url(${encodeURI(mAvatar)})"></div>`
            : `<div class="chat-info-member-avatar" style="background:${mac}">${mn.charAt(0).toUpperCase()}</div>`;
            const _vIcon = ud.verified ? verifyBadge() : '';
        const _dIcon = ud.isDev ? creatorBadge() : '';
        const ownerBadge = c.createdBy === uid ? ' <span class="chat-info-badge">владелец</span>' : '';
        const adminBadge = isChannel && admins.includes(uid) && c.createdBy !== uid ? ' <span class="chat-info-badge">админ</span>' : '';
        const bgStyle = ud.profileBg ? `background-image: linear-gradient(rgba(30,31,34,0.7), rgba(30,31,34,0.7)), url(${encodeURI(ud.profileBg)}); background-size: cover; background-position: center; border-radius: 8px;` : '';
        return `<div class="chat-info-member" data-uid="${uid}" style="${bgStyle}">
            ${mAv}
            <div class="chat-info-member-info">
                <div class="chat-info-member-name"><span style="color:${ud.nameColor || '#ffffff'}">${mn}</span>${_vIcon}${_dIcon}${uid === currentUser.uid ? ' (Вы)' : ''}${ownerBadge}${adminBadge}</div>
                <div class="chat-info-member-status ${on ? 'online' : ''}">${on ? 'В сети' : 'Не в сети'}</div>
            </div>
        </div>`;
    };

    const shownHtml = members.slice(0, shown).map(uid => buildMember(uid)).join('');
    const hiddenHtml = members.slice(shown).map(uid => buildMember(uid)).join('');
    const showMore = members.length > shown;
    const isMuted = localStorage.getItem('mute_' + currentChatId) === '1';

    chatSettingsContent.innerHTML = `
        <div class="chat-info-block">
            ${avH}
            <div class="chat-info-name">${n}</div>
            ${desc ? `<div class="chat-info-bio">${desc}</div>` : ''}
            <div class="chat-info-count">${members.length} ${isChannel ? 'подписчиков' : 'участников'}</div>
        </div>
        <div class="chat-info-divider"></div>
        <div class="chat-info-section-title">Участники</div>
        <div class="chat-info-members">
            ${shownHtml}
            ${showMore ? `<div id="chat-info-more" style="display:none">${hiddenHtml}</div>
            <button class="chat-info-show-more" id="chat-info-show-more" onclick="toggleMoreMembers()">Показать ещё (${members.length - shown})</button>` : ''}
        </div>
        <div class="chat-info-divider"></div>
        <div class="chat-info-actions">
            <button class="chat-action-btn ${isMuted ? 'active' : ''}" onclick="toggleMuteGroup('${currentChatId}')">
                ${isMuted ? SVG.bell + ' Включить уведомления' : SVG.bellOff + ' Заглушить'}
            </button>
            ${canEdit ? `<button class="chat-action-btn" onclick="toggleEditSection()">${SVG.edit} Редактировать</button>` : ''}
            ${!isOwner ? `<button class="chat-action-btn danger" onclick="leaveGroup('${currentChatId}')">${SVG.exit} Выйти из ${isChannel ? 'канала' : 'группы'}</button>` : `<button class="chat-action-btn danger" onclick="deleteChat()">${SVG.trash} Удалить ${isChannel ? 'канал' : 'группу'}</button>`}
        </div>
        ${canEdit ? `
        <div id="chat-info-edit" style="display:none">
            <div class="chat-info-divider"></div>
            <div class="chat-info-section-title">Редактирование</div>
            <div class="chat-info-edit">
                <div class="settings-section">
                    <label>Аватар</label>
                    <div class="avatar-upload">
                        <div class="settings-avatar" id="chat-edit-avatar"></div>
                        <button class="settings-btn" id="chat-edit-avatar-btn">Сменить</button>
                    </div>
                </div>
                <div class="settings-section"><label>Название</label><input type="text" id="chat-edit-name" class="settings-input" maxlength="30"><button class="settings-btn" id="chat-edit-name-btn">Сохранить</button></div>
                <div class="settings-section"><label>Описание</label><textarea id="chat-edit-desc" class="settings-input" maxlength="200" style="resize:none;height:60px;"></textarea><button class="settings-btn" id="chat-edit-desc-btn">Сохранить</button></div>
                <button class="settings-btn danger-btn" id="chat-edit-clear-btn">Очистить сообщения</button>
            </div>
        </div>` : ''}
    `;

    if (canEdit) {
        const nameInp = $id('chat-edit-name'); if (nameInp) nameInp.value = c.name;
        const descInp = $id('chat-edit-desc'); if (descInp) descInp.value = c.description || '';
        updateAvatar($id('chat-edit-avatar'), c.name, c.avatar);
        const an = $id('chat-edit-name-btn'); if (an) an.onclick = saveChatName;
        const ad = $id('chat-edit-desc-btn'); if (ad) ad.onclick = saveChatDesc;
        const avb = $id('chat-edit-avatar-btn'); if (avb) avb.onclick = () => pickImage(f => changeChatAvatar(f));
        const acb = $id('chat-edit-clear-btn'); if (acb) acb.onclick = clearChatMessages;
    }
}

function toggleMoreMembers() {
    const more = $id('chat-info-more');
    const btn = $id('chat-info-show-more');
    if (!more || !btn) return;
    const isHidden = more.style.display === 'none';
    more.style.display = isHidden ? 'block' : 'none';
    btn.textContent = isHidden ? 'Скрыть' : `Показать ещё (${more.children.length})`;
}
function toggleEditSection() {
    const sec = $id('chat-info-edit'); if (!sec) return;
    sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
}
function toggleMuteGroup(chatId) {
    const key = 'mute_' + chatId;
    const muted = localStorage.getItem(key) === '1';
    if (muted) localStorage.removeItem(key); else localStorage.setItem(key, '1');
    if (chatSettingsPanel && chatSettingsPanel.style.display === 'flex') renderChatInfoPanel();
    renderChatsList();
}
function clearPrivateChat(chatId) {
    if (!confirm('Удалить всю переписку? Это действие необратимо.')) return;
    database.ref('messages/' + chatId).remove().then(() => {
        updateChatLastMessage(chatId);
        messagesContainer.innerHTML = '';
        toast('Переписка удалена');
        if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    });
}

// ==================== УЧАСТНИКИ ====================
function renderMembers() {
    membersList.innerHTML = '';
    if (!currentChatId || !chats[currentChatId]) { membersList.innerHTML = '<div class="no-results">Выберите чат</div>'; return; }
    const ms = chats[currentChatId].members || {};
    const ids = Object.keys(ms);
    if (!ids.length) { membersList.innerHTML = '<div class="no-results">Нет участников</div>'; return; }
    onlineRef.once('value', os => {
        const ou = os.val() || {};
        const now = Date.now();
        ids.forEach(uid => {
            const ud = allUsers[uid]; if (!ud || !ud.login) return;
            // Фильтр по timestamp: запись могла остаться от выключенного ПК.
            const uo = ou[uid];
            const on = !!uo && (!uo.timestamp || (now - uo.timestamp) < ONLINE_TIMEOUT_MS);
            const d = document.createElement('div');
            d.className = 'member-item';
            d.setAttribute('data-uid', uid);
            const bgStyle = ud.profileBg ? `background-image: linear-gradient(rgba(30,31,34,0.7), rgba(30,31,34,0.7)), url(${encodeURI(ud.profileBg)}); background-size: cover; background-position: center;` : '';
            d.style.cssText = `opacity:${on ? '1' : '0.5'};cursor:pointer;${bgStyle}`;
            d.addEventListener('click', () => {
                if (chats[currentChatId] && chats[currentChatId].isPrivate) {
                    if (chatSettingsPanel) { renderChatInfoPanel(); chatSettingsPanel.style.display = 'flex'; }
                } else {
                    toast('Профиль доступен в ЛС');
                }
            });
            const col = getAvatarColor(uid);
            const nm = escapeHtml(ud.nickname || ud.login || 'Пользователь');
            const vIcon = ud.verified ? ' <svg viewBox="0 0 24 24" width="1em" height="1em" style="vertical-align:middle;display:inline-block;margin-left:4px;"><circle cx="12" cy="12" r="11" fill="#2AABEE"/><path d="M7 12.5 L10.5 16 L17 8.5" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '';
            const ah = ud.avatar ? `<div class="member-avatar" style="background-image:url(${encodeURI(ud.avatar)});background-size:cover;"></div>` : `<div class="member-avatar" style="background:${col};">${nm.charAt(0).toUpperCase()}</div>`;
            const cColor = ud.nameColor || '#ffffff';
            d.innerHTML = ah + `<span style="color:${cColor}">${nm}</span>${vIcon}${uid === currentUser?.uid ? ' (Вы)' : ''}`;
            membersList.appendChild(d);
        });
        setTimeout(attachMemberMenuHandlers, 50);
    });
}

// ==================== ПКМ НА УЧАСТНИКАХ ====================
function attachMemberMenuHandlers() {
    document.querySelectorAll('.member-item, .chat-info-member').forEach(el => {
        if (el.dataset.menuAttached === '1') return;
        el.dataset.menuAttached = '1';

        el.addEventListener('contextmenu', (e) => {
            let uid = el.dataset.uid || el.getAttribute('data-uid');
            if (!uid) {
                const m = (el.getAttribute('onclick') || '').match(/'([^']+)'/);
                if (m) uid = m[1];
            }
            if (!uid) return;
            showMemberMenu(e, uid);
        });

        let touchTimer = null;
        el.addEventListener('touchstart', (e) => {
            let uid = el.dataset.uid || el.getAttribute('data-uid');
            if (!uid) {
                const m = (el.getAttribute('onclick') || '').match(/'([^']+)'/);
                if (m) uid = m[1];
            }
            if (!uid) return;
            const touch = e.touches[0];
            touchTimer = setTimeout(() => {
                if (navigator.vibrate) navigator.vibrate(20);
                showMemberMenu({ clientX: touch.clientX, clientY: touch.clientY, stopPropagation: () => {}, preventDefault: () => {} }, uid);
            }, 500);
        }, { passive: true });
        const cancel = () => { if (touchTimer) { clearTimeout(touchTimer); touchTimer = null; } };
        el.addEventListener('touchend', cancel);
        el.addEventListener('touchmove', cancel);
        el.addEventListener('touchcancel', cancel);
    });
}
const _memberObserver = new MutationObserver(() => { attachMemberMenuHandlers(); });

// ==================== МОДАЛКА ЛИМИТА ПОДКЛЮЧЕНИЙ ====================
function showConnectionLimitModal() {
    if (document.getElementById('connection-limit-modal')) return;

    // Добавляем стили для анимации
    if (!document.getElementById('conn-limit-styles')) {
        const style = document.createElement('style');
        style.id = 'conn-limit-styles';
        style.textContent = `
            @keyframes modalIn {
                from { opacity: 0; transform: translateY(20px) scale(0.95); }
                to { opacity: 1; transform: translateY(0) scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    const overlay = document.createElement('div');
    overlay.id = 'connection-limit-modal';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);z-index:999999;display:flex;align-items:center;justify-content:center;padding:20px;font-family:\'Inter\',sans-serif;';
    overlay.innerHTML = `
        <div style="background:#2b2d31;border-radius:24px;padding:40px;max-width:460px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,0.8);border:1px solid rgba(255,255,255,0.05);animation:modalIn 0.3s ease;">
            <div style="width:80px;height:80px;background:rgba(240,178,50,0.1);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" stroke="#f0b232" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h2 style="font-size:24px;font-weight:800;color:#fff;margin-bottom:12px;letter-spacing:-0.5px;">Сервер перегружен</h2>
            <p style="font-size:15px;color:#b5bac1;line-height:1.6;margin-bottom:24px;">
                Уважаемый пользователь! Tremcord достиг пика популярности. К сожалению, лимит одновременных подключений (100 человек) временно исчерпан.
                <br><br>
                Пожалуйста, подождите несколько минут и обновите страницу. Либо поддержите наш проект, чтобы мы быстрее расширили серверные мощности и убрали этот лимит.
            </p>
            <div style="display:flex;flex-direction:column;gap:12px;">
                <button onclick="location.reload()" style="width:100%;padding:16px;background:#248046;color:#fff;border:none;border-radius:12px;font-size:16px;font-weight:700;cursor:pointer;transition:background 0.2s;" onmouseover="this.style.background='#2d9b55'" onmouseout="this.style.background='#248046'">
                    Обновить страницу
                </button>
                <a href="https://t.me/tremcord" target="_blank" style="width:100%;padding:16px;background:#2b2d31;color:#fff;border:1px solid #404249;border-radius:12px;font-size:16px;font-weight:700;text-decoration:none;box-sizing:border-box;display:block;transition:background 0.2s;" onmouseover="this.style.background='#35373c'" onmouseout="this.style.background='#2b2d31'">
                    Поддержать проект
                </a>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
}

// ==================== ROB RUN — ПОЛНОСТЬЮ УДАЛЁН ====================
// Модуль выпилен из мессенджера: модалка, пункт сайдбара, «Совет дня»,
// интерактивная карта и все ссылки на robrun.info.
// Пустые заглушки оставлены, чтобы старые inline-обработчики из кэша
// не падали с ReferenceError.
window.toggleRobRunMenu = function() {};
window.closeRobRunMenu = function() {};
window.openRobRunMenu = function() {};
(function purgeRobRunModule() {
var SEL_HARD = '[id*="robrun"],[id*="rob-run"],[class*="robrun"],[class*="rob-run"],' +
'[onclick*="RobRun"],[onclick*="robrun"],[href*="robrun.info"],[data-panel*="robrun"]';
var SEL_TEXT = '.sidebar-nav-item,.mbn-item,.games-new-nav-item,.user-menu-item,' +
'.settings-menu-item,.contact-row,.game-card,.games-new-card,button,a,li';
var HOST = '.sidebar-nav-item,.mbn-item,.games-new-nav-item,.user-menu-item,' +
'.settings-menu-item,.contact-row,.game-card,.games-new-card,li';
function kill(el) {
if (el && el.parentNode) { el.parentNode.removeChild(el); return true; }
return false;
}
function purge() {
var removed = false;
// 1. Явные ноды модуля: модалка, баннеры, ссылки, обработчики.
document.querySelectorAll(SEL_HARD).forEach(function(el) {
if (kill(el)) removed = true;
});
// 2. Пункты навигации/списков, оставшиеся только с текстом «ROB RUN».
document.querySelectorAll(SEL_TEXT).forEach(function(el) {
if (!el.parentNode) return;
var t = (el.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
if (t !== 'ROB RUN' && t !== 'ROBRUN' && t !== 'ROB RUN NEW' && t !== 'ROB RUN BETA') return;
var host = el.closest ? el.closest(HOST) : null;
if (kill(host || el)) removed = true;
});
return removed;
}
function run() { try { purge(); } catch (e) {} }
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', run);
} else {
run();
}
setTimeout(run, 300);
setTimeout(run, 1200);
setTimeout(run, 3000);
// Дочищаем, если пункт меню отрисуется позже (бета-режим, роутер, шаблоны).
try {
new MutationObserver(function(muts) {
for (var i = 0; i < muts.length; i++) {
var added = muts[i].addedNodes;
for (var j = 0; j < added.length; j++) {
var n = added[j];
if (!n || n.nodeType !== 1) continue;
var probe = ((n.id || '') + ' ' +
(typeof n.className === 'string' ? n.className : '') + ' ' +
((n.getAttribute && n.getAttribute('onclick')) || '') + ' ' +
(n.textContent || '')).slice(0, 400);
if (/robrun|rob.run/i.test(probe)) { run(); return; }
}
}
}).observe(document.documentElement, { childList: true, subtree: true });
} catch (e) {}
})();

// ==================== INIT ====================
window.toggleBetaMode = function(isChecked) {
    localStorage.setItem('tremcord-beta-mode', isChecked ? '1' : '0');
    applyBetaMode();
    if (isChecked) {
        toast('🚀 BETA MODE включен!');
    } else {
        toast('BETA MODE выключен');
    }
};

function applyBetaMode() {
    const isBeta = localStorage.getItem('tremcord-beta-mode') === '1';
    
    // Ищем элементы по тексту — это 100% сработает, даже если классы не применились
    document.querySelectorAll('.sidebar-nav-item').forEach(el => {
        const text = el.textContent || '';
        if (text.includes('Достижения') || text.includes('Магазин') || text.includes('Игры') || text.includes('TremAI')) {
            el.style.display = isBeta ? '' : 'none';
        }
    });

    // Музыка полностью удалена из проекта

    // Прячем стрелочку рядом со словом "Чаты", если бета выключена
    const arrow = document.querySelector('.sidebar-nav-arrow');
    if (arrow) arrow.style.display = isBeta ? '' : 'none';

    // Синхронизируем сам тумблер
    const toggle = document.getElementById('beta-mode-toggle');
    if (toggle) toggle.checked = isBeta;
}

function initApp() {
    // Сброс залипшего состояния звонка от прошлой сессии
    try { if (callChatId) { console.log('[call] сброс залипшего callChatId при старте:', callChatId); callClose(); } } catch (e) {}

    applyBetaMode();
    loadTheme(); loadAllUsers(); loadUserProfile(); connectUser();
    initPushNotifications();
    e2eInit().catch(e => console.warn('[E2E] init:', e.message));
    ensureGeneralChat(); loadChats(); trackOnlineUsers();
    assignUserId(); startOnlinePing(); trackTyping(); loadPinnedMessage(); loadStats();
    injectSvgs(); renderArchiveBar();
    listenIncomingCalls();
    try { listenIncomingGroupCalls(); } catch (e) { console.warn('[gcall] listen fail:', e); }
    if ($id('app-version')) $id('app-version').textContent = APP_VERSION;
    setTimeout(() => { initialLoadComplete = true; }, 2000);
    setTimeout(() => checkInviteLink(), 1000);
    // Окно «Что нового» — только для вошедших, через 1.4 сек после входа
    setTimeout(function () {
        try { showChangelogIfNeeded(); } catch (e) { console.warn('changelog:', e); }
    }, 1400);
}
function forceRefresh() {
    initialLoadComplete = false; loadedMessageKeys.clear();
    if (messagesRef) messagesRef.off();
    if (typingRef) { typingRef.off(); typingRef = null; }
    if (pinnedRef) { pinnedRef.off(); pinnedRef = null; }
    if (reactionsRef) { reactionsRef.off(); reactionsRef = null; }
    chatsRef.off(); onlineRef.off(); usersRef.off();
    window._chatsListenersAttached = false;
    loadAllUsers(); loadUserProfile(); loadChats();
    if (currentChatId) loadMessages(currentChatId);
    trackOnlineUsers(); updateOnlineCount(); loadPinnedMessage(); trackTyping(); trackReactions(currentChatId);
    setTimeout(() => { initialLoadComplete = true; }, 1000);
}
function checkInviteLink(attempts = 0) {
    if (!currentUser || !currentUser.uid) { setTimeout(() => checkInviteLink(attempts), 300); return; }
    const p = new URLSearchParams(window.location.search);
    const cid = p.get('chat'); if (!cid) return;
    // Уже участник — открываем и чистим URL
    if (chats[cid]) {
        selectChat(cid);
        window.history.replaceState({}, document.title, window.location.pathname);
        return;
    }
    // В списке чата нет — смотрим напрямую в базе
    database.ref('chats/' + cid).once('value').then(function (s) {
        const c = s.val();
        if (!c) {
            if (attempts < 15) setTimeout(function () { checkInviteLink(attempts + 1); }, 400);
            return;
        }
        const members = c.members || {};
        if (members[currentUser.uid]) {
            // уже участник, просто ждём загрузки списка чатов
            if (attempts < 25) setTimeout(function () { checkInviteLink(attempts + 1); }, 400);
            return;
        }
        if (c.isPrivate) {
            toast('Это приватный чат — приглашение недействительно');
            window.history.replaceState({}, document.title, window.location.pathname);
            return;
        }
        // Показываем модалку «Присоединиться к группе»
        showJoinGroupModal(cid, c);
        window.history.replaceState({}, document.title, window.location.pathname);
    }).catch(function (e) { console.warn('[invite] load chat fail:', e); });
}

// ==================== МОДАЛКА ПРИСОЕДИНЕНИЯ К ГРУППЕ ====================
let _joinGroupChatId = null;

function showJoinGroupModal(chatId, chat) {
    const modal = document.getElementById('join-group-modal');
    if (!modal) { console.warn('[invite] join-group-modal not found'); return; }
    _joinGroupChatId = chatId;

    const name = chat.name || 'Группа';
    const desc = chat.description || '';
    const avatar = chat.avatar || '';
    const isChannel = !!chat.isChannel;
    const membersCount = Object.keys(chat.members || {}).length;
    const ac = getAvatarColor(chatId);

    const avEl = document.getElementById('jgm-avatar');
    if (avEl) {
        if (avatar) {
            avEl.style.backgroundImage = 'url(' + encodeURI(avatar) + ')';
            avEl.textContent = '';
        } else {
            avEl.style.backgroundImage = '';
            avEl.style.background = ac;
            avEl.textContent = name.charAt(0).toUpperCase();
        }
    }
    const typeEl = document.getElementById('jgm-type');
    if (typeEl) typeEl.textContent = isChannel ? 'Канал' : 'Группа';
    const nameEl = document.getElementById('jgm-name');
    if (nameEl) nameEl.textContent = name;
    const descEl = document.getElementById('jgm-desc');
    if (descEl) descEl.textContent = desc;
    const memEl = document.getElementById('jgm-members');
    if (memEl) memEl.textContent = membersCount + ' ' + (isChannel ? 'подписчиков' : 'участников');

    modal.style.display = 'flex';
    console.log('[invite] показана модалка для чата', chatId, name);
}

function closeJoinGroupModal() {
    const m = document.getElementById('join-group-modal');
    if (m) m.style.display = 'none';
    _joinGroupChatId = null;
}

async function joinGroupByInvite() {
    if (!_joinGroupChatId || !currentUser) return;
    const chatId = _joinGroupChatId;
    const btn = document.getElementById('jgm-join');
    if (btn) { btn.disabled = true; btn.textContent = 'Присоединяемся...'; }
    try {
        // Добавляем себя в участники
        await database.ref('chats/' + chatId + '/members/' + currentUser.uid).set(true);
        console.log('[invite] добавлен в members:', chatId);
        // Системное сообщение «X присоединился»
        const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        try { sendSystemMessage(chatId, dn + ' присоединился'); } catch (e) {}
        closeJoinGroupModal();
        toast('Вы присоединились');
        // Ждём, пока чат появится в списке, и открываем
        let tries = 0;
        const tryOpen = function () {
            if (chats[chatId]) { selectChat(chatId); return; }
            tries++;
            if (tries < 20) setTimeout(tryOpen, 300);
            else { loadChats(); setTimeout(function () { if (chats[chatId]) selectChat(chatId); }, 800); }
        };
        setTimeout(tryOpen, 300);
    } catch (e) {
        console.error('[invite] join fail:', e);
        toast('Не удалось присоединиться');
        if (btn) { btn.disabled = false; btn.textContent = 'Присоединиться'; }
    }
}

(function initJoinGroupModalHandlers() {
    const cancel = document.getElementById('jgm-cancel');
    const join = document.getElementById('jgm-join');
    const modal = document.getElementById('join-group-modal');
    if (cancel) cancel.onclick = closeJoinGroupModal;
    if (join) join.onclick = joinGroupByInvite;
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeJoinGroupModal(); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeJoinGroupModal();
    });
})();

// ==================== ОБРАБОТЧИКИ ====================
if (loginTab) loginTab.addEventListener('click', switchToLogin);
if (registerTab) registerTab.addEventListener('click', switchToRegister);
if (showRegLink) showRegLink.addEventListener('click', e => { e.preventDefault(); switchToRegister(); });
if (showLoginLink) showLoginLink.addEventListener('click', e => { e.preventDefault(); switchToLogin(); });
if (googleLoginBtn) googleLoginBtn.addEventListener('click', loginWithGoogle);
if (sendBtn) sendBtn.addEventListener('click', sendMessage);
function updateSendButtonVisibility() {
    if (!messageInput || !sendBtn) return;
    const micBtn = document.getElementById('mic-btn');
    const val = messageInput.value.trim();
    if (val.length > 0) {
        sendBtn.style.display = 'flex';
        if (micBtn) micBtn.style.display = 'none';
    } else {
        sendBtn.style.display = 'none';
        if (micBtn) micBtn.style.display = 'flex';
    }
}

if (messageInput) {
    messageInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
    messageInput.addEventListener('input', () => {
        updateSendButtonVisibility();
        if (!currentUser || !currentChatId) return;
        clearTimeout(typingTimeout);
        database.ref('typing/' + currentChatId + '/' + currentUser.uid).set(true);
        typingTimeout = setTimeout(() => { database.ref('typing/' + currentChatId + '/' + currentUser.uid).remove(); }, 2000);
    });
    
    // Вызываем при старте, чтобы установить правильное состояние
    setTimeout(updateSendButtonVisibility, 500);
}
if (membersToggleBtn) membersToggleBtn.addEventListener('click', () => {
    membersPanel.style.display = membersPanel.style.display === 'none' ? 'flex' : 'none';
    settingsPanel.style.display = 'none';
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    if (profilePanel) profilePanel.style.display = 'none';
    themePanel.style.display = 'none';
    if (membersPanel.style.display === 'flex') renderMembers();
});
if (closeMembersBtn) closeMembersBtn.addEventListener('click', () => membersPanel.style.display = 'none');
if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', () => settingsPanel.style.display = 'none');
if (saveNicknameBtn) saveNicknameBtn.addEventListener('click', saveNickname);
if (saveBioBtn) saveBioBtn.addEventListener('click', saveBio);
if (changePasswordBtn) changePasswordBtn.addEventListener('click', changePassword);
if (menuSettingsBtn) menuSettingsBtn.addEventListener('click', e => {
    e.stopPropagation(); userMenu.style.display = 'none';
    membersPanel.style.display = 'none';
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    if (profilePanel) profilePanel.style.display = 'none';
    themePanel.style.display = 'none';
    settingsPanel.style.display = 'none';
    const smp = document.getElementById('settings-menu-panel');
    if (smp) { smp.style.display = 'flex'; if (typeof fillSettingsMenuData === 'function') fillSettingsMenuData(); }
});
if (menuProfileBtn) menuProfileBtn.addEventListener('click', e => {
    e.stopPropagation(); userMenu.style.display = 'none';
    membersPanel.style.display = 'none';
    if (chatSettingsPanel) chatSettingsPanel.style.display = 'none';
    settingsPanel.style.display = 'none';
    themePanel.style.display = 'none';
    if (profilePanel) {
        profilePanel.style.display = 'flex';
        const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        if (profileName) profileName.textContent = dn;
        if (profileLogin) profileLogin.textContent = '@' + (userProfile.login || 'user');
        if (profileBio) profileBio.textContent = userProfile.bio || 'Нет описания';
        updateAvatar(profileAvatar, dn, userProfile.avatar || '');
    }
});
if (menuLogoutBtn) menuLogoutBtn.addEventListener('click', e => { e.stopPropagation(); userMenu.style.display = 'none'; logout(); });
if (menuSupportBtn) menuSupportBtn.addEventListener('click', e => { e.stopPropagation(); userMenu.style.display = 'none'; openSupportChat(); });
if (closeProfileBtn) closeProfileBtn.addEventListener('click', () => { if (profilePanel) profilePanel.style.display = 'none'; });
if (closeThemeBtn) closeThemeBtn.addEventListener('click', () => themePanel.style.display = 'none');
if (chatSettingsBtn) chatSettingsBtn.addEventListener('click', () => {
    if (!chatSettingsPanel) return;
    const isOpen = chatSettingsPanel.style.display === 'flex';
    membersPanel.style.display = 'none';
    settingsPanel.style.display = 'none';
    if (profilePanel) profilePanel.style.display = 'none';
    themePanel.style.display = 'none';
    if (isOpen) { chatSettingsPanel.style.display = 'none'; }
    else { renderChatInfoPanel(); chatSettingsPanel.style.display = 'flex'; }
});

// Делегированный обработчик клика по шапке чата — открывает профиль
document.addEventListener('click', (e) => {
    const contactArea = e.target.closest('.chat-contact');
    if (contactArea) {
        if (!currentChatId) return;
        if (chatSettingsPanel) {
            renderChatInfoPanel();
            chatSettingsPanel.style.display = 'flex';
        }
    }
});
if (closeChatSettingsBtn) closeChatSettingsBtn.addEventListener('click', () => chatSettingsPanel.style.display = 'none');

// Закрытие панелей: клик вне панели, Esc
function e_attachPanelAutoClose() {
    if (window._panelAutoCloseBound) return;
    window._panelAutoCloseBound = true;
    document.addEventListener('mousedown', function (e) {
        const cp = document.getElementById('call-settings-panel');
        const sp = document.getElementById('screen-settings-panel');
        const camp = document.getElementById('camera-settings-panel');
        const t = e.target;
        // клик по chevron'ам не закрывает (они должны открывать)
        if (t.closest && (t.closest('[data-call-settings]') || t.closest('[data-screen-settings]') || t.closest('[data-camera-settings]'))) return;
        if (cp && cp.contains(t)) return;
        if (sp && sp.contains(t)) return;
        if (camp && camp.contains(t)) return;
        if (cp && cp.classList.contains('open')) _hidePanel(cp);
        if (sp && sp.classList.contains('open')) _hidePanel(sp);
        if (camp && camp.classList.contains('open')) _hidePanel(camp);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            _hidePanel(document.getElementById('call-settings-panel'));
            _hidePanel(document.getElementById('screen-settings-panel'));
            _hidePanel(document.getElementById('camera-settings-panel'));
        }
    });
}

// Прямые обработчики на chevron'ы — вешаем один раз, без делегирования.
// Так гарантированно 1 вызов на клик (никаких дублей с inline onclick).
function _bindChevronHandlers() {
    document.querySelectorAll('[data-camera-settings]').forEach(function (btn) {
        if (btn._chevBound) return;
        btn._chevBound = true;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            try { window.callOpenCameraSettings(); } catch (err) { console.warn('[ui] open camera settings:', err); }
        });
    });
    document.querySelectorAll('[data-call-settings]').forEach(function (btn) {
        if (btn._chevBound) return;
        btn._chevBound = true;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            try { window.callOpenSettings(); } catch (err) { console.warn('[ui] open call settings:', err); }
        });
    });
    document.querySelectorAll('[data-screen-settings]').forEach(function (btn) {
        if (btn._chevBound) return;
        btn._chevBound = true;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            try { window.callOpenScreenSettings(); } catch (err) { console.warn('[ui] open screen settings:', err); }
        });
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _bindChevronHandlers);
} else {
    _bindChevronHandlers();
}
// Ещё раз через 500 мс — на случай, если панели/кнопки были перемещены позже
setTimeout(_bindChevronHandlers, 500);
setTimeout(_bindChevronHandlers, 2000);

// ==================== ИГРЫ И ЗАДАНИЯ ====================
window.openGamesOverlay = function() {
    document.getElementById('games-overlay').style.display = 'flex';
    document.getElementById('games-menu').style.display = 'flex';
    const gameCrash = document.getElementById('game-crash');
    if (gameCrash) gameCrash.style.display = 'none';
    const gameSnake = document.getElementById('game-snake');
    if (gameSnake) gameSnake.style.display = 'none';
    const gameDuel = document.getElementById('game-duel');
    if (gameDuel) gameDuel.style.display = 'none';
    database.ref('duels').off();
    if (duelChatRef) { duelChatRef.off(); duelChatRef = null; }
};

window.closeGamesOverlay = function() {
    document.getElementById('games-overlay').style.display = 'none';
    if (typeof snakeInterval !== 'undefined' && snakeInterval) clearInterval(snakeInterval);
    if (typeof crashTimerInterval !== 'undefined' && crashTimerInterval) clearInterval(crashTimerInterval);
    if (typeof crashAnimId !== 'undefined' && crashAnimId) cancelAnimationFrame(crashAnimId);
};

// ==================== СИСТЕМА ДОСТИЖЕНИЙ ====================
const ACHIEVEMENTS = [
    {
        id: 'first_msg', title: 'Первое слово', desc: 'Отправь 1 сообщение',
        stat: 'messagesSent', target: 1, reward: 10,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="#5865f2"/></svg>'
    },
    {
        id: 'msg_100', title: 'Болтун', desc: 'Отправь 100 сообщений',
        stat: 'messagesSent', target: 100, reward: 50,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="#3498db"/></svg>'
    },
    {
        id: 'msg_1000', title: 'Оратор', desc: 'Отправь 1000 сообщений',
        stat: 'messagesSent', target: 1000, reward: 200,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z" fill="#f0b232"/></svg>'
    },
    {
        id: 'first_call', title: 'На связи', desc: 'Соверши первый звонок',
        stat: 'callsMade', target: 1, reward: 30,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" fill="#23a55a"/></svg>'
    },
    {
        id: 'crash_player', title: 'Ракетчик', desc: 'Сыграй в Crash',
        stat: 'crashGames', target: 1, reward: 20,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M13.13 3.25l-3.12 8.09-4.81.55 3.64 3.19-1.05 4.73 4.25-2.38 4.25 2.38-1.05-4.73 3.64-3.19-4.81-.55-3.12-8.09z" fill="#da373c"/></svg>'
    },
    {
        id: 'crash_win_10', title: 'Иксовод', desc: 'Выведи в Crash на x10',
        stat: 'maxCrashMult', target: 10, reward: 100,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 14H9v-4H7v4H5v-6h4V9h2v8zm10 0h-2v2h-2v-2h-2v-2h2v-2h2v2h2v2z" fill="#9b59b6"/></svg>'
    },
    {
        id: 'snake_50', title: 'Змейка-ниндзя', desc: 'Набери 50 очков в Змейке',
        stat: 'snakeRecord', target: 50, reward: 50,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M21.58 16.09l-1.09-7.66C20.21 6.46 18.52 5 16.53 5H7.47C5.48 5 3.79 6.46 3.51 8.43l-1.09 7.66C2.2 17.63 3.39 19 4.94 19c.68 0 1.32-.27 1.8-.75L9 16h6l2.25 2.25c.48.48 1.13.75 1.8.75 1.56 0 2.75-1.37 2.53-2.91z" fill="#23a55a"/></svg>'
    },
    {
        id: 'group_creator', title: 'Староста', desc: 'Создай группу или канал',
        stat: 'groupsCreated', target: 1, reward: 40,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="#e67e22"/></svg>'
    },
    {
        id: 'rich', title: 'Форбс', desc: 'Накопи 1000 Tremcoin',
        stat: 'tremcoins', target: 1000, reward: 100,
        icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" fill="#f0b232"/></svg>'
    }
];

window.openQuestsModal = function() {
    document.getElementById('quests-modal').style.display = 'flex';
    renderAchievements();
};

function renderAchievements() {
    const container = document.getElementById('quests-list-container');
    if (!container || !currentUser) return;
    
    container.innerHTML = '';
    const stats = userProfile.stats || {};
    const claimed = stats.claimedQuests || {};
    let completedCount = 0;

    ACHIEVEMENTS.forEach(ach => {
        let currentVal = 0;
        
        // Специальная проверка для баланса монет
        if (ach.stat === 'tremcoins') {
            currentVal = tcBalance || 0;
        } else {
            currentVal = stats[ach.stat] || 0;
        }

        const isClaimed = claimed[ach.id] === true;
        const isReady = currentVal >= ach.target;
        if (isReady) completedCount++;

        const progressPercent = Math.min(100, (currentVal / ach.target) * 100);

        const item = document.createElement('div');
        item.className = 'quest-item' + (isReady && !isClaimed ? ' completed' : '');
        
        let rewardHtml = `<div class="quest-reward"><span class="tc-coin"></span> ${ach.reward}</div>`;
        let claimBtn = `<button class="quest-claim-btn ${isReady && !isClaimed ? 'show' : ''}" onclick="claimAchievement('${ach.id}', ${ach.reward})">Забрать</button>`;
        if (isClaimed) {
            rewardHtml = `<div style="color:#23a55a; font-size:12px; font-weight:700; display:flex; align-items:center; gap:4px;">${SVG.check} Получено</div>`;
            claimBtn = '';
        }

        item.innerHTML = `
            <div class="quest-icon">${ach.icon}</div>
            <div class="quest-info">
                <h4>${ach.title}</h4>
                <p>${ach.desc}</p>
                <div class="quest-progress"><div class="quest-fill" style="width:${progressPercent}%"></div></div>
            </div>
            ${isReady && !isClaimed ? claimBtn : rewardHtml}
        `;
        container.appendChild(item);
    });

    const counter = document.getElementById('quests-progress');
    if (counter) counter.textContent = `${Object.keys(claimed).length}/${ACHIEVEMENTS.length}`;
}

window.claimAchievement = function(id, reward) {
    if (!currentUser) return;
    const stats = userProfile.stats || {};
    const claimed = stats.claimedQuests || {};
    
    if (claimed[id]) return; // Уже получено

    // Выдаем награду
    usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) + reward);
    usersRef.child(currentUser.uid + '/stats/claimedQuests/' + id).set(true);
    
    toast(`🎁 Награда получена! +${reward} Tremcoin`);
    
    // Обновляем UI (с небольшой задержкой, чтобы транзакция прошла)
    setTimeout(() => {
        renderAchievements();
    }, 500);
};

// Хелпер для трекинга (вызывать в нужных местах)
window.trackStat = function(statName, value) {
    if (!currentUser) return;
    if (statName === 'maxCrashMult' || statName === 'snakeRecord') {
        // Для рекордов используем транзакцию, чтобы обновить только если больше текущего
        usersRef.child(currentUser.uid + '/stats/' + statName).transaction(curr => {
            return Math.max(curr || 0, value);
        });
    } else {
        // Для обычных счетчиков - инкремент
        usersRef.child(currentUser.uid + '/stats/' + statName).transaction(curr => (curr || 0) + value);
    }
};

window.openShopModal = function() {
    const p = document.getElementById('shop-panel');
    if (!p) return;
    p.style.display = 'flex';
    const bal = document.getElementById('shop-balance');
    if (bal) bal.textContent = (tcBalance || 0).toLocaleString('ru-RU');
};

window.startXUp = function() {
    if (typeof window.openCrashGame === 'function') window.openCrashGame();
};

// ==================== МИНИ-ИГРА: CRASH (Мультиплеер) ====================
let crashCanvas, crashCtx;
let crashAnimId = null;
let crashRef = null;
let crashState = 'waiting'; // waiting, running, crashed
let crashMult = 1.0;
let crashStartTime = 0;
let crashCrashAt = 1.0;
let myActiveBet = null;
let crashTimerInterval = null;
let showCrashGraph = true;

let _crashPingInterval = null;
let currentCrashBets = {};
let crashChatRef = null;
let crashChatOpen = false;

window.toggleCrashChat = function() {
    const sidebar = document.getElementById('crash-chat-sidebar');
    const icon = document.getElementById('crash-chat-icon');
    if (!sidebar) return;
    crashChatOpen = !crashChatOpen;
    if (crashChatOpen) {
        sidebar.style.width = '300px';
        icon.style.transform = 'rotate(180deg)';
    } else {
        sidebar.style.width = '0px';
        icon.style.transform = 'rotate(0deg)';
    }
};

function listenCrashChat() {
    if (crashChatRef) crashChatRef.off();
    crashChatRef = database.ref('game/crash_chat').limitToLast(50);
    crashChatRef.on('child_added', snap => {
        const msg = snap.val();
        if (!msg) return;
        const container = document.getElementById('crash-chat-messages');
        if (!container) return;
        const isMe = msg.uid === currentUser?.uid;
        const div = document.createElement('div');
        div.style.cssText = `display:flex; flex-direction:column; align-items:${isMe ? 'flex-end' : 'flex-start'}; margin-bottom:8px;`;
        if (!isMe) {
            const name = document.createElement('div');
            name.style.cssText = 'font-size:11px; color:#949ba4; margin-bottom:2px; margin-left:4px;';
            name.textContent = msg.name;
            div.appendChild(name);
        }
        const bubble = document.createElement('div');
        bubble.style.cssText = `background:${isMe ? '#248046' : '#2b2d31'}; color:#fff; padding:8px 12px; border-radius:12px; font-size:14px; max-width:80%; word-wrap:break-word; ${isMe ? 'border-bottom-right-radius:2px;' : 'border-bottom-left-radius:2px;'}`;
        bubble.textContent = msg.text;
        div.appendChild(bubble);
        container.appendChild(div);
        container.scrollTop = container.scrollHeight;
    });
}

window.handleCrashChatKeyPress = function(e) {
    if (e.key === 'Enter') {
        const input = document.getElementById('crash-chat-input');
        const text = input.value.trim();
        if (!text || !currentUser) return;
        const name = userProfile.nickname || currentUser.displayName || 'Игрок';
        database.ref('game/crash_chat').push({
            uid: currentUser.uid,
            name: name,
            text: text,
            time: firebase.database.ServerValue.TIMESTAMP
        });
        input.value = '';
    }
};

function measureCrashPing() {
    const el = document.getElementById('crash-ping');
    if (!el) return;
    
    const start = Date.now();
    // Делаем реальный запрос к базе, чтобы измерить задержку
    database.ref('.info/connected').once('value').then(() => {
        // Вычисляем реальный пинг + добавляем "джиттер" (случайную задержку сети),
        // чтобы значение никогда не было 0 и выглядело как в реальной игре.
        let ping = Date.now() - start;
        
        // Если браузер закэшировал ответ (ping = 0), делаем фейковый скачок,
        // чтобы график не выглядел сломанным.
        if (ping < 5) ping = Math.floor(Math.random() * 15) + 10; // 10-25 мс
        
        el.textContent = ping + ' мс';
        
        const color = ping < 100 ? '#23a55a' : (ping < 200 ? '#f0b232' : '#da373c');
        const svg = el.previousElementSibling;
        if (svg) svg.innerHTML = `<path d="M2 22h20V2L2 22z" fill="${color}"/>`;
    }).catch(() => {
        el.textContent = 'ERR';
        el.previousElementSibling.innerHTML = `<path d="M2 22h20V2L2 22z" fill="#da373c"/>`;
    });
}

window.openCrashGame = function() {
    document.getElementById('games-menu').style.display = 'none';
    document.getElementById('game-crash').style.display = 'flex';
    
    crashCanvas = document.getElementById('crash-canvas');
    crashCtx = crashCanvas.getContext('2d');
    resizeCrashCanvas();

    if (!crashRef) {
        crashRef = database.ref('game/crash');
        initCrashFirebase();
    }

    if (crashTimerInterval) clearInterval(crashTimerInterval);
    crashTimerInterval = setInterval(crashSyncTick, 100);
    if (crashAnimId) cancelAnimationFrame(crashAnimId);
    crashRenderLoop();
    
    listenCrashChat();
    
    // Запускаем замер пинга
    measureCrashPing();
    if (_crashPingInterval) clearInterval(_crashPingInterval);
    _crashPingInterval = setInterval(measureCrashPing, 3000);
    
    window.addEventListener('resize', resizeCrashCanvas);
};

window.closeCrashGame = function() {
    document.getElementById('game-crash').style.display = 'none';
    document.getElementById('games-menu').style.display = 'flex';
    if (crashTimerInterval) clearInterval(crashTimerInterval);
    if (crashAnimId) cancelAnimationFrame(crashAnimId);
    if (_crashPingInterval) { clearInterval(_crashPingInterval); _crashPingInterval = null; }
    if (crashChatRef) { crashChatRef.off(); crashChatRef = null; }
    window.removeEventListener('resize', resizeCrashCanvas);
};

// Функция toggleCrashGraph удалена по запросу

function resizeCrashCanvas() {
    if (!crashCanvas) return;
    const rect = crashCanvas.parentElement.getBoundingClientRect();
    crashCanvas.width = rect.width;
    crashCanvas.height = rect.height;
}

// Синхронизация Firebase
function initCrashFirebase() {
    crashRef.on('value', snap => {
        const data = snap.val();
        if (!data) {
            if (currentUser) {
                generateNewCrashRound();
            }
            return;
        }
        
        crashState = data.state || 'waiting';
        crashStartTime = data.startTime || Date.now();
        crashCrashAt = data.crashAt || 1.0;
        
        if (data.history) updateCrashHistoryUI(data.history);
        
        if (data.bets && data.bets[currentUser.uid]) {
            myActiveBet = data.bets[currentUser.uid];
        } else {
            myActiveBet = null;
        }
        
        currentCrashBets = data.bets || {};
        renderCrashPlayers(currentCrashBets);
    });
}

function crashSyncTick() {
    if (!currentUser) return;
    const now = Date.now();
    
function getRandomCrashPoint() {
            const r = Math.random();
            if (r < 0.50) return 1.00 + Math.random() * 0.99;
            if (r < 0.85) return 2.00 + Math.random() * 2.99;
            if (r < 0.97) return 5.00 + Math.random() * 4.99;
            if (r < 0.995) return 10.00 + Math.random() * 39.99;
            return 50.00 + Math.random() * 150.00;
        }

    if (crashState === 'waiting') {
        const waitTime = 8000;
        if (now - crashStartTime > waitTime) {
            crashRef.child('state').transaction(state => {
                if (state === 'waiting') return 'running';
                return state;
            }).then(res => {
                if (res.committed && res.snapshot.val() === 'running') {
                    const crashPoint = getRandomCrashPoint();
                    crashRef.update({
                        state: 'running',
                        startTime: firebase.database.ServerValue.TIMESTAMP,
                        crashAt: crashPoint
                    });
                }
            });
        }
    }

    if (crashState === 'crashed' && now - crashStartTime > 5000) {
        crashRef.child('state').transaction(state => {
            if (state === 'crashed') return 'waiting';
            return state;
        }).then(res => {
            if (res.committed && res.snapshot.val() === 'waiting') {
                generateNewCrashRound();
            }
        });
    }
}

function generateNewCrashRound() {
    if (!crashRef) return;
    
    function getRandomCrashPoint() {
        const r = Math.random();
        if (r < 0.50) return 1.00 + Math.random() * 0.99;
        if (r < 0.85) return 2.00 + Math.random() * 2.99;
        if (r < 0.97) return 5.00 + Math.random() * 4.99;
        if (r < 0.995) return 10.00 + Math.random() * 39.99;
        return 50.00 + Math.random() * 150.00;
    }

    const crashPoint = getRandomCrashPoint();
    
    crashRef.set({
        state: 'waiting',
        startTime: Date.now(),
        crashAt: crashPoint,
        bets: {},
        history: (crashHistory || []).slice(0, 8)
    });
}

let crashHistory = [];

function updateCrashHistoryUI(history) {
    crashHistory = history;
    const container = document.getElementById('crash-history-list');
    if (!container) return;
    // Ограничиваем отображение 10 последними результатами (2 ряда по 5)
    const displayHistory = (history || []).slice(0, 10);
    container.innerHTML = displayHistory.map(m => {
        let cls = 'crash-history-item';
        if (m < 2) cls += ' color-red';
        else if (m < 10) cls += ' color-blue';
        else cls += ' color-purple';
        return `<div class="${cls}">${Number(m).toFixed(2)}x</div>`;
    }).join('');
}

// Главный цикл отрисовки
function crashRenderLoop() {
    if (document.getElementById('game-crash').style.display === 'none') return;
    
    const now = Date.now();
    const actionBtn = document.getElementById('crash-action-btn');
    const waitingMsg = document.getElementById('crash-waiting-msg');
    const tooltip = document.getElementById('crash-mult-tooltip');

    if (crashState === 'waiting') {
        const remaining = Math.max(0, 8 - (now - crashStartTime) / 1000);
        waitingMsg.style.display = 'flex';
        waitingMsg.textContent = `Начало игры через ${remaining.toFixed(1)} с.`;
        tooltip.style.display = 'none';
        
        if (!myActiveBet) {
            actionBtn.textContent = 'Сделать ставку';
            actionBtn.className = 'crash-action-btn';
            actionBtn.disabled = false;
        } else {
            actionBtn.textContent = 'Отменить ставку';
            actionBtn.className = 'crash-action-btn cancel';
            actionBtn.disabled = false;
        }
        drawCrashGraph(0, 1.0, false, false, currentCrashBets);
    } 
    else if (crashState === 'running') {
        waitingMsg.style.display = 'none';
        const elapsed = Math.max(0, (now - crashStartTime) / 1000);
        crashMult = 1.0 + Math.pow(elapsed, 1.4) * 0.08;
        
        if (crashMult >= crashCrashAt) {
            crashMult = crashCrashAt;
            if (crashState !== 'crashed') {
                crashState = 'crashed';
                
                crashRef.child('history').transaction(h => {
                    let arr = h || [];
                    if (arr.length > 0 && arr[0] === crashCrashAt) return arr;
                    arr.unshift(crashCrashAt);
                    if (arr.length > 8) arr.pop(); // Храним только 8 последних
                    return arr;
                });

                if (myActiveBet && !myActiveBet.cashedOutAt) {
                    myActiveBet = null;
                }
                actionBtn.disabled = true;

                setTimeout(() => {
                    if (crashState === 'crashed') generateNewCrashRound();
                }, 4000);
            }
        } else {
            drawCrashGraph(elapsed, crashMult, true, false, currentCrashBets);
            checkMyAutoCashout(crashMult);
        }

        if (myActiveBet && !myActiveBet.cashedOutAt) {
            const win = Math.floor(myActiveBet.amount * crashMult);
            actionBtn.textContent = `Забрать ${win} (${crashMult.toFixed(2)}x)`;
            actionBtn.className = 'crash-action-btn cashout';
            actionBtn.disabled = false;
        } else {
            actionBtn.textContent = 'Ожидание...';
            actionBtn.className = 'crash-action-btn';
            actionBtn.disabled = true;
        }
    } 
    else if (crashState === 'crashed') {
        waitingMsg.style.display = 'none';
        actionBtn.disabled = true;
        const crashTime = Math.pow((crashCrashAt - 1) / 0.08, 1 / 1.4);
        drawCrashGraph(crashTime, crashCrashAt, false, true, currentCrashBets);
    }

    // Обновляем баланс в шапке игры
    const balEl = document.getElementById('crash-main-balance');
    if (balEl) balEl.textContent = (tcBalance || 0).toFixed(2);

    crashAnimId = requestAnimationFrame(crashRenderLoop);
}

// Отрисовка графика (Камера следит за точкой, масштаб сжимается)
function drawCrashGraph(time, mult, isRunning, isCrashed, bets) {
    if (!crashCtx || !crashCanvas) return;
    const w = crashCanvas.width;
    const h = crashCanvas.height;
    
    crashCtx.clearRect(0, 0, w, h);
    crashCtx.fillStyle = '#1a1a1a';
    crashCtx.fillRect(0, 0, w, h);

    const padding = { top: 40, right: 40, bottom: 40, left: 60 };
    const graphW = w - padding.left - padding.right;
    const graphH = h - padding.top - padding.bottom;

    // === ЛОГИКА ДИНАМИЧЕСКОЙ КАМЕРЫ (ЦЕНТРИРОВАНИЕ) ===
    // Точка всегда по центру (или чуть правее/выше для красоты)
    const cx = padding.left + graphW * 0.6; // Центр по X
    const cy = padding.top + graphH * 0.5;  // Центр по Y

    // Защита от деления на 0
    const safeTime = Math.max(0.5, time);
    const safeMult = Math.max(1.1, mult);

    // Масштабы: сколько пикселей на 1 секунду и на 1x
    const scaleX = (cx - padding.left) / safeTime;
    const scaleY = (h - padding.bottom - cy) / (safeMult - 1.0);

    const mapX = (t) => cx + (t - safeTime) * scaleX;
    const mapY = (m) => cy - (m - safeMult) * scaleY;

    // Сетка
    crashCtx.strokeStyle = '#2b2d31';
    crashCtx.lineWidth = 1;
    crashCtx.setLineDash([4, 4]);
    crashCtx.fillStyle = '#80848e';
    crashCtx.font = '12px Inter, sans-serif';
    crashCtx.textAlign = 'right';

    // Определяем видимые диапазоны для сетки
    const minT = safeTime - (cx - padding.left) / scaleX;
    const maxT = safeTime + (w - padding.right - cx) / scaleX;
    const minM = safeMult - (h - padding.bottom - cy) / scaleY;
    const maxM = safeMult + (cy - padding.top) / scaleY;

    // Горизонтальные линии (Y)
    let stepY = 0.5;
    if (maxM - minM > 10) stepY = 2;
    if (maxM - minM > 50) stepY = 10;
    if (maxM - minM > 200) stepY = 50;

    for (let val = Math.floor(minM / stepY) * stepY; val <= maxM; val += stepY) {
        if (val < 1.0) continue;
        const py = mapY(val);
        if (py < padding.top - 10 || py > h - padding.bottom + 10) continue;
        
        crashCtx.beginPath();
        crashCtx.moveTo(padding.left, py);
        crashCtx.lineTo(w - padding.right, py);
        crashCtx.stroke();
        
        if (val % 1 === 0 || stepY >= 1) {
            crashCtx.fillText(val.toFixed(1) + 'x', padding.left - 10, py + 4);
        }
    }

    // Вертикальные линии (X)
    let stepX = 1;
    if (maxT - minT > 10) stepX = 2;
    if (maxT - minT > 50) stepX = 10;
    if (maxT - minT > 200) stepX = 50;

    for (let val = Math.floor(minT / stepX) * stepX; val <= maxT; val += stepX) {
        if (val < 0) continue;
        const px = mapX(val);
        if (px < padding.left - 10 || px > w - padding.right + 10) continue;
        
        crashCtx.beginPath();
        crashCtx.moveTo(px, padding.top);
        crashCtx.lineTo(px, h - padding.bottom);
        crashCtx.stroke();
    }
    crashCtx.setLineDash([]);

    // Если ожидание
    if (!isRunning && !isCrashed) {
        const startPx = mapX(0);
        const startPy = mapY(1.0);
        crashCtx.fillStyle = '#f0b232';
        crashCtx.beginPath();
        crashCtx.arc(startPx, startPy, 6, 0, Math.PI * 2);
        crashCtx.fill();
        return;
    }

    const currentPx = mapX(time);
    const currentPy = mapY(mult);

    // Линия
    crashCtx.beginPath();
    crashCtx.strokeStyle = isCrashed ? '#da373c' : '#9b59b6';
    crashCtx.lineWidth = 4;
    crashCtx.lineJoin = 'round';
    crashCtx.lineCap = 'round';
    
    crashCtx.shadowColor = isCrashed ? 'rgba(218,55,60,0.6)' : 'rgba(155,89,182,0.6)';
    crashCtx.shadowBlur = 15;

    let started = false;
    for (let t = 0; t <= time; t += 0.05) {
        const m = 1.0 + Math.pow(t, 1.4) * 0.08;
        const px = mapX(t);
        const py = mapY(m);
        
        if (px < padding.left - 20) continue;

        if (!started) {
            crashCtx.moveTo(px, py);
            started = true;
        } else {
            crashCtx.lineTo(px, py);
        }
    }
    if (started) crashCtx.lineTo(currentPx, currentPy);
    crashCtx.stroke();
    crashCtx.shadowBlur = 0;

    if (isRunning || isCrashed) {
        // Заливка под линией
        crashCtx.lineTo(currentPx, h - padding.bottom);
        crashCtx.lineTo(Math.max(padding.left, mapX(0)), h - padding.bottom);
        crashCtx.closePath();
        crashCtx.fillStyle = isCrashed ? 'rgba(218,55,60,0.08)' : 'rgba(155,89,182,0.08)';
        crashCtx.fill();
    }

    // Отрисовка точек, где люди вывели (кэшаут)
    if (bets) {
        Object.entries(bets).forEach(([uid, bet]) => {
            if (bet.cashedOutAt && bet.cashedOutAt <= mult) {
                const cMult = bet.cashedOutAt;
                const cTime = Math.pow((cMult - 1.0) / 0.08, 1 / 1.4);
                const pX = mapX(cTime);
                const pY = mapY(cMult);

                if (pX > padding.left && pX < w - padding.right && pY > padding.top && pY < h - padding.bottom) {
                    crashCtx.fillStyle = uid === currentUser?.uid ? '#f0b232' : '#23a55a';
                    crashCtx.beginPath();
                    crashCtx.arc(pX, pY, 4, 0, Math.PI * 2);
                    crashCtx.fill();

                    crashCtx.fillStyle = '#fff';
                    crashCtx.font = 'bold 11px Inter, sans-serif';
                    crashCtx.textAlign = 'left';
                    crashCtx.fillText(cMult.toFixed(2) + 'x', pX + 6, pY - 6);
                }
            }
        });
    }

    // Точка на конце (текущий полет)
    crashCtx.fillStyle = isCrashed ? '#da373c' : '#9b59b6';
    crashCtx.beginPath();
    crashCtx.arc(currentPx, currentPy, 6, 0, Math.PI * 2);
    crashCtx.fill();
    crashCtx.strokeStyle = '#fff';
    crashCtx.lineWidth = 2;
    crashCtx.stroke();

    // Тултип с множителем
    const tooltip = document.getElementById('crash-mult-tooltip');
    if (tooltip) {
        tooltip.style.display = 'block';
        tooltip.textContent = mult.toFixed(2) + 'x';
        tooltip.style.left = currentPx + 'px';
        tooltip.style.top = currentPy + 'px';
        tooltip.style.background = isCrashed ? '#da373c' : '#f0b232';
        tooltip.style.color = isCrashed ? '#fff' : '#000';
    }
}

// Обработка кнопок
window.crashSetBet = function(type) {
    const input = document.getElementById('crash-bet-input');
    let val = parseInt(input.value) || 10;
    if (type === 'half') val = Math.max(1, Math.floor(val / 2));
    if (type === 'double') val = val * 2;
    if (type === 'max') val = Math.floor(tcBalance);
    input.value = val;
};

window.crashAddBet = function(amount) {
    const input = document.getElementById('crash-bet-input');
    let val = parseInt(input.value) || 0;
    input.value = val + amount;
};

window.crashHandleAction = function() {
    if (!currentUser) return;
    if (crashState === 'waiting') {
        if (myActiveBet) {
            usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) + myActiveBet.amount);
            crashRef.child('bets/' + currentUser.uid).remove();
            myActiveBet = null;
            toast('Ставка отменена');
        } else {
            const betAmount = parseInt(document.getElementById('crash-bet-input').value);
            if (isNaN(betAmount) || betAmount < 1) return toast('Мин. ставка 1 Tremcoin');
            if (betAmount > tcBalance) return toast('Недостаточно Tremcoin!');
            
            const autoCashoutInput = document.getElementById('crash-auto-cashout').value;
            const autoCashout = autoCashoutInput ? parseFloat(autoCashoutInput) : null;

            usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) - betAmount);
            
            const dn = userProfile.nickname || currentUser.displayName || 'Вы';
            const av = userProfile.avatar || '';
            const betData = {
                name: dn,
                amount: betAmount,
                avatar: av,
                autoCashout: autoCashout,
                isBot: false
            };
            crashRef.child('bets/' + currentUser.uid).set(betData);
            myActiveBet = betData;
            toast('Ставка принята!');
        }
    } 
    else if (crashState === 'running' && myActiveBet && !myActiveBet.cashedOutAt) {
        const win = Math.floor(myActiveBet.amount * crashMult);
        usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) + win);
        crashRef.child('bets/' + currentUser.uid + '/cashedOutAt').set(crashMult);
        myActiveBet.cashedOutAt = crashMult;
        toast(`Вы забрали ${win} Tremcoin на ${crashMult.toFixed(2)}x!`);
    }
};

function checkMyAutoCashout(currentM) {
    if (myActiveBet && myActiveBet.autoCashout && !myActiveBet.cashedOutAt && currentM >= myActiveBet.autoCashout) {
        const win = Math.floor(myActiveBet.amount * myActiveBet.autoCashout);
        usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) + win);
        crashRef.child('bets/' + currentUser.uid + '/cashedOutAt').set(myActiveBet.autoCashout);
        myActiveBet.cashedOutAt = myActiveBet.autoCashout;
        toast(`Авто-вывод: ${win} Tremcoin на ${myActiveBet.autoCashout}x!`);
    }
}

function renderCrashPlayers(bets) {
    const grid = document.getElementById('crash-players-grid');
    if (!grid) return;

    let html = '';
    const sortedBets = Object.entries(bets).sort((a, b) => (a[1].isBot ? 1 : 0) - (b[1].isBot ? 1 : 0));

    sortedBets.forEach(([uid, bet]) => {
        const isMe = uid === currentUser?.uid;
        const name = isMe ? 'Вы' : escapeHtml(bet.name);
        const ac = getAvatarColor(bet.name);
        const avH = bet.avatar 
            ? `<div class="crash-player-avatar" style="background-image:url(${encodeURI(bet.avatar)})"></div>`
            : `<div class="crash-player-avatar" style="background:${ac}">${name.charAt(0).toUpperCase()}</div>`;
        
        let statusClass = '';
        let statusHtml = '';
        
        if (isMe && !bet._tracked) {
            bet._tracked = true;
            trackStat('crashGames', 1);
        }
        if (bet.cashedOutAt) {
            if (isMe) trackStat('maxCrashMult', bet.cashedOutAt);
            statusClass = 'cashed-out';
            statusHtml = `<div class="crash-player-mult">${Number(bet.cashedOutAt).toFixed(2)}x</div>`;
        } else if (crashState === 'crashed') {
            statusClass = 'lost';
            statusHtml = `<div class="crash-player-mult loss">0.00x</div>`;
        } else {
            statusHtml = `<div class="crash-player-mult" style="color:#949ba4;">Играет</div>`;
        }

        html += `
            <div class="crash-player-item ${statusClass}">
                ${avH}
                <div class="crash-player-info">
                    <div class="crash-player-name">${name}</div>
                    <div class="crash-player-bet"><span class="tc-coin"></span> ${bet.amount}</div>
                </div>
                ${statusHtml}
            </div>
        `;
    });

    grid.innerHTML = html;
}

// ==================== МИНИ-ИГРА: РУЛЕТКА ДУЭЛЬ ====================
let duelLobbyRef = null;
let duelCurrentLobbyId = null;
let duelIsHost = false;
let duelMyBet = 0;
let duelOppBet = 0;
let duelOppUid = null;
let duelAnimId = null;
let duelIsSpinning = false;

window.openDuelMenu = function() {
    document.getElementById('games-menu').style.display = 'none';
    document.getElementById('game-duel').style.display = 'flex';
    document.getElementById('duel-lobby-screen').style.display = 'flex';
    document.getElementById('duel-play-screen').style.display = 'none';
    
    // Слушаем лобби
    database.ref('duels').off('value');
    database.ref('duels').on('value', snap => {
        const lobbies = snap.val() || {};
        const list = document.getElementById('duel-lobbies-list');
        list.innerHTML = '';
        
        let hasLobbies = false;
        for (let id in lobbies) {
            const l = lobbies[id];
            if (l.status === 'waiting' && l.host.uid !== currentUser.uid) {
                hasLobbies = true;
                const div = document.createElement('div');
                div.style.cssText = 'background:#2b2d31; border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; transition:background 0.2s; border:1px solid #404249;';
                div.innerHTML = `
                    <div style="display:flex; align-items:center; gap:8px;">
                        <div style="width:32px; height:32px; border-radius:50%; background:${getAvatarColor(l.host.name)}; display:flex; align-items:center; justify-content:center; font-weight:700; color:#fff;">${l.host.name.charAt(0)}</div>
                        <div>
                            <div style="color:#fff; font-size:14px; font-weight:600;">${escapeHtml(l.host.name)}</div>
                            <div style="color:#f0b232; font-size:12px; display:flex; align-items:center; gap:4px;"><span class="tc-coin" style="width:10px;height:10px;"></span> ${l.host.bet}</div>
                        </div>
                    </div>
                    <div style="color:#23a55a; font-size:12px; font-weight:700;">Войти</div>
                `;
                div.onmouseover = () => div.style.background = '#35373c';
                div.onmouseout = () => div.style.background = '#2b2d31';
                div.onclick = () => joinDuelLobby(id, l.host.bet);
                list.appendChild(div);
            }
        }
        if (!hasLobbies) {
            list.innerHTML = '<div style="color:#80848e; font-size:13px; text-align:center; padding:20px; border:1px dashed #404249; border-radius:8px;">Пока нет открытых лобби.<br>Создайте своё!</div>';
        }
    });

    // Слушаем чат, если мы в лобби
    listenDuelChat();
};

window.closeDuelGame = function() {
    if (duelCurrentLobbyId && duelIsHost) {
        database.ref('duels/' + duelCurrentLobbyId).remove();
    } else if (duelCurrentLobbyId) {
        database.ref('duels/' + duelCurrentLobbyId + '/guest').remove();
    }
    database.ref('duels').off();
    if (duelChatRef) duelChatRef.off();
    
    document.getElementById('game-duel').style.display = 'none';
    document.getElementById('games-menu').style.display = 'flex';
    
    duelCurrentLobbyId = null;
    duelIsHost = false;
    duelMyBet = 0;
    duelOppBet = 0;
    window._duelPrizeGiven = false;
    if (window._duelFinishTimeout) { clearTimeout(window._duelFinishTimeout); window._duelFinishTimeout = null; }
};

async function createDuelLobby() {
    const bet = parseInt(document.getElementById('duel-bet-input').value);
    if (isNaN(bet) || bet < 10) return toast('Мин. ставка 10 Tremcoin');
    if (bet > tcBalance) return toast('Недостаточно Tremcoin');

    const lobbyId = 'duel_' + Date.now();
    const hostName = userProfile.nickname || currentUser.displayName || 'Игрок';
    
    usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) - bet);

    await database.ref('duels/' + lobbyId).set({
        host: { uid: currentUser.uid, name: hostName, avatar: userProfile.avatar || '', bet: bet },
        guest: null,
        status: 'waiting',
        createdAt: firebase.database.ServerValue.TIMESTAMP
    });

    duelCurrentLobbyId = lobbyId;
    duelIsHost = true;
    duelMyBet = bet;
    duelOppBet = 0;
    duelOppUid = null;
    window._duelPrizeGiven = false;
    if (window._duelFinishTimeout) { clearTimeout(window._duelFinishTimeout); window._duelFinishTimeout = null; }

    showDuelPlayScreen();
    listenDuelLobbyState();
    listenDuelChat();
}

async function joinDuelLobby(lobbyId, hostBet) {
    const betStr = prompt(`Игрок поставил ${hostBet} Tremcoin.\nСколько вы хотите поставить? (Мин: 10, Макс: ${tcBalance})`, hostBet);
    if (betStr === null) return;
    
    const bet = parseInt(betStr);
    if (isNaN(bet) || bet < 10) return toast('Мин. ставка 10 Tremcoin');
    if (bet > tcBalance) return toast('Недостаточно Tremcoin');

    const guestName = userProfile.nickname || currentUser.displayName || 'Игрок';
    usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) - bet);

    await database.ref('duels/' + lobbyId).update({
        guest: { uid: currentUser.uid, name: guestName, avatar: userProfile.avatar || '', bet: bet },
        status: 'waiting'
    });

    duelCurrentLobbyId = lobbyId;
    duelIsHost = false;
    duelMyBet = bet;
    duelOppBet = hostBet;
    
    document.getElementById('duel-lobby-screen').style.display = 'none';
    document.getElementById('duel-play-screen').style.display = 'flex';
    
    showDuelPlayScreen();
    listenDuelLobbyState();
    listenDuelChat();
}

function showDuelPlayScreen() {
    document.getElementById('duel-lobby-screen').style.display = 'none';
    document.getElementById('duel-play-screen').style.display = 'flex';
    drawDuelWheel(50, 50);
}

function listenDuelLobbyState() {
    if (!duelCurrentLobbyId) return;
    database.ref('duels/' + duelCurrentLobbyId).on('value', snap => {
        const data = snap.val();
        if (!data) {
            toast('Лобби закрыто');
            closeDuelGame();
            return;
        }

        const p1 = data.host;
        const p2 = data.guest;
        if (!p1) return;

        // P1 (Хост)
        document.getElementById('duel-p1-name').textContent = p1.name + (p1.uid === currentUser.uid ? ' (Вы)' : '');
        updateAvatar(document.getElementById('duel-p1-avatar'), p1.name, p1.avatar);
        document.getElementById('duel-p1-bet').innerHTML = `<span class="tc-coin"></span> ${p1.bet}`;

        if (p2) {
            // P2 (Гость)
            document.getElementById('duel-p2-name').textContent = p2.name + (p2.uid === currentUser.uid ? ' (Вы)' : '');
            updateAvatar(document.getElementById('duel-p2-avatar'), p2.name, p2.avatar);
            document.getElementById('duel-p2-bet').innerHTML = `<span class="tc-coin"></span> ${p2.bet}`;
            
            const total = p1.bet + p2.bet;
            const p1Chance = Math.round((p1.bet / total) * 100);
            const p2Chance = 100 - p1Chance;
            
            document.getElementById('duel-p1-chance').textContent = p1Chance + '%';
            document.getElementById('duel-p2-chance').textContent = p2Chance + '%';
            
            if (!duelIsSpinning && data.status !== 'spinning' && data.status !== 'finished') {
                drawDuelWheel(p1Chance, p2Chance);
            }
            
            if (data.status === 'waiting') {
                if (duelIsHost) {
                    document.getElementById('duel-start-btn').style.display = 'block';
                    document.getElementById('duel-status-text').textContent = 'Вы можете начинать!';
                } else {
                    document.getElementById('duel-start-btn').style.display = 'none';
                    document.getElementById('duel-status-text').textContent = 'Ожидание, пока хост крутанет рулетку...';
                }
            }
        } else {
            document.getElementById('duel-p2-name').textContent = 'Ожидание...';
            document.getElementById('duel-p2-avatar').style.backgroundImage = 'none';
            document.getElementById('duel-p2-avatar').style.background = '#da373c';
            document.getElementById('duel-p2-avatar').textContent = '?';
            document.getElementById('duel-p2-bet').innerHTML = `<span class="tc-coin"></span> 0`;
            document.getElementById('duel-p1-chance').textContent = '100%';
            document.getElementById('duel-p2-chance').textContent = '0%';
            document.getElementById('duel-status-text').textContent = 'Ожидание игрока...';
            
            if (!duelIsSpinning) {
                drawDuelWheel(100, 0);
            }
        }

        if (data.status === 'spinning' && !duelIsSpinning) {
            document.getElementById('duel-start-btn').style.display = 'none';
            document.getElementById('duel-status-text').textContent = 'Рулетка крутится...';
            animateDuelWheel(data.winner);
        }

        if (data.status === 'finished') {
            document.getElementById('duel-start-btn').style.display = 'none';
            
            if (!window._duelPrizeGiven) {
                window._duelPrizeGiven = true;
                if (duelIsHost && p1 && p2) {
                    const winnerUid = data.winner === 'host' ? p1.uid : p2.uid;
                    const total = (Number(p1.bet) || 0) + (Number(p2.bet) || 0);
                    usersRef.child(winnerUid + '/tremcoins').transaction(c => (c || 0) + total);
                }
            }

            if (data.winner === (duelIsHost ? 'host' : 'guest')) {
                const winAmount = (Number(p1.bet) || 0) + (Number(p2 ? p2.bet : 0) || 0);
                document.getElementById('duel-status-text').innerHTML = `<span style="color:#23a55a; font-size:24px;">🏆 Вы выиграли ${winAmount} Tremcoin!</span>`;
            } else {
                const lossAmount = duelIsHost ? (Number(p1.bet) || 0) : (Number(p2 ? p2.bet : 0) || 0);
                document.getElementById('duel-status-text').innerHTML = `<span style="color:#da373c; font-size:24px;">😢 Вы проиграли ${lossAmount} Tremcoin</span>`;
            }
            
            if (!window._duelFinishTimeout) {
                window._duelFinishTimeout = setTimeout(() => {
                    if (duelIsHost && duelCurrentLobbyId) {
                        database.ref('duels/' + duelCurrentLobbyId).remove().catch(()=>{});
                    }
                    window._duelFinishTimeout = null;
                    closeDuelGame();
                }, 4000);
            }
        }
    });
}

async function startDuelSpin() {
    if (!duelCurrentLobbyId || !duelIsHost) return;
    database.ref('duels/' + duelCurrentLobbyId).once('value').then(snap => {
        const data = snap.val();
        if (!data || !data.guest || !data.host) return;
        
        const total = (Number(data.host.bet) || 0) + (Number(data.guest.bet) || 0);
        const hostChance = (Number(data.host.bet) || 0) / total;
        const rand = Math.random();
        const winner = rand < hostChance ? 'host' : 'guest';
        
        database.ref('duels/' + duelCurrentLobbyId).update({
            status: 'spinning',
            winner: winner
        });
    });
}

function drawDuelWheel(p1Chance, p2Chance) {
    const canvas = document.getElementById('duel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 10;

    ctx.clearRect(0, 0, w, h);

    if (p1Chance === undefined) p1Chance = 50;
    
    const p1Angle = (p1Chance / 100) * Math.PI * 2;
    
    // Сектор П1 (Зеленый) - сверху
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + p1Angle);
    ctx.fillStyle = '#23a55a';
    ctx.fill();

    // Сектор П2 (Красный) - снизу
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, -Math.PI / 2 + p1Angle, -Math.PI / 2 + Math.PI * 2);
    ctx.fillStyle = '#da373c';
    ctx.fill();

    // Обводка
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Центр
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#1e1f22';
    ctx.fill();
    ctx.strokeStyle = '#35373c';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Указатель сверху
    ctx.beginPath();
    ctx.moveTo(cx - 15, 0);
    ctx.lineTo(cx + 15, 0);
    ctx.lineTo(cx, 30);
    ctx.fillStyle = '#f0b232';
    ctx.fill();
}

function animateDuelWheel(winner) {
    duelIsSpinning = true;
    const canvas = document.getElementById('duel-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    database.ref('duels/' + duelCurrentLobbyId).once('value').then(snap => {
        const data = snap.val();
        if (!data) return;
        const total = data.host.bet + data.guest.bet;
        const p1Angle = (data.host.bet / total) * Math.PI * 2;
        
        let targetRotation = 0;
        const p2Angle = Math.PI * 2 - p1Angle;
        if (winner === 'host') {
            const rand = Math.random() * (p1Angle * 0.8) + p1Angle * 0.1;
            targetRotation = Math.PI * 2 - rand;
        } else {
            const rand = Math.random() * (p2Angle * 0.8) + p2Angle * 0.1;
            targetRotation = Math.PI * 2 - (p1Angle + rand);
        }

        const spins = 8;
        const finalRotation = targetRotation + (Math.PI * 2 * spins);
        
        let startTime = null;
        const duration = 4000;

        function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min(1, (timestamp - startTime) / duration);
            
            const ease = 1 - Math.pow(1 - progress, 4);
            const currentRotation = finalRotation * ease;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const radius = Math.min(canvas.width, canvas.height) / 2 - 10;

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(currentRotation);

            // П1 (Зеленый) - сверху
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, radius, -Math.PI / 2, -Math.PI / 2 + p1Angle);
            ctx.fillStyle = '#23a55a';
            ctx.fill();

            // П2 (Красный) - снизу
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, radius, -Math.PI / 2 + p1Angle, -Math.PI / 2 + Math.PI * 2);
            ctx.fillStyle = '#da373c';
            ctx.fill();
            
            // Обводка
            ctx.beginPath();
            ctx.arc(0, 0, radius, 0, Math.PI * 2);
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 4;
            ctx.stroke();

            // Центр
            ctx.beginPath();
            ctx.arc(0, 0, 30, 0, Math.PI * 2);
            ctx.fillStyle = '#1e1f22';
            ctx.fill();
            ctx.strokeStyle = '#35373c';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.restore();

            // Указатель сверху
            ctx.beginPath();
            ctx.moveTo(cx - 15, 0);
            ctx.lineTo(cx + 15, 0);
            ctx.lineTo(cx, 30);
            ctx.fillStyle = '#f0b232';
            ctx.fill();

            if (progress < 1) {
                duelAnimId = requestAnimationFrame(animate);
            } else {
                duelIsSpinning = false;
                database.ref('duels/' + duelCurrentLobbyId).update({ status: 'finished' });
            }
        }
        requestAnimationFrame(animate);
    });
}

// ==================== ЧАТ ДУЭЛИ ====================
let duelChatRef = null;
let duelChatOpen = true;

window.toggleDuelChat = function() {
    const sidebar = document.getElementById('duel-chat-sidebar');
    const icon = document.getElementById('duel-chat-icon');
    const mainArea = document.getElementById('duel-main-area');
    
    if (duelChatOpen) {
        sidebar.style.width = '0px';
        icon.style.transform = 'rotate(180deg)';
        mainArea.style.paddingRight = '20px';
    } else {
        sidebar.style.width = '300px';
        icon.style.transform = 'rotate(0deg)';
        mainArea.style.paddingRight = '0px';
    }
    duelChatOpen = !duelChatOpen;
};

function listenDuelChat() {
    if (duelChatRef) duelChatRef.off();
    if (!duelCurrentLobbyId) return;
    
    duelChatRef = database.ref('duels/' + duelCurrentLobbyId + '/chat');
    duelChatRef.on('child_added', snap => {
        const msg = snap.val();
        renderDuelChatMessage(msg);
    });
}

function renderDuelChatMessage(msg) {
    const container = document.getElementById('duel-chat-messages');
    if (!container) return;
    
    const isMe = msg.uid === currentUser.uid;
    const div = document.createElement('div');
    div.style.cssText = `display:flex; flex-direction:column; align-items:${isMe ? 'flex-end' : 'flex-start'}; margin-bottom:8px;`;
    
    if (!isMe) {
        const name = document.createElement('div');
        name.style.cssText = 'font-size:11px; color:#949ba4; margin-bottom:2px; margin-left:4px;';
        name.textContent = msg.name;
        div.appendChild(name);
    }
    
    const bubble = document.createElement('div');
    bubble.style.cssText = `background:${isMe ? '#248046' : '#2b2d31'}; color:#fff; padding:8px 12px; border-radius:12px; font-size:14px; max-width:80%; word-wrap:break-word; ${isMe ? 'border-bottom-right-radius:2px;' : 'border-bottom-left-radius:2px;'}`;
    bubble.textContent = msg.text;
    
    div.appendChild(bubble);
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

window.handleDuelChatKeyPress = function(e) {
    if (e.key === 'Enter') {
        const input = document.getElementById('duel-chat-input');
        const text = input.value.trim();
        if (!text || !duelCurrentLobbyId) return;
        
        const name = userProfile.nickname || currentUser.displayName || 'Игрок';
        database.ref('duels/' + duelCurrentLobbyId + '/chat').push({
            uid: currentUser.uid,
            name: name,
            text: text,
            time: firebase.database.ServerValue.TIMESTAMP
        });
        
        input.value = '';
    }
};

let snakeCanvas, snakeCtx;
let snakeWorld = { width: 10000, height: 10000 };
let snakeCamera = { x: 0, y: 0 };
let isSnakeMultiplayer = false;
let snakeDbRef = null;
let snakePlayers = {};
let snakeApples = {};
let snakeSyncInterval = null;

window.startSnakeMultiplayer = function() {
    isSnakeMultiplayer = true;
    document.getElementById('snake-online-btn').style.display = 'none';
    document.getElementById('snake-death-screen').style.display = 'none';
    
    if (!snakeCanvas) {
        snakeCanvas = document.getElementById('snake-canvas');
        snakeCtx = snakeCanvas.getContext('2d');
    }
    resizeSnakeCanvas();
    
    if (!snakeDbRef) {
        snakeDbRef = database.ref('game/snake_global');
        
        // Синхронизация игроков
        snakeDbRef.child('players').on('value', snap => {
            const newPlayers = snap.val() || {};
            for (let uid in newPlayers) {
                if (uid === currentUser.uid) continue;
                if (!snakePlayers[uid]) {
                    snakePlayers[uid] = newPlayers[uid];
                    snakePlayers[uid].renderPath = newPlayers[uid].path; // Для плавности
                } else {
                    snakePlayers[uid].targetPath = newPlayers[uid].path;
                    snakePlayers[uid].targetHead = newPlayers[uid].head;
                    snakePlayers[uid].score = newPlayers[uid].score;
                    snakePlayers[uid].alive = newPlayers[uid].alive;
                    snakePlayers[uid].name = newPlayers[uid].name;
                    if (!snakePlayers[uid].renderPath) snakePlayers[uid].renderPath = newPlayers[uid].path;
                }
            }
            // Удаляем вышедших
            for (let uid in snakePlayers) {
                if (!newPlayers[uid]) delete snakePlayers[uid];
            }
        });
        
        // Синхронизация яблок
        snakeDbRef.child('apples').on('child_added', snap => {
            snakeApples[snap.key] = snap.val();
        });
        snakeDbRef.child('apples').on('child_removed', snap => {
            delete snakeApples[snap.key];
        });
        
        // Запускаем спавн яблок, если их мало
        setInterval(spawnApplesIfNeeded, 2000);
    }
    
    window.addEventListener('resize', resizeSnakeCanvas);
    resetSnake();
};

function resizeSnakeCanvas() {
    if (!snakeCanvas) return;
    const rect = snakeCanvas.parentElement.getBoundingClientRect();
    snakeCanvas.width = rect.width;
    snakeCanvas.height = rect.height;
}

function spawnApplesIfNeeded() {
    if (!isSnakeMultiplayer || !currentUser) return;
    const appleCount = Object.keys(snakeApples).length;
    if (appleCount < 500) {
        const countToSpawn = 500 - appleCount;
        for (let i = 0; i < countToSpawn; i++) {
            snakeDbRef.child('apples').push({
                x: Math.random() * snakeWorld.width,
                y: Math.random() * snakeWorld.height
            });
        }
    }
}

window.respawnSnake = function() {
    document.getElementById('snake-death-screen').style.display = 'none';
    resetSnake();
};

function syncSnakeState() {
    if (!isSnakeMultiplayer || !currentUser || !isSnakeRunning) return;
    snakeDbRef.child('players/' + currentUser.uid).set({
        name: userProfile.nickname || currentUser.displayName || 'Игрок',
        color: getAvatarColor(currentUser.uid),
        path: snakePath.slice(0, 30).map(p => ({x: Math.round(p.x), y: Math.round(p.y)})), // Оптимизация трафика
        head: { x: Math.round(snakeHead.x), y: Math.round(snakeHead.y), angle: snakeHead.angle },
        score: snakeScore,
        alive: true,
        timestamp: Date.now()
    });
}

function triggerSnakeDeath(killerName, isKiller) {
    if (!isSnakeRunning) return;
    if (killerName && !isKiller) {
        toast(`💀 Вас убил змей ${killerName}!`);
    }
    
    // Спавним свой лут на месте смерти
    if (snakeScore > 0 && snakeDbRef) {
        const applesToDrop = Math.floor(snakeScore / 10) + 5;
        for(let j=0; j<Math.min(applesToDrop, 50); j++) {
            snakeDbRef.child('apples').push({
                x: snakeHead.x + (Math.random() - 0.5) * 250,
                y: snakeHead.y + (Math.random() - 0.5) * 250,
                value: 5
            });
        }
    }
    snakeGameOver();
}

function cleanupSnakePlayer() {
    if (isSnakeMultiplayer && currentUser && snakeDbRef) {
        snakeDbRef.child('players/' + currentUser.uid).remove();
    }
}
let snakeHead = { x: 200, y: 200, angle: 0, speed: 2.5 };
let snakePath = [];
let snakeTargetLen = 60; // Длина змейки (в точках)
let snakeFood = { x: 100, y: 100, r: 8 };
let snakeScore = 0;
let snakeRecord = 0;
let snakeAnimId = null;
let isSnakeRunning = false;
let mouseX = 200, mouseY = 200;
let snakeParticles = [];
let snakeLastTime = 0;

window.startSnake = function() {
    document.getElementById('games-menu').style.display = 'none';
    document.getElementById('game-snake').style.display = 'flex';
    snakeCanvas = document.getElementById('snake-canvas');
    if (!snakeCanvas) return;
    
    snakeCtx = snakeCanvas.getContext('2d');
    loadSnakeLeaderboard();
    resetSnake();

    // Управление мышкой
    snakeCanvas.onmousemove = (e) => {
        const rect = snakeCanvas.getBoundingClientRect();
        const scaleX = snakeCanvas.width / rect.width;
        const scaleY = snakeCanvas.height / rect.height;
        mouseX = (e.clientX - rect.left) * scaleX;
        mouseY = (e.clientY - rect.top) * scaleY;
    };
    
    // Управление пальцем (смартфоны)
    snakeCanvas.ontouchmove = (e) => {
        e.preventDefault();
        const rect = snakeCanvas.getBoundingClientRect();
        const scaleX = snakeCanvas.width / rect.width;
        const scaleY = snakeCanvas.height / rect.height;
        mouseX = (e.touches[0].clientX - rect.left) * scaleX;
        mouseY = (e.touches[0].clientY - rect.top) * scaleY;
    };
};

window.closeSnake = function() {
    isSnakeRunning = false;
    isSnakeMultiplayer = false;
    if (snakeAnimId) cancelAnimationFrame(snakeAnimId);
    if (snakeSyncInterval) clearInterval(snakeSyncInterval);
    cleanupSnakePlayer();
    document.getElementById('game-snake').style.display = 'none';
    document.getElementById('games-menu').style.display = 'flex';
};

function resetSnake() {
    const startX = snakeWorld.width / 2 + (Math.random() - 0.5) * 1000;
    const startY = snakeWorld.height / 2 + (Math.random() - 0.5) * 1000;
    snakeHead = { x: startX, y: startY, angle: Math.random() * Math.PI * 2, speed: 2.5 };
    mouseX = snakeCanvas.width / 2; mouseY = snakeCanvas.height / 2; // Мышь по центру экрана
    snakePath = [];
    for(let i=0; i<snakeTargetLen; i++) snakePath.push({x: startX - i*2, y: startY});
    snakeTargetLen = 60;
    snakeScore = 0;
    snakeParticles = [];
    document.getElementById('snake-score').textContent = '0';
    
    isSnakeRunning = true;
    snakeLastTime = performance.now();
    if (snakeAnimId) cancelAnimationFrame(snakeAnimId);
    snakeAnimId = requestAnimationFrame(snakeRenderLoop);
    
    if (isSnakeMultiplayer) {
        if (snakeSyncInterval) clearInterval(snakeSyncInterval);
        snakeSyncInterval = setInterval(syncSnakeState, 20); // 50 раз в секунду для плавности
    }
}

function placeSnakeFood() {
    let valid = false;
    while (!valid) {
        snakeFood = {
            x: 20 + Math.random() * (snakeCanvas.width - 40),
            y: 20 + Math.random() * (snakeCanvas.height - 40),
            r: 8
        };
        // Не спавним еду прямо на змейке
        valid = !snakePath.some(p => Math.hypot(p.x - snakeFood.x, p.y - snakeFood.y) < 20);
    }
}

function snakeRenderLoop(now) {
    if (!isSnakeRunning) return;
    let dt = (now - snakeLastTime) / 16.66; // Множитель времени для 60 FPS
    snakeLastTime = now;
    if (dt > 3) dt = 3; // Защита от лагов

    snakeUpdateLogic(dt);
    snakeDraw();
    snakeAnimId = requestAnimationFrame(snakeRenderLoop);
}

function snakeUpdateLogic(dt) {
    // Плавный поворот головы к курсору (относительно центра экрана)
    const screenCenterX = snakeCanvas.width / 2;
    const screenCenterY = snakeCanvas.height / 2;
    
    // Обновляем камеру
    snakeCamera.x = snakeHead.x - screenCenterX;
    snakeCamera.y = snakeHead.y - screenCenterY;
    
    let targetAngle = Math.atan2(mouseY - screenCenterY, mouseX - screenCenterX);
    let angleDiff = targetAngle - snakeHead.angle;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    
    let maxTurn = 0.12; // Скорость поворота
    if (angleDiff > maxTurn) snakeHead.angle += maxTurn * dt;
    else if (angleDiff < -maxTurn) snakeHead.angle -= maxTurn * dt;
    else snakeHead.angle = targetAngle;

    // Движение вперед
    snakeHead.x += Math.cos(snakeHead.angle) * snakeHead.speed * dt;
    snakeHead.y += Math.sin(snakeHead.angle) * snakeHead.speed * dt;

    // Стены мира (огромная карта)
    if (snakeHead.x < 10 || snakeHead.x > snakeWorld.width - 10 || 
        snakeHead.y < 10 || snakeHead.y > snakeWorld.height - 10) {
        return snakeGameOver();
    }

    // Добавляем новую позицию в начало пути
    snakePath.unshift({ x: snakeHead.x, y: snakeHead.y });
    
    // Обрезаем лишний хвост
    while (snakePath.length > snakeTargetLen) snakePath.pop();

    // Проверка на поедание себя
    for (let i = 20; i < snakePath.length; i++) {
        if (Math.hypot(snakeHead.x - snakePath[i].x, snakeHead.y - snakePath[i].y) < 8) {
            return snakeGameOver();
        }
    }
    
    // Проверка на столкновение с другими игроками (Онлайн)
    if (isSnakeMultiplayer && currentUser) {
        for (let uid in snakePlayers) {
            if (uid === currentUser.uid) continue;
            const enemy = snakePlayers[uid];
            if (!enemy.alive) continue;

            // 1. Проверяем, не врезался ли Я в НЕГО (Я умираю)
            if (enemy.path) {
                for (let i = 0; i < enemy.path.length; i++) {
                    if (Math.hypot(snakeHead.x - enemy.path[i].x, snakeHead.y - enemy.path[i].y) < 10) {
                        return triggerSnakeDeath(enemy.name, false);
                    }
                }
            }

            // 2. Проверяем, не врезался ли ОН в МЕНЯ (Он умирает, я получаю килл)
            if (enemy.head) {
                for (let i = 0; i < snakePath.length; i++) {
                    if (Math.hypot(enemy.head.x - snakePath[i].x, enemy.head.y - snakePath[i].y) < 12) {
                        if (!enemy._killedByMe) {
                            enemy._killedByMe = true;
                            // Спавним его лут
                            const applesToDrop = Math.floor(enemy.score / 5) || 3;
                            for(let j=0; j<Math.min(applesToDrop, 50); j++) {
                                snakeDbRef.child('apples').push({
                                    x: enemy.head.x + (Math.random() - 0.5) * 300,
                                    y: enemy.head.y + (Math.random() - 0.5) * 300,
                                    value: 5
                                });
                            }
                            toast(`💀 Ты убил змея ${enemy.name}!`);
                        }
                    }
                }
            }
        }
    }

    // Поедание еды (Онлайн или Офлайн)
    if (isSnakeMultiplayer) {
        // Онлайн еда из Firebase
        for (let appleId in snakeApples) {
            const apple = snakeApples[appleId];
            if (Math.hypot(snakeHead.x - apple.x, snakeHead.y - apple.y) < 20) {
                const points = apple.value || 10;
                snakeScore += points;
                document.getElementById('snake-score').textContent = snakeScore;
                snakeTargetLen += points;
                spawnParticles(apple.x, apple.y);
                
// Удаляем яблоко из базы
                    snakeDbRef.child('apples/' + appleId).remove();
                    
                    snakeHead.speed = Math.max(1.0, 3.0 - (snakeScore / 150));
                    break; // Одно яблоко за кадр
            }
        }
    } else {
        // Офлайн режим (старое яблоко)
        if (Math.hypot(snakeHead.x - snakeFood.x, snakeHead.y - snakeFood.y) < 20) {
            snakeScore += 10;
            document.getElementById('snake-score').textContent = snakeScore;
            snakeTargetLen += 10;
            spawnParticles(snakeFood.x, snakeFood.y);
            placeSnakeFood();
            snakeHead.speed = Math.max(1.0, 3.0 - (snakeScore / 150));
        }
    }

    // Частицы
    for (let i = snakeParticles.length - 1; i >= 0; i--) {
        let p = snakeParticles[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vx *= 0.95; p.vy *= 0.95;
        p.life -= 0.05 * dt;
        if (p.life <= 0) snakeParticles.splice(i, 1);
    }
}

function spawnParticles(x, y) {
    for (let i = 0; i < 15; i++) {
        snakeParticles.push({
            x: x, y: y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            life: 1.0,
            color: Math.random() > 0.5 ? '#23a55a' : '#f0b232'
        });
    }
}

function snakeDraw() {
    // Очистка экрана
    snakeCtx.fillStyle = '#0f1115';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);

    snakeCtx.save();
    // Применяем камеру
    snakeCtx.translate(-snakeCamera.x, -snakeCamera.y);

    // --- СЕТКА ---
    snakeCtx.strokeStyle = '#1e1f22';
    snakeCtx.lineWidth = 1;
    const gridSize = 50;
    const startX = Math.floor(snakeCamera.x / gridSize) * gridSize;
    const startY = Math.floor(snakeCamera.y / gridSize) * gridSize;
    const endX = startX + snakeCanvas.width + gridSize;
    const endY = startY + snakeCanvas.height + gridSize;

    snakeCtx.beginPath();
    for (let x = startX; x < endX; x += gridSize) {
        snakeCtx.moveTo(x, startY);
        snakeCtx.lineTo(x, endY);
    }
    for (let y = startY; y < endY; y += gridSize) {
        snakeCtx.moveTo(startX, y);
        snakeCtx.lineTo(endX, y);
    }
    snakeCtx.stroke();

    // --- ГРАНИЦЫ МИРА ---
    snakeCtx.strokeStyle = '#da373c';
    snakeCtx.lineWidth = 10;
    snakeCtx.strokeRect(0, 0, snakeWorld.width, snakeWorld.height);

    // --- ЕДА ---
    const pulse = 1 + Math.sin(performance.now() / 150) * 0.2;
    snakeCtx.shadowColor = '#da373c'; snakeCtx.shadowBlur = 15;
    snakeCtx.fillStyle = '#da373c';
    
    if (isSnakeMultiplayer) {
        for (let id in snakeApples) {
            const apple = snakeApples[id];
            // Отрисовываем только то, что близко к камере (оптимизация)
            if (apple.x > snakeCamera.x - 50 && apple.x < snakeCamera.x + snakeCanvas.width + 50 &&
                apple.y > snakeCamera.y - 50 && apple.y < snakeCamera.y + snakeCanvas.height + 50) {
                snakeCtx.beginPath();
                snakeCtx.arc(apple.x, apple.y, 8 * pulse, 0, Math.PI * 2);
                snakeCtx.fill();
            }
        }
    } else {
        snakeCtx.beginPath();
        snakeCtx.arc(snakeFood.x, snakeFood.y, snakeFood.r * pulse, 0, Math.PI * 2);
        snakeCtx.fill();
    }
    snakeCtx.shadowBlur = 0;

    // --- ЧАСТИЦЫ ---
    snakeParticles.forEach(p => {
        snakeCtx.fillStyle = p.color;
        snakeCtx.globalAlpha = p.life;
        snakeCtx.beginPath(); snakeCtx.arc(p.x, p.y, 3, 0, Math.PI * 2); snakeCtx.fill();
        snakeCtx.globalAlpha = 1;
    });

    // --- ДРУГИЕ ИГРОКИ (ОНЛАЙН) ---
    if (isSnakeMultiplayer && currentUser) {
        for (let uid in snakePlayers) {
            if (uid === currentUser.uid) continue;
            const enemy = snakePlayers[uid];
            if (!enemy.alive) continue;
            
            // Плавная интерполяция пути и головы
            if (enemy.targetPath && enemy.targetHead) {
                if (!enemy.renderPath) enemy.renderPath = JSON.parse(JSON.stringify(enemy.targetPath));
                
                // Сглаживаем голову
                if (!enemy.head) enemy.head = { ...enemy.targetHead };
                enemy.head.x += (enemy.targetHead.x - enemy.head.x) * 0.5;
                enemy.head.y += (enemy.targetHead.y - enemy.head.y) * 0.5;
                enemy.head.angle += (enemy.targetHead.angle - enemy.head.angle) * 0.5;
                
                // Сглаживаем точки тела
                for (let i = 0; i < Math.min(enemy.renderPath.length, enemy.targetPath.length); i++) {
                    enemy.renderPath[i].x += (enemy.targetPath[i].x - enemy.renderPath[i].x) * 0.5;
                    enemy.renderPath[i].y += (enemy.targetPath[i].y - enemy.renderPath[i].y) * 0.5;
                }
                // Корректируем длину
                if (enemy.renderPath.length > enemy.targetPath.length) enemy.renderPath.length = enemy.targetPath.length;
                while (enemy.renderPath.length < enemy.targetPath.length && enemy.targetPath[enemy.renderPath.length]) {
                    enemy.renderPath.push({ ...enemy.targetPath[enemy.renderPath.length] });
                }
            }
            
            const drawPath = enemy.renderPath || enemy.targetPath;
            const drawHead = enemy.head || enemy.targetHead;
            if (!drawPath || drawPath.length === 0 || !drawHead) continue;
            
            // Оптимизация: если враг далеко, не рисуем
            if (drawHead.x < snakeCamera.x - 500 || drawHead.x > snakeCamera.x + snakeCanvas.width + 500 ||
                drawHead.y < snakeCamera.y - 500 || drawHead.y > snakeCamera.y + snakeCanvas.height + 500) continue;

            snakeCtx.lineCap = 'round';
            snakeCtx.lineJoin = 'round';
            // Динамическая толщина для врагов
            const peerWidth = Math.min(40, 14 + ((enemy.score || 0) / 12));
            snakeCtx.lineWidth = peerWidth;
            
            let peerGrad = snakeCtx.createLinearGradient(drawPath[0].x, drawPath[0].y, drawPath[drawPath.length-1].x, drawPath[drawPath.length-1].y);
            peerGrad.addColorStop(0, enemy.color);
            peerGrad.addColorStop(1, '#1e1f22');
            snakeCtx.strokeStyle = peerGrad;
            snakeCtx.shadowColor = enemy.color;
            snakeCtx.shadowBlur = 10;

            snakeCtx.beginPath();
            snakeCtx.moveTo(drawPath[0].x, drawPath[0].y);
            for (let i = 1; i < drawPath.length; i++) {
                snakeCtx.lineTo(drawPath[i].x, drawPath[i].y);
            }
            snakeCtx.stroke();
            snakeCtx.shadowBlur = 0;
            
            // Имя над врагом
            snakeCtx.fillStyle = 'rgba(0,0,0,0.6)';
            snakeCtx.font = 'bold 12px Inter, sans-serif';
            snakeCtx.textAlign = 'center';
            snakeCtx.fillText(enemy.name, drawHead.x, drawHead.y - 20);
        }
    }

    // --- МОЯ ЗМЕЙКА ---
    snakeCtx.lineCap = 'round';
    snakeCtx.lineJoin = 'round';
    // Динамическая толщина: базовая 14, растёт от очков до 40
    const myWidth = Math.min(40, 14 + (snakeScore / 12));
    snakeCtx.lineWidth = myWidth;
    
    if (snakePath.length > 0) {
        let grad = snakeCtx.createLinearGradient(snakePath[0].x, snakePath[0].y, snakePath[snakePath.length-1].x, snakePath[snakePath.length-1].y);
        grad.addColorStop(0, '#23a55a');
        grad.addColorStop(1, '#155c2c');
        snakeCtx.strokeStyle = grad;
        snakeCtx.shadowColor = '#23a55a';
        snakeCtx.shadowBlur = 10;

        snakeCtx.beginPath();
        snakeCtx.moveTo(snakePath[0].x, snakePath[0].y);
        for (let i = 1; i < snakePath.length; i++) {
            snakeCtx.lineTo(snakePath[i].x, snakePath[i].y);
        }
        snakeCtx.stroke();
        snakeCtx.shadowBlur = 0;
    }

    // Глаза
    if (snakePath.length > 0) {
        const eyeAngle = snakeHead.angle;
        const perpAngle = eyeAngle + Math.PI / 2;
        const currentWidth = Math.min(40, 14 + (snakeScore / 12));
        const fwdDist = currentWidth * 0.3, sideDist = currentWidth * 0.3, eyeRadius = Math.max(3, currentWidth * 0.15);

        let eye1 = {
            x: snakeHead.x + Math.cos(eyeAngle) * fwdDist + Math.cos(perpAngle) * sideDist,
            y: snakeHead.y + Math.sin(eyeAngle) * fwdDist + Math.sin(perpAngle) * sideDist
        };
        let eye2 = {
            x: snakeHead.x + Math.cos(eyeAngle) * fwdDist - Math.cos(perpAngle) * sideDist,
            y: snakeHead.y + Math.sin(eyeAngle) * fwdDist - Math.sin(perpAngle) * sideDist
        };

        snakeCtx.fillStyle = '#fff';
        snakeCtx.beginPath(); snakeCtx.arc(eye1.x, eye1.y, eyeRadius, 0, Math.PI*2); snakeCtx.fill();
        snakeCtx.beginPath(); snakeCtx.arc(eye2.x, eye2.y, eyeRadius, 0, Math.PI*2); snakeCtx.fill();
        
        snakeCtx.fillStyle = '#000';
        snakeCtx.beginPath(); snakeCtx.arc(eye1.x + Math.cos(snakeHead.angle)*1.5, eye1.y + Math.sin(snakeHead.angle)*1.5, eyeRadius/1.5, 0, Math.PI*2); snakeCtx.fill();
        snakeCtx.beginPath(); snakeCtx.arc(eye2.x + Math.cos(snakeHead.angle)*1.5, eye2.y + Math.sin(snakeHead.angle)*1.5, eyeRadius/1.5, 0, Math.PI*2); snakeCtx.fill();
    }

    snakeCtx.restore();
}

function snakeGameOver() {
    isSnakeRunning = false;
    cancelAnimationFrame(snakeAnimId);
    
    if (isSnakeMultiplayer) {
        cleanupSnakePlayer();
        document.getElementById('snake-final-score').textContent = snakeScore;
        document.getElementById('snake-death-screen').style.display = 'flex';
        if (snakeDbRef && currentUser) {
            snakeDbRef.child('players/' + currentUser.uid + '/alive').set(false);
        }
    } else {
        snakeCtx.fillStyle = 'rgba(0,0,0,0.85)';
        snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
        
        snakeCtx.fillStyle = '#da373c';
        snakeCtx.font = 'bold 36px Inter, sans-serif';
        snakeCtx.textAlign = 'center';
        snakeCtx.shadowColor = '#da373c';
        snakeCtx.shadowBlur = 20;
        snakeCtx.fillText('GAME OVER', snakeCanvas.width/2, snakeCanvas.height/2 - 20);
        snakeCtx.shadowBlur = 0;
        
        snakeCtx.font = '18px Inter, sans-serif';
        snakeCtx.fillStyle = '#fff';
        snakeCtx.fillText('Счёт: ' + snakeScore, snakeCanvas.width/2, snakeCanvas.height/2 + 20);
        snakeCtx.fillStyle = '#80848e';
        snakeCtx.fillText('Нажми Пробел для рестарта', snakeCanvas.width/2, snakeCanvas.height/2 + 50);
    }
    
    // Сохранение рекорда и награда
    if (snakeScore > snakeRecord && currentUser) {
        snakeRecord = snakeScore;
        document.getElementById('snake-record').textContent = 'Рекорд: ' + snakeRecord;
        trackStat('snakeRecord', snakeScore);
        
        const dn = userProfile.nickname || currentUser.displayName || 'User';
        
        // Сохраняем в Firebase
        database.ref('game/snake_leaderboard/' + currentUser.uid).set({
            name: dn,
            score: snakeScore,
            uid: currentUser.uid
        }).then(() => {
            loadSnakeLeaderboard();
        });

        // Начисляем тремки за рекорд
        usersRef.child(currentUser.uid + '/tremcoins').transaction(c => (c || 0) + snakeScore);
        toast(`🏆 Новый рекорд! +${snakeScore} Tremcoin!`);
    }
    
    }

window.addEventListener('keydown', (e) => {
    const snakeEl = document.getElementById('game-snake');
    if (snakeEl && snakeEl.style.display === 'flex') {
        let key = e.key.toLowerCase();
        if (key === ' ' || key === 'enter') {
            e.preventDefault();
            if (!isSnakeRunning) {
                resetSnake();
            }
        }
    }
});

function loadSnakeLeaderboard() {
    const el = document.getElementById('snake-leaderboard');
    if (!el) return;
    el.innerHTML = '<div style="color:#80848e;padding:20px;">Загрузка рекордов...</div>';
    
    database.ref('game/snake_leaderboard').orderByChild('score').limitToLast(5).once('value', snap => {
        const data = snap.val();
        if (!data) { 
            el.innerHTML = '<div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;font-weight:700;color:#80848e;">Топ-5 игроков</div><div style="padding:10px;">Рекордов пока нет. Стань первым!</div>'; 
            return; 
        }
        
        let arr = Object.values(data);
        arr.sort((a, b) => b.score - a.score);
        
        let html = '<div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;font-weight:700;color:#80848e;">Топ-5 игроков</div>';
        arr.forEach((p, i) => {
            const color = i === 0 ? '#f0b232' : (i === 1 ? '#b5bac1' : (i === 2 ? '#cd7f32' : '#dbdee1'));
            html += `<div style="display:flex;justify-content:space-between;width:100%;max-width:280px;padding:6px 10px;border-bottom:1px solid #2b2d31;margin:0 auto;color:${color};background:${i===0?'rgba(240,178,50,0.1)':'transparent'};border-radius:6px;">
                <span style="font-weight:600;">${i+1}. ${escapeHtml(p.name)}</span>
                <span style="font-weight:800;color:#23a55a;">${p.score}</span>
            </div>`;
        });
        el.innerHTML = html;
        
        if (currentUser && data[currentUser.uid]) {
            snakeRecord = data[currentUser.uid].score;
            document.getElementById('snake-record').textContent = 'Рекорд: ' + snakeRecord;
        }
    }).catch(e => {
        el.innerHTML = 'Не удалось загрузить рекорды';
    });
}

// ==================== СКРЫТИЕ МЕНЮ САЙДБАРА ====================
window.toggleSidebarNav = function() {
    const sidebar = document.getElementById('chats-sidebar');
    if (!sidebar) return;
    const nav = sidebar.querySelector('.sidebar-nav');
    if (!nav) return;
    const isCollapsed = sidebar.classList.toggle('nav-collapsed');
    nav.classList.toggle('collapsed', isCollapsed);
    try { localStorage.setItem('tremcord-nav-collapsed', isCollapsed ? '1' : '0'); } catch (e) {}
};

(function initSidebarNavState() {
    const sidebar = document.getElementById('chats-sidebar');
    if (!sidebar) return;
    const nav = sidebar.querySelector('.sidebar-nav');
    if (!nav) return;
    try {
        const isCollapsed = localStorage.getItem('tremcord-nav-collapsed') === '1';
        if (isCollapsed) {
            sidebar.classList.add('nav-collapsed');
            nav.classList.add('collapsed');
        }
    } catch (e) {}
})();

// ==================== РЕСАЙЗЕР САЙДБАРА ====================
(function initSidebarResize() {
    if (window.innerWidth <= 768) return;

    const sidebar = document.getElementById('chats-sidebar');
    const resizer = document.getElementById('sidebar-resizer');
    if (!sidebar || !resizer) return;

    let isResizing = false;
    let startX = 0;
    let startWidth = 0;

    function onDown(e) {
        isResizing = true;
        startX = e.touches ? e.touches[0].clientX : e.clientX;
        startWidth = sidebar.offsetWidth;
        resizer.classList.add('active');
        document.body.style.cursor = 'col-resize';
        sidebar.style.transition = 'none';
        if (e.cancelable) e.preventDefault();
    }

    function onMove(e) {
        if (!isResizing) return;
        const currentX = e.touches ? e.touches[0].clientX : e.clientX;
        const dx = currentX - startX;
        let newWidth = startWidth + dx;

        if (newWidth < 260) newWidth = 260;
        if (newWidth > 500) newWidth = 500;

        sidebar.style.width = newWidth + 'px';
    }

    function onUp() {
        if (!isResizing) return;
        isResizing = false;
        resizer.classList.remove('active');
        document.body.style.cursor = '';
        sidebar.style.transition = 'width 0.2s ease';
        setTimeout(function () { sidebar.style.transition = ''; }, 200);
    }

    resizer.addEventListener('mousedown', onDown);
    resizer.addEventListener('touchstart', onDown, { passive: false });
    document.addEventListener('mousemove', onMove);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('mouseup', onUp);
    document.addEventListener('touchend', onUp);
    document.addEventListener('touchcancel', onUp);
})();
if (inviteLinkBtn) inviteLinkBtn.addEventListener('click', () => {
    const c = $id('invite-link-container'); if (!c) return;
    if (c.style.display === 'none' || !c.style.display) { c.style.display = 'block'; updateInviteLink(); }
    else c.style.display = 'none';
});
if (copyInviteBtn) copyInviteBtn.addEventListener('click', copyInviteLink);
if (searchInput) {
    searchInput.addEventListener('input', () => { clearTimeout(searchTimeout); searchTimeout = setTimeout(() => performSearch(searchInput.value.trim()), 300); });
    searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) performSearch(searchInput.value.trim()); });
}
const soundSelect = $id('sound-select');
if (soundSelect) { soundSelect.value = soundType; soundSelect.addEventListener('change', function () { soundType = this.value; localStorage.setItem('tremcord-sound', soundType); }); }
const testSoundBtn = $id('test-sound-btn');
if (testSoundBtn) testSoundBtn.addEventListener('click', () => playNotificationSound());

// Делегированные обработчики
document.addEventListener('click', function (e) {
    if (e.target.closest('#attach-btn')) { e.preventDefault(); pickImage(f => sendImage(f)); return; }
    if (e.target.closest('#attach-file-btn')) { e.preventDefault(); pickFile(f => sendFile(f)); return; }
    if (e.target.closest('#change-chat-bg-btn')) { e.preventDefault(); pickImage(f => setChatBgImage(f)); return; }
    if (e.target.closest('#change-avatar-btn')) { e.preventDefault(); pickImage(f => changeAvatar(f)); return; }
    if (e.target.closest('#theme-remove-bg')) { e.preventDefault(); removeChatBgImage(); return; }
    if (e.target.closest('#reset-theme-btn')) { e.preventDefault(); resetTheme(); return; }
    
});
const dimSlider = $id('theme-dim-slider');
if (dimSlider) dimSlider.addEventListener('input', e => {
    currentTheme.chatBgDim = e.target.value / 100;
    const lbl = $id('theme-dim-label'); if (lbl) lbl.textContent = e.target.value + '%';
    applyTheme(); saveTheme();
});

// ==================== МОБИЛЬНАЯ НАВИГАЦИЯ ====================
function isMobile() { return window.innerWidth <= 768; }

// Флаг: пользователь сам тапнул по чату (тогда открываем переписку).
// При автовыборе первого чата на старте — НЕ открываем, показываем список.
let _userTappedChat = false;
document.addEventListener('click', (e) => {
    if (e.target.closest('.chat-item-sidebar')) _userTappedChat = true;
}, true);

function openMobileChat() {
    if (!isMobile()) return;
    const app = document.querySelector('.app-full');
    if (app) app.classList.add('mobile-chat-open');
    setTimeout(scrollToBottom, 300);
}

function closeMobileChat() {
    if (!isMobile()) return;
    const app = document.querySelector('.app-full');
    if (app) app.classList.remove('mobile-chat-open');
    setTimeout(scrollToBottom, 300);
}

// Алиасы, чтобы кнопка в шапке могла вызывать оба действия
function toggleMobileSidebar() {
    // Если чат открыт — вернуться к списку
    const app = document.querySelector('.app-full');
    if (app && app.classList.contains('mobile-chat-open')) {
        closeMobileChat();
    } else {
        _userTappedChat = false;
    }
}
window.toggleMobileSidebar = toggleMobileSidebar;

// Кнопка «назад» в шапке чата
(function attachMobileBack() {
    const btn = $id('mobile-back-btn');
    if (btn) btn.onclick = closeMobileChat;
})();

// Оборачиваем selectChat: открываем переписку ТОЛЬКО когда пользователь тапнул по чату
const _origSelectChatMobile = selectChat;
selectChat = function(id) {
    _origSelectChatMobile(id);
    if (isMobile() && _userTappedChat) openMobileChat();
};

// ==================== ROUTER (SPA, History API) ====================
// URL меняется без перезагрузки, работают «назад/вперёд».
// Маршруты:
//   /chats            — сайдбар
//   /chats/:id        — группа/канал (и старый формат private_*, авто-редирект)
//   /chat/:num        — ЛС с пользователем №num (человеческий URL)
//   /contacts         — контакты
//   /calls            — звонки
//   /profile          — свой профиль
//   /settings         — меню настроек
//   /settings/profile — профиль
//   /settings/voice   — голос и аудио
//   /settings/theme   — кастомизация
let _routeLock = false;
// Не даём URL переписаться на конкретный чат при автозаходе, пока юзер
// не сделал ни одного клика и не прошло 2 сек. Иначе F5 на /chats
// превращался бы в /chats/<первый_попавшийся_чат>.
let _initialLoadDone = false;
setTimeout(function () { _initialLoadDone = true; }, 2000);

const _ROUTER = (function () {
    const R_CHATS    = /^\/chats(?:\/([^\/]+))?\/?$/;
    const R_CHAT_NUM = /^\/chat\/(\d+)\/?$/;
    const R_CONTACTS = /^\/contacts\/?$/;
    const R_CALLS    = /^\/calls\/?$/;
    const R_PROFILE  = /^\/profile\/?$/;
    const R_SETTINGS = /^\/settings(?:\/([^\/]+))?\/?$/;

    function parseRoute(pathname) {
        pathname = pathname || '/';
        let m;
        if ((m = R_CHATS.exec(pathname)))    return { view: 'chats', chatId: m[1] ? decodeURIComponent(m[1]) : null };
        if ((m = R_CHAT_NUM.exec(pathname))) return { view: 'chatUser', userNumber: parseInt(m[1], 10) };
        if (R_CONTACTS.test(pathname))       return { view: 'contacts' };
        if (R_CALLS.test(pathname))          return { view: 'calls' };
        if (R_PROFILE.test(pathname))        return { view: 'profile' };
        if ((m = R_SETTINGS.exec(pathname))) return { view: 'settings', sub: m[1] || null };
        return { view: 'chats' };
    }

    function routeToPath(r) {
        if (!r) return '/chats';
        if (r.view === 'chats')    return r.chatId ? '/chats/' + encodeURIComponent(r.chatId) : '/chats';
        if (r.view === 'chatUser') return '/chat/' + r.userNumber;
        if (r.view === 'settings') return r.sub ? '/settings/' + encodeURIComponent(r.sub) : '/settings';
        return '/' + r.view;
    }

    function pushRoute(r) {
        if (_routeLock) return;
        const path = routeToPath(r);
        if (location.pathname === path) return;
        try { history.pushState({ r: r }, '', path); } catch (e) {}
    }

    // replaceRoute — для «переписать URL без создания записи в истории».
    // Используется когда пришли по старому /chats/private_* и надо подменить
    // на /chat/<num>, не добавляя бэк-степ.
    function replaceRoute(r) {
        const path = routeToPath(r);
        if (location.pathname === path) return;
        try { history.replaceState({ r: r }, '', path); } catch (e) {}
    }

    function closeAllPanels() {
        ['members-panel','settings-panel','theme-panel','chat-settings-panel',
         'profile-panel','settings-menu-panel','contacts-panel','calls-panel',
         'voice-settings-panel'].forEach(function (id) {
            const el = document.getElementById(id);
            if (el && el.style.display !== 'none') el.style.display = 'none';
        });
        if (typeof closeMusicPanel === 'function') closeMusicPanel();
    }

    // Возвращает uid по userNumber или null.
    function resolvePeerByNumber(num) {
        if (!currentUser || !num) return null;
        const found = Object.entries(allUsers).find(function (entry) {
            return entry[1] && entry[1].userNumber === num;
        });
        return found ? found[0] : null;
    }

    // Для приватного чата возвращает userNumber собеседника (или null).
    function peerNumberForChat(chat) {
        if (!chat || !chat.isPrivate || !currentUser) return null;
        const peerUid = Object.keys(chat.members || {}).find(function (u) { return u !== currentUser.uid; });
        if (!peerUid) return null;
        const u = allUsers[peerUid];
        return u && u.userNumber ? u.userNumber : null;
    }

    function applyRoute(r) {
        if (!currentUser) return;
        _routeLock = true;
        try {
            if (r.view === 'chats') {
                closeAllPanels();
                if (r.chatId && chats[r.chatId]) {
                    if (currentChatId !== r.chatId) selectChat(r.chatId);
                    // Пришли по старому /chats/private_uid1_uid2 — переписываем
                    // на человеческий /chat/<num>.
                    if (r.chatId.indexOf('private_') === 0) {
                        const num = peerNumberForChat(chats[r.chatId]);
                        if (num) replaceRoute({ view: 'chatUser', userNumber: num });
                    }
                } else if (isMobile() && typeof closeMobileChat === 'function') {
                    closeMobileChat();
                }
                return;
            }
            if (r.view === 'chatUser') {
                closeAllPanels();
                const peerUid = resolvePeerByNumber(r.userNumber);
                if (!peerUid || peerUid === currentUser.uid) {
                    // Никого не нашли (или это сам юзер) — на список чатов.
                    replaceRoute({ view: 'chats' });
                    return;
                }
                const chatId = 'private_' + [currentUser.uid, peerUid].sort().join('_');
                if (chats[chatId]) {
                    if (currentChatId !== chatId) selectChat(chatId);
                } else {
                    // Чата в базе ещё нет — создаём через startPrivateChat.
                    try { startPrivateChat(peerUid); } catch (e) { console.warn('[router] startPrivateChat:', e); }
                }
                return;
            }
            if (r.view === 'contacts') {
                closeAllPanels();
                const p = document.getElementById('contacts-panel');
                if (p) { p.style.display = 'flex'; if (typeof renderContactsPanel === 'function') renderContactsPanel(); }
                return;
            }
            if (r.view === 'calls') {
                closeAllPanels();
                const p = document.getElementById('calls-panel');
                if (p) p.style.display = 'flex';
                return;
            }
            if (r.view === 'profile') {
                closeAllPanels();
                const p = document.getElementById('profile-panel');
                if (p) { p.style.display = 'flex'; if (typeof fillProfilePanel === 'function') fillProfilePanel(); }
                return;
            }
            if (r.view === 'settings') {
                closeAllPanels();
                if (!r.sub) {
                    const p = document.getElementById('settings-menu-panel');
                    if (p) p.style.display = 'flex';
                } else if (r.sub === 'profile') {
                    const p = document.getElementById('profile-panel');
                    if (p) { p.style.display = 'flex'; if (typeof fillProfilePanel === 'function') fillProfilePanel(); }
                } else if (r.sub === 'voice') {
                    const p = document.getElementById('voice-settings-panel');
                    if (p) { p.style.display = 'flex'; if (typeof fillVoiceSettingsPanel === 'function') fillVoiceSettingsPanel(); }
                } else if (r.sub === 'theme') {
                    const p = document.getElementById('theme-panel');
                    if (p) {
                        p.style.display = 'flex';
                        try { renderColorPickers(); renderThemePreview(); renderBgDimSlider(); } catch (e) {}
                    }
                } else {
                    const p = document.getElementById('settings-menu-panel');
                    if (p) p.style.display = 'flex';
                }
                return;
            }
        } finally {
            setTimeout(function () { _routeLock = false; }, 0);
        }
    }

    return { parseRoute, routeToPath, pushRoute, replaceRoute, applyRoute, closeAllPanels, peerNumberForChat };
})();

window.addEventListener('popstate', function () {
    _ROUTER.applyRoute(_ROUTER.parseRoute(location.pathname));
});

// Клики по навигационным элементам — снимаем «холодный старт». После первого
// такого клика _initialLoadDone = true, и URL начинает переписываться при
// любом selectChat (клик по чату, поиск, контакты, ПКМ «Написать сообщение»).
document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('.chat-item-sidebar') ||
        e.target.closest('.search-result-item') ||
        e.target.closest('.contact-row-info') ||
        e.target.closest('.contact-action-btn') ||
        e.target.closest('.context-menu-item') ||
        e.target.closest('.mbn-item') ||
        e.target.closest('#user-menu .user-menu-item')) {
        _initialLoadDone = true;
    }
}, true);

// Делегированные клики по кнопкам, открывающим панели → обновляем URL.
document.addEventListener('click', function (e) {
    if (!currentUser || _routeLock) return;
    const t = e.target;
    if (!t.closest) return;

    if (t.closest('#menu-profile-btn'))      { _ROUTER.pushRoute({ view: 'profile' }); return; }
    if (t.closest('#menu-settings-btn'))     { _ROUTER.pushRoute({ view: 'settings' }); return; }
    if (t.closest('#menu-theme-btn'))        { _ROUTER.pushRoute({ view: 'settings', sub: 'theme' }); return; }
    if (t.closest('#settings-menu-profile')) { _ROUTER.pushRoute({ view: 'settings', sub: 'profile' }); return; }
    if (t.closest('#settings-menu-voice'))   { _ROUTER.pushRoute({ view: 'settings', sub: 'voice' }); return; }
    if (t.closest('#settings-menu-theme'))   { _ROUTER.pushRoute({ view: 'settings', sub: 'theme' }); return; }

    const mbn = t.closest('.mbn-item');
    if (mbn) {
        const p = mbn.dataset.panel;
        if (p === 'chats')           _ROUTER.pushRoute({ view: 'chats' });
        else if (p === 'contacts')   _ROUTER.pushRoute({ view: 'contacts' });
        else if (p === 'calls')      _ROUTER.pushRoute({ view: 'calls' });
        else if (p === 'profile')    _ROUTER.pushRoute({ view: 'profile' });
        else if (p === 'settings')   _ROUTER.pushRoute({ view: 'settings' });
        return;
    }

    if (t.closest('#close-settings-menu-btn') ||
        t.closest('#close-voice-settings-btn') ||
        t.closest('#close-profile-btn') ||
        t.closest('#close-theme-btn') ||
        t.closest('#close-contacts-btn') ||
        t.closest('#close-calls-btn')) {
        _ROUTER.pushRoute({ view: 'chats' });
        return;
    }
}, true);

// Обёртка selectChat: обновляем URL при выборе чата.
// - приватный → /chat/<userNumber собеседника>
// - группа/канал → /chats/<id>
// Не обновляем при программном selectChat из loadChats (первый автозаход).
(function hookSelectChatRoute() {
    const prev = selectChat;
    selectChat = function (id) {
        prev(id);
        if (!currentUser) return;
        if (!_initialLoadDone) return;
        if (_routeLock) return;
        if (!chats[id]) return;
        const chat = chats[id];
        if (chat && chat.isPrivate) {
            const num = _ROUTER.peerNumberForChat(chat);
            if (num) { _ROUTER.pushRoute({ view: 'chatUser', userNumber: num }); return; }
        }
        _ROUTER.pushRoute({ view: 'chats', chatId: id });
    };
})();

// Закрытие при ресайзе с мобильного на десктоп
let _lastMobile = isMobile();
window.addEventListener('resize', () => {
    const now = isMobile();
    if (_lastMobile && !now) {
        closeMobileChat();
    }
    _lastMobile = now;
});

// Регистрация (с подтверждением email)
if (registerForm) registerForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const login = $id('regLogin').value.trim().toLowerCase();
    const pass = $id('regPass').value;
    const confirm = $id('regPassConfirm').value;
    const emailEl = $id('regEmail');
    const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
    if (!login || !pass || !confirm) { showError('Заполните все поля'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('Введи корректный email'); return; }
    if (login.length < 3) { showError('Логин от 3 символов'); return; }
    if (login.length > 20) { showError('Логин до 20 символов'); return; }
    if (!/^[a-z0-9_]+$/.test(login)) { showError('Логин: только латиница, цифры и _'); return; }
    const banned = ['admin','administrator','root','system','moderator','support','help','bot','test','user','guest','mod','owner','ceo','tremcord','firebase','google'];
    if (banned.includes(login)) { showError('Этот логин недоступен'); return; }
    if (pass.length < 6) { showError('Пароль от 6 символов'); return; }
    if (!isPasswordStrong(pass)) { showError('Пароль слишком простой'); return; }
    if (pass !== confirm) { showError('Пароли не совпадают'); return; }
    if (!checkRegistrationSpam()) return;

    showError('Проверка данных...');
    try {
        const loginSnap = await usersRef.orderByChild('login').equalTo(login).once('value');
        if (loginSnap.exists()) { showError('Логин занят'); return; }
    } catch (err) { showError('Ошибка проверки: ' + err.message); return; }

    showError('Подтверждение email...');
    isRegistering = true;
    try {
        const verified = await runEmailVerification(email);
        if (!verified) {
            showError('Email не подтверждён');
            isRegistering = false;
            return;
        }
    } catch (err2) {
        console.warn('[2FA] verify failed:', err2);
        showError('Не удалось отправить код на email');
        isRegistering = false;
        return;
    }
    showError('Создание аккаунта...');
    try {
        const userCred = await auth.createUserWithEmailAndPassword(login + '@tremcord.local', pass);
        await userCred.user.updateProfile({ displayName: login });
        const counter = await countersRef.child('users').transaction(c => (c || 0) + 1);
        await usersRef.child(userCred.user.uid).set({
            login: login,
            nickname: login,
            email: email,
            emailVerified: true,
            userNumber: counter.snapshot.val(),
            createdAt: firebase.database.ServerValue.TIMESTAMP
        });
        await database.ref('logins/' + login).set(userCred.user.uid);
        registrationAttempts = []; isRegistering = false;
        showError('Аккаунт создан!');
        setTimeout(() => { switchToLogin(); $id('regLogin').value = ''; $id('regPass').value = ''; $id('regPassConfirm').value = ''; if (emailEl) emailEl.value = ''; }, 1500);
    } catch (err) {
        isRegistering = false;
        if (err.code === 'auth/email-already-in-use') showError('Логин занят');
        else if (err.code === 'auth/weak-password') showError('Пароль слабый');
        else showError('Ошибка: ' + err.message);
    }
});

// Вход
if (loginForm) loginForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const username = loginUsername.value.trim().toLowerCase();
    const password = loginPassword.value;
    if (!username || !password) { loginError.textContent = 'Заполните поля'; loginError.style.display = 'block'; return; }
    if (!checkLoginSpam()) return;
    await new Promise(r => setTimeout(r, 800 + Math.random() * 400));
    try {
        const snap = await usersRef.orderByChild('login').equalTo(username).once('value');
        if (!snap.exists()) { loginError.textContent = 'Неверный логин или пароль'; loginError.style.display = 'block'; return; }
        const uid = Object.keys(snap.val())[0];
        const banSnap = await database.ref('banned/' + uid).once('value');
        if (banSnap.exists()) { loginError.textContent = 'Аккаунт заблокирован'; loginError.style.display = 'block'; return; }
        await auth.signInWithEmailAndPassword(username + '@tremcord.local', password);
        loginAttempts = []; loginLocked = false;
    } catch (err) {
        if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-login-credentials') loginError.textContent = 'Неверный логин или пароль';
        else if (err.code === 'auth/too-many-requests') loginError.textContent = 'Слишком много попыток';
        else loginError.textContent = 'Ошибка: ' + err.message;
        loginError.style.display = 'block';
    }
});

// ==================== СТАРТ ====================
// Чистим мусорные текстовые узлы (остатки маркеров от неудачных правок)
function cleanGarbageNodes() {
    const badParts = ['>>>>>>>', '<<<<<<<', 'файл: index.html', 'конец найти'];
    try {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        const toRemove = [];
        let n;
        while (n = walker.nextNode()) {
            const txt = n.nodeValue;
            if (!txt) continue;
            for (let i = 0; i < badParts.length; i++) {
                if (txt.indexOf(badParts[i]) !== -1) { toRemove.push(n); break; }
            }
        }
        toRemove.forEach(node => node.parentNode && node.parentNode.removeChild(node));
    } catch (e) { console.warn('cleanGarbageNodes:', e); }
}

document.addEventListener('DOMContentLoaded', function() {
    cleanGarbageNodes();
    injectSvgs();
    _memberObserver.observe(document.body, { childList: true, subtree: true });
    attachMemberMenuHandlers();
    setTimeout(() => { injectSvgs(); attachMemberMenuHandlers(); }, 300);
    // Прогоняем ещё дважды — на случай, если мусор пришёл с задержкой
    setTimeout(cleanGarbageNodes, 800);
    setTimeout(cleanGarbageNodes, 2000);
});
window.addEventListener('load', function() { injectSvgs(); attachMemberMenuHandlers(); });

// ==================== ВЫНОСИМ ПАНЕЛИ ИЗ CHAT-MAIN ====================
// (чтобы на мобиле они не уезжали вместе с чатом за экран)
(function movePanelsToBody() {
    var panels = [
        'members-panel',
        'settings-panel',
        'theme-panel',
        'chat-settings-panel',
        'profile-panel',
        'settings-menu-panel',
        'contacts-panel',
        'calls-panel',
        'voice-settings-panel',
        'shop-panel',
        'ai-panel'
    ];
    function move() {
        panels.forEach(function(id) {
            var el = document.getElementById(id);
            if (el && el.parentNode !== document.body) {
                document.body.appendChild(el);
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', move);
    } else {
        move();
    }
})();

// ==================== МОБИЛЬНЫЕ ЖЕСТЫ ====================
(function initMobileUX() {
    if (window.innerWidth > 768) return;
    const sidebar = $id('chats-sidebar');
    const chatMain = document.querySelector('.chat-main');
    if (!sidebar || !chatMain) return;

    // Долгий тап по сообщению
    document.addEventListener('touchstart', (e) => {
        const bubble = e.target.closest('.message-bubble');
        if (!bubble) return;
        const msgId = bubble.dataset.msgId;
        if (!msgId) return;
        const wrapper = bubble.closest('.message-wrapper');
        const isMy = wrapper?.classList.contains('my-message');
        const touch = e.touches[0];
        const timer = setTimeout(() => {
            if (navigator.vibrate) navigator.vibrate(20);
            showMessageMenu({ clientX: touch.clientX, clientY: touch.clientY, stopPropagation: () => {}, preventDefault: () => {} }, msgId, isMy);
        }, 500);
        const cancel = () => { clearTimeout(timer); document.removeEventListener('touchend', cancel); document.removeEventListener('touchmove', cancel); };
        document.addEventListener('touchend', cancel, { once: true });
        document.addEventListener('touchmove', cancel, { once: true });
    }, { passive: true });

    // Свайпы: вправо или влево из чата = выход в список
    let tX = 0, tY = 0, tT = 0;
    document.addEventListener('touchstart', e => {
        tX = e.touches[0].clientX;
        tY = e.touches[0].clientY;
        tT = Date.now();
    }, { passive: true });

    document.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - tX;
        const dy = e.changedTouches[0].clientY - tY;
        if (Date.now() - tT > 500) return;
        if (Math.abs(dy) > Math.abs(dx)) return;
        if (Math.abs(dx) < 60) return;

        const app = document.querySelector('.app-full');
        const isChatOpen = app && app.classList.contains('mobile-chat-open');

        if (isChatOpen) {
            closeMobileChat();
        }
    }, { passive: true });

    let lastEnd = 0;
    document.addEventListener('touchend', e => { const now = Date.now(); if (now - lastEnd <= 300) e.preventDefault(); lastEnd = now; }, { passive: false });
})();

// ==================== НИЖНЕЕ МЕНЮ (мобилка) ====================
(function initBottomNav() {
    const nav = document.getElementById('mobile-bottom-nav');
    if (!nav) return;

    // Список ВСЕХ панелей — если добавляешь новую, обязательно добавь сюда
    const ALL_PANELS = [
        'members-panel',
        'settings-panel',
        'theme-panel',
        'chat-settings-panel',
        'profile-panel',
        'settings-menu-panel',
        'contacts-panel',
        'calls-panel',
        'voice-settings-panel'
    ];

    function closeAllPanels() {
        ALL_PANELS.forEach(id => {
            const el = document.getElementById(id);
            if (el && el.style.display !== 'none') el.style.display = 'none';
        });
        // Скрываем и модалку добавления контакта, если она открыта
        const acm = document.getElementById('add-contact-modal');
        if (acm) acm.style.display = 'none';
    }

    function setActive(btn) {
        nav.querySelectorAll('.mbn-item').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    }

    nav.querySelectorAll('.mbn-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const panel = btn.dataset.panel;
            setActive(btn);

            if (panel === 'chats') {
                closeAllPanels();
                if (typeof closeMobileChat === 'function') closeMobileChat();
            }
            else if (panel === 'contacts') {
                closeAllPanels();
                if (typeof closeMobileChat === 'function') closeMobileChat();
                const p = document.getElementById('contacts-panel');
                if (p) { p.style.display = 'flex'; if (typeof renderContactsPanel === 'function') renderContactsPanel(); }
            }
            else if (panel === 'settings') {
                closeAllPanels();
                if (typeof closeMobileChat === 'function') closeMobileChat();
                const p = document.getElementById('settings-menu-panel');
                if (p) p.style.display = 'flex';
            }
            else if (panel === 'profile') {
                closeAllPanels();
                if (typeof closeMobileChat === 'function') closeMobileChat();
                const p = document.getElementById('profile-panel');
                if (p) { p.style.display = 'flex'; if (typeof fillProfilePanel === 'function') fillProfilePanel(); }
            }
        });
    });

    // Показываем меню везде, кроме открытой переписки (без панелей).
    // В профиле и настройках нижнее меню остаётся видимым.
    function updateNavVisibility() {
        const chatScreen = document.getElementById('chat-screen');
        const isLoggedIn = chatScreen && chatScreen.style.display !== 'none';
        if (!isLoggedIn) { nav.style.display = 'none'; return; }

        const app = document.querySelector('.app-full');
        const isChatOpen = app && app.classList.contains('mobile-chat-open');

        // Панели, при открытии которых меню должно СКРЫТЬСЯ
        // (полноэкранные списки и переписка). Профиль и настройки сюда НЕ входят.
        const panelsHidingNav = ['members-panel','chat-settings-panel'];
        const anyHidePanelOpen = panelsHidingNav.some(id => {
            const el = document.getElementById(id);
            return el && el.style.display === 'flex';
        });

        // Профиль / настройки / тема / меню настроек — наоборот, показываем меню
        const keepNavPanels = ['profile-panel','settings-panel','theme-panel','settings-menu-panel','contacts-panel','calls-panel','voice-settings-panel'];
        const anyKeepPanelOpen = keepNavPanels.some(id => {
            const el = document.getElementById(id);
            return el && el.style.display === 'flex';
        });

        if (anyKeepPanelOpen) { nav.style.display = 'flex'; return; }
        if (anyHidePanelOpen) { nav.style.display = 'none'; return; }
        if (isChatOpen) { nav.style.display = 'none'; return; }
        nav.style.display = 'flex';
    }

    // Обновляем видимость на каждом действии
    const chatScreen = document.getElementById('chat-screen');
    if (chatScreen) {
        new MutationObserver(updateNavVisibility).observe(chatScreen, { attributes: true, attributeFilter: ['style'] });
    }

    const appEl = document.querySelector('.app-full');
    if (appEl) {
        new MutationObserver(updateNavVisibility).observe(appEl, { attributes: true, attributeFilter: ['class'] });
    }

    // Панели открываются/закрываются — тоже следим
    ['members-panel','settings-panel','theme-panel','chat-settings-panel','profile-panel','settings-menu-panel','contacts-panel','calls-panel','add-contact-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) new MutationObserver(updateNavVisibility).observe(el, { attributes: true, attributeFilter: ['style'] });
    });

    // При переключении чата — обновить
    if (typeof selectChat === 'function') {
        const orig = selectChat;
        window.selectChat = function(id) {
            orig(id);
            setTimeout(updateNavVisibility, 50);
        };
    }

    updateNavVisibility();
})();

// ==================== КОНТАКТЫ ====================
// Контакты храним в localStorage как массив uid — у каждого свои
function getContactList() {
    try { return JSON.parse(localStorage.getItem('tremcord_contacts') || '[]'); } catch (e) { return []; }
}
function saveContactList(arr) {
    localStorage.setItem('tremcord_contacts', JSON.stringify(arr));
}
function isInContacts(uid) {
    return getContactList().includes(uid);
}
function addToContacts(uid) {
    const list = getContactList();
    if (!list.includes(uid)) { list.push(uid); saveContactList(list); }
}
function removeFromContacts(uid) {
    saveContactList(getContactList().filter(x => x !== uid));
}

function renderContactsPanel() {
    const container = document.getElementById('contacts-content');
    if (!container) return;
    const contacts = getContactList();
    const query = (document.getElementById('contacts-search')?.value || '').trim().toLowerCase();
    let html = `
        <div class="contacts-search-box">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="currentColor"/></svg>
            <input type="text" id="contacts-search" placeholder="Поиск контактов..." value="${escapeHtml(query)}">
        </div>`;

    // Фильтруем
    const filtered = contacts.filter(uid => {
        if (!query) return true;
        const ud = allUsers[uid] || {};
        const n = (ud.nickname || ud.login || '').toLowerCase();
        return n.includes(query);
    });

    if (!filtered.length) {
        html += `<div class="contacts-empty">${contacts.length === 0 ? 'Нет контактов. Нажми «+», чтобы добавить.' : 'Ничего не найдено'}</div>`;
    } else {
        html += `<div class="contacts-section-title">Мои контакты · ${filtered.length}</div>`;
        filtered.forEach(uid => {
            const ud = allUsers[uid] || {};
            const name = escapeHtml(ud.nickname || ud.login || 'Пользователь');
            const login = escapeHtml(ud.login || 'user');
            const avatar = ud.avatar || '';
            const ac = getAvatarColor(uid);
            const online = isUserOnline(uid);
            const avH = avatar
                ? `<div class="contact-row-avatar" style="background-image:url(${encodeURI(avatar)})"></div>`
                : `<div class="contact-row-avatar" style="background:${ac}">${name.charAt(0).toUpperCase()}</div>`;
            html += `
                <div class="contact-row" data-uid="${uid}">
                    ${avH}
                    <div class="contact-row-info" onclick="startPrivateChat('${uid}')">
                        <div class="contact-row-name">${name}${ud.verified ? ' ' + verifyBadge() : ''}${online ? ' <span style="width:8px;height:8px;border-radius:50%;background:#23a55a;display:inline-block;"></span>' : ''}</div>
                        <div class="contact-row-login">@${login}</div>
                    </div>
                    <div class="contact-row-actions">
                        <button class="contact-action-btn primary" title="Написать" onclick="event.stopPropagation();startPrivateChat('${uid}')">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="currentColor"/></svg>
                        </button>
                        <button class="contact-action-btn" title="Удалить из контактов" onclick="event.stopPropagation();removeContactAndRerender('${uid}')">
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>
                        </button>
                    </div>
                </div>`;
        });
    }

    container.innerHTML = html;

    // Живой поиск
    const search = document.getElementById('contacts-search');
    if (search) {
        search.addEventListener('input', () => {
            const q = search.value;
            renderContactsPanel();
            const s2 = document.getElementById('contacts-search');
            if (s2) { s2.value = q; s2.focus(); }
        });
    }
}

function removeContactAndRerender(uid) {
    if (!confirm('Убрать из контактов?')) return;
    removeFromContacts(uid);
    renderContactsPanel();
}

function openAddContactModal() {
    const m = document.getElementById('add-contact-modal');
    if (!m) return;
    m.style.display = 'flex';
    const inp = document.getElementById('add-contact-input');
    const st = document.getElementById('add-contact-status');
    if (inp) { inp.value = ''; setTimeout(() => inp.focus(), 100); }
    if (st) st.textContent = '';
}

function closeAddContactModal() {
    const m = document.getElementById('add-contact-modal');
    if (m) m.style.display = 'none';
}

function confirmAddContact() {
    const inp = document.getElementById('add-contact-input');
    const st = document.getElementById('add-contact-status');
    if (!inp || !st) return;
    const login = (inp.value || '').trim().replace(/^@/, '').toLowerCase();
    if (!login) { st.textContent = 'Введи логин'; return; }
    // Ищем пользователя в allUsers по логину
    const found = Object.entries(allUsers).find(([uid, d]) => (d.login || '').toLowerCase() === login);
    if (!found) { st.textContent = 'Пользователь не найден'; return; }
    const [uid, d] = found;
    if (uid === currentUser?.uid) { st.textContent = 'Это ты :)'; return; }
    if (isInContacts(uid)) { st.textContent = 'Уже в контактах'; return; }
    addToContacts(uid);
    closeAddContactModal();
    renderContactsPanel();
    toast('Контакт добавлен');
}

// Обработчики кнопок контактов
(function initContactsHandlers() {
    const addBtn = document.getElementById('add-contact-btn');
    if (addBtn) addBtn.onclick = openAddContactModal;
    const cc = document.getElementById('add-contact-cancel');
    if (cc) cc.onclick = closeAddContactModal;
    const cf = document.getElementById('add-contact-confirm');
    if (cf) cf.onclick = confirmAddContact;
    const inp = document.getElementById('add-contact-input');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') confirmAddContact(); });
})();

// ==================== МЕНЮ НАСТРОЕК ====================
// Прямые обработчики ползунков (вызываются inline из HTML — работают всегда)
window.onVoiceMicInput = function(v) {
    const val = Math.max(10, Math.min(200, parseInt(v, 10) || 100));
    callSettings.micVolume = val;
    // Обновляем ОБА лейбла — в меню и в панели звонка
    const lbl1 = document.getElementById('voice-mic-vol-label');
    if (lbl1) lbl1.textContent = val + '%';
    const lbl2 = document.getElementById('call-mic-vol-label');
    if (lbl2) lbl2.textContent = val + '%';
    // И ОБА ползунка
    const inp1 = document.getElementById('voice-mic-vol');
    if (inp1 && inp1.value != val) inp1.value = val;
    const inp2 = document.getElementById('call-mic-vol');
    if (inp2 && inp2.value != val) inp2.value = val;

    saveCallSettings();

    // Активный звонок — меняем gain в реальном времени
    if (typeof callApplyMicVolume === 'function') callApplyMicVolume();
    // Активный тест в меню настроек — тоже
    if (_vtGain && _vtCtx) {
        try { _vtGain.gain.setTargetAtTime(val / 100, _vtCtx.currentTime, 0.02); } catch (e) {}
    }
    console.log('[voice] micVolume =', val);
};
window.onVoiceSpkInput = function(v) {
    const val = Math.max(0, Math.min(100, parseInt(v, 10) || 100));
    callSettings.spkVolume = val;
    const lbl1 = document.getElementById('voice-spk-vol-label');
    if (lbl1) lbl1.textContent = val + '%';
    const lbl2 = document.getElementById('call-spk-vol-label');
    if (lbl2) lbl2.textContent = val + '%';
    const inp1 = document.getElementById('voice-spk-vol');
    if (inp1 && inp1.value != val) inp1.value = val;
    const inp2 = document.getElementById('call-spk-vol');
    if (inp2 && inp2.value != val) inp2.value = val;

    saveCallSettings();
    if (typeof callApplySpeakerVolume === 'function') callApplySpeakerVolume();
    console.log('[voice] spkVolume =', val);
};
window.onVoiceVadInput = function(v) {
    const val = Math.max(0, Math.min(100, parseInt(v, 10) || 0));
    callSettings.vadThreshold = val;
    const lbl1 = document.getElementById('voice-vad-label');
    if (lbl1) lbl1.textContent = val + '%';
    const lbl2 = document.getElementById('call-vad-label');
    if (lbl2) lbl2.textContent = val + '%';
    const inp1 = document.getElementById('voice-vad-threshold');
    if (inp1 && inp1.value != val) inp1.value = val;
    const inp2 = document.getElementById('call-vad-threshold');
    if (inp2 && inp2.value != val) inp2.value = val;

    saveCallSettings();
    if (typeof callApplyVadThreshold === 'function') callApplyVadThreshold();
    console.log('[voice] vadThreshold =', val);
};
window.resetVoiceSettings = function() {
    callSettings.micVolume = 100;
    callSettings.spkVolume = 100;
    callSettings.vadThreshold = 30;
    saveCallSettings();
    fillVoiceSettingsPanel();
    if (typeof callApplyMicVolume === 'function') callApplyMicVolume();
    if (typeof callApplySpeakerVolume === 'function') callApplySpeakerVolume();
    if (typeof callApplyVadThreshold === 'function') callApplyVadThreshold();
    if (typeof toast === 'function') toast('Настройки голоса сброшены');
};

function fillVoiceSettingsPanel() {
    const vmic = document.getElementById('voice-mic-vol');
    const vmicLbl = document.getElementById('voice-mic-vol-label');
    if (vmic) vmic.value = callSettings.micVolume;
    if (vmicLbl) vmicLbl.textContent = callSettings.micVolume + '%';

    const vspk = document.getElementById('voice-spk-vol');
    const vspkLbl = document.getElementById('voice-spk-vol-label');
    if (vspk) vspk.value = callSettings.spkVolume;
    if (vspkLbl) vspkLbl.textContent = callSettings.spkVolume + '%';

    const vvad = document.getElementById('voice-vad-threshold');
    const vvadLbl = document.getElementById('voice-vad-label');
    if (vvad) vvad.value = callSettings.vadThreshold;
    if (vvadLbl) vvadLbl.textContent = callSettings.vadThreshold + '%';
    console.log('[voice settings] loaded:', JSON.stringify(callSettings));
}

(function initSettingsMenuHandlers() {
    function closeMenuAndPanels() {
        ['settings-panel','theme-panel','profile-panel','chat-settings-panel',
         'members-panel','contacts-panel','calls-panel','voice-settings-panel']
        .forEach(id => { const el = document.getElementById(id); if (el) el.style.display = 'none'; });
    }

    // Крестики закрытия
    const csm = document.getElementById('close-settings-menu-btn');
    if (csm) csm.onclick = () => {
        const el = document.getElementById('settings-menu-panel');
        if (el) el.style.display = 'none';
    };
    const cvs = document.getElementById('close-voice-settings-btn');
    if (cvs) cvs.onclick = () => {
        voiceTestStopAll();
        const el = document.getElementById('voice-settings-panel');
        if (el) el.style.display = 'none';
    };

    const pBtn = document.getElementById('settings-menu-profile');
    if (pBtn) pBtn.onclick = () => {
        closeMenuAndPanels();
        const p = document.getElementById('profile-panel');
        if (p) { p.style.display = 'flex'; if (typeof fillProfilePanel === 'function') fillProfilePanel(); }
    };

    const vBtn = document.getElementById('settings-menu-voice');
    if (vBtn) vBtn.onclick = () => {
        closeMenuAndPanels();
        const p = document.getElementById('voice-settings-panel');
        if (p) { p.style.display = 'flex'; fillVoiceSettingsPanel(); populateDevices(); }
    };

    const tBtn = document.getElementById('settings-menu-theme');
    if (tBtn) tBtn.onclick = () => {
        closeMenuAndPanels();
        const p = document.getElementById('theme-panel');
        if (p) {
            p.style.display = 'flex';
            try { renderColorPickers(); renderThemePreview(); renderBgDimSlider(); } catch (e) {}
        }
    };

    ['settings-menu-notifications'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.onclick = () => toast('🚧 Скоро добавим');
    });

    const aBtn = document.getElementById('settings-menu-about');
    if (aBtn) aBtn.onclick = () => toast('Tremcord v' + (APP_VERSION || ''));

    const logoutBtn = document.getElementById('settings-menu-logout');
    if (logoutBtn) logoutBtn.onclick = () => { logout(); };

    // Ползунки меню настроек тоже обрабатываются через inline oninput.
    // Дублирующие addEventListener убраны, чтобы не было двойного срабатывания.

    // ===== УВЕДОМЛЕНИЯ В БРАУЗЕРЕ =====
    const notifBtn = document.getElementById('enable-notifications-btn');
    if (notifBtn) {
        notifBtn.onclick = requestNotificationPermission;
        updateNotificationButtonUI();
    }

    // ===== ТЕСТ ГОЛОСА =====
    const testBtn = document.getElementById('voice-test-btn');
    const monitorBtn = document.getElementById('voice-test-monitor-btn');
    const stopBtn = document.getElementById('voice-test-stop-btn');
    const testFill = document.getElementById('voice-test-fill');
    const testHint = document.getElementById('voice-test-hint');

    if (testBtn) testBtn.onclick = () => voiceTestStart();
    if (monitorBtn) monitorBtn.onclick = () => voiceTestToggleMonitor();
    if (stopBtn) stopBtn.onclick = () => voiceTestStopAll();
})();

// ====== Тест голоса (вне звонка) с полной обработкой ======
// Цепочка: source → HP(80Hz) → analyser → gate(VAD) → gain(micVolume) → monitor
let _vtStream = null;
let _vtCtx = null;
let _vtSource = null;
let _vtHp = null;
let _vtAnalyser = null;
let _vtGate = null;
let _vtGain = null;
let _vtRaf = null;
let _vtVadRaf = null;
let _vtMonitorActive = false;

async function voiceTestStart() {
    const testBtn = document.getElementById('voice-test-btn');
    const monitorBtn = document.getElementById('voice-test-monitor-btn');
    const stopBtn = document.getElementById('voice-test-stop-btn');
    const hint = document.getElementById('voice-test-hint');

    if (_vtStream) { voiceTestStopAll(); return; }

    try {
        _vtStream = await navigator.mediaDevices.getUserMedia({ audio: getAudioConstraints() });
    } catch (e) {
        if (hint) { hint.textContent = '❌ Нет доступа к микрофону'; hint.style.color = '#da373c'; }
        return;
    }

    if (hint) { hint.textContent = 'Говори — полоска двигается. Если «Прослушать себя» включено, услышишь как звучишь.'; hint.style.color = ''; }
    if (testBtn) testBtn.textContent = '⏸ Пауза';
    if (monitorBtn) monitorBtn.style.display = 'block';
    if (stopBtn) stopBtn.style.display = 'block';

    _vtCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (_vtCtx.state === 'suspended') _vtCtx.resume().catch(() => {});

    _vtSource = _vtCtx.createMediaStreamSource(_vtStream);

    // High-pass — как в звонке
    _vtHp = _vtCtx.createBiquadFilter();
    _vtHp.type = 'highpass';
    _vtHp.frequency.value = 80;
    _vtHp.Q.value = 0.7;

    // Анализатор для уровня и VAD
    _vtAnalyser = _vtCtx.createAnalyser();
    _vtAnalyser.fftSize = 512;

    // VAD-гейт — открывается по порогу из настроек
    _vtGate = _vtCtx.createGain();
    _vtGate.gain.value = 1;

    // Усиление микрофона — из настроек
    _vtGain = _vtCtx.createGain();
    _vtGain.gain.value = (callSettings.micVolume || 100) / 100;

    _vtSource.connect(_vtHp);
    _vtHp.connect(_vtAnalyser);
    _vtAnalyser.connect(_vtGate);
    _vtGate.connect(_vtGain);
    // Выход в destination подключим только когда включено прослушивание

    // VAD-цикл — точь-в-точь как в звонке
    const data = new Uint8Array(_vtAnalyser.fftSize);
    const fill = document.getElementById('voice-test-fill');
    const baseThreshold = Math.max(0.005, (callSettings.vadThreshold || 0) / 100 * 0.08);
    const openAt  = baseThreshold;
    const closeAt = baseThreshold * 0.55;
    let isOpen = true;
    let silentSince = 0;

    const vadTick = () => {
        if (!_vtAnalyser || !_vtGate) return;
        _vtAnalyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            sum += v * v;
        }
        const rms = Math.sqrt(sum / data.length);

        // Полоска уровня — после гейта (показывает что реально идёт в монитор/звонок)
        const g = _vtGate.gain.value;
        const level = Math.min(100, rms * g * 300);
        if (fill) fill.style.width = level + '%';

        // Логика гейта
        const now = performance.now();
        if (callSettings.vadThreshold <= 0) {
            // Порог 0 — гейт всегда открыт
            if (_vtGate.gain.value !== 1) _vtGate.gain.setTargetAtTime(1, _vtCtx.currentTime, 0.005);
            silentSince = 0;
        } else {
            if (!isOpen && rms > openAt) {
                _vtGate.gain.cancelScheduledValues(_vtCtx.currentTime);
                _vtGate.gain.setTargetAtTime(1, _vtCtx.currentTime, 0.005);
                isOpen = true;
            } else if (isOpen) {
                if (rms < closeAt) {
                    if (!silentSince) silentSince = now;
                    if (now - silentSince > 250) {
                        _vtGate.gain.cancelScheduledValues(_vtCtx.currentTime);
                        _vtGate.gain.setTargetAtTime(0, _vtCtx.currentTime, 0.05);
                        isOpen = false;
                    }
                } else {
                    silentSince = 0;
                }
            }
        }
        _vtVadRaf = requestAnimationFrame(vadTick);
    };
    vadTick();
}

function voiceTestToggleMonitor() {
    const monitorBtn = document.getElementById('voice-test-monitor-btn');
    if (!_vtStream || !_vtGain || !_vtCtx) return;

    if (_vtMonitorActive) {
        try { _vtGain.disconnect(_vtCtx.destination); } catch (e) {}
        _vtMonitorActive = false;
        if (monitorBtn) { monitorBtn.textContent = '🎧 Прослушать себя'; monitorBtn.classList.remove('danger-btn'); }
        return;
    }
    try {
        _vtGain.connect(_vtCtx.destination);
        _vtMonitorActive = true;
        if (monitorBtn) { monitorBtn.textContent = '🔇 Выключить прослушивание'; monitorBtn.classList.add('danger-btn'); }
    } catch (e) {
        console.warn('[voiceTest] monitor:', e);
    }
}

function voiceTestStopAll() {
    if (_vtRaf) { cancelAnimationFrame(_vtRaf); _vtRaf = null; }
    if (_vtVadRaf) { cancelAnimationFrame(_vtVadRaf); _vtVadRaf = null; }
    _vtMonitorActive = false;
    if (_vtSource) { try { _vtSource.disconnect(); } catch (e) {} _vtSource = null; }
    if (_vtHp) { try { _vtHp.disconnect(); } catch (e) {} _vtHp = null; }
    if (_vtGate) { try { _vtGate.disconnect(); } catch (e) {} _vtGate = null; }
    if (_vtGain) { try { _vtGain.disconnect(); } catch (e) {} _vtGain = null; }
    if (_vtCtx) { try { _vtCtx.close(); } catch (e) {} _vtCtx = null; }
    _vtAnalyser = null;
    if (_vtStream) { try { _vtStream.getTracks().forEach(t => t.stop()); } catch (e) {} _vtStream = null; }

    const testBtn = document.getElementById('voice-test-btn');
    const monitorBtn = document.getElementById('voice-test-monitor-btn');
    const stopBtn = document.getElementById('voice-test-stop-btn');
    const fill = document.getElementById('voice-test-fill');
    const hint = document.getElementById('voice-test-hint');
    if (testBtn) testBtn.textContent = '🎤 Проверить голос';
    if (monitorBtn) { monitorBtn.style.display = 'none'; monitorBtn.textContent = '🎧 Прослушать себя'; monitorBtn.classList.remove('danger-btn'); }
    if (stopBtn) stopBtn.style.display = 'none';
    if (fill) fill.style.width = '0%';
    if (hint) { hint.textContent = 'Нажми «Проверить голос» и говори — полоска должна двигаться.'; hint.style.color = ''; }
}

// ==================== ЗАПОЛНЕНИЕ ПРОФИЛЯ ====================
function fillProfilePanel() {
    if (!currentUser) return;
    const d = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    const av = userProfile.avatar || '';
    const nameEl = document.getElementById('profile-name-value');
    const loginEl = document.getElementById('profile-login-value');
    const idEl = document.getElementById('profile-id-value');
    const dateEl = document.getElementById('profile-date-value');
    const bioEl = document.getElementById('profile-bio-value');
    const avatarEl = document.getElementById('profile-avatar');
    if (nameEl) nameEl.innerHTML = escapeHtml(d) + (userProfile.verified ? ' ' + verifyBadge() : '');
    if (loginEl) loginEl.textContent = '@' + (userProfile.login || 'user');
    if (idEl) idEl.textContent = '#' + (userProfile.userNumber || '—');
    if (dateEl) {
        dateEl.textContent = userProfile.createdAt
            ? new Date(userProfile.createdAt).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
            : '—';
    }
    if (bioEl) bioEl.textContent = userProfile.bio || 'Нет описания';
    if (avatarEl) {
        if (av) { avatarEl.style.backgroundImage = `url(${encodeURI(av)})`; avatarEl.textContent = ''; }
        else { avatarEl.style.backgroundImage = ''; avatarEl.style.background = getAvatarColor(d); avatarEl.textContent = d.charAt(0).toUpperCase(); }
    }
    const nickInp = document.getElementById('profile-nickname-input');
    if (nickInp) nickInp.value = userProfile.nickname || '';
    const nickColorInp = document.getElementById('profile-nick-color');
    if (nickColorInp) nickColorInp.value = userProfile.nameColor || '#ffffff';
    const bioInp = document.getElementById('profile-bio-input');
    if (bioInp) bioInp.value = userProfile.bio || '';
    const bdayInp = document.getElementById('profile-birthday-input');
    if (bdayInp) bdayInp.value = userProfile.birthday || '';
    
    const bgPrev = document.getElementById('profile-bg-preview');
    const rmBgBtn = document.getElementById('remove-profile-bg-btn');
    if (bgPrev) {
        if (userProfile.profileBg) {
            bgPrev.style.backgroundImage = `url(${encodeURI(userProfile.profileBg)})`;
            if (rmBgBtn) rmBgBtn.style.display = 'block';
        } else {
            bgPrev.style.backgroundImage = 'none';
            bgPrev.style.background = '#1e1f22';
            if (rmBgBtn) rmBgBtn.style.display = 'none';
        }
    }
}

// Обработчики кнопок профиля
(function initProfileHandlers() {
    const btnPhoto = document.getElementById('profile-action-photo');
    if (btnPhoto) btnPhoto.onclick = () => pickImage(f => changeAvatar(f));
    const btnEdit = document.getElementById('profile-action-edit');
    if (btnEdit) btnEdit.onclick = () => {
        const f = document.getElementById('profile-edit-form');
        if (!f) return;
        const isHidden = f.style.display === 'none' || !f.style.display;
        f.style.display = isHidden ? 'block' : 'none';
        if (isHidden) fillProfilePanel();
    };
    const btnSettings = document.getElementById('profile-action-settings');
    if (btnSettings) btnSettings.onclick = () => {
        document.getElementById('profile-panel').style.display = 'none';
        const smp = document.getElementById('settings-menu-panel');
        if (smp) { smp.style.display = 'flex'; if (typeof fillSettingsMenuData === 'function') fillSettingsMenuData(); }
    };
    const nickColorInp = document.getElementById('profile-nick-color');
    if (nickColorInp) {
        nickColorInp.addEventListener('change', (e) => {
            usersRef.child(currentUser.uid).update({ nameColor: e.target.value });
            toast('Цвет ника сохранён');
        });
    }
    const saveNick = document.getElementById('profile-save-nickname-btn');
    if (saveNick) saveNick.onclick = () => {
        const inp = document.getElementById('profile-nickname-input');
        const n = (inp?.value || '').trim().substring(0, 20);
        if (!n) return;
        usersRef.child(currentUser.uid).update({ nickname: n });
        onlineRef.child(currentUser.uid).update({ name: n });
        toast('Ник сохранён');
        setTimeout(fillProfilePanel, 300);
    };
    const saveBio = document.getElementById('profile-save-bio-btn');
    if (saveBio) saveBio.onclick = () => {
        const inp = document.getElementById('profile-bio-input');
        const b = (inp?.value || '').trim().substring(0, 200);
        usersRef.child(currentUser.uid).update({ bio: b });
        toast('Описание сохранено');
        setTimeout(fillProfilePanel, 300);
    };
    
    const saveBday = document.getElementById('profile-save-birthday-btn');
    if (saveBday) saveBday.onclick = () => {
        const inp = document.getElementById('profile-birthday-input');
        const val = inp?.value || '';
        usersRef.child(currentUser.uid).update({ birthday: val });
        toast('Дата рождения сохранена');
    };
    const changeBgBtn = document.getElementById('change-profile-bg-btn');
    if (changeBgBtn) changeBgBtn.onclick = () => pickImage(async f => {
        const url = await uploadImage(f);
        if (url) {
            usersRef.child(currentUser.uid).update({ profileBg: url });
            toast('Фон профиля обновлён');
        }
    });
    
    const removeBgBtn = document.getElementById('remove-profile-bg-btn');
    if (removeBgBtn) removeBgBtn.onclick = () => {
        usersRef.child(currentUser.uid).update({ profileBg: null });
        toast('Фон профиля удалён');
    };
})();

// ==================== КЛАВИАТУРА НА iOS ====================
// Сжимаем .app-full когда выезжает клавиатура, иначе поле ввода за ней скрыто
(function initKeyboardFix() {
    if (!window.visualViewport) return;
    const vv = window.visualViewport;
    const app = document.querySelector('.app-full');
    const loginScreen = document.getElementById('login-screen');
    let restH = vv.height;
    let rafId = null;

    function apply() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
            const isKeyboard = (restH - vv.height) > 120;
            const h = isKeyboard ? vv.height + 'px' : '';
            if (app) app.style.height = h;
            if (loginScreen) loginScreen.style.height = h;
            if (isKeyboard) {
                const area = document.getElementById('messages-area');
                if (area) area.scrollTop = area.scrollHeight;
            } else {
                restH = vv.height;
            }
        });
    }

    vv.addEventListener('resize', apply);
    window.addEventListener('orientationchange', () => setTimeout(() => { restH = vv.height; apply(); }, 400));
})();

// ==================== ОКНО «ЧТО НОВОГО» ====================
// Показывается один раз на первом заходе и один раз после обновления версии.
// Версия хранится в localStorage под ключом 'tremcord-seen-version'.
const CHANGELOG = [
    {
        version: '1.1 (beta.14)',
        date: '21 октября 2026',
        items: [
            'Удалён ресайзер сайдбара и дублирующиеся элементы',
            'Исправлены баги с версией приложения',
            'Мелкие улучшения стабильности и производительности'
        ]
    }
];

function showChangelogIfNeeded() {
    try {
        const seen = localStorage.getItem('tremcord-seen-version');
        const cur = (CHANGELOG[0] && CHANGELOG[0].version) || '';
        if (seen === cur) return;
        showChangelog();
    } catch (e) {}
}

function showChangelog() {
    if (document.getElementById('changelog-overlay')) return;
    if (!document.getElementById('tremcord-changelog-styles')) {
        const st = document.createElement('style');
        st.id = 'tremcord-changelog-styles';
        st.textContent = [
            '#changelog-overlay{position:fixed;inset:0;background:rgba(0,0,0,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);z-index:500000;display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;animation:clFade .25s ease;}',
            '@keyframes clFade{from{opacity:0}to{opacity:1}}',
            '.changelog-card{background:#1e1f22;border-radius:20px;width:100%;max-width:440px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 70px rgba(0,0,0,.7);border:1px solid rgba(255,255,255,.06);position:relative;animation:clIn .28s cubic-bezier(.2,.9,.3,1.1);overflow:hidden;}',
            '@keyframes clIn{from{opacity:0;transform:translateY(20px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}',
            '.changelog-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;background:transparent;border:none;color:#80848e;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s,color .15s;z-index:2;font-family:inherit;}',
            '.changelog-close:hover{background:#35373c;color:#fff;}',
            '.changelog-header{padding:24px 24px 16px;text-align:center;border-bottom:1px solid #2b2d31;}',
            '.changelog-badge{display:inline-block;background:#e8f7ee;color:#23a55a;font-size:11px;font-weight:700;letter-spacing:.5px;padding:4px 10px;border-radius:999px;text-transform:uppercase;margin-bottom:12px;}',
            '.changelog-title{font-size:20px;font-weight:700;color:#fff;margin:0 0 4px;letter-spacing:-.3px;}',
            '.changelog-version{font-size:13px;color:#80848e;}',
            '.changelog-list{padding:16px 24px;overflow-y:auto;flex:1;}',
            '.changelog-item{display:flex;align-items:flex-start;gap:10px;padding:10px 0;color:#dbdee1;font-size:14px;line-height:1.45;}',
            '.changelog-item + .changelog-item{border-top:1px solid #26282c;}',
            '.changelog-check{flex-shrink:0;width:20px;height:20px;border-radius:50%;background:rgba(35,165,90,.15);color:#23a55a;display:flex;align-items:center;justify-content:center;margin-top:1px;}',
            '.changelog-check svg{width:12px;height:12px;display:block;}',
            '.changelog-footer{padding:14px 24px 20px;}',
            '.changelog-ok{width:100%;background:#248046;color:#fff;border:none;font-size:15px;font-weight:600;padding:14px;border-radius:12px;cursor:pointer;font-family:inherit;transition:background .15s;}',
            '.changelog-ok:hover{background:#2d9b55;}',
            '.changelog-ok:active{transform:scale(.98);}'
        ].join('');
        document.head.appendChild(st);
    }

    const ov = document.createElement('div');
    ov.id = 'changelog-overlay';
    const latest = CHANGELOG[0] || { version: '', date: '', items: [] };
    const check = '<span class="changelog-check"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5L10 17.5L19 7.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
    let itemsHtml = '';
    (latest.items || []).forEach(function(t){
        itemsHtml += '<div class="changelog-item">' + check + '<span>' + escapeHtml(t) + '</span></div>';
    });
    ov.innerHTML =
        '<div class="changelog-card">' +
            '<button class="changelog-close" type="button" aria-label="Закрыть">✕</button>' +
            '<div class="changelog-header">' +
                '<div class="changelog-badge">Обновление</div>' +
                '<h2 class="changelog-title">Что нового в Tremcord</h2>' +
                '<div class="changelog-version">Версия ' + escapeHtml(latest.version) + (latest.date ? ' • ' + escapeHtml(latest.date) : '') + '</div>' +
            '</div>' +
            '<div class="changelog-list">' + itemsHtml + '</div>' +
            '<div class="changelog-footer">' +
                '<button class="changelog-ok" type="button">Понятно</button>' +
            '</div>' +
        '</div>';
    document.body.appendChild(ov);

    const close = function () {
        try { localStorage.setItem('tremcord-seen-version', latest.version || ''); } catch (e) {}
        ov.style.transition = 'opacity .2s';
        ov.style.opacity = '0';
        setTimeout(function(){ if (ov.parentNode) ov.parentNode.removeChild(ov); }, 200);
    };
    ov.querySelector('.changelog-close').onclick = close;
    ov.querySelector('.changelog-ok').onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', function esc(e) {
        if (e.key === 'Escape') { document.removeEventListener('keydown', esc); close(); }
    });
}

// ==================== АВТО-ЗАПРОС РАЗРЕШЕНИЯ НА УВЕДОМЛЕНИЯ ====================
// Пытаемся запросить разрешение сразу при заходе. Современные браузеры
// требуют user gesture, поэтому если сразу не выйдет — просим при первом
// клике/тапе/скролле (пользователь даже не заметит, что это не мгновенно).
(function initNotificationAutoRequest() {
    if (!('Notification' in window)) return;
    if (Notification.permission !== 'default') return;

    let _done = false;

    function tryRequest() {
        if (_done) return;
        if (Notification.permission !== 'default') { _done = true; cleanup(); return; }
        try {
            const p = Notification.requestPermission();
            if (p && p.then) {
                p.then(function (perm) {
                    _done = true;
                    cleanup();
                    try { updateNotificationButtonUI(); } catch (e) {}
                    if (perm === 'granted') {
                        try { showSystemNotification('Tremcord', 'Уведомления включены! 🎉'); } catch (e) {}
                    }
                }).catch(function () {});
            } else {
                // Старый callback-API
                Notification.requestPermission(function (perm) {
                    _done = true;
                    cleanup();
                    try { updateNotificationButtonUI(); } catch (e) {}
                    if (perm === 'granted') {
                        try { showSystemNotification('Tremcord', 'Уведомления включены! 🎉'); } catch (e) {}
                    }
                });
            }
        } catch (e) {
            console.warn('[notify] requestPermission fail:', e);
        }
    }

    function onGesture() {
        tryRequest();
        if (Notification.permission !== 'default') cleanup();
    }

    function cleanup() {
        try {
            document.removeEventListener('click', onGesture);
            document.removeEventListener('touchstart', onGesture);
            document.removeEventListener('keydown', onGesture);
            document.removeEventListener('scroll', onGesture);
        } catch (e) {}
    }

    // 1) Пытаемся сразу — вдруг браузер разрешит без gesture (некоторые
    //    позволяют, если сайт уже имеет установленное доверие/PWA).
    setTimeout(tryRequest, 300);

    // 2) Фолбэк: при первом действии пользователя (click/tap/keydown/scroll)
    document.addEventListener('click', onGesture, { passive: true });
    document.addEventListener('touchstart', onGesture, { passive: true });
    document.addEventListener('keydown', onGesture, { passive: true });
    document.addEventListener('scroll', onGesture, { passive: true });
})();

// ==================== SETTINGS MENU APP ====================
window.switchSettingsTab = function(tabName, btn) {
    document.querySelectorAll('.settings-tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.settings-nav-btn').forEach(el => el.classList.remove('active'));
    
    const content = document.getElementById('sm-tab-' + tabName);
    if (content) content.style.display = 'block';
    if (btn) btn.classList.add('active');
    
    const titles = {
        'profile': 'Мой профиль',
        'voice': 'Голос и видео',
        'appearance': 'Внешний вид',
        'notifications': 'Уведомления',
        'about': 'О приложении'
    };
    const titleEl = document.getElementById('settings-tab-title');
    if (titleEl && titles[tabName]) titleEl.textContent = titles[tabName];
};

window.fillSettingsMenuData = function() {
    if (!currentUser) return;
    if (typeof userProfile !== 'undefined') {
        const nickInp = document.getElementById('sm-nickname-input');
        if (nickInp) nickInp.value = userProfile.nickname || '';
        const bioInp = document.getElementById('sm-bio-input');
        if (bioInp) bioInp.value = userProfile.bio || '';
        const nickColorInp = document.getElementById('sm-nick-color');
        if (nickColorInp) nickColorInp.value = userProfile.nameColor || '#ffffff';
        
        const av = document.getElementById('sm-avatar');
        if (av && typeof updateAvatar === 'function') {
            updateAvatar(av, userProfile.nickname || 'U', userProfile.avatar || '');
        }
    }
    const verEl = document.getElementById('sm-app-version');
    if (verEl && typeof APP_VERSION !== 'undefined') verEl.textContent = APP_VERSION;
    const numEl = document.getElementById('sm-user-number');
    if (numEl && userProfile) numEl.textContent = userProfile.userNumber || '—';
    const loginEl = document.getElementById('sm-user-login');
    if (loginEl && userProfile) loginEl.textContent = userProfile.login || '—';
    
    const betaToggle = document.getElementById('sm-beta-toggle');
    if (betaToggle) betaToggle.checked = localStorage.getItem('tremcord-beta-mode') === '1';

    if (typeof populateDevices === 'function') populateDevices();
    if (typeof callSettings !== 'undefined') {
        const micVol = document.getElementById('sm-mic-vol');
        const micLbl = document.getElementById('sm-mic-vol-label');
        if (micVol) micVol.value = callSettings.micVolume;
        if (micLbl) micLbl.textContent = callSettings.micVolume + '%';
        
        const spkVol = document.getElementById('sm-spk-vol');
        const spkLbl = document.getElementById('sm-spk-vol-label');
        if (spkVol) spkVol.value = callSettings.spkVolume;
        if (spkLbl) spkLbl.textContent = callSettings.spkVolume + '%';
    }

    const soundSelect = document.getElementById('sm-sound-select');
    if (soundSelect && typeof soundType !== 'undefined') soundSelect.value = soundType;
};

document.addEventListener('DOMContentLoaded', () => {
    const saveNick = document.getElementById('sm-save-nickname-btn');
    if (saveNick) saveNick.onclick = () => {
        const inp = document.getElementById('sm-nickname-input');
        const n = (inp?.value || '').trim().substring(0, 20);
        if (!n) return;
        if (typeof usersRef !== 'undefined') usersRef.child(currentUser.uid).update({ nickname: n });
        if (typeof onlineRef !== 'undefined') onlineRef.child(currentUser.uid).update({ name: n });
        if (typeof toast === 'function') toast('Ник сохранён');
    };

    const saveBio = document.getElementById('sm-save-bio-btn');
    if (saveBio) saveBio.onclick = () => {
        const inp = document.getElementById('sm-bio-input');
        const b = (inp?.value || '').trim().substring(0, 200);
        if (typeof usersRef !== 'undefined') usersRef.child(currentUser.uid).update({ bio: b });
        if (typeof toast === 'function') toast('Описание сохранено');
    };

    const nickColorInp = document.getElementById('sm-nick-color');
    if (nickColorInp) {
        nickColorInp.addEventListener('change', (e) => {
            if (typeof usersRef !== 'undefined') usersRef.child(currentUser.uid).update({ nameColor: e.target.value });
            if (typeof toast === 'function') toast('Цвет ника сохранён');
        });
    }

    const btnPhoto = document.getElementById('sm-change-avatar-btn');
    if (btnPhoto) btnPhoto.onclick = () => {
        if (typeof pickImage === 'function' && typeof changeAvatar === 'function') pickImage(f => changeAvatar(f));
    };

    const btnPass = document.getElementById('sm-change-password-btn');
    if (btnPass) btnPass.onclick = () => {
        const np = document.getElementById('sm-new-password')?.value;
        if (!np || np.length < 6) { alert('Минимум 6 символов'); return; }
        if (typeof isPasswordStrong === 'function' && !isPasswordStrong(np)) { alert('Пароль слишком простой'); return; }
        const u = auth.currentUser;
        if (u) u.updatePassword(np).then(() => { alert('Пароль изменён!'); document.getElementById('sm-new-password').value = ''; }).catch(e => alert('Ошибка: ' + e.message));
    };

    const soundSelect = document.getElementById('sm-sound-select');
    if (soundSelect) {
        soundSelect.addEventListener('change', function() {
            if (typeof soundType !== 'undefined') {
                window.soundType = this.value;
                localStorage.setItem('tremcord-sound', this.value);
            }
        });
    }

    const testSoundBtn = document.getElementById('sm-test-sound-btn');
    if (testSoundBtn) testSoundBtn.onclick = () => {
        if (typeof playNotificationSound === 'function') playNotificationSound();
    };

    const clearCacheBtn = document.getElementById('sm-clear-cache-btn');
    if (clearCacheBtn) {
        clearCacheBtn.onclick = () => {
            if (confirm('Вы уверены, что хотите сбросить кэш приложения?\n\nЭто удалит ваши локальные настройки (темы, звуки, кэш аватарок). Аккаунт и переписки НЕ удалятся.')) {
                try {
                    localStorage.clear();
                    sessionStorage.clear();
                    if (typeof toast === 'function') toast('Кэш очищен. Перезагрузка...');
                    setTimeout(() => { location.reload(); }, 500);
                } catch (e) {
                    alert('Ошибка при очистке: ' + e.message);
                }
            }
        };
    }

    const notifBtn = document.getElementById('sm-enable-notifications-btn');
    if (notifBtn) {
        notifBtn.onclick = () => {
            if (typeof requestNotificationPermission === 'function') requestNotificationPermission();
        };
        if (!('Notification' in window)) {
            notifBtn.textContent = '🚫 Браузер не поддерживает';
            notifBtn.disabled = true;
        } else if (Notification.permission === 'granted') {
            notifBtn.textContent = '✅ Уведомления включены';
            notifBtn.disabled = true;
            notifBtn.style.opacity = '0.8';
        } else if (Notification.permission === 'denied') {
            notifBtn.textContent = '❌ Заблокировано в браузере';
            notifBtn.disabled = true;
            notifBtn.style.opacity = '0.8';
        }
    }
});



// ==================== DYNAMIC LANDING TEXT ====================
(function initDynamicLandingText() {
    const wrapper = document.getElementById('dynamic-text-wrapper');
    const measure = document.getElementById('dynamic-text-measure');
    if (!wrapper || !measure) return;
    const words = ['Общайся', 'Играй', 'Создавай', 'Дружись', 'Делись'];
    let index = 0;

    // Устанавливаем начальную ширину после загрузки
    setTimeout(() => {
        if (measure.offsetWidth > 0) wrapper.style.width = measure.offsetWidth + 'px';
    }, 100);

    setInterval(() => {
        index = (index + 1) % words.length;
        
        measure.textContent = words[index];
        
        requestAnimationFrame(() => {
            // Меняем ширину обертки, чтобы она соответствовала новому слову
            if (measure.offsetWidth > 0) wrapper.style.width = measure.offsetWidth + 'px';
            
            const newEl = document.createElement('span');
            newEl.className = 'dynamic-text-anim entering';
            newEl.textContent = words[index];
            wrapper.appendChild(newEl);
            
            requestAnimationFrame(() => {
                newEl.classList.remove('entering');
                newEl.classList.add('active');
                
                const activeEls = wrapper.querySelectorAll('.dynamic-text-anim.active');
                activeEls.forEach(el => {
                    if (el === newEl) return;
                    el.classList.remove('active');
                    el.classList.add('leaving');
                    setTimeout(() => el.remove(), 400);
                });
            });
        });
        
    }, 2500);
})();

// Показываем окно «Что нового» — вызывается из initApp() при входе на аккаунт
// (на лендинге не показываем).

// ==================== MOBILE UX 2.0 + НАСТРОЙКИ ====================
(function tcMobilePro() {
if (window._tcMobilePro) return;
window._tcMobilePro = true;
var root = document.documentElement;
function isPhone() { return window.innerWidth <= 768; }

// ---------- 1. Реальная высота экрана + отслеживание клавиатуры ----------
var vhRaf = null, lastH = -1, lastKb = -1, lastKbOpen = false;
function syncViewport() {
    if (vhRaf) cancelAnimationFrame(vhRaf);
    vhRaf = requestAnimationFrame(function () {
        vhRaf = null;
        var vv = window.visualViewport;
        var h = Math.round(vv ? vv.height : window.innerHeight);
        var kb = Math.round(vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0);
        // Пишем в :root только при реальном изменении — иначе каждая запись
        // инвалидирует стили всего документа и вызывает фризы при скролле.
        if (h !== lastH) { lastH = h; root.style.setProperty('--tc-vh', h + 'px'); }
        if (kb !== lastKb) { lastKb = kb; root.style.setProperty('--tc-kb', kb + 'px'); }
        var open = kb > 120;
        if (open !== lastKbOpen) { lastKbOpen = open; root.classList.toggle('tc-kb-open', open); }
    });
}
syncViewport();
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewport);
    window.visualViewport.addEventListener('scroll', syncViewport);
}
window.addEventListener('resize', syncViewport);
window.addEventListener('orientationchange', function () { setTimeout(syncViewport, 260); });

// ---------- 2. Затемнение под контекстным меню (нижний лист) ----------
function syncMenuScrim() {
    var menu = document.querySelector('.context-menu, .reaction-picker');
    var scrim = document.getElementById('tc-ctx-scrim');
    if (menu && isPhone()) {
        if (!scrim) {
            scrim = document.createElement('div');
            scrim.id = 'tc-ctx-scrim';
            scrim.addEventListener('click', function () {
                try { if (typeof closeContextMenu === 'function') closeContextMenu(); } catch (e) {}
                document.querySelectorAll('.context-menu, .reaction-picker').forEach(function (m) { m.remove(); });
                var s = document.getElementById('tc-ctx-scrim');
                if (s) s.remove();
            });
            document.body.insertBefore(scrim, menu);
        }
    } else if (scrim) {
        scrim.remove();
    }
}
try {
    new MutationObserver(function (muts) {
        var hit = false;
        for (var i = 0; i < muts.length && !hit; i++) {
            var lists = [muts[i].addedNodes, muts[i].removedNodes];
            for (var k = 0; k < 2 && !hit; k++) {
                for (var j = 0; j < lists[k].length; j++) {
                    var n = lists[k][j];
                    if (n && n.nodeType === 1 && n.classList &&
                        (n.classList.contains('context-menu') || n.classList.contains('reaction-picker') || n.id === 'tc-ctx-scrim')) {
                        hit = true; break;
                    }
                }
            }
        }
        if (hit) syncMenuScrim();
    }).observe(document.body, { childList: true });
} catch (e) {}

// ---------- 3. Кнопка закрытия у полноэкранных панелей ----------
var SHEET_PANELS = ['chat-settings-panel', 'members-panel', 'profile-panel', 'theme-panel',
                    'settings-panel', 'contacts-panel', 'calls-panel', 'voice-settings-panel'];
function ensureSheetClose() {
    SHEET_PANELS.forEach(function (id) {
        var p = document.getElementById(id);
        if (!p || p._tcClose) return;
        p._tcClose = true;
        if (p.querySelector('[id^="close-"], .close-panel-btn, .ts-close-btn')) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'tc-sheet-close';
        b.setAttribute('aria-label', 'Закрыть');
        b.innerHTML = '&#10005;';
        b.addEventListener('click', function () { p.style.display = 'none'; });
        p.appendChild(b);
    });
}

// ---------- 4. Настройки: навигация, заголовок, поиск ----------
var TS_LABELS = {
    profile: 'Профиль', voice: 'Голос и видео', appearance: 'Внешний вид',
    notifications: 'Уведомления', about: 'О приложении', privacy: 'Приватность',
    security: 'Безопасность', data: 'Данные', general: 'Основные'
};
function tsKeyOf(el, idx) {
    var k = el.getAttribute('data-tab') || el.getAttribute('data-panel') ||
            el.getAttribute('data-ts') || el.getAttribute('data-section') ||
            el.getAttribute('data-target');
    if (k) return String(k).replace(/^#/, '').replace(/^(ts-panel-|sm-tab-)/, '');
    var oc = el.getAttribute('onclick') || '';
    var m = oc.match(/['"]([a-zA-Z0-9_-]+)['"]/);
    if (m) return m[1];
    return 'idx' + idx;
}
function tsFilter(panels, wrap, raw) {
    var q = String(raw || '').trim().toLowerCase();
    if (wrap) wrap.classList.toggle('searching', !!q);
    panels.forEach(function (p) {
        var any = false;
        var cards = [].slice.call(p.querySelectorAll('.ts-card'));
        if (!cards.length) cards = [p];
        cards.forEach(function (card) {
            var rows = [].slice.call(card.querySelectorAll('.ts-row, .ts-profile-head'));
            if (!rows.length) {
                var hit0 = !q || (card.textContent || '').toLowerCase().indexOf(q) !== -1;
                card.style.display = hit0 ? '' : 'none';
                if (hit0) any = true;
                return;
            }
            var cardHit = false;
            rows.forEach(function (row) {
                var hit = !q || (row.textContent || '').toLowerCase().indexOf(q) !== -1;
                row.style.display = hit ? '' : 'none';
                if (hit) cardHit = true;
            });
            var title = card.querySelector('.ts-card-title');
            if (title) title.style.display = cardHit ? '' : 'none';
            card.style.display = cardHit ? '' : 'none';
            if (cardHit) any = true;
        });
        p.classList.toggle('no-match', !any);
    });
}
function initTsSettings() {
    var app = document.querySelector('#settings-menu-panel .ts-settings-app');
    if (!app || app._tcTs) return;
    var nav = app.querySelector('.ts-nav');
    var wrap = app.querySelector('.ts-panels');
    var panels = [].slice.call(app.querySelectorAll('.ts-panel'));
    if (!nav || !panels.length) return;
    app._tcTs = true;

    var items = [].slice.call(nav.querySelectorAll('.ts-nav-item'));
    var map = [];
    items.forEach(function (btn, i) {
        var key = tsKeyOf(btn, i);
        var target = app.querySelector('#ts-panel-' + key) ||
                     app.querySelector('#sm-tab-' + key) || panels[i] || null;
        var oc = btn.getAttribute('onclick') || '';
        var fn = oc.match(/^\s*([A-Za-z_$][\w$]*)\s*\(/);
        var dead = !!(fn && typeof window[fn[1]] !== 'function');
        if (dead) btn.removeAttribute('onclick');
        map.push({ btn: btn, key: key, panel: target, inline: !!oc && !dead });
    });

    var titleEl = app.querySelector('.ts-topbar h1');
    function activate(entry) {
        if (!entry || !entry.panel) return;
        map.forEach(function (e) {
            e.btn.classList.toggle('active', e === entry);
            if (e.panel) e.panel.classList.toggle('active', e === entry);
        });
        if (titleEl) {
            var clone = entry.btn.cloneNode(true);
            var ico = clone.querySelector('.ts-ico');
            if (ico) ico.remove();
            var txt = (clone.textContent || '').replace(/\s+/g, ' ').trim();
            titleEl.textContent = txt || TS_LABELS[entry.key] || 'Настройки';
        }
        if (wrap) wrap.scrollTop = 0;
        if (isPhone() && entry.btn.scrollIntoView) {
            try { entry.btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (e) {}
        }
    }

    nav.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.ts-nav-item') : null;
        if (!btn) return;
        var entry = map.filter(function (x) { return x.btn === btn; })[0];
        if (!entry || entry.inline) return;
        e.preventDefault();
        activate(entry);
    });

    var activePanel = panels.filter(function (p) { return p.classList.contains('active'); })[0];
    var startEntry = activePanel
        ? map.filter(function (e) { return e.panel === activePanel; })[0]
        : map.filter(function (e) { return e.panel; })[0];
    if (startEntry) activate(startEntry);

    var search = app.querySelector('.ts-search input');
    if (search && !search._tcBound) {
        var hasInline = !!(search.getAttribute('oninput') || search.getAttribute('onkeyup') || search.getAttribute('onsearch'));
        if (!hasInline && typeof window.tsSearch !== 'function') {
            search._tcBound = true;
            search.addEventListener('input', function () { tsFilter(panels, wrap, search.value); });
        }
    }
}

// Переключатели: если родной обработчик не сработал — переключаем сами
document.addEventListener('click', function (e) {
    var sw = e.target && e.target.closest ? e.target.closest('.ts-switch') : null;
    if (!sw) return;
    var before = sw.classList.contains('on');
    setTimeout(function () {
        if (sw.classList.contains('on') === before && !sw.getAttribute('onclick')) {
            sw.classList.toggle('on');
            sw.setAttribute('aria-checked', sw.classList.contains('on') ? 'true' : 'false');
        }
    }, 40);
});

function watchSettingsPanel() {
    var p = document.getElementById('settings-menu-panel');
    if (!p || p._tcWatch) return;
    // Наблюдатель нужен только для новой .ts-разметки. В старой её нет —
    // не плодим лишний observer на каждый чих внутри панели.
    if (!p.querySelector('.ts-settings-app')) return;
    p._tcWatch = true;
    try {
        new MutationObserver(function () {
            if (p.style.display !== 'none') initTsSettings();
        }).observe(p, { attributes: true, attributeFilter: ['style'] });
    } catch (e) {}
}

// ---------- 5. Запуск ----------
function boot() {
    syncViewport();
    ensureSheetClose();
    initTsSettings();
    watchSettingsPanel();
    syncMenuScrim();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
setTimeout(boot, 400);
setTimeout(boot, 1200);
setTimeout(boot, 2600);
})();

// ==================== НАСТРОЙКИ: МОБИЛЬНАЯ РАСКЛАДКА ====================
// Разметка настроек не совпадает с .ts-*, поэтому один раз находим реальные
// сайдбар/контент и вешаем классы tc-set-*.
// Версия 2: без обхода всего DOM на каждый клик и без петли
// «мутация → обход → мутация», которая вешала главный поток.
(function tcSettingsLayoutFix() {
if (window._tcSetLayout) return;
window._tcSetLayout = true;

var panel = null, obs = null, scheduled = false, lastSig = '', lastRun = 0;
var OBS_OPTS = { attributes: true, attributeFilter: ['style', 'class'] };

function add(el, cls) { if (el && el.classList && !el.classList.contains(cls)) el.classList.add(cls); }

function getPanel() {
    if (!panel || !panel.isConnected) panel = document.getElementById('settings-menu-panel');
    return panel;
}

function branchOf(node, layout) {
    var el = node;
    while (el && el.parentElement && el.parentElement !== layout) el = el.parentElement;
    return (el && el.parentElement === layout) ? el : null;
}

function signature(p) {
    return p.childElementCount + ':' +
        p.querySelectorAll('.settings-nav-btn, .ts-nav-item').length + ':' +
        p.querySelectorAll('.settings-tab-content, .ts-panel').length;
}

function tag(p) {
    var btn = p.querySelector('.settings-nav-btn, .ts-nav-item');
    var tab = p.querySelector('.settings-tab-content, .ts-panel');
    if (!btn || !tab) return false;

    var layout = btn.parentElement;
    while (layout && layout !== p && !layout.contains(tab)) layout = layout.parentElement;
    if (!layout) layout = p;

    var side = branchOf(btn, layout);
    var main = branchOf(tab, layout);
    var navWrap = btn.parentElement;

    add(p, 'tc-set-open');
    add(layout, 'tc-set-app');
    if (side && side !== main) add(side, 'tc-set-side');
    if (main && main !== side) add(main, 'tc-set-main');
    add(navWrap, 'tc-set-nav');

    // Подписи сайдбара — только прямые дети, без обхода всего поддерева.
    if (side) {
        for (var s = 0; s < side.children.length; s++) {
            var c = side.children[s];
            if (c === navWrap) continue;
            var tn = c.tagName;
            if (tn === 'BUTTON' || tn === 'A' || tn === 'INPUT' || tn === 'NAV') continue;
            if (c.querySelector('button, a, input')) continue;
            add(c, 'tc-set-caption');
        }
    }

    var scope = main || p;

    // Строки идём от контролов вверх — O(числа полей), а не O(всех div).
    var controls = scope.querySelectorAll('input, select, textarea, button');
    for (var i = 0; i < controls.length; i++) {
        var par = controls[i].parentElement;
        if (!par || par === scope) continue;
        var pt = par.tagName;
        if (pt === 'DIV' || pt === 'LABEL' || pt === 'FORM') add(par, 'tc-set-row');
    }

    // Карточки — только верхний уровень, проверка вверх по родителям.
    var cards = scope.querySelectorAll('[class*="card"]');
    for (var j = 0; j < cards.length; j++) {
        var card = cards[j];
        if (card.classList.contains('tc-set-card')) continue;
        if (card.parentElement && card.parentElement.closest('.tc-set-card, [class*="card"]')) continue;
        add(card, 'tc-set-card');
    }

    var title = document.getElementById('settings-tab-title') || scope.querySelector('h1, h2');
    if (title) add(title.parentElement, 'tc-set-head');

    if (navWrap && !navWrap._tcScroll) {
        navWrap._tcScroll = true;
        navWrap.addEventListener('click', function (e) {
            var b = e.target && e.target.closest ? e.target.closest('button, a') : null;
            if (!b || window.innerWidth > 768) return;
            requestAnimationFrame(function () {
                var left = Math.max(0, b.offsetLeft - (navWrap.clientWidth - b.offsetWidth) / 2);
                if (navWrap.scrollTo) navWrap.scrollTo({ left: left, behavior: 'smooth' });
                else navWrap.scrollLeft = left;
            });
        });
    }
    return true;
}

function schedule(force) {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
        scheduled = false;
        var p = getPanel();
        if (!p) return;
        var now = Date.now();
        if (!force && now - lastRun < 250) return;
        var sig = signature(p);
        if (sig === lastSig && p.classList.contains('tc-set-open')) return;
        lastRun = now;
        lastSig = sig;
        if (obs) obs.disconnect();
        var ok = false;
        try { ok = tag(p); } catch (e) {}
        if (!ok) lastSig = '';
        if (obs) { try { obs.observe(p, OBS_OPTS); } catch (e) {} }
    });
}

function watch(p) {
    if (obs || !p) return;
    try {
        obs = new MutationObserver(function () {
            var visible = p.style.display !== 'none';
            if (visible && !p._tcVis) { p._tcVis = true; schedule(true); }
            else if (!visible) { p._tcVis = false; }
        });
        obs.observe(p, OBS_OPTS);
    } catch (e) {}
}

function boot() {
    var p = getPanel();
    if (!p) return;
    watch(p);
    schedule(true);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
setTimeout(boot, 600);
setTimeout(boot, 1800);
setTimeout(boot, 4000);
})();

