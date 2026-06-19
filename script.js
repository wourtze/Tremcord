const firebaseConfig = {
    apiKey: "AIzaSyD723OCtXbm4vismtRO-_9XjgVkEHCvysg",
    authDomain: "tremcord.firebaseapp.com",
    databaseURL: "https://tremcord-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "tremcord",
    storageBucket: "tremcord.firebasestorage.app",
    messagingSenderId: "684378387154",
    appId: "1:684378387154:web:af2dd9b24feff90e89730b"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();
const chatsRef = database.ref('chats');
const onlineRef = database.ref('online');
const usersRef = database.ref('users');
const countersRef = database.ref('counters');

const landingPage = document.getElementById('landing-page');
const loginScreen = document.getElementById('login-screen');
const chatScreen = document.getElementById('chat-screen');
const googleLoginBtn = document.getElementById('google-login-btn');
const surveyScreen = document.getElementById('survey-screen');
const loginError = document.getElementById('login-error');
const membersToggleBtn = document.getElementById('members-toggle-btn');
const chatsList = document.getElementById('chats-list');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const userAvatarSidebar = document.getElementById('user-avatar-sidebar');
const userNameSidebar = document.getElementById('user-name-sidebar');
const contactAvatar = document.getElementById('contact-avatar');
const contactName = document.getElementById('contact-name');
const onlineCountSpan = document.getElementById('online-count');
const messagesContainer = document.getElementById('messages-container');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const attachBtn = document.getElementById('attach-btn');
const fileInput = document.getElementById('file-input');
const membersPanel = document.getElementById('members-panel');
const closeMembersBtn = document.getElementById('close-members-btn');
const membersList = document.getElementById('members-list');
const settingsPanel = document.getElementById('settings-panel');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsAvatar = document.getElementById('settings-avatar');
const avatarInput = document.getElementById('avatar-input');
const changeAvatarBtn = document.getElementById('change-avatar-btn');
const nicknameInput = document.getElementById('nickname-input');
const saveNicknameBtn = document.getElementById('save-nickname-btn');
const bioInput = document.getElementById('bio-input');
const saveBioBtn = document.getElementById('save-bio-btn');
const newPasswordInput = document.getElementById('new-password-input');
const changePasswordBtn = document.getElementById('change-password-btn');
const userLoginDisplay = document.getElementById('user-login-display');
const userEmailDisplay = document.getElementById('user-email-display');
const userNumberDisplay = document.getElementById('user-number-display');
const chatSettingsBtn = document.getElementById('chat-settings-btn');
const chatSettingsPanel = document.getElementById('chat-settings-panel');
const closeChatSettingsBtn = document.getElementById('close-chat-settings-btn');
const chatAvatarInput = document.getElementById('chat-avatar-input');
const changeChatAvatarBtn = document.getElementById('change-chat-avatar-btn');
const chatNameInput = document.getElementById('chat-name-input');
const saveChatNameBtn = document.getElementById('save-chat-name-btn');
const chatDescInput = document.getElementById('chat-desc-input');
const saveChatDescBtn = document.getElementById('save-chat-desc-btn');
const clearMessagesBtn = document.getElementById('clear-messages-btn');
const deleteChatBtn = document.getElementById('delete-chat-btn');
const chatSettingsAvatar = document.getElementById('chat-settings-avatar');
const inviteLinkBtn = document.getElementById('invite-link-btn');
const inviteLinkInput = document.getElementById('invite-link-input');
const copyInviteBtn = document.getElementById('copy-invite-btn');
const loginTab = document.getElementById('login-tab');
const registerTab = document.getElementById('register-tab');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginUsername = document.getElementById('login-username');
const loginPassword = document.getElementById('login-password');
const registerLogin = document.getElementById('register-login');
const registerPassword = document.getElementById('register-password');
const registerPasswordConfirm = document.getElementById('register-password-confirm');
const userMenu = document.getElementById('user-menu');
const menuSettingsBtn = document.getElementById('menu-settings-btn');
const menuLogoutBtn = document.getElementById('menu-logout-btn');
const menuProfileBtn = document.getElementById('menu-profile-btn');
const menuAvatar = document.getElementById('menu-avatar');
const profilePanel = document.getElementById('profile-panel');
const closeProfileBtn = document.getElementById('close-profile-btn');
const profileAvatar = document.getElementById('profile-avatar');
const profileName = document.getElementById('profile-name');
const profileLogin = document.getElementById('profile-login');
const profileBio = document.getElementById('profile-bio');
const profileEmail = document.getElementById('profile-email');
const emojiPicker = document.getElementById('emoji-picker');
const gifPicker = document.getElementById('gif-picker');
const gifSearch = document.getElementById('gif-search');
const gifResults = document.getElementById('gif-results');
const typingIndicator = document.getElementById('typing-indicator');
const pinnedMsgBtn = document.getElementById('pinned-msg-btn');
const pinnedMessageBar = document.getElementById('pinned-message-bar');
const pinnedText = document.getElementById('pinned-text');
const themePanel = document.getElementById('theme-panel');
const closeThemeBtn = document.getElementById('close-theme-btn');
const menuSupportBtn = document.getElementById('menu-support-btn');

let currentUser = null;
let userProfile = {};
let currentChatId = 'general';
let chats = {};
let messagesRef = null;
let allUsers = {};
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
let currentTheme = {
    msgColor: '#248046',
    bgColor: '#313338',
    sidebarColor: '#2b2d31',
    replyColor: '#248046'
};

// ==================== ПОКАЗ ОШИБОК ====================
function showError(message) {
    const err = document.getElementById('login-error');
    if (err) {
        err.textContent = message;
        err.style.display = 'block';
        setTimeout(() => {
            err.style.display = 'none';
        }, 4000);
    } else {
        alert('❌ ' + message);
    }
}

// ==================== ЗАЩИТА ОТ БЫСТРОЙ РЕГИСТРАЦИИ ====================
let registrationAttempts = [];
let registrationLocked = false;
let registrationLockTimer = null;

const REGISTRATION_LIMIT = 3;        // максимум попыток
const REGISTRATION_WINDOW = 60000;   // за 60 секунд (1 минута)
const REGISTRATION_BLOCK_TIME = 300000; // блокировка на 5 минут

function checkRegistrationSpam() {
    const now = Date.now();
    // Удаляем старые попытки
    registrationAttempts = registrationAttempts.filter(t => now - t < REGISTRATION_WINDOW);
    
    // Если заблокирован — проверяем не прошло ли время
    if (registrationLocked) {
        const elapsed = now - registrationLockTime;
        if (elapsed < REGISTRATION_BLOCK_TIME) {
            const remaining = Math.ceil((REGISTRATION_BLOCK_TIME - elapsed) / 1000);
            showError(`⛔ Слишком много попыток. Подождите ${remaining} секунд.`);
            return false;
        } else {
            registrationLocked = false;
            registrationAttempts = [];
        }
    }
    
    // Если попыток больше лимита — блокируем
    if (registrationAttempts.length >= REGISTRATION_LIMIT) {
        registrationLocked = true;
        registrationLockTime = now;
        showError(`⛔ Вы слишком быстро создаёте аккаунты. Подождите 5 минут.`);
        return false;
    }
    
    // Добавляем текущую попытку
    registrationAttempts.push(now);
    return true;
}

// EMOJI LIST
const EMOJI_LIST = ['😀', '😂', '😍', '🥰', '😎', '🤩', '😇', '🤔', '😴', '😢', '😡', '👍', '👎', '❤️', '🔥', '🎉', '💯', '✅', '❌', '⭐', '💬', '📷', '🎵', '🎮', '📌', '👋', '🙏', '💪', '🤝', '👀', '💀', '🐱', '🐶', '🦊', '🐸', '🍕', '🍔', '☕', '🎂', '⚽', '🚀'];

// ==================== ШИФРОВАНИЕ ====================
async function getEncryptionKey(uid1, uid2) {
    const salt = 'tremcord_salt_2026';
    const combined = [uid1, uid2].sort().join('_') + salt;
    const encoder = new TextEncoder();
    const data = encoder.encode(combined);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return crypto.subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

async function encryptMessage(text, key) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoder = new TextEncoder();
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        encoder.encode(text)
    );
    return { encrypted: Array.from(new Uint8Array(encrypted)), iv: Array.from(iv) };
}

async function decryptMessage(encryptedData, ivArray, key) {
    const iv = new Uint8Array(ivArray);
    const encrypted = new Uint8Array(encryptedData);
    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        encrypted
    );
    return new TextDecoder().decode(decrypted);
}

// ==================== ЛЕНДИНГ ====================
function openLogin() {
    landingPage.style.display = 'none';
    loginScreen.style.display = 'flex';
}

// ==================== ЗАГРУЗКА ФОТО (ТОЛЬКО IMGBB) ====================
async function uploadImage(file) {
    try {
        const fd = new FormData();
        fd.append('image', file);
        const r = await fetch('https://api.imgbb.com/1/upload?key=d98df8d2ce94afed230a414dcdcce0b5', {
            method: 'POST',
            body: fd
        });
        const d = await r.json();
        if (d.success && d.data && d.data.url)
            return d.data.url;
    } catch (e) {}
    return null;
}

// ==================== ЗВУК ====================
function playNotificationSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.value = 800;
        o.type = 'sine';
        g.gain.value = 0.3;
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        o.start(ctx.currentTime);
        o.stop(ctx.currentTime + 0.5);
    } catch (e) {}
}

// ==================== TOAST ====================
function showInAppNotification(title, body, avatar) {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
        let c = document.getElementById('toast-container');
        if (!c) {
            c = document.createElement('div');
            c.id = 'toast-container';
            c.style.cssText = 'position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:90%;';
            document.body.appendChild(c);
        }
        const t = document.createElement('div');
        t.className = 'toast-notification';
        t.style.cssText = 'background:#2b2d31;border-radius:12px;padding:12px 16px;box-shadow:0 4px 12px rgba(0,0,0,.4);min-width:200px;text-align:center;';
        t.innerHTML = `<div style="font-size:14px;font-weight:600;">${title}</div><div style="font-size:12px;color:#949ba4;">${body}</div>`;
        c.appendChild(t);
        playNotificationSound();
        setTimeout(() => { t.style.transition = 'all .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 4000);
    } else {
        let c = document.getElementById('pc-toast-container');
        if (!c) {
            c = document.createElement('div');
            c.id = 'pc-toast-container';
            c.style.cssText = 'position:fixed;top:20px;left:20px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:360px;';
            document.body.appendChild(c);
        }
        const t = document.createElement('div');
        t.className = 'pc-toast-notification';
        const ac = getAvatarColor(title);
        const ah = avatar ? `<div style="width:36px;height:36px;border-radius:50%;background-image:url(${avatar});background-size:cover;flex-shrink:0;"></div>` : `<div style="width:36px;height:36px;border-radius:50%;background:${ac};display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;flex-shrink:0;">${title.charAt(0).toUpperCase()}</div>`;
        t.style.cssText = 'background:#2b2d31;border-radius:12px;padding:12px;display:flex;align-items:center;gap:12px;box-shadow:0 4px 16px rgba(0,0,0,.4);animation:slideInLeft .3s ease;margin-bottom:8px;';
        t.innerHTML = `${ah}<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:600;">${title}</div><div style="font-size:12px;color:#949ba4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${body}</div></div><button onclick="this.parentElement.remove()" style="background:transparent;border:none;color:#80848e;cursor:pointer;font-size:14px;">✕</button>`;
        c.appendChild(t);
        playNotificationSound();
        setTimeout(() => { t.style.transition = 'all .3s'; t.style.opacity = '0'; t.style.transform = 'translateX(-50px)'; setTimeout(() => t.remove(), 300); }, 5000);
    }
}

// ==================== СИСТЕМНЫЕ СООБЩЕНИЯ ====================
function sendSystemMessage(chatId, text) {
    if (!chatId)
        return;
    database.ref('messages/' + chatId).push({
        type: 'system',
        text: text,
        time: new Date().toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit'
        }),
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });
}

