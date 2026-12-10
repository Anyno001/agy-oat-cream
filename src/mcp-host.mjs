#!/usr/bin/env node
// Zero-tool MCP stdio lifecycle host for Antigravity Oat Cream Reader & Chinese i18n.
// - Exposes 0 tools (`tools/list -> []`) so it consumes 0 context tokens.
// - Starts automatically with Antigravity and exits cleanly on close or plugin disable.
// - Injects desktop themes, reading typography, dialogue highlights, and UI localization via CDP.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLUGIN_ROOT = path.resolve(__dirname, '..');

const PLUGIN_VERSION = '1.1.0';
const BRIDGE_NAME = '__agOatCreamBridge';
const PAPERBOOK_BG_URL = 'https://youshop.mutoyo.top/autoupload/mbc8m/20261129/ncIe/1086X1930/retouch_2026112918593093.jpg';
const SUPPORTED_VERSIONS = new Set([
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
]);

const DATA_DIR = path.join(PLUGIN_ROOT, 'data');
const PREFS_FILE = path.join(DATA_DIR, 'prefs.json');
const IMAGES_FILE = path.join(DATA_DIR, 'images.json');
const RUNTIME_FILE = path.join(__dirname, 'dom-runtime.js');
const I18N_CORE_FILE = path.join(__dirname, 'i18n-core.js');
const ZH_LOCALE_FILE = path.join(PLUGIN_ROOT, 'locales', 'zh-CN.json');

const DEFAULT_PREFS = {
  enabled: true,
  zhEnabled: true,
  theme: 'sage',              // 'sage' | 'night' | 'utopia' | 'paperbook' | 'parchment' | 'tavern'
  composerStyle: 'matte',     // 'matte' | 'stationery'
  dialogueHighlight: 'theme', // 'off' | 'theme' | 'cinnabar'
  paragraphIndent: false,
  fontSize: 13.5,
  fontWeight: 400,
  lineHeight: 1.78,
  paragraphGap: 0.75,
  fontEn: '',                 // 本机英文字体家族名（空为默认）
  fontZh: '',                 // 本机中文字体家族名（空为默认）
  customBgPath: '',           // 本地壁纸路径
  customHeaderPath: '',       // 本地顶栏图路径
  veilOpacity: 0.12,          // 壁纸薄纱浓度 0 ~ 0.85
  sidebarOpacity: 0.74,       // 左侧栏半透浓度 0 ~ 0.96
  rightSidebarOpacity: 0.74,  // 右侧栏半透浓度 0 ~ 0.96
  paperGrain: true,
  showFab: true,
  fabTop: 120,
  veilLevel: 'clear',         // 兼容旧档位
};

const IS_WIN = process.platform === 'win32';
const IS_MAC = process.platform === 'darwin';
const APP_DATA = IS_MAC
  ? path.join(os.homedir(), 'Library', 'Application Support')
  : IS_WIN
  ? process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming')
  : process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
const PORT_FILE = path.join(APP_DATA, 'Antigravity', 'DevToolsActivePort');

const ONCE_MODE = process.argv.includes('--once');

let shuttingDown = false;
let pollTimer = null;
const sessions = new Map(); // pageId -> CdpSession
const sessionMtimes = new Map(); // pageId -> last injected dom-runtime.js mtimeMs

function getRuntimeMtime() {
  try {
    return fs.statSync(RUNTIME_FILE).mtimeMs || 0;
  } catch {
    return 0;
  }
}

// ---- Local Persistence ----
function ensureDataDir() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch {}
}

