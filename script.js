// ══════════════════════════════════════════════
//  RustScan — Full App Script
// ══════════════════════════════════════════════

// ── Storage helpers ───────────────────────────
const DB = {
  getUsers:    () => JSON.parse(localStorage.getItem('rs_users') || '[]'),
  saveUsers:   (u) => localStorage.setItem('rs_users', JSON.stringify(u)),
  getSession:  () => JSON.parse(localStorage.getItem('rs_session') || 'null'),
  saveSession: (s) => localStorage.setItem('rs_session', JSON.stringify(s)),
  clearSession:()  => localStorage.removeItem('rs_session'),
  getHistory:  () => JSON.parse(localStorage.getItem('rs_history') || '[]'),
  saveHistory: (h) => localStorage.setItem('rs_history', JSON.stringify(h)),
};

// ── Page routing ──────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
}

// ── Utility ────────────────────────────────────
function show(el) { if (el) el.classList.remove('hidden'); }
function hide(el) { if (el) el.classList.add('hidden'); }
function $(id)    { return document.getElementById(id); }

function setMsg(id, text, type) {
  const el = $(id);
  if (!el) return;
  el.textContent = text;
  el.className = 'msg ' + type;
  show(el);
}
function clearMsg(id) { const el=$(id); if(el){hide(el);el.textContent='';} }

// ── Typing animation (login page) ─────────────
const typingMsgs = [
  'ssh root@rustscan.local',
  'Initializing secure session...',
  'Loading scanner modules...',
  'Enter credentials to continue.',
];
let tIdx=0, tChar=0, tDel=false;
function typeEffect() {
  const el = $('typedText'); if(!el) return;
  const cur = typingMsgs[tIdx];
  if (!tDel) {
    el.textContent = cur.slice(0, tChar + 1); tChar++;
    if (tChar === cur.length) { tDel = true; setTimeout(typeEffect, 1800); return; }
    setTimeout(typeEffect, 55);
  } else {
    el.textContent = cur.slice(0, tChar - 1); tChar--;
    if (tChar === 0) { tDel = false; tIdx = (tIdx + 1) % typingMsgs.length; setTimeout(typeEffect, 380); return; }
    setTimeout(typeEffect, 28);
  }
}
typeEffect();

// ── Toggle password visibility ─────────────────
function bindTogglePw(btnId, inputId) {
  const btn = $(btnId), inp = $(inputId);
  if (!btn || !inp) return;
  btn.addEventListener('click', () => {
    const hidden = inp.type === 'password';
    inp.type = hidden ? 'text' : 'password';
    btn.textContent = hidden ? '🙈' : '👁';
  });
}
bindTogglePw('togglePwLogin', 'l-pass');
bindTogglePw('togglePwReg',   'r-pass');

// ══════════════════════════════════════════════
//  LOGIN
// ══════════════════════════════════════════════
$('loginBtn').addEventListener('click', doLogin);
[$('l-user'), $('l-pass')].forEach(el => el && el.addEventListener('keydown', e => e.key==='Enter' && doLogin()));

function doLogin() {
  clearMsg('loginError'); clearMsg('loginSuccess');
  const user = $('l-user').value.trim();
  const pass = $('l-pass').value.trim();
  if (!user || !pass) { setMsg('loginError','✖ Username and password required.','error'); return; }

  const btn = $('loginBtn');
  btn.disabled = true; hide($('loginBtnText')); show($('loginBtnLoader'));

  setTimeout(() => {
    const users = DB.getUsers();
    const found = users.find(u => u.username === user && u.password === pass);
    btn.disabled = false; show($('loginBtnText')); hide($('loginBtnLoader'));

    if (found) {
      DB.saveSession({ username: found.username, name: found.name, email: found.email });
      setMsg('loginSuccess','✔ Access granted. Loading dashboard...','success');
      setTimeout(() => openDashboard(), 900);
    } else {
      $('l-pass').value = '';
      setMsg('loginError','✖ Invalid credentials. Access denied.','error');
    }
  }, 1200);
}