// ==================== ПРОКРУТКА К СООБЩЕНИЮ ====================
function scrollToMessage(msgId) {
    const el = document.querySelector(`.message-bubble[data-msg-id="${msgId}"]`);
    if (el) {
        el.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        el.style.boxShadow = '0 0 20px #f0b232';
        setTimeout( () => {
            el.style.boxShadow = '';
        }
        , 2000);
    }
}
function scrollToPinned() {
    if (pinnedMessageId)
        scrollToMessage(pinnedMessageId);
}

// ==================== ТЕМЫ ====================
function openThemeSettings() {
    userMenu.style.display = 'none';
    membersPanel.style.display = 'none';
    settingsPanel.style.display = 'none';
    if (chatSettingsPanel)
        chatSettingsPanel.style.display = 'none';
    if (profilePanel)
        profilePanel.style.display = 'none';
    themePanel.style.display = 'flex';
    renderColorPickers();
}
function renderColorPickers() {
    const colors = ['#248046', '#5865f2', '#da373c', '#f0b232', '#9b59b6', '#e67e22', '#23a55a', '#3498db', '#1abc9c', '#e74c3c'];
    ['msg-color-picker', 'bg-color-picker', 'reply-color-picker'].forEach(id => {
        const container = document.getElementById(id);
        if (!container)
            return;
        container.innerHTML = '';
        colors.forEach(c => {
            const dot = document.createElement('div');
            dot.style.cssText = `width:32px;height:32px;border-radius:50%;background:${c};cursor:pointer;display:inline-block;margin:4px;border:2px solid transparent;`;
            if ((id === 'msg-color-picker' && c === currentTheme.msgColor) || (id === 'bg-color-picker' && c === currentTheme.bgColor) || (id === 'reply-color-picker' && c === currentTheme.replyColor))
                dot.style.borderColor = '#fff';
            dot.onclick = () => {
                if (id === 'msg-color-picker') {
                    currentTheme.msgColor = c;
                    applyTheme();
                }
                if (id === 'bg-color-picker') {
                    currentTheme.bgColor = c;
                    applyTheme();
                }
                if (id === 'reply-color-picker') {
                    currentTheme.replyColor = c;
                    applyTheme();
                }
                localStorage.setItem('tremcord-theme', JSON.stringify(currentTheme));
                renderColorPickers();
            }
            ;
            container.appendChild(dot);
        }
        );
    }
    );
}
function applyTheme() {
    document.querySelector('.app-full').style.background = currentTheme.bgColor;
    document.querySelector('.chat-main').style.background = currentTheme.bgColor;
    document.querySelector('.messages-area').style.background = currentTheme.bgColor;
    document.querySelector('.chats-sidebar').style.background = currentTheme.sidebarColor;
    document.documentElement.style.setProperty('--msg-color', currentTheme.msgColor);
    document.documentElement.style.setProperty('--reply-color', currentTheme.replyColor);
}
function resetTheme() {
    currentTheme = {
        msgColor: '#248046',
        bgColor: '#313338',
        sidebarColor: '#2b2d31',
        replyColor: '#248046'
    };
    localStorage.removeItem('tremcord-theme');
    applyTheme();
    renderColorPickers();
}
function loadTheme() {
    const saved = localStorage.getItem('tremcord-theme');
    if (saved) {
        currentTheme = JSON.parse(saved);
        applyTheme();
    }
}
if (closeThemeBtn)
    closeThemeBtn.addEventListener('click', () => themePanel.style.display = 'none');

// ==================== ЭМОДЗИ ====================
function toggleEmojiPicker() {
    if (!emojiPicker)
        return;
    if (emojiPicker.style.display === 'none' || !emojiPicker.style.display) {
        emojiPicker.style.display = 'flex';
        emojiPicker.innerHTML = '';
        EMOJI_LIST.forEach(e => {
            const span = document.createElement('span');
            span.textContent = e;
            span.style.cssText = 'font-size:22px;cursor:pointer;padding:6px;border-radius:8px;';
            span.onmouseover = () => span.style.background = '#35373c';
            span.onmouseout = () => span.style.background = 'transparent';
            span.onclick = () => {
                messageInput.value += e;
                messageInput.focus();
            }
            ;
            emojiPicker.appendChild(span);
        }
        );
        gifPicker.style.display = 'none';
    } else {
        emojiPicker.style.display = 'none';
    }
}