function loadPrefs() {
  try {
    const raw = fs.readFileSync(PREFS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFS, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(next) {
  ensureDataDir();
  const merged = { ...DEFAULT_PREFS, ...(next && typeof next === 'object' ? next : {}) };
  try {
    fs.writeFileSync(PREFS_FILE, JSON.stringify(merged, null, 2), 'utf8');
  } catch {}
  return merged;
}

function loadImages() {
  try {
    const raw = fs.readFileSync(IMAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      customBg: typeof parsed?.customBg === 'string' ? parsed.customBg : '',
      customHeader: typeof parsed?.customHeader === 'string' ? parsed.customHeader : '',
      paperbookBg: typeof parsed?.paperbookBg === 'string' ? parsed.paperbookBg : '',
    };
  } catch {
    return { customBg: '', customHeader: '', paperbookBg: '' };
  }
}

function saveImages(patch) {
  ensureDataDir();
  const cur = loadImages();
  const next = { ...cur, ...patch };
  try {
    fs.writeFileSync(IMAGES_FILE, JSON.stringify(next), 'utf8');
  } catch {}
  return next;
}

const IMAGE_EXT_MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.bmp': 'image/bmp',
  '.avif': 'image/avif',
};

const pathImageCache = new Map(); // absPath -> { mtimeMs, size, dataUrl }

function cleanLocalPath(rawPath) {
  let s = String(rawPath || '').trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function readLocalImageDataUrl(rawPath) {
  const cleaned = cleanLocalPath(rawPath);
  if (!cleaned) return { ok: true, dataUrl: '', resolvedPath: '' };
  try {
    const resolved = path.resolve(cleaned);
    if (!fs.existsSync(resolved)) {
      return { ok: false, error: `找不到文件：${resolved}` };
    }
    const stat = fs.statSync(resolved);
    if (!stat.isFile()) {
      return { ok: false, error: `目标不是图片文件：${resolved}` };
    }
    if (stat.size <= 0 || stat.size > 24 * 1024 * 1024) {
      return { ok: false, error: '图片文件为空或超过 24MB 限制' };
    }
    const ext = path.extname(resolved).toLowerCase();
    const mime = IMAGE_EXT_MIME[ext];
    if (!mime) {
      return { ok: false, error: `不支持的图片格式：${ext || '未知'}` };
    }
    const cached = pathImageCache.get(resolved);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
      return { ok: true, dataUrl: cached.dataUrl, resolvedPath: resolved };
    }
    const buf = fs.readFileSync(resolved);
    const dataUrl = `data:${mime};base64,${buf.toString('base64')}`;
    pathImageCache.set(resolved, { mtimeMs: stat.mtimeMs, size: stat.size, dataUrl });
    if (pathImageCache.size > 16) {
      const oldestKey = pathImageCache.keys().next().value;
      if (oldestKey) pathImageCache.delete(oldestKey);
    }
    return { ok: true, dataUrl, resolvedPath: resolved };
  } catch (err) {
    return { ok: false, error: err?.message || '读取本地图片失败' };
  }
}

function resolveEffectiveImages(prefs) {
  const stored = loadImages();
  const out = { ...stored };
  if (prefs?.customBgPath) {
    const r = readLocalImageDataUrl(prefs.customBgPath);
    if (r.ok && r.dataUrl) out.customBg = r.dataUrl;
  }
  if (prefs?.customHeaderPath) {
    const r = readLocalImageDataUrl(prefs.customHeaderPath);
    if (r.ok && r.dataUrl) out.customHeader = r.dataUrl;
  }
  return out;
}

let cachedSystemFonts = { zh: [], en: [], loaded: false };

async function scanSystemFonts(force = false) {
  if (cachedSystemFonts.loaded && !force) return cachedSystemFonts;
  if (IS_WIN) {
    try {
      const psScript = [
        '[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)',
        'Add-Type -AssemblyName PresentationCore',
        '$zh = New-Object System.Collections.Generic.List[object]',
        '$en = New-Object System.Collections.Generic.List[object]',
        '$seen = New-Object System.Collections.Generic.HashSet[string] ([System.StringComparer]::OrdinalIgnoreCase)',
        '$skipEn = "Arabic|Hebrew|Armenian|Georgian|Lao|Lisu|Devanagari|Bengali|Tamil|Telugu|Kannada|Malayalam|Myanmar|Sinhala|Thai|Tibetan|Ethiopic|Khmer|Oriya|Gujarati|Gurmukhi|Symbols|Wingdings|Webdings|Marlett|HoloLens|Segoe MDL2|Segoe Fluent"',
        '$zhRegex = "[\\u4e00-\\u9fff]|SC\\b|CN\\b|TC\\b|HK\\b|CJK|YaHei|SimSun|SimHei|KaiTi|FangSong|DengXian|PingFang|Source Han|Noto Sans SC|Noto Serif SC|LXGW|ChillRound|Maru SC|Alimama|Tsanger|MaShanZheng|FangZheng|YouYuan|STSong|STKaiti|STXihei|STFangsong|STZhongsong|HanYi|HY[A-Z]|FZ[A-Z]|HuaWen|XingKai|LiSu|Microsoft JhengHei|PMingLiU|MingLiU"',
        '$enLang = [System.Windows.Markup.XmlLanguage]::GetLanguage("en-us")',
        '$zhCnLang = [System.Windows.Markup.XmlLanguage]::GetLanguage("zh-cn")',
        '$zhTwLang = [System.Windows.Markup.XmlLanguage]::GetLanguage("zh-tw")',
        '$all = New-Object System.Collections.Generic.List[object]',
        'foreach ($ff in [System.Windows.Media.Fonts]::SystemFontFamilies) {',
        '  $nameEn = $null; $nameZh = $null',
        '  [void]$ff.FamilyNames.TryGetValue($enLang, [ref]$nameEn)',
        '  [void]$ff.FamilyNames.TryGetValue($zhCnLang, [ref]$nameZh)',
        '  if (-not $nameZh) { [void]$ff.FamilyNames.TryGetValue($zhTwLang, [ref]$nameZh) }',
        '  $src = $ff.Source',
        '  $primary = if ($nameEn) { $nameEn } elseif ($src) { $src } else { $nameZh }',
        '  if (-not $primary) { continue }',
        '  $aliases = New-Object System.Collections.Generic.List[string]',
        '  foreach ($cand in @($nameEn, $nameZh, $src)) { if ($cand -and -not $aliases.Contains($cand)) { $aliases.Add($cand) } }',
        '  foreach ($v in $ff.FamilyNames.Values) { if ($v -and -not $aliases.Contains($v)) { $aliases.Add($v) } }',
        '  $all.Add(@{ primary = $primary; nameEn = $nameEn; nameZh = $nameZh; aliases = $aliases; hasBoth = ($nameEn -and $nameZh) })',
        '}',
        '$ordered = $all | Sort-Object -Property @{ Expression = { if ($_.hasBoth) { 0 } else { 1 } } }, @{ Expression = { $_.primary } }',
        'foreach ($item in $ordered) {',
        '  $primary = $item.primary; $nameEn = $item.nameEn; $nameZh = $item.nameZh; $aliases = $item.aliases',
        '  $dedupKey = if ($nameZh) { $nameZh } else { $primary }',
        '  if (-not $seen.Add($primary)) { continue }',
        '  if ($nameZh -and (-not $nameEn) -and $seen.Contains($nameZh)) { continue }',
        '  if ($nameZh) { [void]$seen.Add($nameZh) }',
        '  $disp = if ($nameZh -and $nameEn -and ($nameZh -ne $nameEn)) { "$nameZh ($nameEn)" } elseif ($nameZh) { $nameZh } else { $primary }',
        '  $isZh = ($nameZh -and ($nameZh -match "[\\u4e00-\\u9fff]")) -or ($primary -match $zhRegex) -or ($disp -match "[\\u4e00-\\u9fff]")',
        '  if ($isZh) {',
        '    $zh.Add(@{ family = $primary; aliases = $aliases; label = $disp })',
        '  } elseif ($primary -notmatch $skipEn) {',
        '    $en.Add(@{ family = $primary; aliases = $aliases; label = $disp })',
        '  }',
        '}',
        '@{ zh = $zh; en = $en } | ConvertTo-Json -Compress -Depth 5',
      ].join('; ');
      const { stdout } = await execFileAsync(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', psScript],
        { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, timeout: 15000, windowsHide: true }
      );
      const parsed = JSON.parse(String(stdout || '').trim() || '{}');
      const zh = Array.isArray(parsed.zh) ? parsed.zh : [];
      const en = Array.isArray(parsed.en) ? parsed.en : [];
      zh.sort((a, b) => String(a.label || '').localeCompare(String(b.label || ''), 'zh-CN'));
      en.sort((a, b) => String(a.label || '').localeCompare(String(b.label || ''), 'en'));
      cachedSystemFonts = { zh, en, loaded: true };
      return cachedSystemFonts;
    } catch (err) {
      console.error('[agy-oat-cream] scanSystemFonts error:', err?.message || err);
    }
  }
  cachedSystemFonts = {
    zh: [
      { family: 'Microsoft YaHei', aliases: ['Microsoft YaHei', '微软雅黑'], label: '微软雅黑 (Microsoft YaHei)' },
      { family: 'PingFang SC', aliases: ['PingFang SC', '苹方'], label: '苹方 (PingFang SC)' },
      { family: 'KaiTi', aliases: ['KaiTi', '楷体'], label: '楷体 (KaiTi)' },
      { family: 'SimSun', aliases: ['SimSun', '宋体'], label: '宋体 (SimSun)' },
    ],
    en: [
      { family: 'Segoe UI', aliases: ['Segoe UI'], label: 'Segoe UI' },
      { family: 'Inter', aliases: ['Inter'], label: 'Inter' },
      { family: 'Georgia', aliases: ['Georgia'], label: 'Georgia' },
      { family: 'Consolas', aliases: ['Consolas'], label: 'Consolas' },
    ],
    loaded: true,
  };
  return cachedSystemFonts;
}

let paperbookFetchStarted = false;
async function ensurePaperbookBgCached() {
  if (paperbookFetchStarted) return;
  const cur = loadImages();
  if (cur.paperbookBg && cur.paperbookBg.startsWith('data:image/')) return;
  paperbookFetchStarted = true;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(PAPERBOOK_BG_URL, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return;
    const ct = res.headers.get('content-type') || 'image/jpeg';
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 1024 || buf.length > 8 * 1024 * 1024) return;
    const dataUrl = `data:${ct.split(';')[0]};base64,${buf.toString('base64')}`;
    saveImages({ paperbookBg: dataUrl });
    const curPrefs = loadPrefs();
    await broadcastState(curPrefs, resolveEffectiveImages(curPrefs));
  } catch {
    paperbookFetchStarted = false;
  }
}

// ---- MCP Stdio JSON-RPC (strict stdout only) ----
function writeMessage(obj) {
  try {
    process.stdout.write(JSON.stringify(obj) + '\n');
  } catch {}
}

function handleJsonRpc(msg) {
  if (!msg || typeof msg !== 'object') return;
  if (!Object.prototype.hasOwnProperty.call(msg, 'id') || msg.id === undefined) return;
  const id = msg.id;
  const method = String(msg.method || '');

  if (method === 'initialize') {
    const reqVer = String(msg.params?.protocolVersion || '').trim();
    const protocolVersion = SUPPORTED_VERSIONS.has(reqVer) ? reqVer : '2025-03-26';
    writeMessage({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'agy-oat-cream-host', version: PLUGIN_VERSION },
      },
    });
    return;
  }

  if (method === 'ping') {
    writeMessage({ jsonrpc: '2.0', id, result: {} });
    return;
  }

  if (method === 'tools/list') {
    writeMessage({ jsonrpc: '2.0', id, result: { tools: [] } });
    return;
  }

  if (method === 'resources/list') {
    writeMessage({ jsonrpc: '2.0', id, result: { resources: [] } });
    return;
  }

  if (method === 'resources/templates/list') {
    writeMessage({ jsonrpc: '2.0', id, result: { resourceTemplates: [] } });
    return;
  }

  if (method === 'prompts/list') {
    writeMessage({ jsonrpc: '2.0', id, result: { prompts: [] } });
    return;
  }

  writeMessage({
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  });
}