// ── Nav links ──────────────────────────────────
$('goRegister').addEventListener('click', e => { e.preventDefault(); showPage('register'); });
$('goForgot').addEventListener('click',   e => { e.preventDefault(); showPage('forgot'); });
$('goLogin').addEventListener('click',    e => { e.preventDefault(); showPage('login'); });
$('goLoginFromForgot').addEventListener('click', e => { e.preventDefault(); showPage('login'); });

// ══════════════════════════════════════════════
//  REGISTER
// ══════════════════════════════════════════════
$('registerBtn').addEventListener('click', doRegister);
[$('r-name'),$('r-email'),$('r-user'),$('r-pass'),$('r-pass2')].forEach(el =>
  el && el.addEventListener('keydown', e => e.key==='Enter' && doRegister())
);

function doRegister() {
  clearMsg('regError'); clearMsg('regSuccess');
  const name  = $('r-name').value.trim();
  const email = $('r-email').value.trim();
  const user  = $('r-user').value.trim();
  const pass  = $('r-pass').value.trim();
  const pass2 = $('r-pass2').value.trim();

  if (!name)              { setMsg('regError','✖ Full name is required.','error'); return; }
  if (!email || !email.includes('@')) { setMsg('regError','✖ Enter a valid email.','error'); return; }
  if (!user)              { setMsg('regError','✖ Username is required.','error'); return; }
  if (pass.length < 6)   { setMsg('regError','✖ Password must be at least 6 characters.','error'); return; }
  if (pass !== pass2)     { setMsg('regError','✖ Passwords do not match.','error'); return; }

  const users = DB.getUsers();
  if (users.find(u => u.username === user)) { setMsg('regError','✖ Username already taken.','error'); return; }
  if (users.find(u => u.email === email))   { setMsg('regError','✖ Email already registered.','error'); return; }

  const btn = $('registerBtn');
  btn.disabled = true; hide($('regBtnText')); show($('regBtnLoader'));

  setTimeout(() => {
    users.push({ name, email, username: user, password: pass });
    DB.saveUsers(users);
    btn.disabled = false; show($('regBtnText')); hide($('regBtnLoader'));
    setMsg('regSuccess','✔ Account created! Redirecting to login...','success');
    [$('r-name'),$('r-email'),$('r-user'),$('r-pass'),$('r-pass2')].forEach(el => { if(el) el.value=''; });
    setTimeout(() => { clearMsg('regSuccess'); showPage('login'); }, 1400);
  }, 1000);
}

// ══════════════════════════════════════════════
//  FORGOT PASSWORD — 3-step flow
// ══════════════════════════════════════════════
let forgotEmail = '';
let generatedOtp = '';

$('sendOtpBtn').addEventListener('click', () => {
  clearMsg('forgotError1');
  const email = $('f-email').value.trim();
  if (!email || !email.includes('@')) { setMsg('forgotError1','✖ Enter a valid email address.','error'); return; }

  const users = DB.getUsers();
  if (!users.find(u => u.email === email)) { setMsg('forgotError1','✖ No account found with this email.','error'); return; }

  forgotEmail = email;
  generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
  $('demoOtp').textContent = generatedOtp;

  hide($('forgot-step1'));
  show($('forgot-step2'));
  document.querySelectorAll('.otp-input').forEach(i => i.value = '');
  document.querySelectorAll('.otp-input')[0].focus();
});

// OTP input auto-advance
document.querySelectorAll('.otp-input').forEach((inp, i, all) => {
  inp.addEventListener('input', () => {
    inp.value = inp.value.replace(/\D/,'');
    if (inp.value && i < all.length - 1) all[i+1].focus();
  });
  inp.addEventListener('keydown', e => {
    if (e.key === 'Backspace' && !inp.value && i > 0) all[i-1].focus();
  });
});