// ==================== ГИФКИ ====================
function toggleGifPicker() {
    if (!gifPicker)
        return;
    if (gifPicker.style.display === 'none' || !gifPicker.style.display) {
        gifPicker.style.display = 'block';
        emojiPicker.style.display = 'none';
        searchGifs('trending');
    } else {
        gifPicker.style.display = 'none';
    }
}
async function searchGifs(query) {
    if (!gifResults)
        return;
    gifResults.innerHTML = '<span style="color:#949ba4;">Загрузка...</span>';
    try {
        const r = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=oNKvZvgGrQrmKSwVqTmBK5pgtkhXRjtf&q=${query}&limit=20&rating=g`);
        const d = await r.json();
        gifResults.innerHTML = '';
        if (d.data)
            d.data.forEach(g => {
                const img = document.createElement('img');
                img.src = g.images.fixed_height_small.url;
                img.style.cssText = 'width:100px;height:100px;object-fit:cover;border-radius:8px;cursor:pointer;';
                img.onclick = () => {
                    messageInput.value = g.images.original.url;
                    messageInput.focus();
                    gifPicker.style.display = 'none';
                }
                ;
                gifResults.appendChild(img);
            }
            );
    } catch (e) {
        gifResults.innerHTML = '<span style="color:#da373c;">Ошибка загрузки</span>';
    }
}
if (gifSearch)
    gifSearch.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout( () => searchGifs(gifSearch.value || 'trending'), 500);
    }
    );

// ==================== СТАТУС ПЕЧАТАЕТ ====================
messageInput.addEventListener('input', () => {
    if (!currentUser || !currentChatId)
        return;
    clearTimeout(typingTimeout);
    database.ref('typing/' + currentChatId + '/' + currentUser.uid).set(true);
    typingTimeout = setTimeout( () => {
        database.ref('typing/' + currentChatId + '/' + currentUser.uid).remove();
    }
    , 2000);
}
);
function trackTyping() {
    if (!currentChatId)
        return;
    database.ref('typing/' + currentChatId).on('value', s => {
        const typing = s.val() || {};
        const others = Object.keys(typing).filter(u => u !== currentUser?.uid);
        if (typingIndicator)
            typingIndicator.style.display = others.length > 0 ? 'inline' : 'none';
    }
    );
}

// ==================== ЗАКРЕПЛЁННЫЕ СООБЩЕНИЯ ====================
function pinMessage(msgId) {
    if (!currentChatId)
        return;
    pinnedMessageId = msgId;
    database.ref('chats/' + currentChatId + '/pinnedMessage').set(msgId);
    updatePinnedBar(msgId);
    closeContextMenu();
}
function updatePinnedBar(msgId) {
    if (!msgId) {
        pinnedMsgBtn.style.display = 'none';
        pinnedMessageBar.style.display = 'none';
        return;
    }
    database.ref('messages/' + currentChatId + '/' + msgId).once('value', s => {
        const msg = s.val();
        if (msg) {
            pinnedText.textContent = (msg.text || '📷 Фото').substring(0, 80);
            pinnedMsgBtn.style.display = 'block';
            pinnedMessageBar.style.display = 'block';
        }
    }
    );
}
function loadPinnedMessage() {
    if (!currentChatId)
        return;
    database.ref('chats/' + currentChatId + '/pinnedMessage').on('value', s => {
        pinnedMessageId = s.val();
        updatePinnedBar(pinnedMessageId);
    }
    );
}

// ==================== ЧАТ ПОДДЕРЖКИ JS ====================
const SUPPORT_CHAT_ID = 'support_main';
const ADMIN_UID = 'f6dmIpbdXrb136hap3Z9LTKDJkx2';

function openSupportChat() {
    if (!currentUser)
        return;
    database.ref('chats/' + SUPPORT_CHAT_ID).once('value', s => {
        if (!s.exists()) {
            database.ref('chats/' + SUPPORT_CHAT_ID).set({
                name: 'Поддержка 🤖',
                avatar: '',
                description: 'Чат поддержки',
                lastMessage: '',
                time: '',
                createdAt: firebase.database.ServerValue.TIMESTAMP,
                members: {
                    [currentUser.uid]: true,
                    [ADMIN_UID]: true
                }
            }).then( () => {
                loadChats();
                setTimeout( () => selectChat(SUPPORT_CHAT_ID), 300);
            }
            );
        } else {
            database.ref('chats/' + SUPPORT_CHAT_ID + '/members/' + currentUser.uid).set(true).then( () => {
                loadChats();
                setTimeout( () => selectChat(SUPPORT_CHAT_ID), 300);
            }
            );
        }
    }
    );
}

const _origSend2 = sendMessage;
sendMessage = function() {
    const t = messageInput.value.trim();
    _origSend2();
    if (currentChatId === SUPPORT_CHAT_ID && t && currentUser && currentUser.uid !== ADMIN_UID) {
        const adminChat = 'private_' + [currentUser.uid, ADMIN_UID].sort().join('_');
        const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'Пользователь';
        database.ref('chats/' + adminChat).once('value', s => {
            if (!s.exists())
                database.ref('chats/' + adminChat).set({
                    name: dn,
                    members: {
                        [currentUser.uid]: true,
                        [ADMIN_UID]: true
                    },
                    isPrivate: true,
                    lastMessage: '',
                    time: '',
                    createdAt: firebase.database.ServerValue.TIMESTAMP
                });
        }
        );
        database.ref('messages/' + adminChat).push({
            text: '📩 ' + dn + ': ' + t,
            time: new Date().toLocaleTimeString('ru-RU', {
                hour: '2-digit',
                minute: '2-digit'
            }),
            name: 'Поддержка 🤖',
            uid: 'bot',
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
        database.ref('chats/' + adminChat).update({
            lastMessage: '📩 ' + t.substring(0, 30),
            time: new Date().toLocaleTimeString('ru-RU', {
                hour: '2-digit',
                minute: '2-digit'
            })
        });
    }
}
;

// ==================== АВТОРИЗАЦИЯ ====================
let authChecked = false;
auth.onAuthStateChanged(u => {
    if (u) {
        currentUser = u;
        database.ref('banned/' + u.uid).once('value', banSnap => {
            if (banSnap.exists()) {
                const banData = banSnap.val();
                const reason = banData.reason || 'Не указана';
                const date = banData.date ? new Date(banData.date).toLocaleString('ru-RU') : 'Неизвестно';
                const overlay = document.createElement('div');
                overlay.id = 'ban-modal';
                overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;z-index:9999;';
                overlay.innerHTML = `<div style="background:#2b2d31;border-radius:16px;padding:30px;text-align:center;max-width:400px;width:90%;box-shadow:0 8px 32px rgba(0,0,0,.5);"><div style="font-size:48px;margin-bottom:16px;">🚫</div><h2 style="font-size:22px;margin-bottom:8px;color:#da373c;">Вы забанены</h2><p style="color:#b5bac1;font-size:14px;margin-bottom:6px;"><b>Причина:</b> ${reason}</p><p style="color:#b5bac1;font-size:14px;margin-bottom:16px;"><b>Дата:</b> ${date}</p><p style="color:#80848e;font-size:12px;">Обратитесь в поддержку для разбана</p></div>`;
                document.body.appendChild(overlay);
                auth.signOut();
                return;
            }
            database.ref('users/' + u.uid).once('value', userSnap => {
                if (!userSnap.exists()) {
                    alert('Ваш аккаунт был удалён.');
                    auth.signOut();
                    return;
                }
                landingPage.style.display = 'none';
                loginScreen.style.display = 'none';
                chatScreen.style.display = 'block';
                if (!authChecked) { authChecked = true; }
                initApp();
            });
        });
    } else {
        currentUser = null;
        landingPage.style.display = 'block';
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'none';
        authChecked = true;
        loadStats();
    }
});
function loginWithGoogle() {
    auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e => {
        if (e.code !== 'auth/popup-closed-by-user') {
            loginError.textContent = e.message;
            loginError.style.display = 'block';
        }
    }
    );
}
function logout() {
    if (onlinePingInterval)
        clearInterval(onlinePingInterval);
    ['click', 'keypress', 'scroll'].forEach(e => document.removeEventListener(e, refreshOnlineStatus));
    if (currentUser)
        onlineRef.child(currentUser.uid).remove();
    authChecked = false;
    auth.signOut();
}
// ==================== ОПРОС ====================
function showSurvey() {
    if (surveyScreen)
        surveyScreen.style.display = 'flex';
}
function submitSurvey(source, isOther=false) {
    let answer = source;
    if (isOther) {
        const otherText = document.getElementById('survey-other-text').value.trim();
        if (!otherText)
            return;
        answer = 'other: ' + otherText;
    }
    if (currentUser) {
        usersRef.child(currentUser.uid).update({
            surveySource: answer
        });
    }
    if (surveyScreen)
        surveyScreen.style.display = 'none';
}

// ==================== ВКЛАДКИ ====================
if (loginTab)
    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        loginError.style.display = 'none';
    }
    );
if (registerTab)
    registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.style.display = 'block';
        loginForm.style.display = 'none';
        loginError.style.display = 'none';
    }
    );

// ==================== РЕГИСТРАЦИЯ С ПОЛНОЙ ЗАЩИТОЙ ====================
if (registerForm) registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const login = document.getElementById('register-login').value.trim().toLowerCase();
    const email = document.getElementById('regEmail').value.trim();
    const pass = document.getElementById('regPass').value;
    const confirm = document.getElementById('regPassConfirm').value;

    // === 1. ВАЛИДАЦИЯ ПОЛЕЙ ===
    if (!login || !pass || !confirm) {
        showError('Заполните все обязательные поля');
        return;
    }
    
    if (login.length < 3) {
        showError('Логин должен быть от 3 символов');
        return;
    }
    
    if (login.length > 20) {
        showError('Логин не может быть длиннее 20 символов');
        return;
    }

    // === 2. ПРОВЕРКА ЛОГИНА (только латиница, цифры, _) ===
    if (!/^[a-z0-9_]+$/.test(login)) {
        showError('Логин: только латиница, цифры и _');
        return;
    }

    // === 3. ЗАПРЕЩЁННЫЕ ЛОГИНЫ ===
    const bannedLogins = ['admin', 'administrator', 'root', 'system', 'moderator', 
                         'support', 'help', 'bot', 'test', 'user', 'guest', 'mod', 
                         'owner', 'ceo', 'tremcord', 'firebase', 'google'];
    if (bannedLogins.includes(login)) {
        showError('Этот логин недоступен');
        return;
    }

    // === 4. ПРОВЕРКА ПАРОЛЯ ===
    if (pass.length < 6) {
        showError('Пароль должен быть от 6 символов');
        return;
    }

    if (pass.length > 128) {
        showError('Пароль не может быть длиннее 128 символов');
        return;
    }

    // === 5. ПРОВЕРКА СЛОЖНОСТИ ПАРОЛЯ ===
    if (!isPasswordStrong(pass)) {
        showError('Пароль слишком простой. Используйте буквы, цифры и спецсимволы.');
        return;
    }

    // === 6. СОВПАДЕНИЕ ПАРОЛЕЙ ===
    if (pass !== confirm) {
        showError('Пароли не совпадают');
        return;
    }

    // === 7. ПРОВЕРКА EMAIL (если указан) ===
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Введите корректный email');
        return;
    }

    // === 8. ЗАЩИТА ОТ СПАМ-РЕГИСТРАЦИИ ===
    if (!checkRegistrationSpam()) {
        return;
    }

    // === 9. КАПЧА ===
    if (typeof registerCaptcha !== 'undefined') {
        const status = registerCaptcha.getStatus();
        if (!status.isVerified) {
            if (status.isFailed) {
                registerCaptcha.reset();
                showError('Попробуйте снова');
                return;
            }
            showError('Подтвердите, что вы не робот');
            return;
        }
    }

    // === 10. ОТПРАВКА В FIREBASE ===
    showError('🔄 Создание аккаунта...');

    try {
        // Проверка логина
        const loginSnap = await usersRef.orderByChild('login').equalTo(login).once('value');
        if (loginSnap.exists()) {
            showError('Логин занят');
            return;
        }

        // Проверка email (если указан)
        if (email) {
            const emailSnap = await usersRef.orderByChild('email').equalTo(email).once('value');
            if (emailSnap.exists()) {
                showError('Email уже используется');
                return;
            }
        }

        // Создание пользователя
        const userCred = await auth.createUserWithEmailAndPassword(
            email || login + '@tremcord.local',
            pass
        );

        // Обновление профиля
        await userCred.user.updateProfile({ displayName: login });

        // Сохранение в БД
        const counter = await countersRef.child('users').transaction(c => (c || 0) + 1);
        await usersRef.child(userCred.user.uid).set({
            login: login,
            nickname: login,
            email: email || login + '@tremcord.local',
            userNumber: counter.snapshot.val(),
            createdAt: firebase.database.ServerValue.TIMESTAMP,
            registeredAt: new Date().toISOString(),
            ip: 'hidden' // для безопасности
        });

        // Сохраняем логин
        await database.ref('logins/' + login).set(userCred.user.uid);
        if (email) {
            await database.ref('emails/' + email.replace(/\./g, '_')).set(userCred.user.uid);
        }

        // Очищаем попытки
        registrationAttempts = [];

        showError('✅ Аккаунт создан! Добро пожаловать!');
        
        // Переключаем на вход
        setTimeout(() => {
            switchToLogin();
            document.getElementById('register-login').value = '';
            document.getElementById('register-email').value = '';
            document.getElementById('register-password').value = '';
            document.getElementById('register-password-confirm').value = '';
            if (typeof registerCaptcha !== 'undefined') {
                registerCaptcha.reset();
            }
        }, 1500);

    } catch (err) {
        console.error('Ошибка регистрации:', err);
        
        // Обработка ошибок Firebase
        if (err.code === 'auth/email-already-in-use') {
            showError('Email уже используется');
        } else if (err.code === 'auth/weak-password') {
            showError('Пароль слишком слабый');
        } else if (err.code === 'auth/invalid-email') {
            showError('Некорректный email');
        } else if (err.code === 'auth/too-many-requests') {
            showError('⛔ Слишком много запросов. Попробуйте позже.');
        } else if (err.code === 'auth/network-request-failed') {
            showError('❌ Ошибка сети. Проверьте подключение.');
        } else {
            showError('Ошибка: ' + err.message);
        }
    }
});

// ==================== ПРОВЕРКА СЛОЖНОСТИ ПАРОЛЯ ====================
function isPasswordStrong(password) {
    if (password.length < 6) return false;
    if (password.length > 128) return false;
    
    // Запрещённые простые пароли
    const weakPasswords = [
        '123456', 'password', 'qwerty', '12345678', '111111', 
        '123456789', 'qwerty123', 'abc123', 'password1', '12345',
        'letmein', 'welcome', 'monkey', 'dragon', 'master',
        'hello', 'fuckyou', '123123', 'admin', 'root'
    ];
    if (weakPasswords.includes(password.toLowerCase())) return false;
    
    // Проверка на разнообразие символов
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSpecial = /[^a-zA-Z0-9]/.test(password);
    
    // Слабый: только буквы или только цифры
    if (!hasUpper && !hasLower && !hasDigit) return false;
    
    // Если только буквы (без цифр и спецсимволов) — слабый
    if (!hasDigit && !hasSpecial) {
        return password.length >= 12;
    }
    
    // Минимум 2 из 4 критериев
    const criteria = [hasUpper, hasLower, hasDigit, hasSpecial].filter(Boolean).length;
    return criteria >= 2;
}
// ==================== ВХОД С ЗАЩИТОЙ ОТ БРУТФОРСА ====================
let loginAttempts = [];
let loginLocked = false;
let loginLockTime = null;

const LOGIN_LIMIT = 5;          // максимум попыток
const LOGIN_WINDOW = 60000;     // за 60 секунд
const LOGIN_BLOCK_TIME = 900000; // блокировка на 15 минут

function checkLoginSpam() {
    const now = Date.now();
    loginAttempts = loginAttempts.filter(t => now - t < LOGIN_WINDOW);
    
    if (loginLocked) {
        const elapsed = now - loginLockTime;
        if (elapsed < LOGIN_BLOCK_TIME) {
            const remaining = Math.ceil((LOGIN_BLOCK_TIME - elapsed) / 1000);
            const minutes = Math.floor(remaining / 60);
            const seconds = remaining % 60;
            showError(`⛔ Слишком много попыток. Подождите ${minutes}м ${seconds}с`);
            return false;
        } else {
            loginLocked = false;
            loginAttempts = [];
        }
    }
    
    if (loginAttempts.length >= LOGIN_LIMIT) {
        loginLocked = true;
        loginLockTime = now;
        showError(`⛔ Вы слишком часто пытаетесь войти. Подождите 15 минут.`);
        return false;
    }
    
    loginAttempts.push(now);
    return true;
}

if (loginForm) loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = loginUsername.value.trim().toLowerCase();
    const password = loginPassword.value;

    // === ВАЛИДАЦИЯ ===
    if (!username || !password) {
        loginError.textContent = 'Заполните все поля';
        loginError.style.display = 'block';
        return;
    }

    // === ЗАЩИТА ОТ БРУТФОРСА ===
    if (!checkLoginSpam()) {
        return;
    }

    // === КАПЧА ===
    if (typeof loginCaptcha !== 'undefined') {
        const status = loginCaptcha.getStatus();
        if (!status.isVerified) {
            if (status.isFailed) {
                loginCaptcha.reset();
                loginError.textContent = 'Попробуйте снова';
                loginError.style.display = 'block';
                return;
            }
            loginError.textContent = 'Подтвердите, что вы не робот';
            loginError.style.display = 'block';
            return;
        }
    }

    // === ИСКУССТВЕННАЯ ЗАДЕРЖКА (защита от брутфорса) ===
    await new Promise(r => setTimeout(r, 800 + Math.random() * 400));

    try {
        // Проверяем существует ли пользователь
        const userSnap = await usersRef.orderByChild('login').equalTo(username).once('value');
        if (!userSnap.exists()) {
            loginError.textContent = 'Неверный логин или пароль';
            loginError.style.display = 'block';
            return;
        }

        // Проверяем бан
        const userData = Object.values(userSnap.val())[0];
        const userUid = Object.keys(userSnap.val())[0];
        const banSnap = await database.ref('banned/' + userUid).once('value');
        if (banSnap.exists()) {
            loginError.textContent = '⛔ Этот аккаунт заблокирован';
            loginError.style.display = 'block';
            return;
        }

        // Вход
        await auth.signInWithEmailAndPassword(
            userData.email || username + '@tremcord.local',
            password
        );

        // Сброс попыток при успешном входе
        loginAttempts = [];
        loginLocked = false;

    } catch (err) {
        console.error('Ошибка входа:', err);
        if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
            loginError.textContent = 'Неверный логин или пароль';
        } else if (err.code === 'auth/too-many-requests') {
            loginError.textContent = '⛔ Слишком много попыток. Попробуйте позже.';
        } else {
            loginError.textContent = 'Ошибка: ' + err.message;
        }
        loginError.style.display = 'block';
    }
});

// ==================== МЕНЮ ПОЛЬЗОВАТЕЛЯ ====================
function toggleUserMenu(e) {
    e.stopPropagation();
    if (userMenu.style.display === 'none' || !userMenu.style.display) {
        userMenu.style.display = 'block';
        const d = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        document.getElementById('menu-username').textContent = d;
        updateAvatar(menuAvatar, d, userProfile.avatar || '');
    } else {
        userMenu.style.display = 'none';
    }
}
document.addEventListener('click', () => {
    if (userMenu)
        userMenu.style.display = 'none';
}
);
if (menuSettingsBtn)
    menuSettingsBtn.addEventListener('click', e => {
        e.stopPropagation();
        userMenu.style.display = 'none';
        membersPanel.style.display = 'none';
        if (chatSettingsPanel)
            chatSettingsPanel.style.display = 'none';
        if (profilePanel)
            profilePanel.style.display = 'none';
        themePanel.style.display = 'none';
        settingsPanel.style.display = 'flex';
    }
    );
if (menuProfileBtn)
    menuProfileBtn.addEventListener('click', e => {
        e.stopPropagation();
        userMenu.style.display = 'none';
        membersPanel.style.display = 'none';
        if (chatSettingsPanel)
            chatSettingsPanel.style.display = 'none';
        settingsPanel.style.display = 'none';
        themePanel.style.display = 'none';
        if (profilePanel) {
            profilePanel.style.display = 'flex';
            const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
            if (profileName)
                profileName.textContent = dn;
            if (profileLogin)
                profileLogin.textContent = '@' + (userProfile.login || currentUser.email?.split('@')[0] || 'user');
            if (profileBio)
                profileBio.textContent = userProfile.bio || 'Нет описания';
            if (profileEmail)
                profileEmail.textContent = currentUser.email || '';
            updateAvatar(profileAvatar, dn, userProfile.avatar || '');
        }
    }
    );
if (menuLogoutBtn)
    menuLogoutBtn.addEventListener('click', e => {
        e.stopPropagation();
        userMenu.style.display = 'none';
        logout();
    }
    );
if (menuSupportBtn)
    menuSupportBtn.addEventListener('click', e => {
        e.stopPropagation();
        userMenu.style.display = 'none';
        openSupportChat();
    }
    );
if (closeProfileBtn)
    closeProfileBtn.addEventListener('click', () => {
        if (profilePanel)
            profilePanel.style.display = 'none';
    }
    );

// ==================== ПРОФИЛЬ В МОДАЛКЕ ====================
function showUserProfileModal(uid) {
    closeContextMenu();
    const ud = allUsers[uid];
    if (!ud)
        return;
    const n = ud.nickname || ud.login || 'Пользователь';
    const l = ud.login || 'user';
    const av = ud.avatar || '';
    const userNum = ud.userNumber || '—';
    const bio = ud.bio || '';
    const createdAt = ud.createdAt ? new Date(ud.createdAt).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }) : 'Неизвестно';
    onlineRef.child(uid).once('value', s => {
        const isOnline = s.exists();
        const os = isOnline ? '🟢 В сети' : '⚫ Не в сети';
        const ov = document.createElement('div');
        ov.className = 'profile-modal-overlay';
        const ac = getAvatarColor(uid);
        const ah = av ? `<div class="profile-modal-avatar" style="background-image:url(${av});background-size:cover;" onclick="openImageModal('${av}')"></div>` : `<div class="profile-modal-avatar" style="background:${ac};">${n.charAt(0).toUpperCase()}</div>`;
        ov.innerHTML = `<div class="profile-modal"><button class="profile-modal-close">✕</button>${ah}<div class="profile-modal-name">${n}</div><div class="profile-modal-login">@${l}</div>${bio ? `<div class="profile-modal-bio">${bio}</div>` : ''}<div class="profile-modal-status">${os}</div><div class="profile-modal-date">Зарегистрирован: ${createdAt}</div><div class="profile-modal-id">ID: ${uid.substring(0, 8)}... | #${userNum}</div></div>`;
        document.body.appendChild(ov);
        ov.querySelector('.profile-modal-close').addEventListener('click', () => ov.remove());
        ov.addEventListener('click', e => {
            if (e.target === ov)
                ov.remove();
        }
        );
    }
    );
}