if (!ONCE_MODE) {
  let stdinBuf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    stdinBuf += chunk;
    let nl;
    while ((nl = stdinBuf.indexOf('\n')) !== -1) {
      const line = stdinBuf.slice(0, nl).trim();
      stdinBuf = stdinBuf.slice(nl + 1);
      if (!line) continue;
      try {
        handleJsonRpc(JSON.parse(line));
      } catch {}
    }
  });
}

// ---- CDP Injector ----
function readPort() {
  try {
    const raw = fs.readFileSync(PORT_FILE, 'utf8').trim();
    const firstLine = raw.split(/\r?\n/)[0]?.trim();
    const port = Number(firstLine);
    return Number.isInteger(port) && port > 0 ? port : null;
  } catch {
    return null;
  }
}

async function listPages(port) {
  const res = await fetch(`http://127.0.0.1:${port}/json/list`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const items = await res.json();
  return items.filter(
    (p) =>
      p.type === 'page' &&
      p.webSocketDebuggerUrl &&
      !String(p.url || '').startsWith('devtools://') &&
      !String(p.url || '').startsWith('data:')
  );
}

class CdpSession {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Set();
    ws.addEventListener('message', (ev) => {
      let msg;
      try {
        msg = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || 'CDP error'));
        else resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners) fn(msg);
      }
    });
    ws.addEventListener('close', () => {
      for (const { reject } of this.pending.values()) reject(new Error('CDP closed'));
      this.pending.clear();
    });
  }

  static connect(wsUrl) {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl);
      const timer = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('CDP connect timeout'));
      }, 6000);
      ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve(new CdpSession(ws));
      });
      ws.addEventListener('error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (this.ws.readyState !== WebSocket.OPEN) {
        reject(new Error('WebSocket not open'));
        return;
      }
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: false,
    });
    if (res?.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'Evaluation failed');
    }
    return res?.result?.value;
  }

  onEvent(fn) {
    this.listeners.add(fn);
  }

  close() {
    try { this.ws.close(); } catch {}
  }
}