$('verifyOtpBtn').addEventListener('click', () => {
  clearMsg('forgotError2');
  const entered = [...document.querySelectorAll('.otp-input')].map(i => i.value).join('');
  if (entered.length < 6) { setMsg('forgotError2','✖ Enter all 6 digits.','error'); return; }
  if (entered !== generatedOtp) { setMsg('forgotError2','✖ Incorrect OTP. Try again.','error'); return; }
  hide($('forgot-step2'));
  show($('forgot-step3'));
});

$('resetPassBtn').addEventListener('click', () => {
  clearMsg('forgotError3'); clearMsg('forgotSuccess3');
  const np  = $('f-newpass').value.trim();
  const np2 = $('f-newpass2').value.trim();
  if (np.length < 6)  { setMsg('forgotError3','✖ Password must be at least 6 characters.','error'); return; }
  if (np !== np2)      { setMsg('forgotError3','✖ Passwords do not match.','error'); return; }

  const users = DB.getUsers();
  const idx   = users.findIndex(u => u.email === forgotEmail);
  if (idx === -1) { setMsg('forgotError3','✖ User not found.','error'); return; }
  users[idx].password = np;
  DB.saveUsers(users);
  setMsg('forgotSuccess3','✔ Password reset! Redirecting to login...','success');
  $('f-newpass').value = ''; $('f-newpass2').value = '';
  setTimeout(() => {
    hide($('forgot-step3')); show($('forgot-step1')); $('f-email').value='';
    clearMsg('forgotSuccess3'); showPage('login');
  }, 1500);
});

// ══════════════════════════════════════════════
//  DASHBOARD
// ══════════════════════════════════════════════
function openDashboard() {
  const session = DB.getSession();
  if (!session) { showPage('login'); return; }
  $('userNameDisplay').textContent = session.username;
  $('userAvatar').textContent = session.name ? session.name[0].toUpperCase() : session.username[0].toUpperCase();
  showPage('dashboard');
  renderHistory();
  renderPortRef('');
}

// Auto-restore session on load
window.addEventListener('DOMContentLoaded', () => {
  if (DB.getSession()) openDashboard();
});

// Logout
$('logoutBtn').addEventListener('click', () => {
  DB.clearSession();
  showPage('login');
});

// Sidebar tab switching
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const tab = item.dataset.tab;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    $('tab-' + tab).classList.add('active');
    if (tab === 'history') renderHistory();
    if (tab === 'portref') renderPortRef($('portSearch').value || '');
  });
});