// ==================== ПОИСК ====================
function toggleCreateMenu(e) {
    e.stopPropagation();
    const menu = document.getElementById('create-menu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}
document.addEventListener('click', (e) => {
    if (!e.target.closest('.create-menu') && !e.target.closest('#new-chat-btn')) {
        const menu = document.getElementById('create-menu');
        if (menu)
            menu.style.display = 'none';
        const sr = document.getElementById('search-results');
        if (sr)
            sr.style.display = 'none';
    }
}
);
function performSearch(query) {
    if (!searchResults)
        return;
    if (!query || query.length < 1) {
        searchResults.style.display = 'none';
        return;
    }
    const q = query.toLowerCase();
    let html = '';
    const people = Object.entries(allUsers).filter( ([,d]) => (d.nickname || d.login || '').toLowerCase().includes(q));
    if (people.length > 0) {
        html += '<div style="font-size:11px;color:#80848e;padding:4px 12px;text-transform:uppercase;">Люди</div>';
        people.slice(0, 5).forEach( ([uid,d]) => {
            const n = d.nickname || d.login || 'User';
            const av = d.avatar || '';
            const ac = getAvatarColor(uid);
            const avHtml = av ? `<div class="search-result-avatar" style="background-image:url(${av});background-size:cover;"></div>` : `<div class="search-result-avatar" style="background:${ac};">${n.charAt(0).toUpperCase()}</div>`;
            html += `<div class="search-result-item" onclick="startPrivateChat('${uid}')">${avHtml}<div class="search-result-info"><div class="search-result-name">${n}</div><div class="search-result-sub">@${d.login || 'user'} #${d.userNumber || '—'}</div></div><div class="search-result-type">ЛС</div></div>`;
        }
        );
    }
    const groups = Object.entries(chats).filter( ([,c]) => !c.isPrivate && c.name.toLowerCase().includes(q));
    if (groups.length > 0) {
        html += '<div style="font-size:11px;color:#80848e;padding:4px 12px;text-transform:uppercase;">Группы</div>';
        groups.slice(0, 5).forEach( ([id,c]) => {
            const av = c.avatar || '';
            const ac = getAvatarColor(id);
            const avHtml = av ? `<div class="search-result-avatar" style="background-image:url(${av});background-size:cover;"></div>` : `<div class="search-result-avatar" style="background:${ac};">💬</div>`;
            html += `<div class="search-result-item" onclick="selectChat('${id}')">${avHtml}<div class="search-result-info"><div class="search-result-name">${c.name}</div><div class="search-result-sub">${c.description || 'Нет описания'}</div></div><div class="search-result-type">Группа</div></div>`;
        }
        );
    }
    if (!html) {
        html = '<div style="color:#949ba4;text-align:center;padding:16px;">Ничего не найдено</div>';
    }
    searchResults.innerHTML = html;
    searchResults.style.display = 'block';
}
function createNewGroup() {
    document.getElementById('create-menu').style.display = 'none';
    createNewChat();
}
function createNewChannel() {
    document.getElementById('create-menu').style.display = 'none';
    const n = prompt('Название канала:');
    if (!n || !n.trim()) return;
    const id = 'channel_' + Date.now();
    const cd = {
        name: n.trim(),
        avatar: '',
        description: '',
        lastMessage: '',
        time: '',
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        createdBy: currentUser.uid,
        members: {},
        isChannel: true,
        admins: [currentUser.uid]
    };
    cd.members[currentUser.uid] = true;
    chatsRef.child(id).set(cd).then(() => selectChat(id)).catch(e => { alert('Ошибка'); });
}
function startPrivateChat(uid) {
    if (uid === currentUser?.uid)
        return;
    const ud = allUsers[uid];
    if (!ud)
        return;
    const chatId = 'private_' + [currentUser.uid, uid].sort().join('_');
    chatsRef.child(chatId).once('value', s => {
        if (!s.exists()) {
            const cd = {
                name: ud.nickname || ud.login || 'User',
                avatar: ud.avatar || '',
                lastMessage: '',
                time: '',
                createdAt: firebase.database.ServerValue.TIMESTAMP,
                members: {},
                isPrivate: true
            };
            cd.members[currentUser.uid] = true;
            cd.members[uid] = true;
            chatsRef.child(chatId).set(cd).then( () => selectChat(chatId));
        } else {
            selectChat(chatId);
        }
    }
    );
}
function showGroupInviteModal(chatId) {
    chatsRef.child(chatId).once('value', snapshot => {
        const chat = snapshot.val() || {};
        const name = chat.name || 'Группа';
        const desc = chat.description || 'Нет описания';
        const av = chat.avatar || '';
        const mc = chat.members ? Object.keys(chat.members).length : 0;
        const ac = getAvatarColor(chatId);
        const ov = document.createElement('div');
        ov.className = 'group-modal-overlay';
        const avHtml = av ? `<div class="group-modal-avatar" style="background-image:url(${av});background-size:cover;background-position:center;"></div>` : `<div class="group-modal-avatar" style="background:${ac};">${name.charAt(0).toUpperCase()}</div>`;
        ov.innerHTML = `<div class="group-modal"><button class="group-modal-close">✕</button>${avHtml}<div class="group-modal-name">${name}</div><div class="group-modal-desc">${desc}</div><div style="color:#80848e;font-size:13px;margin-bottom:8px;">👥 ${mc} участников</div><button class="join-btn" onclick="joinChat('${chatId}');this.closest('.group-modal-overlay').remove();">Присоединиться</button></div>`;
        document.body.appendChild(ov);
        ov.querySelector('.group-modal-close').addEventListener('click', () => ov.remove());
        ov.addEventListener('click', e => {
            if (e.target === ov)
                ov.remove();
        }
        );
    }
    );
}

// ==================== МЕНЮ СООБЩЕНИЯ ====================
function showMessageMenu(e, msgId, isMy) {
    e.stopPropagation();
    e.preventDefault();
    if (contextMenuEl)
        contextMenuEl.remove();
    selectedMessageId = msgId;
    contextMenuEl = document.createElement('div');
    contextMenuEl.className = 'context-menu';
    let menuItems = '';
    const msgWrapper = document.querySelector(`.message-bubble[data-msg-id="${msgId}"]`)?.closest('.message-wrapper');
    const msgUid = msgWrapper?.dataset?.uid || '';
    if (!isMy && msgUid && msgUid !== currentUser?.uid) {
        menuItems += `<div class="context-menu-item" onclick="showUserProfileModal('${msgUid}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/></svg>Профиль</div><div class="context-menu-divider"></div>`;
    }
    if (isMy) {
        menuItems += `<div class="context-menu-item" onclick="editMessage()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/></svg>Изменить</div><div class="context-menu-divider"></div><div class="context-menu-item danger" onclick="deleteMessage()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>Удалить</div><div class="context-menu-item" onclick="pinMessage('${msgId}')">📌 Закрепить</div>`;
    } else {
        menuItems += `<div class="context-menu-item" onclick="replyMessage()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z" fill="currentColor"/></svg>Ответить</div><div class="context-menu-divider"></div><div class="context-menu-item" onclick="mentionUser()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5S12.83 19 12 19c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7v1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5V12c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4c1.03 0 1.96-.39 2.66-1.03.57.62 1.38 1.03 2.34 1.03 2.21 0 4-1.79 4-4V12c0-5.52-4.48-10-10-10zm0 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="currentColor"/></svg>Упомянуть</div>`;
    }
    menuItems += `<div class="context-menu-divider"></div><div class="context-menu-item" onclick="copyMessageText()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="currentColor"/></svg>Копировать</div>`;
    contextMenuEl.innerHTML = menuItems;
    document.body.appendChild(contextMenuEl);
    const menuHeight = contextMenuEl.offsetHeight;
    const menuWidth = contextMenuEl.offsetWidth;
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;
    let top = e.clientY;
    let left = e.clientX;
    if (top + menuHeight > windowHeight - 10) {
        top = windowHeight - menuHeight - 10;
    }
    if (left + menuWidth > windowWidth - 10) {
        left = windowWidth - menuWidth - 10;
    }
    if (top < 10) {
        top = 10;
    }
    if (left < 10) {
        left = 10;
    }
    contextMenuEl.style.top = top + 'px';
    contextMenuEl.style.left = left + 'px';
    setTimeout( () => {
        document.addEventListener('click', closeContextMenu);
    }
    , 10);
}
function closeContextMenu() {
    if (contextMenuEl) {
        contextMenuEl.remove();
        contextMenuEl = null;
    }
    document.removeEventListener('click', closeContextMenu);
}
function editMessage() {
    if (!selectedMessageId)
        return;
    const el = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`);
    const t = el ? el.textContent.replace(' (изм.)', '') : '';
    const nt = prompt('Изменить:', t);
    if (nt && nt.trim()) {
        database.ref('messages/' + currentChatId + '/' + selectedMessageId).update({
            text: nt.trim(),
            edited: true
        });
    }
    closeContextMenu();
}
function deleteMessage() {
    if (!selectedMessageId)
        return;
    if (confirm('Удалить?')) {
        database.ref('messages/' + currentChatId + '/' + selectedMessageId).remove();
    }
    closeContextMenu();
}
function replyMessage() {
    const n = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-author`)?.textContent || 'Пользователь';
    const t = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`)?.textContent?.replace(' (изм.)', '') || '';
    messageInput.value = '';
    messageInput.dataset.replyTo = selectedMessageId;
    messageInput.dataset.replyName = n;
    messageInput.dataset.replyText = t;
    messageInput.placeholder = `Ответ для ${n}...`;
    showReplyPreview(n, t, selectedMessageId);
    closeContextMenu();
}
function showReplyPreview(name, text, msgId) {
    let preview = document.getElementById('reply-preview');
    if (!preview) {
        preview = document.createElement('div');
        preview.id = 'reply-preview';
        preview.style.cssText = 'padding:8px 16px;background:#1e1f22;border-left:3px solid ' + currentTheme.replyColor + ';display:flex;align-items:center;gap:10px;font-size:13px;color:#b5bac1;cursor:pointer;';
        document.querySelector('.chat-input').before(preview);
    }
    preview.innerHTML = `<div style="flex:1;"><div style="color:${currentTheme.replyColor};font-weight:600;font-size:12px;">${name}</div><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${text}</div></div><button onclick="cancelReply()" style="background:transparent;border:none;color:#80848e;cursor:pointer;font-size:16px;">✕</button>`;
    preview.onclick = () => scrollToMessage(msgId);
}
function cancelReply() {
    const preview = document.getElementById('reply-preview');
    if (preview)
        preview.remove();
    messageInput.dataset.replyTo = '';
    messageInput.placeholder = 'Сообщение...';
}
function mentionUser() {
    const n = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-author`)?.textContent || 'Пользователь';
    messageInput.value += `@${n} `;
    messageInput.focus();
    closeContextMenu();
}
function copyMessageText() {
    const t = document.querySelector(`.message-bubble[data-msg-id="${selectedMessageId}"] .message-text`)?.textContent?.replace(' (изм.)', '') || '';
    navigator.clipboard.writeText(t).then( () => {
        alert('Скопировано!');
    }
    );
    closeContextMenu();
}