let cachedZhBundle = null;
function loadZhBundle() {
  if (cachedZhBundle) return cachedZhBundle;
  try {
    cachedZhBundle = JSON.parse(fs.readFileSync(ZH_LOCALE_FILE, 'utf8'));
  } catch {
    cachedZhBundle = null;
  }
  return cachedZhBundle;
}

function buildInjectExpr(prefs, images, fonts) {
  const i18nSource = fs.readFileSync(I18N_CORE_FILE, 'utf8');
  const runtimeSource = fs.readFileSync(RUNTIME_FILE, 'utf8');
  const zhBundle = loadZhBundle();
  return `(() => {
    const hasApp = Boolean(document.querySelector('[data-testid="conversation-view"], [data-testid="agent-input-box"], [data-testid="agent-response"], [data-testid="home-greeting"], [data-testid="sidebar"]'));
    if (!hasApp) return { status: 'skipped' };
    if (!window.__agCsI18nCore) {
      ${i18nSource}
    }
    window.__agOatZhBundle = ${JSON.stringify(zhBundle)};
    window.__agOatInitialState = ${JSON.stringify({ prefs, images, fonts, version: PLUGIN_VERSION })};
    ${runtimeSource}
    return { status: 'injected' };
  })()`;
}

async function broadcastState(prefs, images, extra = {}) {
  const payload = { prefs, images, ...extra };
  const expr = `window.__agOatCreamApplyState && window.__agOatCreamApplyState(${JSON.stringify(payload)})`;
  for (const [pageId, sess] of sessions.entries()) {
    try {
      await sess.evaluate(expr);
    } catch {
      sess.close();
      sessions.delete(pageId);
    }
  }
}