// ══════════════════════════════════════════════
//  PORT DATABASE
// ══════════════════════════════════════════════
const PORT_DB = [
  {port:21,  name:'FTP',          proto:'TCP', risk:'medium',   desc:'File Transfer Protocol — credentials often in plaintext'},
  {port:22,  name:'SSH',          proto:'TCP', risk:'low',      desc:'Secure Shell — brute-force risk with weak credentials'},
  {port:23,  name:'Telnet',       proto:'TCP', risk:'high',     desc:'Unencrypted remote login — highly insecure'},
  {port:25,  name:'SMTP',         proto:'TCP', risk:'medium',   desc:'Mail transfer — can be abused for spam relay'},
  {port:53,  name:'DNS',          proto:'UDP', risk:'low',      desc:'Domain Name System — zone transfer risk if misconfigured'},
  {port:80,  name:'HTTP',         proto:'TCP', risk:'medium',   desc:'Unencrypted web server — traffic sniffable'},
  {port:110, name:'POP3',         proto:'TCP', risk:'medium',   desc:'Email retrieval — plaintext passwords'},
  {port:111, name:'RPC',          proto:'TCP', risk:'high',     desc:'Remote Procedure Call — common attack surface'},
  {port:135, name:'MSRPC',        proto:'TCP', risk:'high',     desc:'Microsoft RPC — exploited by many worms'},
  {port:139, name:'NetBIOS',      proto:'TCP', risk:'high',     desc:'Windows file sharing — legacy and insecure'},
  {port:143, name:'IMAP',         proto:'TCP', risk:'medium',   desc:'Email access protocol — plaintext by default'},
  {port:443, name:'HTTPS',        proto:'TCP', risk:'low',      desc:'Encrypted web server — check TLS certificate and version'},
  {port:445, name:'SMB',          proto:'TCP', risk:'critical', desc:'Windows sharing — WannaCry / EternalBlue target!'},
  {port:512, name:'rexec',        proto:'TCP', risk:'high',     desc:'Remote execution — no encryption'},
  {port:513, name:'rlogin',       proto:'TCP', risk:'high',     desc:'Remote login — no encryption'},
  {port:514, name:'rsh',          proto:'TCP', risk:'high',     desc:'Remote shell — trusted-host auth bypass'},
  {port:587, name:'SMTP-TLS',     proto:'TCP', risk:'low',      desc:'Secure email submission — generally safe'},
  {port:631, name:'IPP',          proto:'TCP', risk:'medium',   desc:'Internet Printing Protocol — auth bypass vulnerabilities'},
  {port:993, name:'IMAPS',        proto:'TCP', risk:'low',      desc:'Encrypted IMAP — good practice'},
  {port:995, name:'POP3S',        proto:'TCP', risk:'low',      desc:'Encrypted POP3 — good practice'},
  {port:1433,name:'MSSQL',        proto:'TCP', risk:'high',     desc:'Microsoft SQL Server — brute-force target'},
  {port:1521,name:'Oracle DB',    proto:'TCP', risk:'high',     desc:'Oracle Database listener — dangerous when public'},
  {port:2049,name:'NFS',          proto:'TCP', risk:'high',     desc:'Network File System — often world-readable'},
  {port:3306,name:'MySQL',        proto:'TCP', risk:'high',     desc:'MySQL database — never expose to the internet'},
  {port:3389,name:'RDP',          proto:'TCP', risk:'critical', desc:'Remote Desktop — BlueKeep & brute-force target!'},
  {port:4444,name:'Metasploit',   proto:'TCP', risk:'critical', desc:'Default Meterpreter port — likely backdoor!'},
  {port:5432,name:'PostgreSQL',   proto:'TCP', risk:'high',     desc:'Postgres DB — requires strong credentials'},
  {port:5900,name:'VNC',          proto:'TCP', risk:'high',     desc:'Virtual Network Computing — often no auth by default'},
  {port:6379,name:'Redis',        proto:'TCP', risk:'high',     desc:'Redis cache — unauthenticated in older installs'},
  {port:6667,name:'IRC',          proto:'TCP', risk:'medium',   desc:'Internet Relay Chat — classic C2 botnet channel'},
  {port:8080,name:'HTTP-Alt',     proto:'TCP', risk:'medium',   desc:'Alternate web port — admin panels often exposed here'},
  {port:8443,name:'HTTPS-Alt',    proto:'TCP', risk:'low',      desc:'Alternate HTTPS port'},
  {port:9200,name:'Elasticsearch',proto:'TCP', risk:'high',     desc:'Search API — data leaks when exposed publicly'},
  {port:27017,name:'MongoDB',     proto:'TCP', risk:'high',     desc:'MongoDB — no auth by default in older installs'},
];

const PORT_MAP = {};
PORT_DB.forEach(p => { PORT_MAP[p.port] = p; });

// ══════════════════════════════════════════════
//  SCANNER
// ══════════════════════════════════════════════
let scanning = false;

$('startScanBtn').addEventListener('click', doScan);
$('clearScanBtn').addEventListener('click', () => {
  if (scanning) return;
  $('d-terminal').innerHTML = '<div class="t-line t-gray">  Terminal cleared. Ready for new scan.</div>';
  hide($('d-stats')); hide($('d-progressWrap'));
});

function tlog(html, cls='t-white') {
  const t = $('d-terminal');
  const d = document.createElement('div');
  d.className = 't-line ' + cls;
  d.innerHTML = html;
  t.appendChild(d);
  t.scrollTop = t.scrollHeight;
}