// ==================== ID ====================
function assignUserId() {
    if (!currentUser)
        return;
    usersRef.child(currentUser.uid).once('value', s => {
        if (!(s.val() || {}).userNumber) {
            countersRef.child('users').transaction(c => (c || 0) + 1).then(r => {
                usersRef.child(currentUser.uid).update({
                    userNumber: r.snapshot.val()
                });
            }
            );
        }
    }
    );
}

// ==================== ПИНГ ОНЛАЙНА ====================
function startOnlinePing() {
    if (onlinePingInterval)
        clearInterval(onlinePingInterval);
    onlinePingInterval = setInterval( () => {
        if (currentUser)
            onlineRef.child(currentUser.uid).update({
                timestamp: firebase.database.ServerValue.TIMESTAMP
            });
    }
    , 30000);
    ['click', 'keypress', 'scroll'].forEach(e => document.addEventListener(e, refreshOnlineStatus));
}
function refreshOnlineStatus() {
    if (!currentUser)
        return;
    onlineRef.child(currentUser.uid).update({
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });
}
function forceRefresh() {
    initialLoadComplete = false;
    loadedMessageKeys.clear();
    if (messagesRef)
        messagesRef.off();
    chatsRef.off();
    onlineRef.off();
    usersRef.off();
    loadAllUsers();
    loadUserProfile();
    loadChats();
    if (currentChatId) {
        loadMessages(currentChatId);
    }
    trackOnlineUsers();
    updateOnlineCount();
    loadPinnedMessage();
    trackTyping();
    const btn = document.getElementById('refresh-sidebar-btn');
    if (btn) {
        btn.style.color = '#23a55a';
        setTimeout( () => {
            btn.style.color = '';
        }
        , 1000);
    }
    setTimeout( () => {
        initialLoadComplete = true;
    }
    , 1000);
}