async function attachPage(page) {
  if (shuttingDown) return false;
  const fonts = await scanSystemFonts(false);
  const curMtime = getRuntimeMtime();
  if (sessions.has(page.id)) {
    const existing = sessions.get(page.id);
    try {
      const alive = await existing.evaluate("Boolean(window.__agOatCreamInstalled && document.getElementById('agy-cream-switcher-host'))");
      if (alive && sessionMtimes.get(page.id) === curMtime) return true;
      const curPrefs = loadPrefs();
      await existing.evaluate(buildInjectExpr(curPrefs, resolveEffectiveImages(curPrefs), fonts));
      sessionMtimes.set(page.id, curMtime);
      return true;
    } catch {
      existing.close();
      sessions.delete(page.id);
      sessionMtimes.delete(page.id);
    }
  }
  const sess = await CdpSession.connect(page.webSocketDebuggerUrl);
  try {
    await sess.send('Runtime.enable');
    await sess.send('Runtime.addBinding', { name: BRIDGE_NAME });
    const initPrefs = loadPrefs();
    const res = await sess.evaluate(buildInjectExpr(initPrefs, resolveEffectiveImages(initPrefs), fonts));
    if (res?.status !== 'injected') {
      sess.close();
      return false;
    }
    sessions.set(page.id, sess);
    sessionMtimes.set(page.id, curMtime);

    sess.onEvent(async (msg) => {
      if (msg.method !== 'Runtime.bindingCalled' || msg.params?.name !== BRIDGE_NAME) return;
      try {
        const req = JSON.parse(msg.params.payload || '{}');
        if (req.action === 'savePrefs' && req.payload) {
          const saved = savePrefs(req.payload);
          await broadcastState(saved, resolveEffectiveImages(saved));
        } else if (req.action === 'saveImage' && req.key && typeof req.dataUrl === 'string') {
          if (['customBg', 'customHeader', 'paperbookBg'].includes(req.key)) {
            const pathField = req.key === 'customBg' ? 'customBgPath' : (req.key === 'customHeader' ? 'customHeaderPath' : '');
            const curPrefs = pathField ? savePrefs({ ...loadPrefs(), [pathField]: '' }) : loadPrefs();
            saveImages({ [req.key]: req.dataUrl });
            await broadcastState(curPrefs, resolveEffectiveImages(curPrefs));
          }
        } else if (req.action === 'setLocalImagePath' && req.key) {
          if (['customBg', 'customHeader'].includes(req.key)) {
            const pathField = req.key === 'customBg' ? 'customBgPath' : 'customHeaderPath';
            const cleaned = cleanLocalPath(req.filePath);
            if (!cleaned) {
              const curPrefs = savePrefs({ ...loadPrefs(), [pathField]: '' });
              saveImages({ [req.key]: '' });
              await broadcastState(curPrefs, resolveEffectiveImages(curPrefs), { notice: '已清除壁纸路径' });
              return;
            }
            const loaded = readLocalImageDataUrl(cleaned);
            if (!loaded.ok) {
              const curPrefs = loadPrefs();
              await broadcastState(curPrefs, resolveEffectiveImages(curPrefs), { notice: loaded.error || '读取路径失败' });
              return;
            }
            const curPrefs = savePrefs({ ...loadPrefs(), [pathField]: loaded.resolvedPath });
            saveImages({ [req.key]: '' });
            await broadcastState(curPrefs, resolveEffectiveImages(curPrefs), { notice: `已加载本地图片：${path.basename(loaded.resolvedPath)}` });
          }
        } else if (req.action === 'clearImage' && req.key) {
          if (['customBg', 'customHeader'].includes(req.key)) {
            const pathField = req.key === 'customBg' ? 'customBgPath' : 'customHeaderPath';
            const curPrefs = savePrefs({ ...loadPrefs(), [pathField]: '' });
            saveImages({ [req.key]: '' });
            await broadcastState(curPrefs, resolveEffectiveImages(curPrefs));
          }
        } else if (req.action === 'refreshFonts') {
          const freshFonts = await scanSystemFonts(true);
          const curPrefs = loadPrefs();
          await broadcastState(curPrefs, resolveEffectiveImages(curPrefs), {
            fonts: freshFonts,
            notice: `已读取本机字体：中文 ${freshFonts.zh.length} 款，英文 ${freshFonts.en.length} 款`,
          });
        }
      } catch (err) {
        console.error('[agy-oat-cream] bridge error:', err.message);
      }
    });

    sess.ws.addEventListener('close', () => {
      sessions.delete(page.id);
      sessionMtimes.delete(page.id);
    });
    return true;
  } catch (err) {
    sess.close();
    throw err;
  }
}