function parseRange(str) {
  str = str.trim();
  if (str.includes('-')) {
    const [a,b] = str.split('-').map(Number);
    const s = Math.max(1, Math.min(a||1,65535));
    const e = Math.max(s, Math.min(b||1024,65535));
    return [s,e];
  }
  return [1, Math.min(parseInt(str)||1024, 65535)];
}

function doScan() {
  if (scanning) return;
  scanning = true;
  const btn = $('startScanBtn');
  btn.disabled = true; btn.textContent = '⏳ SCANNING...';

  const target  = $('d-target').value.trim() || 'scanme.nmap.org';
  const [ps,pe] = parseRange($('d-range').value);
  const stype   = $('d-type').value;
  const threads = parseInt($('d-threads').value);
  const total   = pe - ps + 1;

  $('d-terminal').innerHTML = '';
  $('d-progressWrap').style.display = 'block';
  $('d-progressBar').style.width = '0%';
  hide($('d-stats'));

  const stypeLabel = {tcp:'TCP Connect (-sT)',stealth:'Stealth SYN (-sS)',udp:'UDP Scan (-sU)',full:'Full Port Scan (-p-)'}[stype];
  const startTime  = Date.now();

  // Simulate open ports
  const knownInRange = PORT_DB.filter(p => p.port >= ps && p.port <= pe);
  const simOpen = new Set();
  knownInRange.forEach(p => { if (Math.random() < 0.4) simOpen.add(p.port); });
  for (let i=0; i<Math.floor(Math.random()*3); i++) {
    const rp = ps + Math.floor(Math.random()*total);
    if (!PORT_MAP[rp]) simOpen.add(rp);
  }
  const simFiltered = new Set();
  for (let i=0; i<Math.floor(Math.random()*10); i++) {
    const rp = ps+Math.floor(Math.random()*total);
    if (!simOpen.has(rp)) simFiltered.add(rp);
  }

  tlog(`<span class="t-purple">╔══════════════════════════════════════════════╗</span>`);
  tlog(`<span class="t-purple">║   RustScan v2.3.0 — Scan Initiated           ║</span>`);
  tlog(`<span class="t-purple">╚══════════════════════════════════════════════╝</span>`);
  tlog(` `,'t-gray');
  tlog(`<span class="t-gray">Target     :</span> <span class="t-cyan">${target}</span>`);
  tlog(`<span class="t-gray">Port Range :</span> <span class="t-white">${ps}–${pe}</span> <span class="t-gray">(${total.toLocaleString()} ports)</span>`);
  tlog(`<span class="t-gray">Scan Type  :</span> <span class="t-yellow">${stypeLabel}</span>`);
  tlog(`<span class="t-gray">Threads    :</span> <span class="t-orange">${threads}</span>`);
  tlog(`<span class="t-gray">Started    :</span> <span class="t-white">${new Date().toLocaleTimeString()}</span>`);
  tlog(` `,'t-gray');

  function phase(fn,d){setTimeout(fn,d);}

  phase(()=>{ tlog(`<span class="t-blue">[ * ] Resolving hostname...</span>`); },200);
  phase(()=>{ tlog(`<span class="t-green">[ ✓ ] Resolved: 45.33.32.156</span>`); tlog(`<span class="t-blue">[ * ] Dispatching ${threads} threads...</span>`); $('d-progressBar').style.width='20%'; },650);
  phase(()=>{ $('d-progressBar').style.width='45%'; tlog(`<span class="t-gray">[ ~ ] Batch 1 — ports ${ps}–${Math.min(ps+threads-1,pe)} scanning...</span>`); },1300);
  phase(()=>{ $('d-progressBar').style.width='70%'; tlog(`<span class="t-gray">[ ~ ] ${Math.floor(total*.55).toLocaleString()} ports checked...</span>`); },2100);
  phase(()=>{ $('d-progressBar').style.width='90%'; tlog(`<span class="t-yellow">[ ~ ] Finalizing results...</span>`); },2800);

  phase(()=>{
    $('d-progressBar').style.width='100%';
    const elapsed = ((Date.now()-startTime)/1000).toFixed(2);
    const speed   = Math.round(total/parseFloat(elapsed));
    const sortedOpen = [...simOpen].sort((a,b)=>a-b);
    const openCount  = sortedOpen.length;
    const filtCount  = simFiltered.size;
    const closedCnt  = total - openCount - filtCount;

    tlog(` `,'t-gray');
    tlog(`<span class="t-green">[ ✓ ] Scan complete in ${elapsed}s</span>`);
    tlog(` `,'t-gray');
    tlog(`<span class="t-gray">─────────────── OPEN PORTS ──────────────</span>`);
    tlog(` `,'t-gray');

    if (openCount === 0) {
      tlog(`<span class="t-red">  No open ports found.</span>`);
    } else {
      tlog(`<span class="t-gray">  PORT        STATE    SERVICE          RISK</span>`);
      tlog(`<span class="t-gray">  ──────────────────────────────────────────</span>`);
      const riskCol = {low:'t-green',medium:'t-yellow',high:'t-orange',critical:'t-red'};
      const riskLbl = {low:'[SAFE]',medium:'[WARNING]',high:'[DANGEROUS]',critical:'[CRITICAL!]'};
      sortedOpen.forEach(port => {
        const info = PORT_MAP[port];
        const state= `<span class="t-green">open    </span>`;
        if (info) {
          const rc = riskCol[info.risk], rl = riskLbl[info.risk];
          tlog(`  <span class="t-cyan">${String(port).padEnd(12)}</span>${state}<span class="t-white">${info.name.padEnd(17)}</span><span class="${rc}">${rl}</span>`);
        } else {
          tlog(`  <span class="t-cyan">${String(port).padEnd(12)}</span>${state}<span class="t-gray">unknown          [?]</span>`);
        }
      });
    }

    tlog(` `,'t-gray');
    tlog(`<span class="t-gray">─────────────── RISK SUMMARY ────────────</span>`);
    tlog(` `,'t-gray');
    const crit = sortedOpen.filter(p=>PORT_MAP[p]&&PORT_MAP[p].risk==='critical');
    const high = sortedOpen.filter(p=>PORT_MAP[p]&&PORT_MAP[p].risk==='high');
    if (crit.length) crit.forEach(p=>tlog(`  <span class="t-red">!!! CRITICAL  Port ${p} (${PORT_MAP[p].name}): ${PORT_MAP[p].desc}</span>`));
    if (high.length) high.forEach(p=>tlog(`  <span class="t-orange">!   DANGEROUS  Port ${p} (${PORT_MAP[p].name}): ${PORT_MAP[p].desc}</span>`));
    if (!crit.length && !high.length) tlog(`  <span class="t-green">✓  No critical or high-risk services detected.</span>`);

    tlog(` `,'t-gray');
    tlog(`<span class="t-gray">──────────────────────────────────────────</span>`);
    tlog(`<span class="t-purple">Scan finished.</span> <span class="t-gray">Open: <span class="t-green">${openCount}</span>  Closed: <span class="t-red">${closedCnt}</span>  Filtered: <span class="t-yellow">${filtCount}</span>  Speed: <span class="t-white">${speed.toLocaleString()} ports/s</span></span>`);
    tlog(` `,'t-gray');
    tlog(`<span class="t-cyan">Equivalent command:</span>`);
    tlog(`<span class="t-gray">  $ rustscan -a ${target} -r ${ps}-${pe} --ulimit ${threads} -- -sV</span>`);

    $('ds-open').textContent    = openCount;
    $('ds-closed').textContent  = closedCnt.toLocaleString();
    $('ds-filtered').textContent= filtCount;
    $('ds-time').textContent    = elapsed+'s';
    $('ds-speed').textContent   = speed.toLocaleString()+'/s';
    show($('d-stats'));

    // Save to history
    const session = DB.getSession();
    const hist    = DB.getHistory();
    hist.unshift({
      id:       Date.now(),
      user:     session ? session.username : 'unknown',
      target,
      range:    `${ps}-${pe}`,
      type:     stypeLabel,
      threads,
      openCount,
      closedCnt,
      filtCount,
      elapsed,
      speed,
      openPorts: sortedOpen,
      timestamp: new Date().toISOString(),
    });
    DB.saveHistory(hist.slice(0,50)); // keep last 50

    scanning = false;
    btn.disabled = false; btn.textContent = '▶ SCAN';
  }, 3400);
}