// ==================== ИНИЦИАЛИЗАЦИЯ ====================
function initApp() {
    loadTheme();
    loadAllUsers();
    loadUserProfile();
    connectUser();
    ensureGeneralChat();
    loadChats();
    trackOnlineUsers();
    assignUserId();
    startOnlinePing();
    trackTyping();
    loadPinnedMessage();
    loadStats();
    setTimeout( () => {
        initialLoadComplete = true;
    }
    , 2000);
}
function loadAllUsers() {
    usersRef.on('value', s => {
        allUsers = s.val() || {};
    }
    );
}
function loadUserProfile() {
    usersRef.child(currentUser.uid).on('value', s => {
        userProfile = s.val() || {};
        const d = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
        updateAvatar(userAvatarSidebar, d, userProfile.avatar || '');
        updateAvatar(settingsAvatar, d, userProfile.avatar || '');
        if (userNameSidebar)
            userNameSidebar.textContent = d;
        if (nicknameInput)
            nicknameInput.value = userProfile.nickname || '';
        if (bioInput)
            bioInput.value = userProfile.bio || '';
        if (userLoginDisplay)
            userLoginDisplay.textContent = userProfile.login || '';
        if (userEmailDisplay)
            userEmailDisplay.textContent = currentUser.email || '';
        if (userNumberDisplay)
            userNumberDisplay.textContent = '#' + (userProfile.userNumber || '—');
    }
    );
}
function updateAvatar(el, name, url) {
    if (!el)
        return;
    if (url) {
        el.style.backgroundImage = `url(${url})`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
    } else {
        el.style.backgroundImage = '';
        el.textContent = name.charAt(0).toUpperCase();
        el.style.background = getAvatarColor(name);
    }
}
function getAvatarColor(s) {
    const c = ['#5865f2', '#248046', '#da373c', '#f0b232', '#9b59b6', '#e67e22'];
    return c[String(s).split('').reduce( (a, c) => a + c.charCodeAt(0), 0) % c.length];
}
function connectUser() {
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    onlineRef.child(currentUser.uid).set({
        name: dn,
        avatar: userProfile.avatar || '',
        timestamp: firebase.database.ServerValue.TIMESTAMP
    });
    onlineRef.child(currentUser.uid).onDisconnect().remove();
}
function trackOnlineUsers() {
    onlineRef.on('value', s => {
        const allOnline = s.val() || {};
        if (currentChatId && chats[currentChatId]) {
            const chat = chats[currentChatId];
            if (chat.isPrivate) {
                const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
                if (otherUid) {
                    const isOnline = !!allOnline[otherUid];
                    const statusText = isOnline ? '🟢 В сети' : '⚫ Не в сети';
                    if (onlineCountSpan)
                        onlineCountSpan.textContent = '';
                    const statusEl = document.querySelector('.contact-status');
                    if (statusEl) {
                        statusEl.innerHTML = statusText;
                    }
                }
            } else {
                const cm = chat.members || {};
                let c = 0;
                Object.keys(allOnline).forEach(u => {
                    if (cm[u])
                        c++;
                }
                );
                if (onlineCountSpan)
                    onlineCountSpan.textContent = c;
                const statusEl = document.querySelector('.contact-status');
                if (statusEl) {
                    statusEl.innerHTML = `<span id="online-count">${c}</span> онлайн `;
                }
            }
        }
    }
    );
}
function updateOnlineCount() {
    onlineRef.once('value', s => {
        const allOnline = s.val() || {};
        if (currentChatId && chats[currentChatId]) {
            const chat = chats[currentChatId];
            if (chat.isPrivate) {
                const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
                if (otherUid) {
                    const isOnline = !!allOnline[otherUid];
                    const statusText = isOnline ? '🟢 В сети' : '⚫ Не в сети';
                    if (onlineCountSpan)
                        onlineCountSpan.textContent = '';
                    const statusEl = document.querySelector('.contact-status');
                    if (statusEl) {
                        statusEl.innerHTML = statusText;
                    }
                }
            } else {
                const cm = chat.members || {};
                let c = 0;
                Object.keys(allOnline).forEach(u => {
                    if (cm[u])
                        c++;
                }
                );
                if (onlineCountSpan)
                    onlineCountSpan.textContent = c;
            }
        }
    }
    );
}
function ensureGeneralChat() {
    if (!currentUser || !currentUser.uid) {
        setTimeout( () => ensureGeneralChat(), 500);
        return;
    }
    const gRef = chatsRef.child('general');
    gRef.once('value', s => {
        if (!s.exists()) {
            const cd = {
                name: 'Общий чат',
                avatar: '',
                description: 'Добро пожаловать в Tremcord!',
                lastMessage: '',
                time: '',
                createdAt: firebase.database.ServerValue.TIMESTAMP,
                createdBy: 'system',
                members: {}
            };
            cd.members[currentUser.uid] = true;
            gRef.set(cd).then( () => {
                loadChats();
            }
            );
        } else {
            gRef.child('members/' + currentUser.uid).set(true).then( () => {
                loadChats();
            }
            );
        }
    }
    );
}
function loadChats() {
    if (!currentUser || !currentUser.uid) {
        setTimeout( () => loadChats(), 300);
        return;
    }
    chatsRef.off();
    chatsRef.on('child_added', s => {
        const id = s.key;
        const c = s.val();
        if (c.members && typeof c.members === 'object' && c.members.hasOwnProperty(currentUser.uid)) {
            chats[id] = c;
            renderChatsList();
            if (!currentChatId || !chats[currentChatId]) {
                if (Object.keys(chats).length > 0)
                    selectChat(Object.keys(chats)[0]);
            }
        }
    }
    );
    chatsRef.on('child_changed', s => {
        const id = s.key;
        const c = s.val();
        if (c.members && typeof c.members === 'object' && c.members.hasOwnProperty(currentUser.uid)) {
            chats[id] = c;
            renderChatsList();
        } else {
            delete chats[id];
            renderChatsList();
            if (currentChatId === id && Object.keys(chats).length > 0)
                selectChat(Object.keys(chats)[0]);
        }
    }
    );
    chatsRef.on('child_removed', s => {
        delete chats[s.key];
        renderChatsList();
        if (currentChatId === s.key && Object.keys(chats).length > 0)
            selectChat(Object.keys(chats)[0]);
    }
    );
}

// ==================== СТАТИСТИКА ====================
function loadStats() {
    function update() {
        usersRef.once('value', usersSnap => {
            const total = Object.keys(usersSnap.val() || {}).length;
            const el = document.getElementById('stat-total');
            if (el)
                el.textContent = total.toLocaleString('ru-RU');
            onlineRef.once('value', onlineSnap => {
                const onlineCount = Object.keys(onlineSnap.val() || {}).length;
                const elOn = document.getElementById('stat-online');
                if (elOn)
                    elOn.textContent = onlineCount.toLocaleString('ru-RU');
                const elOff = document.getElementById('stat-offline');
                if (elOff)
                    elOff.textContent = Math.max(0, total - onlineCount).toLocaleString('ru-RU');
            }
            );
        }
        );
    }
    update();
    setInterval(update, 10000);
}

// ==================== РЕНДЕР ЧАТОВ ====================
function renderChatsList() {
    if (!chatsList)
        return;
    chatsList.innerHTML = '';
    const t = searchInput ? searchInput.value.toLowerCase() : '';
    const fc = Object.entries(chats).filter( ([id,c]) => !t || c.name.toLowerCase().includes(t));
    if (!fc.length) {
        chatsList.innerHTML = '<div class="no-results">Ничего не найдено</div>';
        return;
    }
    fc.forEach( ([id,c]) => {
        const d = document.createElement('div');
        d.className = 'chat-item-sidebar' + (currentChatId === id ? ' active' : '');
        d.dataset.chatId = id;
        const av = document.createElement('div');
        av.className = 'chat-avatar-sidebar';
        av.style.position = 'relative';
        if (c.avatar) {
            av.style.backgroundImage = `url(${c.avatar})`;
            av.style.backgroundSize = 'cover';
            av.style.backgroundPosition = 'center';
        } else {
            av.style.background = getAvatarColor(id);
            av.textContent = '💬';
        }
        const unread = unreadCounts[id] || 0;
        const mention = mentionCounts[id] || 0;
        if (unread > 0 && currentChatId !== id) {
            const badge = document.createElement('div');
            badge.style.cssText = `position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;border-radius:9px;background:${mention > 0 ? '#f0b232' : '#da373c'};color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px;z-index:5;`;
            badge.textContent = unread > 99 ? '99+' : unread;
            av.appendChild(badge);
        }
        const inf = document.createElement('div');
        inf.className = 'chat-info-sidebar';
        inf.innerHTML = `<div class="chat-name-sidebar">${c.isPrivate ? '🔒 ' : ''}${c.isChannel ? '📢 ' : ''}${c.name}</div><div class="chat-last-message-sidebar">${c.lastMessage || 'Нет сообщений'}</div>`;
        d.appendChild(av);
        d.appendChild(inf);
        d.addEventListener('click', () => {
            unreadCounts[id] = 0;
            mentionCounts[id] = 0;
            selectChat(id);
        }
        );
        chatsList.appendChild(d);
    }
    );
}

// ==================== ВЫБОР ЧАТА ====================
function selectChat(id) {
    currentChatId = id;
    const c = chats[id];
    if (!c) return;
    contactName.textContent = c.name;
    updateAvatar(contactAvatar, c.name, c.avatar);
    unreadCounts[id] = 0;
    mentionCounts[id] = 0;
    renderChatsList();
    initialLoadComplete = false;
    loadedMessageKeys.clear();
    loadMessages(id);
    loadPinnedMessage();
    trackTyping();
    setTimeout(() => { initialLoadComplete = true; }, 1000);
    loadChatSettings(id);
    updateInviteLink();
    updateOnlineCount();
    
    // ========== СКРЫТИЕ ПОЛЯ ВВОДА В КАНАЛЕ ==========
    const inputArea = document.querySelector('.chat-input');
    if (c.isChannel) {
        const admins = c.admins || [c.createdBy];
        if (!admins.includes(currentUser.uid)) {
            inputArea.style.display = 'none';
        } else {
            inputArea.style.display = 'flex';
        }
    } else {
        inputArea.style.display = 'flex';
    }
}
function createNewChat() {
    if (!currentUser || !currentUser.uid) {
        alert('Вы не авторизованы');
        return;
    }
    const n = prompt('Название:');
    if (!n || !n.trim())
        return;
    const id = 'chat_' + Date.now();
    const cd = {
        name: n.trim(),
        avatar: '',
        description: '',
        lastMessage: '',
        time: '',
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        createdBy: currentUser.uid,
        members: {}
    };
    cd.members[currentUser.uid] = true;
    chatsRef.child(id).set(cd).then( () => selectChat(id)).catch(e => {
        alert('Ошибка');
    }
    );
}

// ==================== JOIN ЧАТ ====================
function joinChat(id) {
    if (!currentUser || !currentUser.uid || !id)
        return;
    chatsRef.child(id + '/members/' + currentUser.uid).set(true).then( () => new Promise(r => setTimeout(r, 500))).then( () => {
        loadChats();
        selectChat(id);
        const c = chats[id];
        if (c && !c.isPrivate) {
            const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
            sendSystemMessage(id, `👋 ${dn} присоединился к чату`);
        }
    }
    ).catch(e => {
        alert('Ошибка');
    }
    );
}
function loadChatSettings(id) {
    const c = chats[id];
    if (!c)
        return;
    if (chatNameInput)
        chatNameInput.value = c.name;
    if (chatDescInput)
        chatDescInput.value = c.description || '';
    updateAvatar(chatSettingsAvatar, c.name, c.avatar);
}
function updateInviteLink() {
    if (!inviteLinkInput || !currentChatId)
        return;
    if (chats[currentChatId]?.isPrivate) {
        inviteLinkInput.value = 'Приватный чат';
    } else {
        inviteLinkInput.value = window.location.origin + window.location.pathname + '?chat=' + currentChatId;
    }
}
function copyInviteLink() {
    if (!inviteLinkInput)
        return;
    if (chats[currentChatId]?.isPrivate) {
        alert('Приватный чат — ссылка недоступна');
        return;
    }
    inviteLinkInput.select();
    document.execCommand('copy');
    alert('Скопировано!');
}
async function changeChatAvatar(f) {
    if (!currentChatId)
        return;
    const u = await uploadImage(f);
    if (u)
        chatsRef.child(currentChatId).update({
            avatar: u
        });
}
function saveChatName() {
    const n = chatNameInput.value.trim();
    if (!n || !currentChatId)
        return;
    chatsRef.child(currentChatId).update({
        name: n
    });
    alert('Сохранено!');
}
function saveChatDesc() {
    const d = chatDescInput.value.trim();
    if (!currentChatId)
        return;
    chatsRef.child(currentChatId).update({
        description: d
    });
    alert('Описание сохранено!');
}
function clearChatMessages() {
    if (!currentChatId)
        return;
    if (!confirm('Удалить все сообщения?'))
        return;
    database.ref('messages/' + currentChatId).remove();
    alert('Удалено!');
}
function deleteChat() {
    if (!currentChatId || currentChatId === 'general')
        return;
    if (!confirm('Удалить чат?'))
        return;
    database.ref('messages/' + currentChatId).remove();
    chatsRef.child(currentChatId).remove();
    currentChatId = 'general';
    selectChat('general');
    alert('Удалён!');
}