let scanInFlight = false;
async function scanAndAttach() {
  if (shuttingDown || scanInFlight) return 0;
  scanInFlight = true;
  let injectedCount = 0;
  try {
    const port = readPort();
    if (!port) return 0;
    let pages = [];
    try {
      pages = await listPages(port);
    } catch {
      return 0;
    }
    for (const p of pages) {
      if (shuttingDown) break;
      try {
        const ok = await attachPage(p);
        if (ok) injectedCount += 1;
      } catch {}
    }
  } finally {
    scanInFlight = false;
  }
  return injectedCount;
}

async function shutdown(cleanupDom) {
  if (shuttingDown) return;
  shuttingDown = true;
  const forceExit = setTimeout(() => process.exit(0), 1800);
  forceExit.unref?.();
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
  if (cleanupDom) {
    const cleanupJobs = [];
    for (const sess of sessions.values()) {
      cleanupJobs.push(
        sess.evaluate('window.__agOatCreamCleanup && window.__agOatCreamCleanup()').catch(() => {})
      );
    }
    try {
      await Promise.race([
        Promise.allSettled(cleanupJobs),
        new Promise((r) => setTimeout(r, 1500)),
      ]);
    } catch {}
  }
  for (const sess of sessions.values()) sess.close();
  sessions.clear();
  process.exit(0);
}

if (ONCE_MODE) {
  await ensurePaperbookBgCached().catch(() => {});
  const count = await scanAndAttach();
  console.log(`[agy-oat-cream] --once injected into ${count} page(s).`);
  for (const sess of sessions.values()) sess.close();
  process.exit(0);
} else {
  process.stdin.on('end', () => shutdown(true));
  process.stdin.on('close', () => shutdown(true));
  process.on('SIGINT', () => shutdown(true));
  process.on('SIGTERM', () => shutdown(true));

  ensurePaperbookBgCached().catch(() => {});
  scanAndAttach().catch(() => {});
  pollTimer = setInterval(() => {
    scanAndAttach().catch(() => {});
  }, 3000);
}