// ══════════════════════════════════════════════
//  HISTORY
// ══════════════════════════════════════════════
function renderHistory() {
  const list = $('historyList');
  const hist = DB.getHistory();
  const session = DB.getSession();

  if (!hist.length) {
    list.innerHTML = '<p class="empty-msg">No scans yet. Run a scan to see history.</p>';
    return;
  }

  // Show only this user's history
  const mine = hist.filter(h => h.user === (session ? session.username : ''));

  if (!mine.length) {
    list.innerHTML = '<p class="empty-msg">No scans yet for your account.</p>';
    return;
  }

  list.innerHTML = mine.map(h => {
    const date = new Date(h.timestamp).toLocaleString();
    const portList = h.openPorts.length
      ? h.openPorts.map(p => {
          const info = PORT_MAP[p];
          return `<span title="${info ? info.desc : ''}">${p}${info?' ('+info.name+')':''}</span>`;
        }).join('  ')
      : '<span style="color:#484f58">none</span>';

    return `
    <div class="history-card">
      <div class="hcard-header">
        <span class="hcard-target">⬡ ${h.target}</span>
        <span class="hcard-time">${date}</span>
      </div>
      <div class="hcard-meta">
        <span class="hcard-badge badge-open">Open: ${h.openCount}</span>
        <span class="hcard-badge badge-type">${h.type}</span>
        <span class="hcard-badge badge-range">Ports: ${h.range}</span>
        <span class="hcard-badge badge-type">⏱ ${h.elapsed}s</span>
        <span class="hcard-badge badge-range">⚡ ${(h.speed||0).toLocaleString()}/s</span>
      </div>
      <div class="hcard-ports"><b style="color:#8b949e;font-size:11px;letter-spacing:.8px;">OPEN PORTS: </b>${portList}</div>
    </div>`;
  }).join('');
}