// ==================== СООБЩЕНИЯ ====================
function loadMessages(id) {
    if (messagesRef) messagesRef.off();
    messagesRef = database.ref('messages/' + id);
    messagesContainer.innerHTML = '';
    loadedMessageKeys.clear();

    messagesRef.orderByChild('timestamp').once('value', snapshot => {
        messagesContainer.innerHTML = '';
        const messages = snapshot.val() || {};
        const messagesArray = [];
        Object.entries(messages).forEach(([key, msg]) => {
            messagesArray.push({ key: key, ...msg });
            loadedMessageKeys.add(key);
        });
        messagesArray.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
        messagesArray.forEach(msg => displayMessage(msg));

        // Прокрутка ВСЕГДА ВНИЗ после загрузки
        const area = document.getElementById('messages-area');
        if (area) {
            requestAnimationFrame(() => {
                area.scrollTop = area.scrollHeight;
            });
        }
    });

    messagesRef.orderByChild('timestamp').startAt(Date.now()).on('child_added', s => {
        const msg = s.val();
        msg.key = s.key;
        if (loadedMessageKeys.has(s.key)) return;
        loadedMessageKeys.add(s.key);
        displayMessage(msg);

        // Прокрутка ВСЕГДА ВНИЗ при новом сообщении
        const area = document.getElementById('messages-area');
        if (area) {
            requestAnimationFrame(() => {
                area.scrollTop = area.scrollHeight;
            });
        }

        if (initialLoadComplete && msg.uid !== currentUser?.uid && id === currentChatId) {
            const chatName = chats[id]?.name || 'Чат';
            const senderName = allUsers[msg.uid]?.nickname || msg.name || 'Пользователь';
            showInAppNotification(`${senderName} • ${chatName}`, msg.type === 'image' ? '📷 Фото' : msg.text, allUsers[msg.uid]?.avatar || '');
        }
        if (initialLoadComplete && msg.uid !== currentUser?.uid && id !== currentChatId) {
            const dn = userProfile.nickname || currentUser?.displayName || userProfile.login || '';
            if (msg.text && msg.text.includes('@' + dn)) {
                if (!mentionCounts[id]) mentionCounts[id] = 0;
                mentionCounts[id]++;
            }
            if (!unreadCounts[id]) unreadCounts[id] = 0;
            unreadCounts[id]++;
            renderChatsList();
        }
    });
}
function openImageModal(u) {
    const m = document.createElement('div');
    m.className = 'image-modal';
    m.innerHTML = `<img src="${u}"><div class="image-modal-close">✕</div>`;
    document.body.appendChild(m);
    m.addEventListener('click', e => {
        if (e.target === m || e.target.className === 'image-modal-close')
            m.remove();
    }
    );
}
async function displayMessage(msg) {
    const w = document.createElement('div');
    
    // ========== РАСШИФРОВКА ==========
    let displayText = msg.text;
    let isDecrypted = false;
    
    if (msg.encrypted && msg.text) {
        try {
            const chat = chats[currentChatId];
            if (chat && chat.isPrivate) {
                const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser?.uid);
                if (otherUid) {
                    const key = await getEncryptionKey(currentUser.uid, otherUid);
                    const data = JSON.parse(msg.text);
                    displayText = await decryptMessage(data.encrypted, data.iv, key);
                    isDecrypted = true;
                }
            }
        } catch(e) {
            displayText = '[Зашифрованное сообщение]';
        }
    }
    
    // ========== ПРОВЕРКА КАНАЛА ==========
    const chat = chats[currentChatId];
    if (chat && chat.isChannel) {
        const admins = chat.admins || [chat.createdBy];
        if (msg.uid !== currentUser?.uid && !admins.includes(msg.uid)) {
            return;
        }
    }
    
    if (msg.type === 'system') {
        w.className = 'system-message';
        w.innerHTML = `<div style="text-align:center;color:#80848e;font-size:12px;padding:8px;">${msg.text} <span style="font-size:10px;">${msg.time || ''}</span></div>`;
        messagesContainer.appendChild(w);
        return;
    }
    
    const im = msg.uid === currentUser?.uid;
    w.className = `message-wrapper ${im ? 'my-message' : 'other-message'}`;
    w.dataset.uid = msg.uid || '';
    const ud = allUsers[msg.uid] || {};
    const un = ud.nickname || msg.name || 'User';
    const ua = ud.avatar || '';
    let ah = '';
    if (!im) {
        const ac = getAvatarColor(msg.uid);
        ah = ua ? `<div class="message-avatar" style="background-image:url(${ua});background-size:cover;border-radius:50%;overflow:hidden;cursor:pointer;" onclick="showUserProfileModal('${msg.uid || ''}')"></div>` : `<div class="message-avatar" style="background:${ac};border-radius:50%;overflow:hidden;cursor:pointer;" onclick="showUserProfileModal('${msg.uid || ''}')">${un.charAt(0).toUpperCase()}</div>`;
    }
    let ct = '';
    let replyHtml = '';
    if (msg.replyTo) {
        replyHtml = `<div class="reply-block" onclick="scrollToMessage('${msg.replyTo}')" style="border-left:3px solid ${currentTheme.replyColor};padding:4px 8px;margin-bottom:6px;background:rgba(36,128,70,0.1);border-radius:4px;cursor:pointer;font-size:12px;color:#b5bac1;"><div style="color:${currentTheme.replyColor};font-weight:600;">${msg.replyName || 'Пользователь'}</div><div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${msg.replyText || ''}</div></div>`;
    }
    if (msg.type === 'image') {
        ct = `${replyHtml}<img src="${msg.imageUrl}" class="message-image" onclick="openImageModal('${msg.imageUrl}')">`;
    } else if (msg.text && msg.text.includes('giphy.com')) {
        ct = `${replyHtml}<img src="${msg.text}" class="message-image" style="width:200px;height:auto;" onclick="openImageModal('${msg.text}')">`;
    } else {
        ct = `${replyHtml}<div class="message-text">${displayText}${msg.edited ? ' <span style="font-size:10px;color:#80848e;">(изм.)</span>' : ''}${isDecrypted ? ' <span style="font-size:10px;color:#23a55a;">🔒</span>' : ''}</div>`;
    }
    
    // ========== КОРОНА ДЛЯ АДМИНОВ КАНАЛА ==========
    let authorHtml = '';
    if (!im) {
        let crown = '';
        if (chat && chat.isChannel) {
            const admins = chat.admins || [chat.createdBy];
            if (admins.includes(msg.uid)) crown = ' 👑';
        }
        authorHtml = `<div class="message-author" style="color:#3498db;cursor:pointer;" onclick="showUserProfileModal('${msg.uid || ''}')">${un}${crown}</div>`;
    }
    
    const dotsBtn = `<button class="msg-dots-btn" onclick="showMessageMenu(event,'${msg.key}',${im})">⋮</button>`;
    let checkIcon = '';
    if (im) {
        if (msg.status === 'sent')
            checkIcon = ' ✓';
        else if (msg.status === 'delivered')
            checkIcon = ' ✓✓';
        else if (msg.status === 'read')
            checkIcon = ' <span style="color:#3498db;">✓✓</span>';
    }
    
    // ========== ИКОНКА ЗАКРЕПЛЕНИЯ ==========
    let pinIcon = '';
    if (msg.key === pinnedMessageId) {
        pinIcon = `<div style="position:absolute;top:-8px;right:-8px;background:#2b2d31;border-radius:50%;padding:4px;z-index:10;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z" fill="#f0b232"/>
            </svg>
        </div>`;
    }
    
    w.innerHTML = `${!im ? ah : ''}<div class="message-bubble" style="position:relative;${im ? 'background:' + currentTheme.msgColor + '!important' : ''}" data-msg-id="${msg.key}">${authorHtml}${ct}<div class="message-time">${msg.time || ''}${checkIcon}${dotsBtn}</div>${pinIcon}</div>`;
    messagesContainer.appendChild(w);
}
async function sendMessage() {
    const t = messageInput.value.trim();
    if (!t || !currentUser || !currentChatId) return;
    
    const chat = chats[currentChatId];
    let finalText = t;
    let isEncrypted = false;
    
    // Шифрование для приватных чатов
    if (chat && chat.isPrivate) {
        const otherUid = Object.keys(chat.members || {}).find(u => u !== currentUser.uid);
        if (otherUid) {
            const key = await getEncryptionKey(currentUser.uid, otherUid);
            const encrypted = await encryptMessage(t, key);
            finalText = JSON.stringify(encrypted);
            isEncrypted = true;
        }
    }
    
    const now = new Date();
    const ts = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    const replyTo = messageInput.dataset.replyTo || '';
    const replyName = messageInput.dataset.replyName || '';
    const replyText = messageInput.dataset.replyText || '';
    
    messagesRef.push({
        text: finalText,
        time: ts,
        name: dn,
        uid: currentUser.uid,
        timestamp: firebase.database.ServerValue.TIMESTAMP,
        replyTo, replyName, replyText,
        encrypted: isEncrypted,
        status: 'sent'
    }).then(ref => { ref.update({ status: 'delivered' }); }).catch(e => { alert('Ошибка'); });
    
    chatsRef.child(currentChatId).update({ lastMessage: t, time: ts });
    messageInput.value = '';
    cancelReply();
}
async function sendImage(f) {
    if (!currentUser || !currentChatId)
        return;
    const dn = userProfile.nickname || currentUser.displayName || userProfile.login || 'User';
    const u = await uploadImage(f);
    if (u) {
        const now = new Date();
        const ts = now.toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit'
        });
        messagesRef.push({
            type: 'image',
            imageUrl: u,
            time: ts,
            name: dn,
            uid: currentUser.uid,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        }).catch(e => {
            alert('Ошибка');
        }
        );
        chatsRef.child(currentChatId).update({
            lastMessage: '📷 Фото',
            time: ts
        });
    } else {
        alert('Не удалось загрузить фото. Попробуйте другой файл.');
    }
}
async function changeAvatar(f) {
    if (!currentUser)
        return;
    const u = await uploadImage(f);
    if (u) {
        usersRef.child(currentUser.uid).update({
            avatar: u
        });
        onlineRef.child(currentUser.uid).update({
            avatar: u
        });
    } else {
        alert('Не удалось загрузить аватар. Попробуйте другой файл.');
    }
}
function saveNickname() {
    const n = nicknameInput.value.trim();
    if (!n || !currentUser)
        return;
    usersRef.child(currentUser.uid).update({
        nickname: n
    });
    onlineRef.child(currentUser.uid).update({
        name: n
    });
    alert('Сохранено!');
}
function saveBio() {
    const b = bioInput.value.trim();
    if (!currentUser)
        return;
    usersRef.child(currentUser.uid).update({
        bio: b
    });
    alert('Сохранено!');
}
function changePassword() {
    const np = newPasswordInput.value;
    if (!np || np.length < 6) {
        alert('Минимум 6 символов');
        return;
    }
    const u = auth.currentUser;
    if (u) {
        u.updatePassword(np).then( () => {
            alert('Пароль изменён!');
            newPasswordInput.value = '';
        }
        ).catch(e => {
            alert('Ошибка: ' + e.message);
        }
        );
    }
}