$('clearHistoryBtn').addEventListener('click', () => {
  if (!confirm('Clear all scan history?')) return;
  DB.saveHistory([]);
  renderHistory();
});

// ══════════════════════════════════════════════
//  PORT REFERENCE
// ══════════════════════════════════════════════
function renderPortRef(query) {
  const q = (query||'').toLowerCase();
  const tbody = $('portRefBody');
  const riskClass = {low:'risk-low',medium:'risk-medium',high:'risk-high',critical:'risk-critical'};
  const riskLabel = {low:'Safe',medium:'Warning',high:'Dangerous',critical:'Critical'};

  const filtered = PORT_DB.filter(p =>
    !q ||
    String(p.port).includes(q) ||
    p.name.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q) ||
    p.risk.includes(q)
  );

  if (!filtered.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#484f58;padding:24px;">No ports match your search.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td style="color:#39d353;font-weight:700;">${p.port}</td>
      <td style="color:#e6edf3;">${p.name}</td>
      <td style="color:#8b949e;">${p.proto}</td>
      <td><span class="risk-badge ${riskClass[p.risk]}">${riskLabel[p.risk]}</span></td>
      <td style="color:#8b949e;font-size:12px;">${p.desc}</td>
    </tr>
  `).join('');
}

// Port search live filter
document.addEventListener('DOMContentLoaded', () => {
  const ps = $('portSearch');
  if (ps) ps.addEventListener('input', () => renderPortRef(ps.value));
});