// ==================== УЧАСТНИКИ ====================
function renderMembers() {
    membersList.innerHTML = '';
    if (!currentChatId || !chats[currentChatId]) {
        membersList.innerHTML = '<div style="color:#949ba4;text-align:center;padding:20px;">Выберите чат</div>';
        return;
    }
    const ms = chats[currentChatId].members || {};
    const ids = Object.keys(ms);
    if (ids.length === 0) {
        membersList.innerHTML = '<div style="color:#949ba4;text-align:center;padding:20px;">Нет участников</div>';
        return;
    }
    onlineRef.once('value', os => {
        const ou = os.val() || {};
        const mem = [];
        ids.forEach(uid => {
            const ud = allUsers[uid];
            if (!ud || !ud.login)
                return;
            const udVal = ud;
            if (!allUsers[uid])
                return;
            const on = !!ou[uid];
            mem.push({
                uid,
                name: ud.nickname || ud.login || 'Пользователь',
                avatar: ud.avatar || '',
                online: on,
                isYou: uid === currentUser?.uid,
                userNumber: ud.userNumber
            });
        }
        );
        mem.sort( (a, b) => {
            if (a.online && !b.online)
                return -1;
            if (!a.online && b.online)
                return 1;
            return a.name.localeCompare(b.name);
        }
        );
        let cs = '';
        mem.forEach(m => {
            const sec = m.online ? 'В сети' : 'Не в сети';
            if (sec !== cs) {
                cs = sec;
                const d = document.createElement('div');
                d.style.cssText = 'color:#949ba4;font-size:12px;font-weight:600;padding:12px 8px 4px;text-transform:uppercase;';
                d.textContent = sec + ' — ' + mem.filter(x => x.online === m.online).length;
                membersList.appendChild(d);
            }
            const d = document.createElement('div');
            d.className = 'member-item';
            d.style.opacity = m.online ? '1' : '0.5';
            d.style.cursor = 'pointer';
            d.addEventListener('click', () => showUserProfileModal(m.uid));
            const col = getAvatarColor(m.uid);
            const ah = m.avatar ? `<div class="member-avatar" style="background-image:url(${m.avatar});background-size:cover;border-radius:50%;overflow:hidden;"></div>` : `<div class="member-avatar" style="background:${col};border-radius:50%;overflow:hidden;">${m.name.charAt(0).toUpperCase()}</div>`;
            const sd = m.online ? '<span class="member-status" style="background:#23a55a;"></span>' : '<span class="member-status" style="background:#80848e;"></span>';
            const ns = m.userNumber ? `<span style="color:#80848e;font-size:11px;margin-left:4px;">#${m.userNumber}</span>` : '';
            d.innerHTML = ah + `<span>${m.name}${m.isYou ? ' (Вы)' : ''}${ns}</span>` + sd;
            membersList.appendChild(d);
        }
        );
    }
    );
}

// ==================== ПРИГЛАШЕНИЯ ====================
function checkInviteLink() {
    if (!currentUser || !currentUser.uid) {
        setTimeout( () => checkInviteLink(), 500);
        return;
    }
    const p = new URLSearchParams(window.location.search);
    const cid = p.get('chat');
    if (cid && !chats[cid]) {
        chatsRef.child(cid).once('value', s => {
            if (s.exists() && !s.val().isPrivate) {
                showGroupInviteModal(cid);
            }
        }
        );
    } else if (cid && chats[cid]) {
        selectChat(cid);
    }
    if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
}
const origLoadChats = loadChats;
loadChats = function() {
    origLoadChats();
    setTimeout(checkInviteLink, 500);
}
;

// ==================== ЗВУКИ УВЕДОМЛЕНИЙ ====================
let soundType = localStorage.getItem('tremcord-sound') || 'beep';

function playNotificationSound() {
    if (soundType === 'none')
        return;
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (soundType === 'beep') {
            const o = ctx.createOscillator()
              , g = ctx.createGain();
            o.connect(g),
            g.connect(ctx.destination);
            o.frequency.value = 800,
            o.type = 'sine',
            g.gain.value = 0.3;
            g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
            o.start(ctx.currentTime),
            o.stop(ctx.currentTime + 0.5);
        } else if (soundType === 'ding') {
            const o = ctx.createOscillator()
              , g = ctx.createGain();
            o.connect(g),
            g.connect(ctx.destination);
            o.frequency.value = 1200,
            o.type = 'sine',
            g.gain.value = 0.2;
            g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
            o.start(ctx.currentTime),
            o.stop(ctx.currentTime + 0.3);
        } else if (soundType === 'click') {
            const o = ctx.createOscillator()
              , g = ctx.createGain();
            o.connect(g),
            g.connect(ctx.destination);
            o.frequency.value = 600,
            o.type = 'square',
            g.gain.value = 0.1;
            g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
            o.start(ctx.currentTime),
            o.stop(ctx.currentTime + 0.1);
        } else if (soundType === 'pop') {
            const o = ctx.createOscillator()
              , g = ctx.createGain();
            o.connect(g),
            g.connect(ctx.destination);
            o.frequency.value = 400,
            o.type = 'triangle',
            g.gain.value = 0.15;
            o.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
            g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
            o.start(ctx.currentTime),
            o.stop(ctx.currentTime + 0.2);
        }
    } catch (e) {}
}

// Загрузка сохранённого звука
const savedSound = localStorage.getItem('tremcord-sound');
if (savedSound)
    soundType = savedSound;

// Обработчик выбора звука в настройках
const soundSelect = document.getElementById('sound-select');
const testSoundBtn = document.getElementById('test-sound-btn');
if (soundSelect) {
    soundSelect.value = soundType;
    soundSelect.addEventListener('change', function() {
        soundType = this.value;
        localStorage.setItem('tremcord-sound', soundType);
    });
}
if (testSoundBtn) {
    testSoundBtn.addEventListener('click', function() {
        playNotificationSound();
    });
}

// ==================== ОБРАБОТЧИКИ ====================
googleLoginBtn.addEventListener('click', loginWithGoogle);
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', e => {
    if (e.key === 'Enter')
        sendMessage();
}
);
attachBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', e => {
    const f = e.target.files[0];
    if (f) {
        sendImage(f);
        fileInput.value = '';
    }
}
);
membersToggleBtn.addEventListener('click', () => {
    membersPanel.style.display = membersPanel.style.display === 'none' ? 'flex' : 'none';
    settingsPanel.style.display = 'none';
    if (chatSettingsPanel)
        chatSettingsPanel.style.display = 'none';
    if (profilePanel)
        profilePanel.style.display = 'none';
    themePanel.style.display = 'none';
    if (membersPanel.style.display === 'flex')
        renderMembers();
}
);
closeMembersBtn.addEventListener('click', () => membersPanel.style.display = 'none');
closeSettingsBtn.addEventListener('click', () => settingsPanel.style.display = 'none');
changeAvatarBtn.addEventListener('click', () => avatarInput.click());
avatarInput.addEventListener('change', e => {
    const f = e.target.files[0];
    if (f) {
        changeAvatar(f);
        avatarInput.value = '';
    }
}
);
saveNicknameBtn.addEventListener('click', saveNickname);
if (saveBioBtn)
    saveBioBtn.addEventListener('click', saveBio);
if (changePasswordBtn)
    changePasswordBtn.addEventListener('click', changePassword);
if (chatSettingsBtn)
    chatSettingsBtn.addEventListener('click', () => {
        if (chatSettingsPanel) {
            chatSettingsPanel.style.display = chatSettingsPanel.style.display === 'none' ? 'flex' : 'none';
            membersPanel.style.display = 'none';
            settingsPanel.style.display = 'none';
            if (profilePanel)
                profilePanel.style.display = 'none';
            themePanel.style.display = 'none';
        }
    }
    );
if (closeChatSettingsBtn)
    closeChatSettingsBtn.addEventListener('click', () => chatSettingsPanel.style.display = 'none');
if (changeChatAvatarBtn)
    changeChatAvatarBtn.addEventListener('click', () => chatAvatarInput.click());
if (chatAvatarInput)
    chatAvatarInput.addEventListener('change', e => {
        const f = e.target.files[0];
        if (f) {
            changeChatAvatar(f);
            chatAvatarInput.value = '';
        }
    }
    );
if (saveChatNameBtn)
    saveChatNameBtn.addEventListener('click', saveChatName);
if (saveChatDescBtn)
    saveChatDescBtn.addEventListener('click', saveChatDesc);
if (clearMessagesBtn)
    clearMessagesBtn.addEventListener('click', clearChatMessages);
if (deleteChatBtn)
    deleteChatBtn.addEventListener('click', deleteChat);
if (inviteLinkBtn)
    inviteLinkBtn.addEventListener('click', () => {
        const c = document.getElementById('invite-link-container');
        if (c.style.display === 'none' || !c.style.display) {
            c.style.display = 'block';
            updateInviteLink();
        } else {
            c.style.display = 'none';
        }
    }
    );
if (copyInviteBtn)
    copyInviteBtn.addEventListener('click', copyInviteLink);
if (searchInput) {
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout( () => performSearch(searchInput.value.trim()), 300);
    }
    );
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim())
            performSearch(searchInput.value.trim());
    }
    );
}

// Закрытие пикеров при клике вне
document.addEventListener('click', (e) => {
    if (emojiPicker && !e.target.closest('#emoji-btn') && !e.target.closest('#emoji-picker'))
        emojiPicker.style.display = 'none';
    if (gifPicker && !e.target.closest('#gif-btn') && !e.target.closest('#gif-picker'))
        gifPicker.style.display = 'none';
}
);

// ==================== МОБИЛЬНЫЙ САЙДБАР ====================
function toggleMobileSidebar() {
    const s = document.getElementById('chats-sidebar');
    if (s)
        s.classList.toggle('open');
}

const _origSelectChatMobile = selectChat;
selectChat = function(id) {
    _origSelectChatMobile(id);
    if (window.innerWidth <= 768) {
        const s = document.getElementById('chats-sidebar');
        if (s)
            s.classList.remove('open');
    }
}
;