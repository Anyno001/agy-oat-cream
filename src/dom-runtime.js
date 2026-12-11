(function () {
  'use strict';

  // Idempotent cleanup if re-injected
  if (typeof window.__agOatCreamCleanup === 'function') {
    try { window.__agOatCreamCleanup(); } catch {}
  }

  const BRIDGE_NAME = '__agOatCreamBridge';
  const STYLE_ID = 'agy-oat-cream-style';
  const BG_LAYER_ID = 'agy-oat-cream-bg-layer';
  const UI_HOST_ID = 'agy-cream-switcher-host';
  const PAPERBOOK_BG_URL = 'https://youshop.mutoyo.top/autoupload/mbc8m/20261129/ncIe/1086X1930/retouch_2026112918593093.jpg';

  const UTOPIA_LACE_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='9' viewBox='0 0 36 9'%3E%3Cpath d='M0 0 Q9 8.5 18 0 Q27 8.5 36 0' fill='none' stroke='%2384A9DC' stroke-opacity='0.34' stroke-width='1.1'/%3E%3Ccircle cx='9' cy='4.2' r='1.1' fill='%23E7B8C8' fill-opacity='0.55'/%3E%3Ccircle cx='27' cy='4.2' r='1.1' fill='%23A8C3EC' fill-opacity='0.55'/%3E%3C/svg%3E\")";
  const RACCOON_LACE_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='11' viewBox='0 0 44 11'%3E%3Cpath d='M0 0 Q11 9.5 22 0 Q33 9.5 44 0' fill='none' stroke='%232D3138' stroke-opacity='0.24' stroke-width='1.1'/%3E%3Ccircle cx='11' cy='5.6' r='1.15' fill='%232D3138' fill-opacity='0.38'/%3E%3Ccircle cx='9.3' cy='3.6' r='0.55' fill='%232D3138' fill-opacity='0.38'/%3E%3Ccircle cx='11' cy='3.1' r='0.55' fill='%232D3138' fill-opacity='0.38'/%3E%3Ccircle cx='12.7' cy='3.6' r='0.55' fill='%232D3138' fill-opacity='0.38'/%3E%3Ccircle cx='33' cy='4.4' r='1.05' fill='%237B5EA7' fill-opacity='0.52'/%3E%3Ccircle cx='31.6' cy='5.6' r='0.85' fill='%237B5EA7' fill-opacity='0.44'/%3E%3Ccircle cx='34.4' cy='5.6' r='0.85' fill='%237B5EA7' fill-opacity='0.44'/%3E%3C/svg%3E\")";
  const PARCHMENT_FILIGREE_SVG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='8' viewBox='0 0 48 8'%3E%3Cpath d='M0 4 H18 M30 4 H48' stroke='%23B89B4C' stroke-opacity='0.34' stroke-width='0.9'/%3E%3Cpath d='M24 1.3 L27.3 4 L24 6.7 L20.7 4 Z' fill='none' stroke='%23B89B4C' stroke-opacity='0.48' stroke-width='0.9'/%3E%3Ccircle cx='24' cy='4' r='0.95' fill='%23A84232' fill-opacity='0.58'/%3E%3C/svg%3E\")";

  // =========================================================
  // 六套无棕色 / 无描边桌面端阅读主题色板
  // =========================================================
  const THEMES = {
    sage: {
      id: 'sage',
      name: '燕麦鼠尾草',
      iconType: 'leaf',
      mode: 'light',
      swatch: '#FAF6EE',
      dot: '#768D71',
      canvas: '#FAF6EE',
      canvasRgb: '250, 246, 238',
      sidebar: '#F3EFE4',
      popover: '#FDFBF6',
      preBg: '#F1ECE0',
      oat: '#EEE8D9',
      oatDeep: '#E5DEC9',
      inputMatte: 'rgba(232, 226, 210, 0.62)',
      inputMatteFocus: 'rgba(232, 226, 210, 0.86)',
      codeBg: 'rgba(118, 141, 113, 0.11)',
      text: '#353835',
      strong: '#232623',
      textSub: '#788078',
      textMuted: '#9EA69D',
      accent: '#768D71',
      accentText: '#FFFFFF',
      accentSoft: 'rgba(118, 141, 113, 0.16)',
      sidebarSec: 'rgba(118, 141, 113, 0.11)',
      sidebarMuted: 'rgba(118, 141, 113, 0.055)',
      hairline: 'rgba(118, 141, 113, 0.14)',
      hairlineStrong: 'rgba(118, 141, 113, 0.28)',
      scrim: 'rgba(35, 38, 35, 0.22)',
      grainOpacity: '0.022',
      panelBg: 'rgba(253, 251, 246, 0.96)',
      panelShadow: '0 10px 30px rgba(45, 56, 44, 0.12)',
      dialogue: '#A64632',
      dialogueQuote: 'rgba(166, 70, 50, 0.62)',
      dialogueAlt: '#735382',
      dialogueAltQuote: 'rgba(115, 83, 130, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: ''
    },
    night: {
      id: 'night',
      name: '雾夜冷灰',
      iconType: 'moon',
      mode: 'dark',
      swatch: '#16181C',
      dot: '#88A3B0',
      canvas: '#16181C',
      canvasRgb: '22, 24, 28',
      sidebar: '#121418',
      popover: '#1E2126',
      preBg: '#1B1E23',
      oat: '#21252B',
      oatDeep: '#2A2F37',
      inputMatte: 'rgba(36, 40, 48, 0.80)',
      inputMatteFocus: 'rgba(43, 48, 57, 0.94)',
      codeBg: 'rgba(216, 224, 236, 0.085)',
      text: '#D8DEE8',
      strong: '#ECF0F6',
      textSub: '#8E97A6',
      textMuted: '#667080',
      accent: '#88A3B0',
      accentText: '#121519',
      accentSoft: 'rgba(136, 163, 176, 0.18)',
      sidebarSec: 'rgba(216, 224, 236, 0.08)',
      sidebarMuted: 'rgba(216, 224, 236, 0.045)',
      hairline: 'rgba(216, 224, 236, 0.09)',
      hairlineStrong: 'rgba(216, 224, 236, 0.20)',
      scrim: 'rgba(6, 8, 12, 0.52)',
      grainOpacity: '0.024',
      panelBg: 'rgba(28, 31, 37, 0.96)',
      panelShadow: '0 12px 32px rgba(0, 0, 0, 0.44)',
      dialogue: '#E5BA90',
      dialogueQuote: 'rgba(229, 186, 144, 0.60)',
      dialogueAlt: '#C6A8DE',
      dialogueAltQuote: 'rgba(198, 168, 222, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: ''
    },
    utopia: {
      id: 'utopia',
      name: '少女乌托邦',
      iconType: 'sparkle',
      mode: 'light',
      swatch: '#F6F7FC',
      dot: '#84A9DC',
      canvas: '#FAF9F6',
      canvasRgb: '250, 249, 246',
      sidebar: '#F3F5FB',
      popover: '#FFFDFB',
      preBg: '#F1F4FA',
      oat: '#EDF2FA',
      oatDeep: '#E2EBF8',
      inputMatte: 'rgba(241, 245, 252, 0.80)',
      inputMatteFocus: 'rgba(246, 249, 255, 0.94)',
      codeBg: 'rgba(132, 169, 220, 0.13)',
      text: '#3C4354',
      strong: '#2A3142',
      textSub: '#7F8AA1',
      textMuted: '#A7B0C2',
      accent: '#7FA5DB',
      accentText: '#FFFFFF',
      accentSoft: 'rgba(127, 165, 219, 0.18)',
      sidebarSec: 'rgba(127, 165, 219, 0.12)',
      sidebarMuted: 'rgba(127, 165, 219, 0.065)',
      hairline: 'rgba(127, 165, 219, 0.18)',
      hairlineStrong: 'rgba(127, 165, 219, 0.30)',
      scrim: 'rgba(54, 62, 82, 0.22)',
      grainOpacity: '0.016',
      panelBg: 'rgba(255, 253, 251, 0.96)',
      panelShadow: '0 10px 28px rgba(96, 120, 162, 0.14)',
      dialogue: '#B25B78',
      dialogueQuote: 'rgba(178, 91, 120, 0.60)',
      dialogueAlt: '#6B659E',
      dialogueAltQuote: 'rgba(107, 101, 158, 0.58)',
      stripes: true,
      lace: true,
      trpgDecor: ''
    },
    paperbook: {
      id: 'paperbook',
      name: '纸书黄页',
      iconType: 'book',
      mode: 'light',
      swatch: '#EFE6D5',
      dot: '#275292',
      canvas: '#EFE6D5',
      canvasRgb: '239, 230, 213',
      sidebar: '#E8DEC8',
      popover: '#F6EFE0',
      preBg: 'rgba(44, 48, 56, 0.055)',
      oat: '#E7DEC9',
      oatDeep: '#DDD2BA',
      inputMatte: 'rgba(239, 228, 204, 0.74)',
      inputMatteFocus: 'rgba(248, 241, 226, 0.92)',
      codeBg: 'rgba(39, 82, 146, 0.09)',
      text: '#26282B',
      strong: '#16181A',
      textSub: '#686D75',
      textMuted: '#8D929A',
      accent: '#275292',
      accentText: '#FAF5EB',
      accentSoft: 'rgba(39, 82, 146, 0.12)',
      sidebarSec: 'rgba(39, 82, 146, 0.09)',
      sidebarMuted: 'rgba(39, 82, 146, 0.045)',
      hairline: 'rgba(44, 48, 56, 0.14)',
      hairlineStrong: 'rgba(39, 82, 146, 0.30)',
      scrim: 'rgba(30, 34, 40, 0.24)',
      grainOpacity: '0.022',
      panelBg: 'rgba(246, 239, 224, 0.97)',
      panelShadow: '0 8px 26px rgba(38, 42, 48, 0.14)',
      dialogue: '#275292',
      dialogueQuote: 'rgba(39, 82, 146, 0.62)',
      dialogueAlt: '#736478',
      dialogueAltQuote: 'rgba(115, 100, 120, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: 'paperbook'
    },
    parchment: {
      id: 'parchment',
      name: '暖黄手记',
      iconType: 'd20',
      mode: 'light',
      swatch: '#F5ECD7',
      dot: '#A84232',
      canvas: '#F5ECD7',
      canvasRgb: '245, 236, 215',
      sidebar: '#ECE2CA',
      popover: '#FAF5E8',
      preBg: '#EDE4CE',
      oat: '#E9DEC4',
      oatDeep: '#DFD3B5',
      inputMatte: 'rgba(235, 224, 198, 0.64)',
      inputMatteFocus: 'rgba(242, 232, 208, 0.88)',
      codeBg: 'rgba(168, 66, 50, 0.10)',
      text: '#2E3035',
      strong: '#1D1F24',
      textSub: '#70747D',
      textMuted: '#969AA3',
      accent: '#A84232',
      accentText: '#FDF9F2',
      accentSoft: 'rgba(168, 66, 50, 0.14)',
      sidebarSec: 'rgba(168, 66, 50, 0.10)',
      sidebarMuted: 'rgba(168, 66, 50, 0.055)',
      hairline: 'rgba(168, 66, 50, 0.15)',
      hairlineStrong: 'rgba(168, 66, 50, 0.28)',
      scrim: 'rgba(32, 34, 40, 0.26)',
      grainOpacity: '0.030',
      panelBg: 'rgba(250, 245, 232, 0.96)',
      panelShadow: '0 10px 28px rgba(40, 42, 48, 0.13)',
      dialogue: '#A84232',
      dialogueQuote: 'rgba(168, 66, 50, 0.60)',
      dialogueAlt: '#6E4B7C',
      dialogueAltQuote: 'rgba(110, 75, 124, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: 'parchment'
    },
    tavern: {
      id: 'tavern',
      name: '烛火暗金',
      iconType: 'flame',
      mode: 'dark',
      swatch: '#17181C',
      dot: '#D4A853',
      canvas: '#17181C',
      canvasRgb: '23, 24, 28',
      sidebar: '#121317',
      popover: '#212228',
      preBg: '#1D1E24',
      oat: '#23252C',
      oatDeep: '#2C2F38',
      inputMatte: 'rgba(35, 37, 44, 0.82)',
      inputMatteFocus: 'rgba(44, 47, 56, 0.94)',
      codeBg: 'rgba(212, 168, 83, 0.12)',
      text: '#E6E2D8',
      strong: '#F6F2E8',
      textSub: '#9599A3',
      textMuted: '#6C707A',
      accent: '#D4A853',
      accentText: '#16171B',
      accentSoft: 'rgba(212, 168, 83, 0.18)',
      sidebarSec: 'rgba(212, 168, 83, 0.10)',
      sidebarMuted: 'rgba(212, 168, 83, 0.055)',
      hairline: 'rgba(212, 168, 83, 0.12)',
      hairlineStrong: 'rgba(212, 168, 83, 0.24)',
      scrim: 'rgba(6, 7, 10, 0.58)',
      grainOpacity: '0.026',
      panelBg: 'rgba(31, 33, 39, 0.96)',
      panelShadow: '0 12px 32px rgba(0, 0, 0, 0.48)',
      dialogue: '#E8C074',
      dialogueQuote: 'rgba(232, 192, 116, 0.60)',
      dialogueAlt: '#C9A4DE',
      dialogueAltQuote: 'rgba(201, 164, 222, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: 'tavern'
    },
    raccoon: {
      id: 'raccoon',
      name: '小浣熊',
      iconType: 'raccoon',
      mode: 'light',
      swatch: '#E5E7EC',
      dot: '#7B5EA7',
      canvas: '#F3F4F6',
      canvasRgb: '243, 244, 246',
      sidebar: '#E8EAEE',
      popover: '#FAFAFB',
      preBg: '#E6E8ED',
      oat: '#E1E4EA',
      oatDeep: '#DCE0E6',
      inputMatte: 'rgba(227, 230, 236, 0.72)',
      inputMatteFocus: 'rgba(237, 239, 244, 0.92)',
      codeBg: 'rgba(123, 94, 167, 0.09)',
      text: '#2B2F36',
      strong: '#171A1F',
      textSub: '#6B7280',
      textMuted: '#9CA3AF',
      accent: '#2D3138',
      accentText: '#F8FAFC',
      accentSoft: 'rgba(123, 94, 167, 0.14)',
      sidebarSec: 'rgba(45, 49, 56, 0.065)',
      sidebarMuted: 'rgba(45, 49, 56, 0.035)',
      hairline: 'rgba(45, 49, 56, 0.05)',
      hairlineStrong: 'rgba(123, 94, 167, 0.16)',
      scrim: 'rgba(23, 26, 31, 0.24)',
      grainOpacity: '0.022',
      panelBg: 'rgba(250, 250, 251, 0.96)',
      panelShadow: '0 10px 28px rgba(23, 26, 31, 0.12)',
      dialogue: '#7B5EA7',
      dialogueQuote: 'rgba(123, 94, 167, 0.58)',
      dialogueAlt: '#388777',
      dialogueAltQuote: 'rgba(56, 135, 119, 0.56)',
      stripes: false,
      lace: 'raccoon',
      trpgDecor: ''
    },
    grapefruit: {
      id: 'grapefruit',
      name: '西柚气泡',
      iconType: 'citrus',
      mode: 'light',
      swatch: '#F3FAFD',
      dot: '#F45D3A',
      canvas: '#FAFDFE',
      canvasRgb: '250, 253, 254',
      sidebar: '#F1F7FA',
      popover: '#FCFEFF',
      preBg: '#EDF4F8',
      oat: '#FFF0E6',
      oatDeep: '#FFE2D0',
      inputMatte: 'rgba(235, 245, 250, 0.76)',
      inputMatteFocus: 'rgba(244, 250, 253, 0.94)',
      codeBg: 'rgba(244, 93, 58, 0.09)',
      text: '#2D3439',
      strong: '#1B2226',
      textSub: '#6E7C85',
      textMuted: '#98A6AF',
      accent: '#F45D3A',
      accentText: '#FFFFFF',
      accentSoft: 'rgba(244, 93, 58, 0.14)',
      sidebarSec: 'rgba(37, 143, 179, 0.09)',
      sidebarMuted: 'rgba(37, 143, 179, 0.045)',
      hairline: 'rgba(37, 143, 179, 0.09)',
      hairlineStrong: 'rgba(244, 93, 58, 0.22)',
      scrim: 'rgba(27, 34, 38, 0.22)',
      grainOpacity: '0.016',
      panelBg: 'rgba(252, 254, 255, 0.96)',
      panelShadow: '0 10px 28px rgba(37, 143, 179, 0.12)',
      dialogue: '#EE5A36',
      dialogueQuote: 'rgba(238, 90, 54, 0.58)',
      dialogueAlt: '#258FB3',
      dialogueAltQuote: 'rgba(37, 143, 179, 0.56)',
      stripes: false,
      lace: false,
      trpgDecor: ''
    },
    velvet: {
      id: 'velvet',
      name: '黑丝绒',
      iconType: 'velvet',
      mode: 'dark',
      swatch: '#151319',
      dot: '#C94A6A',
      canvas: '#141218',
      canvasRgb: '20, 18, 24',
      sidebar: '#100E13',
      popover: '#1D1A22',
      preBg: '#19161E',
      oat: '#201C26',
      oatDeep: '#2A2532',
      inputMatte: 'rgba(34, 29, 41, 0.82)',
      inputMatteFocus: 'rgba(44, 38, 52, 0.94)',
      codeBg: 'rgba(201, 74, 106, 0.13)',
      text: '#E4DFEA',
      strong: '#F4F0F8',
      textSub: '#988FA3',
      textMuted: '#6D6478',
      accent: '#C94A6A',
      accentText: '#FFF8FA',
      accentSoft: 'rgba(201, 74, 106, 0.20)',
      sidebarSec: 'rgba(201, 74, 106, 0.11)',
      sidebarMuted: 'rgba(201, 74, 106, 0.055)',
      hairline: 'rgba(228, 223, 234, 0.10)',
      hairlineStrong: 'rgba(201, 74, 106, 0.28)',
      scrim: 'rgba(6, 5, 8, 0.62)',
      grainOpacity: '0.025',
      panelBg: 'rgba(27, 24, 32, 0.96)',
      panelShadow: '0 12px 32px rgba(0, 0, 0, 0.54)',
      dialogue: '#EB7592',
      dialogueQuote: 'rgba(235, 117, 146, 0.60)',
      dialogueAlt: '#B69CE2',
      dialogueAltQuote: 'rgba(182, 156, 226, 0.58)',
      stripes: false,
      lace: false,
      trpgDecor: ''
    }
  };

  const DEFAULT_PREFS = {
    enabled: true,
    zhEnabled: true,
    theme: 'sage',
    composerStyle: 'matte',
    dialogueHighlight: 'theme',
    paragraphIndent: false,
    fontSize: 13.5,
    fontWeight: 400,
    lineHeight: 1.78,
    paragraphGap: 0.75,
    fontEn: '',
    fontZh: '',
    customBgPath: '',
    customHeaderPath: '',
    veilOpacity: 0.12,
    sidebarOpacity: 0.74,
    rightSidebarOpacity: 0.74,
    paperGrain: true,
    showFab: true,
    fabTop: 120,
    veilLevel: 'clear'
  };

  const VEIL_MAP = { clear: 0.12, mid: 0.30, soft: 0.55 };

  function clampNum(v, min, max, fallback) {
    if (typeof v !== 'number' || !Number.isFinite(v)) return fallback;
    return Math.min(max, Math.max(min, v));
  }

  function normalizePrefs(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const merged = { ...DEFAULT_PREFS, ...src };
    if (!THEMES[merged.theme]) merged.theme = 'sage';
    if (!VEIL_MAP[merged.veilLevel]) merged.veilLevel = 'clear';
    if (!['off', 'theme', 'pink', 'cinnabar'].includes(merged.dialogueHighlight)) merged.dialogueHighlight = 'theme';
    if (!['matte', 'stationery'].includes(merged.composerStyle)) merged.composerStyle = 'matte';
    merged.fontSize = clampNum(merged.fontSize, 11, 22, DEFAULT_PREFS.fontSize);
    merged.fontWeight = clampNum(merged.fontWeight, 300, 700, DEFAULT_PREFS.fontWeight);
    merged.lineHeight = clampNum(merged.lineHeight, 1.35, 2.4, DEFAULT_PREFS.lineHeight);
    merged.paragraphGap = clampNum(merged.paragraphGap, 0.3, 1.8, DEFAULT_PREFS.paragraphGap);
    merged.fabTop = clampNum(merged.fabTop, 40, 2000, DEFAULT_PREFS.fabTop);
    merged.fontEn = typeof merged.fontEn === 'string' ? merged.fontEn.trim() : '';
    merged.fontZh = typeof merged.fontZh === 'string' ? merged.fontZh.trim() : '';
    merged.customBgPath = typeof merged.customBgPath === 'string' ? merged.customBgPath.trim() : '';
    merged.customHeaderPath = typeof merged.customHeaderPath === 'string' ? merged.customHeaderPath.trim() : '';
    if (typeof src.veilOpacity === 'number' && Number.isFinite(src.veilOpacity)) {
      merged.veilOpacity = clampNum(src.veilOpacity, 0, 0.85, DEFAULT_PREFS.veilOpacity);
    } else {
      merged.veilOpacity = VEIL_MAP[merged.veilLevel] ?? DEFAULT_PREFS.veilOpacity;
    }
    merged.sidebarOpacity = clampNum(merged.sidebarOpacity, 0, 0.96, DEFAULT_PREFS.sidebarOpacity);
    if (typeof src.rightSidebarOpacity === 'number' && Number.isFinite(src.rightSidebarOpacity)) {
      merged.rightSidebarOpacity = clampNum(src.rightSidebarOpacity, 0, 0.96, DEFAULT_PREFS.rightSidebarOpacity);
    } else {
      merged.rightSidebarOpacity = merged.sidebarOpacity;
    }
    return merged;
  }

  function quoteFontFamily(name) {
    const safe = String(name || '').replace(/["';{}\r\n]/g, '').trim();
    return safe ? `"${safe}"` : '';
  }

  function stripFontWeightSuffix(name) {
    return String(name || '')
      .replace(/\s+(?:W0?[1-9]|Thin|ExtraLight|UltraLight|Light|Regular|Normal|Book|Medium|DemiBold|SemiBold|Bold|ExtraBold|Heavy|Black|Italic|Oblique|VF)$/i, '')
      .trim();
  }

  function findFontEntry(name, list) {
    const raw = String(name || '').trim();
    if (!raw || !Array.isArray(list)) return null;
    const lower = raw.toLowerCase();
    const stripped = stripFontWeightSuffix(raw).toLowerCase();
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (!it) continue;
      if (String(it.family || '').toLowerCase() === lower) return it;
      if (Array.isArray(it.aliases) && it.aliases.some((a) => String(a || '').toLowerCase() === lower)) return it;
    }
    if (stripped && stripped !== lower) {
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        if (!it) continue;
        if (String(it.family || '').toLowerCase() === stripped) return it;
        if (Array.isArray(it.aliases) && it.aliases.some((a) => String(a || '').toLowerCase() === stripped)) return it;
      }
    }
    return null;
  }

  function resolveFontTokens(name, list) {
    const raw = String(name || '').trim();
    if (!raw) return [];
    const out = [];
    const pushUnique = (n) => {
      const q = quoteFontFamily(n);
      if (q && !out.includes(q)) out.push(q);
    };
    const entry = findFontEntry(raw, list);
    if (entry) {
      if (Array.isArray(entry.aliases)) {
        for (let i = 0; i < entry.aliases.length; i++) pushUnique(entry.aliases[i]);
      }
      pushUnique(entry.family);
    }
    pushUnique(raw);
    const stripped = stripFontWeightSuffix(raw);
    if (stripped && stripped !== raw) pushUnique(stripped);
    return out;
  }

  function buildFontStack(fontEn, fontZh) {
    const enTokens = resolveFontTokens(fontEn, systemFonts.en);
    const zhTokens = resolveFontTokens(fontZh, systemFonts.zh);
    if (!enTokens.length && !zhTokens.length) return '';
    const fallback = ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'];
    if (enTokens.length && zhTokens.length) {
      return [...enTokens, ...zhTokens, ...fallback].join(', ');
    }
    if (enTokens.length) {
      return [...enTokens, ...fallback].join(', ');
    }
    return ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', ...zhTokens, '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'].join(', ');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const initState = window.__agOatInitialState || {};
  let cachedLocalPrefs = null;
  try { cachedLocalPrefs = JSON.parse(localStorage.getItem('agy_oat_cream_desktop_prefs_v1') || 'null'); } catch {}
  let prefs = normalizePrefs(initState.prefs || cachedLocalPrefs);
  let images = {
    customBg: initState.images?.customBg || '',
    customHeader: initState.images?.customHeader || '',
    paperbookBg: initState.images?.paperbookBg || '',
  };
  let systemFonts = {
    zh: Array.isArray(initState.fonts?.zh) ? initState.fonts.zh : [],
    en: Array.isArray(initState.fonts?.en) ? initState.fonts.en : [],
  };
  let statusNotice = '';
  let noticeTimer = null;

  function callBridge(action, extra) {
    if (action === 'savePrefs' && extra?.payload) {
      try { localStorage.setItem('agy_oat_cream_desktop_prefs_v1', JSON.stringify(extra.payload)); } catch {}
    }
    try {
      const fn = window[BRIDGE_NAME];
      if (typeof fn === 'function') {
        fn(JSON.stringify({ action, ...extra }));
      }
    } catch {}
  }

  function resolveDialoguePalette(t, mode) {
    const isDark = t.mode === 'dark';
    if (mode === 'pink') {
      return isDark
        ? { speech: '#F49BB8', quote: 'rgba(244, 155, 184, 0.70)', alt: '#C6A8DE', altQuote: 'rgba(198, 168, 222, 0.58)', glow: '0 0 0.55px currentColor' }
        : { speech: '#B85074', quote: 'rgba(184, 80, 116, 0.62)', alt: '#6B659E', altQuote: 'rgba(107, 101, 158, 0.58)' };
    }
    if (mode === 'cinnabar') {
      return isDark
        ? { speech: '#E8C074', quote: 'rgba(232, 192, 116, 0.60)', alt: '#C9A4DE', altQuote: 'rgba(201, 164, 222, 0.58)' }
        : { speech: '#A84232', quote: 'rgba(168, 66, 50, 0.60)', alt: '#6E4B7C', altQuote: 'rgba(110, 75, 124, 0.58)' };
    }
    return {
      speech: t.dialogue,
      quote: t.dialogueQuote,
      alt: t.dialogueAlt,
      altQuote: t.dialogueAltQuote
    };
  }

  // =========================================================
  // 1. 桌面端全量无描边主题 CSS 生成器
  // =========================================================
  function buildCSS(p) {
    if (!p.enabled) return '';
    const t = THEMES[p.theme] || THEMES.sage;
    const isDark = t.mode === 'dark';
    const hasBgImg = !!images.customBg;
    const isPaperbook = t.trpgDecor === 'paperbook';
    const hasEffectiveBg = hasBgImg || isPaperbook;
    const effectiveBgUrl = hasBgImg ? images.customBg : (isPaperbook ? (images.paperbookBg || PAPERBOOK_BG_URL) : '');
    const hasHeaderImg = !!images.customHeader;
    const veilAlpha = clampNum(p.veilOpacity, 0, 0.85, DEFAULT_PREFS.veilOpacity);
    const leftSidebarAlpha = clampNum(p.sidebarOpacity, 0, 0.96, DEFAULT_PREFS.sidebarOpacity);
    const rightSidebarAlpha = clampNum(p.rightSidebarOpacity, 0, 0.96, leftSidebarAlpha);
    const effectiveCanvasToken = hasEffectiveBg ? 'transparent' : t.canvas;
    const effectiveSidebarToken = hasEffectiveBg ? `rgba(${t.canvasRgb}, ${leftSidebarAlpha})` : t.sidebar;
    const effectiveUserCardBg = hasEffectiveBg ? `rgba(${t.canvasRgb}, ${isDark ? 0.68 : 0.72})` : t.oat;
    const fontStack = buildFontStack(p.fontEn, p.fontZh);
    const dlg = resolveDialoguePalette(t, p.dialogueHighlight);
    const dlgWeightShadow = isDark ? '0 0 0.3px currentColor' : '0 0 0.35px currentColor';
    const dlgSpeechShadow = dlg.glow || dlgWeightShadow;

    const rootSel = [
      'html[data-agy-oat-cream="on"]',
      'html[data-agy-oat-cream="on"]:has(> body)',
      'html[data-agy-oat-cream="on"] > body',
      'html[data-agy-oat-cream="on"] > body.theme-light',
      'html[data-agy-oat-cream="on"] > body.theme-dark',
      'html[data-agy-oat-cream="on"] > body.light',
      'html[data-agy-oat-cream="on"] > body.dark',
      'html[data-agy-oat-cream="on"][data-ag-cs-style][data-ag-cs-palette]',
      'html[data-agy-oat-cream="on"][data-ag-cs-style][data-ag-cs-palette] > body',
    ].join(',\n');

    const utopiaDecorCSS = (!hasBgImg && t.stripes)
      ? `
        html[data-agy-oat-cream="on"],
        html[data-agy-oat-cream="on"] body,
        html[data-agy-oat-cream="on"] [class*="bg-shell"],
        html[data-agy-oat-cream="on"] [class*="bg-background"] {
          background-color: #FBF9F6 !important;
          background-image: linear-gradient(180deg, rgba(227, 236, 251, 0.55) 0px, rgba(246, 248, 253, 0.25) 72px, rgba(251, 249, 246, 0) 150px) !important;
          background-attachment: fixed !important;
        }
      `
      : '';

    const laceSvg = t.lace === 'raccoon' ? RACCOON_LACE_SVG : UTOPIA_LACE_SVG;
    const laceBorderCSS = t.lace
      ? `
        html[data-agy-oat-cream="on"] body::after {
          content: "";
          position: fixed;
          top: 40px;
          left: 0;
          right: 0;
          height: ${t.lace === 'raccoon' ? '11px' : '9px'};
          pointer-events: none;
          z-index: 99960;
          background-image: ${laceSvg};
          background-repeat: repeat-x;
          background-position: top center;
          opacity: 0.88;
        }
      `
      : '';

    const trpgDecorCSS = t.trpgDecor === 'paperbook'
      ? `
        html[data-agy-oat-cream="on"] [data-markdown-root],
        html[data-agy-oat-cream="on"] [data-testid="agent-response"],
        html[data-agy-oat-cream="on"] [data-testid="planner-response-text"],
        html[data-agy-oat-cream="on"] .prose {
          letter-spacing: 0.05em !important;
          text-align: justify !important;
          text-justify: inter-ideograph !important;
        }
        html[data-agy-oat-cream="on"] [data-markdown-root] em,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] em,
        html[data-agy-oat-cream="on"] .prose em {
          font-style: normal !important;
          color: #626770 !important;
        }
        html[data-agy-oat-cream="on"] [data-markdown-root] h1,
        html[data-agy-oat-cream="on"] [data-markdown-root] h2,
        html[data-agy-oat-cream="on"] [data-markdown-root] h3,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] h1,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] h2,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] h3 {
          text-align: center !important;
          text-indent: 0 !important;
          letter-spacing: 0.14em !important;
        }
        html[data-agy-oat-cream="on"] [data-markdown-root] hr,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] hr {
          border: none !important;
          height: auto !important;
          background: none !important;
          text-align: center !important;
          margin: 1.35em 0 !important;
          opacity: 0.58 !important;
        }
        html[data-agy-oat-cream="on"] [data-markdown-root] hr::after,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] hr::after {
          content: "✦   ✦   ✦";
          display: inline-block;
          font-size: 10.5px;
          letter-spacing: 0.38em;
          color: #828790;
        }
      `
      : t.trpgDecor === 'parchment'
      ? `
        ${!hasBgImg ? `
        html[data-agy-oat-cream="on"],
        html[data-agy-oat-cream="on"] body {
          background-color: ${t.canvas} !important;
          background-image: linear-gradient(180deg, rgba(212, 186, 120, 0.14) 0px, rgba(245, 236, 215, 0) 96px) !important;
          background-attachment: fixed !important;
        }` : ''}
        html[data-agy-oat-cream="on"] body::after {
          content: "";
          position: fixed;
          top: 40px;
          left: 0;
          right: 0;
          height: 8px;
          pointer-events: none;
          z-index: 99960;
          background-image: ${PARCHMENT_FILIGREE_SVG};
          background-repeat: repeat-x;
          background-position: top center;
          opacity: 0.85;
        }
      `
      : t.trpgDecor === 'tavern'
      ? `
        ${!hasBgImg ? `
        html[data-agy-oat-cream="on"],
        html[data-agy-oat-cream="on"] body {
          background-color: ${t.canvas} !important;
          background-image: radial-gradient(ellipse 90% 180px at 50% 0%, rgba(212, 168, 83, 0.11), rgba(23, 24, 28, 0) 74%) !important;
          background-attachment: fixed !important;
        }` : ''}
      `
      : '';

    const composerRule = p.composerStyle === 'stationery'
      ? `
        html[data-agy-oat-cream="on"] [data-testid="agent-input-box"],
        html[data-agy-oat-cream="on"] .surface-composer-card {
          background: transparent !important;
          border: none !important;
          border-bottom: 1.5px solid var(--cream-hairline-strong) !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }
        html[data-agy-oat-cream="on"] [data-testid="agent-input-box"]:focus-within,
        html[data-agy-oat-cream="on"] .surface-composer-card:focus-within {
          border-bottom-color: var(--cream-accent) !important;
        }
      `
      : `
        html[data-agy-oat-cream="on"] [data-testid="agent-input-box"],
        html[data-agy-oat-cream="on"] .surface-composer-card {
          background: var(--cream-input-matte) !important;
          border: none !important;
          border-radius: 18px !important;
          box-shadow: 0 4px 16px rgba(0, 0, 0, ${isDark ? '0.28' : '0.05'}) !important;
          backdrop-filter: blur(8px) !important;
          transition: background-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        html[data-agy-oat-cream="on"] [data-testid="agent-input-box"]:focus-within,
        html[data-agy-oat-cream="on"] .surface-composer-card:focus-within {
          background: var(--cream-input-matte-focus) !important;
          box-shadow: 0 6px 22px rgba(0, 0, 0, ${isDark ? '0.36' : '0.08'}) !important;
        }
      `;

    const effectiveVeil = hasBgImg ? veilAlpha : Math.min(0.45, Math.max(0.18, veilAlpha));
    const bgImageDecl = effectiveVeil > 0.001
      ? `linear-gradient(rgba(${t.canvasRgb}, ${effectiveVeil}), rgba(${t.canvasRgb}, ${effectiveVeil})), url("${effectiveBgUrl}")`
      : `url("${effectiveBgUrl}")`;

    const bgLayerCSS = hasEffectiveBg
      ? `
        html[data-agy-oat-cream="on"] {
          background-color: ${t.canvas} !important;
        }
        #${BG_LAYER_ID} {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image: ${bgImageDecl};
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
        }
        html[data-agy-oat-cream="on"] body {
          background: transparent !important;
        }
        html[data-agy-oat-cream="on"] #root {
          position: relative !important;
          z-index: 1 !important;
          background: transparent !important;
        }
        html[data-agy-oat-cream="on"] main:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [data-testid="conversation-view"],
        html[data-agy-oat-cream="on"] .bg-background:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] .bg-shell:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] .bg-content:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [class*="bg-background"]:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [class*="bg-shell"]:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [class*="bg-content"]:not([role="dialog"], [role="alertdialog"], [aria-modal="true"], [role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *) {
          background-color: transparent !important;
        }
        html[data-agy-oat-cream="on"] [data-testid="sidebar"]:not([role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] aside:not([role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] header:not([role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [role="banner"]:not([role="dialog"] *, [role="alertdialog"] *, [aria-modal="true"] *),
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"],
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"].bg-background,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"].bg-shell,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"].bg-content {
          background-color: rgba(${t.canvasRgb}, ${leftSidebarAlpha}) !important;
          backdrop-filter: none !important;
        }
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"] [data-testid="sidebar"],
        html[data-agy-oat-cream="on"] [data-agy-oat-side="left"] aside {
          background-color: transparent !important;
          backdrop-filter: none !important;
        }
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"],
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"].bg-background,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"].bg-shell,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"].bg-content {
          background-color: rgba(${t.canvasRgb}, ${rightSidebarAlpha}) !important;
          backdrop-filter: none !important;
        }
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"] .monaco-editor,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"] .monaco-editor-background,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"] .monaco-editor .margin,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"] .cm-editor,
        html[data-agy-oat-cream="on"] [data-agy-oat-side="right"] .cm-gutters {
          background-color: transparent !important;
        }
      `
      : '';

    const customFontCSS = fontStack
      ? `
        ${rootSel} {
          --font-sans: ${fontStack} !important;
        }
        html[data-agy-oat-cream="on"] body,
        html[data-agy-oat-cream="on"] #root,
        html[data-agy-oat-cream="on"] #root button,
        html[data-agy-oat-cream="on"] #root input,
        html[data-agy-oat-cream="on"] #root textarea,
        html[data-agy-oat-cream="on"] #root select,
        html[data-agy-oat-cream="on"] [data-markdown-root],
        html[data-agy-oat-cream="on"] [data-markdown-root] p,
        html[data-agy-oat-cream="on"] [data-markdown-root] li,
        html[data-agy-oat-cream="on"] [data-markdown-root] blockquote,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"],
        html[data-agy-oat-cream="on"] [data-testid="user-message-content"],
        html[data-agy-oat-cream="on"] [data-testid="planner-response-text"],
        html[data-agy-oat-cream="on"] [data-testid="sidebar"],
        html[data-agy-oat-cream="on"] .prose {
          font-family: ${fontStack} !important;
        }
        html[data-agy-oat-cream="on"] pre,
        html[data-agy-oat-cream="on"] code,
        html[data-agy-oat-cream="on"] pre *,
        html[data-agy-oat-cream="on"] code *,
        html[data-agy-oat-cream="on"] kbd,
        html[data-agy-oat-cream="on"] samp {
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Cascadia Code", monospace !important;
        }
      `
      : '';

    const headerImgCSS = hasHeaderImg
      ? `
        html[data-agy-oat-cream="on"] header,
        html[data-agy-oat-cream="on"] [role="banner"] {
          background-image:
            linear-gradient(rgba(${t.canvasRgb}, ${isDark ? 0.42 : 0.34}), rgba(${t.canvasRgb}, ${isDark ? 0.42 : 0.34})),
            url("${images.customHeader}") !important;
          background-size: cover !important;
          background-position: center center !important;
        }
      `
      : '';

    const grainCSS = p.paperGrain
      ? `
        html[data-agy-oat-cream="on"] body::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 99950;
          opacity: ${t.grainOpacity};
          background-image: radial-gradient(${isDark ? '#FFFFFF' : '#1F2421'} 0.5px, transparent 0.5px);
          background-size: 16px 16px;
        }
      `
      : '';

    const indentCSS = p.paragraphIndent
      ? `
        html[data-agy-oat-cream="on"] [data-markdown-root] p,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] p,
        html[data-agy-oat-cream="on"] [data-testid="planner-response-text"] p,
        html[data-agy-oat-cream="on"] .prose p {
          text-indent: 2em !important;
        }
        html[data-agy-oat-cream="on"] [data-markdown-root] blockquote p,
        html[data-agy-oat-cream="on"] [data-markdown-root] li p,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] blockquote p,
        html[data-agy-oat-cream="on"] [data-testid="agent-response"] li p,
        html[data-agy-oat-cream="on"] .prose blockquote p,
        html[data-agy-oat-cream="on"] .prose li p {
          text-indent: 0 !important;
        }
      `
      : '';

    return `
      ${rootSel} {
        color-scheme: ${t.mode} !important;

        --cream-canvas: ${t.canvas};
        --cream-sidebar: ${t.sidebar};
        --cream-popover: ${t.popover};
        --cream-oat: ${t.oat};
        --cream-oat-deep: ${t.oatDeep};
        --cream-input-matte: ${t.inputMatte};
        --cream-input-matte-focus: ${t.inputMatteFocus};
        --cream-text: ${t.text};
        --cream-strong: ${t.strong};
        --cream-text-sub: ${t.textSub};
        --cream-text-muted: ${t.textMuted};
        --cream-accent: ${t.accent};
        --cream-accent-text: ${t.accentText};
        --cream-accent-soft: ${t.accentSoft};
        --cream-hairline: ${t.hairline};
        --cream-hairline-strong: ${t.hairlineStrong};

        /* Antigravity Desktop Core Tokens */
        --background: ${effectiveCanvasToken} !important;
        --content: ${effectiveCanvasToken} !important;
        --shell: ${effectiveCanvasToken} !important;
        --body-background: ${effectiveCanvasToken} !important;
        --foreground: ${t.text} !important;

        --sidebar: ${effectiveSidebarToken} !important;
        --sidebar-secondary: ${t.oat} !important;
        --sidebar-muted: ${t.sidebarMuted} !important;

        --card: ${t.oat} !important;
        --card-border: transparent !important;
        --border: transparent !important;
        --popover: ${t.popover} !important;
        --popover-foreground: ${t.text} !important;
        --glass: ${t.popover} !important;
        --glass-border: transparent !important;
        --glass-shadow: ${t.panelShadow} !important;

        --secondary: ${t.oat} !important;
        --secondary-foreground: ${t.text} !important;
        --muted: ${t.oat} !important;
        --muted-foreground: ${t.textSub} !important;
        --placeholder: ${t.textMuted} !important;

        --primary: ${t.accent} !important;
        --primary-foreground: ${t.accentText} !important;
        --link: ${t.accent} !important;
        --code-foreground: ${t.strong} !important;
        --scrim: ${t.scrim} !important;
        --home-glow: transparent !important;
        --glass-highlight: transparent !important;

        /* Onyx internal surface tokens */
        --onyx-frame: ${effectiveSidebarToken} !important;
        --onyx-well: ${t.oat} !important;
        --onyx-raised: ${t.popover} !important;
        --onyx-selected: ${t.accentSoft} !important;
        --onyx-key: ${t.oatDeep} !important;

        /* Harmonize Claude Studio tokens if co-installed */
        --ag-cs-canvas: ${effectiveCanvasToken} !important;
        --ag-cs-sidebar: ${effectiveSidebarToken} !important;
        --ag-cs-composer-bg: ${t.oat} !important;
        --ag-cs-popover-bg: ${t.popover} !important;
        --ag-cs-bubble: ${t.oat} !important;
        --ag-cs-border-1: transparent !important;
        --ag-cs-border-2: transparent !important;
        --ag-cs-accent: ${t.accent} !important;
        --ag-user-bubble: ${t.oat} !important;
        --ag-composer-border: transparent !important;
        --ag-accent-fill: ${t.accent} !important;
        --ag-sidebar-text: ${t.textSub} !important;
        --ag-sidebar-text-strong: ${t.strong} !important;
      }

      /* Borderless 桌面视觉净化 */
      html[data-agy-oat-cream="on"] [data-testid="sidebar"],
      html[data-agy-oat-cream="on"] aside,
      html[data-agy-oat-cream="on"] header,
      html[data-agy-oat-cream="on"] [role="banner"],
      html[data-agy-oat-cream="on"] [data-testid="user-input-step"] .bg-card,
      html[data-agy-oat-cream="on"] .bg-card,
      html[data-agy-oat-cream="on"] [role="menu"],
      html[data-agy-oat-cream="on"] [role="dialog"] {
        border: none !important;
      }

      html[data-agy-oat-cream="on"] [data-testid="user-input-step"] .bg-card {
        background: ${effectiveUserCardBg} !important;
        border-radius: 16px !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, ${isDark ? '0.24' : '0.04'}) !important;
        ${hasEffectiveBg ? 'backdrop-filter: blur(8px) !important;' : ''}
      }

      html[data-agy-oat-cream="on"] [role="menu"],
      html[data-agy-oat-cream="on"] [role="listbox"],
      html[data-agy-oat-cream="on"] [data-radix-popper-content-wrapper] > div {
        background: ${t.popover} !important;
        box-shadow: ${t.panelShadow} !important;
        border: none !important;
      }

      /* 弹窗与设置窗口底色保护：自定义壁纸或侧栏透明时，弹窗保持实体底色 */
      html[data-agy-oat-cream="on"] [role="dialog"],
      html[data-agy-oat-cream="on"] [role="alertdialog"],
      html[data-agy-oat-cream="on"] [aria-modal="true"] {
        --background: ${t.popover} !important;
        --content: ${t.popover} !important;
        --shell: ${t.popover} !important;
        --body-background: ${t.popover} !important;
        --sidebar: ${t.sidebar} !important;
        --onyx-frame: ${t.sidebar} !important;
      }
      html[data-agy-oat-cream="on"] [role="dialog"],
      html[data-agy-oat-cream="on"] [role="alertdialog"] {
        background-color: ${t.popover} !important;
        box-shadow: ${t.panelShadow} !important;
        border: none !important;
      }

      /* 正文阅读排版（命中 Antigravity 桌面端 [data-markdown-root] / [data-testid="agent-response"] / [data-testid="user-message-content"]） */
      html[data-agy-oat-cream="on"] [data-markdown-root],
      html[data-agy-oat-cream="on"] [data-markdown-root] p,
      html[data-agy-oat-cream="on"] [data-markdown-root] li,
      html[data-agy-oat-cream="on"] [data-markdown-root] blockquote,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] [data-markdown-root],
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] p,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] li,
      html[data-agy-oat-cream="on"] [data-testid="user-message-content"],
      html[data-agy-oat-cream="on"] [data-testid="user-message-content"] p,
      html[data-agy-oat-cream="on"] [data-testid="planner-response-text"],
      html[data-agy-oat-cream="on"] .prose {
        font-size: ${p.fontSize}px !important;
        font-weight: ${p.fontWeight} !important;
        line-height: ${p.lineHeight} !important;
        color: ${t.text} !important;
      }
      html[data-agy-oat-cream="on"] [data-markdown-root] p,
      html[data-agy-oat-cream="on"] [data-markdown-root] p + p,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] p,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] p + p,
      html[data-agy-oat-cream="on"] [data-testid="planner-response-text"] p,
      html[data-agy-oat-cream="on"] .prose p {
        margin-top: 0 !important;
        margin-bottom: ${p.paragraphGap}em !important;
      }
      html[data-agy-oat-cream="on"] [data-markdown-root] li,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] li {
        margin-bottom: ${(p.paragraphGap * 0.45).toFixed(2)}em !important;
      }
      html[data-agy-oat-cream="on"] [data-markdown-root] strong,
      html[data-agy-oat-cream="on"] [data-testid="agent-response"] strong,
      html[data-agy-oat-cream="on"] [data-testid="planner-response-text"] strong,
      html[data-agy-oat-cream="on"] .prose strong {
        color: ${t.strong} !important;
      }
      html[data-agy-oat-cream="on"] pre,
      html[data-agy-oat-cream="on"] code {
        background-color: ${t.preBg} !important;
        border: none !important;
      }
      html[data-agy-oat-cream="on"] :not(pre) > code {
        background-color: ${t.codeBg} !important;
        border-radius: 5px !important;
        padding: 1px 5px !important;
      }
      html[data-agy-oat-cream="on"] blockquote {
        background: ${t.accentSoft} !important;
        border: none !important;
        border-radius: 10px !important;
        padding: 8px 14px !important;
        color: ${t.textSub} !important;
      }

      /* 滚动条柔和化 */
      html[data-agy-oat-cream="on"] ::-webkit-scrollbar {
        width: 7px;
        height: 7px;
      }
      html[data-agy-oat-cream="on"] ::-webkit-scrollbar-thumb {
        background: ${t.hairlineStrong};
        border-radius: 999px;
      }
      html[data-agy-oat-cream="on"] ::-webkit-scrollbar-track {
        background: transparent;
      }

      /* 原生 CSS.highlights 实体书台词高亮 */
      ::highlight(agy-dialogue-speech) {
        color: ${dlg.speech};
        text-shadow: ${dlgSpeechShadow};
      }
      ::highlight(agy-dialogue-quote) {
        color: ${dlg.quote};
      }
      ::highlight(agy-dialogue-alt) {
        color: ${dlg.alt};
        text-shadow: ${dlgWeightShadow};
      }
      ::highlight(agy-dialogue-alt-quote) {
        color: ${dlg.altQuote};
      }

      ${composerRule}
      ${utopiaDecorCSS}
      ${laceBorderCSS}
      ${trpgDecorCSS}
      ${bgLayerCSS}
      ${headerImgCSS}
      ${grainCSS}
      ${indentCSS}
      ${customFontCSS}
    `;
  }

  function renderBgLayer() {
    let layer = document.getElementById(BG_LAYER_ID);
    const t = THEMES[prefs.theme] || THEMES.sage;
    const needLayer = prefs.enabled && (!!images.customBg || t.trpgDecor === 'paperbook');
    if (needLayer) {
      if (!layer && document.body) {
        layer = document.createElement('div');
        layer.id = BG_LAYER_ID;
        document.body.prepend(layer);
      }
    } else if (layer) {
      layer.remove();
    }
  }

  // =========================================================
  // 2. 实体书台词高亮引擎（CSS.highlights，零 DOM 侵入）
  // =========================================================
  const HAS_HIGHLIGHT_API = typeof CSS !== 'undefined' && !!CSS.highlights && typeof Highlight === 'function';
  let dialogueTimer = null;
  let dialogueObserver = null;

  function clearDialogueHighlights() {
    if (!HAS_HIGHLIGHT_API) return;
    CSS.highlights.delete('agy-dialogue-speech');
    CSS.highlights.delete('agy-dialogue-quote');
    CSS.highlights.delete('agy-dialogue-alt');
    CSS.highlights.delete('agy-dialogue-alt-quote');
  }

  function makeTextRange(segments, startPos, endPos) {
    if (endPos <= startPos) return null;
    let sNode = null, sOff = 0, eNode = null, eOff = 0;
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (!sNode && startPos >= seg.start && startPos < seg.end) {
        sNode = seg.node;
        sOff = startPos - seg.start;
      }
      if (endPos > seg.start && endPos <= seg.end) {
        eNode = seg.node;
        eOff = endPos - seg.start;
        break;
      }
    }
    if (!sNode || !eNode) return null;
    try {
      const r = document.createRange();
      r.setStart(sNode, sOff);
      r.setEnd(eNode, eOff);
      return r;
    } catch {
      return null;
    }
  }

  function collectBlockSegments(rootEl) {
    const segments = [];
    let full = '';
    function walk(node) {
      if (node.nodeType === 3) {
        const val = node.nodeValue || '';
        if (val.length) {
          segments.push({ node, start: full.length, end: full.length + val.length });
          full += val;
        }
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName;
      if (tag === 'CODE' || tag === 'PRE' || tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG' || tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'BUTTON') return;
      if (node.isContentEditable) return;
      for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
    }
    walk(rootEl);
    return { full, segments };
  }

  function refreshDialogueHighlights() {
    if (!HAS_HIGHLIGHT_API) return;
    if (!prefs.enabled || prefs.dialogueHighlight === 'off') {
      clearDialogueHighlights();
      return;
    }
    const speechRanges = [];
    const quoteRanges = [];
    const altRanges = [];
    const altQuoteRanges = [];
    const roots = document.querySelectorAll('[data-markdown-root], [data-testid="agent-response"], [data-testid="planner-response-text"], .prose');
    const seenBlocks = new Set();
    const re = /(?:“([^”\n]{1,420})”|「([^」\n]{1,420})」|『([^』\n]{1,420})』)/g;

    for (let i = 0; i < roots.length; i++) {
      const blocks = roots[i].querySelectorAll('p, li, blockquote');
      for (let j = 0; j < blocks.length; j++) {
        const blk = blocks[j];
        if (seenBlocks.has(blk)) continue;
        seenBlocks.add(blk);
        const { full, segments } = collectBlockSegments(blk);
        if (!full || !/[“「『]/.test(full)) continue;
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(full)) !== null) {
          const isAlt = full[m.index] === '『';
          const openR = makeTextRange(segments, m.index, m.index + 1);
          const bodyR = makeTextRange(segments, m.index + 1, m.index + m[0].length - 1);
          const closeR = makeTextRange(segments, m.index + m[0].length - 1, m.index + m[0].length);
          if (isAlt) {
            if (openR) altQuoteRanges.push(openR);
            if (bodyR) altRanges.push(bodyR);
            if (closeR) altQuoteRanges.push(closeR);
          } else {
            if (openR) quoteRanges.push(openR);
            if (bodyR) speechRanges.push(bodyR);
            if (closeR) quoteRanges.push(closeR);
          }
        }
      }
    }

    if (speechRanges.length) CSS.highlights.set('agy-dialogue-speech', new Highlight(...speechRanges));
    else CSS.highlights.delete('agy-dialogue-speech');
    if (quoteRanges.length) CSS.highlights.set('agy-dialogue-quote', new Highlight(...quoteRanges));
    else CSS.highlights.delete('agy-dialogue-quote');
    if (altRanges.length) CSS.highlights.set('agy-dialogue-alt', new Highlight(...altRanges));
    else CSS.highlights.delete('agy-dialogue-alt');
    if (altQuoteRanges.length) CSS.highlights.set('agy-dialogue-alt-quote', new Highlight(...altQuoteRanges));
    else CSS.highlights.delete('agy-dialogue-alt-quote');
  }

  function scheduleDialogueRefresh(delayMs) {
    if (!HAS_HIGHLIGHT_API) return;
    if (dialogueTimer) clearTimeout(dialogueTimer);
    dialogueTimer = setTimeout(() => {
      dialogueTimer = null;
      refreshDialogueHighlights();
    }, delayMs || 160);
  }

  let sidePanelTimer = null;

  function clearSidePanelMarks() {
    document.querySelectorAll('[data-agy-oat-side]').forEach((el) => {
      el.removeAttribute('data-agy-oat-side');
    });
  }

  function markSidePanels() {
    if (!prefs.enabled || !document.body) {
      clearSidePanelMarks();
      return;
    }
    const anchor = document.querySelector('[data-testid="conversation-view"], [data-testid="agent-input-box"], [data-testid="home-greeting"]');
    if (!anchor) return;

    const vh = window.innerHeight || 800;
    const minH = Math.max(220, vh * 0.42);
    const leftSet = new Set();
    const rightSet = new Set();

    let cur = anchor;
    let guard = 0;
    while (cur && cur.parentElement && cur.parentElement !== document.body && cur.parentElement !== document.documentElement && guard < 24) {
      guard += 1;
      const parent = cur.parentElement;
      const children = Array.from(parent.children);
      if (children.length >= 2 && children.length <= 8) {
        const panes = [];
        for (let i = 0; i < children.length; i++) {
          const ch = children[i];
          if (!ch || ch.id === UI_HOST_ID || ch.id === BG_LAYER_ID) continue;
          const tag = ch.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK') continue;
          const rect = ch.getBoundingClientRect();
          if (rect.width < 120 || rect.height < minH) continue;
          const pos = getComputedStyle(ch).position;
          if (pos === 'fixed') continue;
          panes.push({ el: ch, rect });
        }
        if (panes.length >= 2 && panes.length <= 5) {
          const centerPane = panes.find((p) => p.el === cur || p.el.contains(anchor));
          if (centerPane) {
            for (let i = 0; i < panes.length; i++) {
              const p = panes[i];
              if (p.el === centerPane.el) continue;
              if (p.rect.right <= centerPane.rect.left + 24) {
                leftSet.add(p.el);
              } else if (p.rect.left >= centerPane.rect.right - 24) {
                rightSet.add(p.el);
              }
            }
          }
        }
      }
      cur = parent;
    }

    // Remove nested duplicates so opacity never doubles up
    const pruneNested = (set) => {
      const arr = Array.from(set);
      return arr.filter((el) => !arr.some((other) => other !== el && other.contains(el)));
    };
    const finalLeft = new Set(pruneNested(leftSet));
    const finalRight = new Set(pruneNested(rightSet));

    document.querySelectorAll('[data-agy-oat-side]').forEach((el) => {
      const side = el.getAttribute('data-agy-oat-side');
      if ((side === 'left' && !finalLeft.has(el)) || (side === 'right' && !finalRight.has(el))) {
        el.removeAttribute('data-agy-oat-side');
      }
    });
    finalLeft.forEach((el) => {
      if (el.getAttribute('data-agy-oat-side') !== 'left') el.setAttribute('data-agy-oat-side', 'left');
    });
    finalRight.forEach((el) => {
      if (el.getAttribute('data-agy-oat-side') !== 'right') el.setAttribute('data-agy-oat-side', 'right');
    });
  }

  function scheduleSidePanelMark(delayMs) {
    if (sidePanelTimer) clearTimeout(sidePanelTimer);
    sidePanelTimer = setTimeout(() => {
      sidePanelTimer = null;
      markSidePanels();
    }, delayMs || 120);
  }

  function onWindowResize() {
    scheduleSidePanelMark(120);
  }
  window.addEventListener('resize', onWindowResize);

  function startDialogueObserver() {
    if (dialogueObserver || !document.body) return;
    dialogueObserver = new MutationObserver((records) => {
      let structuralChange = false;
      let contentChange = false;
      for (let i = 0; i < records.length; i++) {
        const rec = records[i];
        const tgt = rec.target;
        if (tgt && tgt.nodeType === 1 && (tgt.id === UI_HOST_ID || tgt.id === BG_LAYER_ID)) continue;
        if (rec.type === 'childList') structuralChange = true;
        contentChange = true;
      }
      if (structuralChange) scheduleSidePanelMark(150);
      if (contentChange) scheduleDialogueRefresh(220);
    });
    dialogueObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // =========================================================
  // 3. MCP 跑团面板主题跨帧同步（兼容 trpg-table / tianyin-phone / igs-stage）
  // =========================================================
  function broadcastThemeToIframes() {
    const t = THEMES[prefs.theme] || THEMES.sage;
    const payload = {
      type: 'agy-cream-theme-sync',
      enabled: !!prefs.enabled,
      themeId: t.id,
      theme: t,
      prefs: {
        enabled: !!prefs.enabled,
        theme: prefs.theme,
        dialogueHighlight: prefs.dialogueHighlight,
        fontSize: prefs.fontSize,
        fontWeight: prefs.fontWeight,
        lineHeight: prefs.lineHeight,
        paragraphGap: prefs.paragraphGap,
        paragraphIndent: prefs.paragraphIndent,
      },
      ts: Date.now()
    };
    try {
      const iframes = document.querySelectorAll('iframe');
      for (let i = 0; i < iframes.length; i++) {
        try {
          iframes[i].contentWindow?.postMessage(payload, '*');
        } catch {}
      }
    } catch {}
  }

  // =========================================================
  // 4. 桌面端 UI 中文汉化器（复用 i18n-core + zh-CN 词表）
  // =========================================================
  let i18nTranslator = null;
  function applyLocalization() {
    const core = window.__agCsI18nCore;
    const bundle = window.__agOatZhBundle;
    if (!core || !bundle) return;

    if (prefs.zhEnabled) {
      if (!i18nTranslator) {
        i18nTranslator = core.createDomTranslator({
          getBundle: (lang) => (lang === 'zh-CN' ? bundle : null),
          extraOptOut: [
            `#${UI_HOST_ID}`,
            '#ag-word-rewrite-root',
            '#ag-cs-dock-root',
            '[data-ag-oat-no-i18n]',
          ],
        });
      }
      if (i18nTranslator.locale !== 'zh-CN') {
        i18nTranslator.setLanguage('zh-CN', document);
      }
    } else if (i18nTranslator) {
      i18nTranslator.revert(document);
    }
  }

  // =========================================================
  // 5. 核心应用入口
  // =========================================================
  function applyTheme(skipPanelRender) {
    const root = document.documentElement;
    let styleEl = document.getElementById(STYLE_ID);
    if (prefs.enabled) {
      root.setAttribute('data-agy-oat-cream', 'on');
      root.setAttribute('data-agy-oat-theme', prefs.theme);
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ID;
        (document.head || root).appendChild(styleEl);
      }
      styleEl.textContent = buildCSS(prefs);
    } else {
      root.removeAttribute('data-agy-oat-cream');
      root.removeAttribute('data-agy-oat-theme');
      if (styleEl) styleEl.textContent = '';
    }
    renderBgLayer();
    markSidePanels();
    applyLocalization();
    scheduleDialogueRefresh(80);
    broadcastThemeToIframes();
    if (!skipPanelRender) updatePanelUI();
  }

  function updatePrefs(patch) {
    prefs = normalizePrefs({ ...prefs, ...patch });
    applyTheme();
    callBridge('savePrefs', { payload: prefs });
  }

  // =========================================================
  // 6. 本地图片压缩选择（壁纸 / 顶栏图）
  // =========================================================
  function pickLocalImage(maxWidth, quality, onDone) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          try {
            const scale = img.width > maxWidth ? maxWidth / img.width : 1;
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            c.getContext('2d').drawImage(img, 0, 0, w, h);
            onDone(c.toDataURL('image/jpeg', quality));
          } catch {
            onDone(String(reader.result || ''));
          }
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    };
    input.click();
  }

  // =========================================================
  // 7. 无描边悬浮球 + 桌面端控制抽屉（Shadow DOM 隔离）
  // =========================================================
  let panelOpen = false;
  let shadowRoot = null;
  let closeActiveCombos = null;

  function onDocMouseDown(e) {
    if (!closeActiveCombos) return;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
    for (let i = 0; i < path.length; i++) {
      const n = path[i];
      if (n && n.nodeType === 1 && n.classList && n.classList.contains('combo')) return;
    }
    closeActiveCombos(null);
  }
  document.addEventListener('mousedown', onDocMouseDown, true);

  function showNotice(text) {
    statusNotice = String(text || '').trim();
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    if (statusNotice) {
      noticeTimer = setTimeout(() => {
        statusNotice = '';
        noticeTimer = null;
        if (shadowRoot) {
          const el = shadowRoot.getElementById('oat-notice');
          if (el) {
            el.textContent = '';
            el.style.display = 'none';
          }
        }
      }, 4500);
    }
  }

  function getFontDisplayLabel(list, family) {
    if (!family) return '';
    const entry = findFontEntry(family, list);
    if (entry) return String(entry.label || entry.family || family);
    return family;
  }

  function filterFontItems(list, query) {
    const raw = String(query || '').trim().toLowerCase();
    const tokens = raw ? raw.split(/\s+/).filter(Boolean) : [];
    const matched = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const fam = String(item?.family || '').trim();
      const label = String(item?.label || fam).trim();
      const aliases = Array.isArray(item?.aliases) ? item.aliases.filter(Boolean) : [fam];
      if (!fam) continue;
      if (!tokens.length) {
        matched.push({ family: fam, aliases, label, rank: 1 });
        continue;
      }
      const hay = `${label} ${fam} ${aliases.join(' ')}`.toLowerCase();
      let ok = true;
      for (let k = 0; k < tokens.length; k++) {
        if (!hay.includes(tokens[k])) { ok = false; break; }
      }
      if (!ok) continue;
      const first = tokens[0];
      const starts = label.toLowerCase().startsWith(first) || fam.toLowerCase().startsWith(first);
      matched.push({ family: fam, aliases, label, rank: starts ? 0 : 1 });
    }
    if (tokens.length) {
      matched.sort((a, b) => a.rank - b.rank);
    }
    return matched;
  }

  function renderPanelContent() {
    if (!shadowRoot) return;
    const t = THEMES[prefs.theme] || THEMES.sage;
    const isDark = t.mode === 'dark';
    const cardBg = isDark ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.04)';
    const chipBg = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.055)';
    const fieldBg = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.72)';
    const chipActiveBg = t.accent;
    const chipActiveText = t.accentText;

    const themeButtons = Object.values(THEMES).map((th) => {
      const active = prefs.theme === th.id;
      return `
        <button class="theme-btn ${active ? 'active' : ''}" data-theme="${th.id}" title="${th.name}">
          <span class="swatch" style="background:${th.swatch}">
            <span class="dot" style="background:${th.dot}"></span>
          </span>
          <span class="tname">${th.name}</span>
        </button>
      `;
    }).join('');

    const dlgChips = [
      { id: 'theme', label: prefs.theme === 'night' ? '橙色原版' : '随主题' },
      { id: 'pink', label: '樱粉' },
      { id: 'cinnabar', label: '朱砂' },
      { id: 'off', label: '关闭' },
    ].map(x => `<button class="chip ${prefs.dialogueHighlight === x.id ? 'active' : ''}" data-dlg="${x.id}">${x.label}</button>`).join('');

    const veilPct = Math.round(prefs.veilOpacity * 100);
    const sidebarPct = Math.round(prefs.sidebarOpacity * 100);
    const rightSidebarPct = Math.round(prefs.rightSidebarOpacity * 100);
    const veilPresets = [
      { val: 0, label: '原图 0%' },
      { val: 0.12, label: '轻透 12%' },
      { val: 0.30, label: '中柔 30%' },
      { val: 0.55, label: '雾感 55%' },
    ].map(x => `<button class="chip ${Math.abs(prefs.veilOpacity - x.val) < 0.015 ? 'active' : ''}" data-veil-val="${x.val}">${x.label}</button>`).join('');

    const weightChips = [300, 400, 500, 600].map(w =>
      `<button class="chip ${prefs.fontWeight === w ? 'active' : ''}" data-weight="${w}">${w}</button>`
    ).join('');

    const compChips = [
      { id: 'matte', label: '柔雾融纸' },
      { id: 'stationery', label: '信纸底线' },
    ].map(x => `<button class="chip ${prefs.composerStyle === x.id ? 'active' : ''}" data-comp="${x.id}">${x.label}</button>`).join('');

    const enFontLabel = getFontDisplayLabel(systemFonts.en, prefs.fontEn);
    const zhFontLabel = getFontDisplayLabel(systemFonts.zh, prefs.fontZh);

    shadowRoot.innerHTML = `
      <style>
        * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
        .fab {
          position: fixed;
          right: 14px;
          top: ${Math.max(52, Math.min(window.innerHeight - 64, prefs.fabTop))}px;
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          background: ${t.panelBg};
          color: ${t.accent};
          box-shadow: ${t.panelShadow};
          z-index: 2147483640;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          user-select: none;
          touch-action: none;
        }
        .fab:hover { transform: scale(1.06); }
        .panel {
          position: fixed;
          right: 64px;
          top: ${Math.max(48, Math.min(window.innerHeight - 540, prefs.fabTop - 20))}px;
          width: 320px;
          max-height: min(500px, calc(100vh - 120px));
          overflow-y: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 14px;
          border-radius: 18px;
          border: none;
          background: ${t.panelBg};
          color: ${t.text};
          box-shadow: ${t.panelShadow};
          backdrop-filter: blur(18px);
          z-index: 2147483641;
          display: ${panelOpen ? 'block' : 'none'};
        }
        .panel::-webkit-scrollbar { display: none; width: 0; height: 0; }
        .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .title { font-size: 14px; font-weight: 600; color: ${t.strong}; letter-spacing: 0.02em; }
        .close-btn {
          width: 26px; height: 26px; border-radius: 999px; border: none;
          background: ${chipBg}; color: ${t.textSub}; cursor: pointer; font-size: 14px;
          display: flex; align-items: center; justify-content: center;
        }
        .sec { background: ${cardBg}; border-radius: 14px; padding: 10px 12px; margin-bottom: 10px; border: none; }
        .sec-title { font-size: 11px; color: ${t.textSub}; margin-bottom: 8px; font-weight: 500; display: flex; align-items: center; justify-content: space-between; gap: 6px; }
        .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
        .row:last-child { margin-bottom: 0; }
        .label { font-size: 12px; color: ${t.text}; white-space: nowrap; }
        .sub-meta { font-size: 10.5px; color: ${t.textSub}; }
        .val { font-size: 11px; color: ${t.textSub}; min-width: 38px; text-align: right; }
        .switch {
          width: 38px; height: 22px; border-radius: 999px; border: none; cursor: pointer;
          background: ${chipBg}; position: relative; transition: background 0.18s ease; padding: 0;
        }
        .switch.on { background: ${t.accent}; }
        .switch::after {
          content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px;
          border-radius: 999px; background: #fff; transition: transform 0.18s ease;
          box-shadow: 0 1px 3px rgba(0,0,0,0.18);
        }
        .switch.on::after { transform: translateX(16px); }
        .theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
        .theme-btn {
          border: none; border-radius: 12px; padding: 8px 4px; cursor: pointer;
          background: ${chipBg}; color: ${t.text}; display: flex; flex-direction: column;
          align-items: center; gap: 5px; transition: transform 0.14s ease, background 0.14s ease;
        }
        .theme-btn:hover { transform: translateY(-1px); }
        .theme-btn.active { background: ${t.accentSoft}; color: ${t.strong}; font-weight: 600; }
        .swatch {
          width: 26px; height: 26px; border-radius: 999px; display: flex;
          align-items: center; justify-content: center; box-shadow: 0 2px 6px rgba(0,0,0,0.12);
        }
        .dot { width: 10px; height: 10px; border-radius: 999px; }
        .tname { font-size: 11px; white-space: nowrap; }
        .chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip {
          border: none; border-radius: 999px; padding: 4px 10px; font-size: 11px;
          cursor: pointer; background: ${chipBg}; color: ${t.text};
          transition: background 0.14s ease, color 0.14s ease;
        }
        .chip.active { background: ${chipActiveBg}; color: ${chipActiveText}; font-weight: 600; }
        input[type="range"] {
          flex: 1; accent-color: ${t.accent}; height: 4px; cursor: pointer;
        }
        .field {
          width: 100%;
          min-width: 0;
          height: 29px;
          border-radius: 9px;
          border: none;
          background: ${fieldBg};
          color: ${t.text};
          font-size: 11.5px;
          padding: 0 9px;
          outline: none;
          transition: box-shadow 0.14s ease;
        }
        .field:focus {
          box-shadow: 0 0 0 2px ${t.accentSoft};
        }
        .combo {
          position: relative;
          flex: 1;
          min-width: 0;
        }
        .combo-box {
          display: flex;
          align-items: center;
          height: 29px;
          border-radius: 9px;
          border: none;
          background: ${fieldBg};
          transition: box-shadow 0.14s ease;
        }
        .combo.open .combo-box,
        .combo-box:focus-within {
          box-shadow: 0 0 0 2px ${t.accentSoft};
        }
        .combo-input {
          flex: 1;
          min-width: 0;
          height: 100%;
          border: none;
          background: transparent;
          color: ${t.text};
          font-size: 11.5px;
          padding: 0 4px 0 9px;
          outline: none;
        }
        .combo-input::placeholder {
          color: ${t.textMuted};
        }
        .combo-clear,
        .combo-toggle {
          border: none;
          background: transparent;
          color: ${t.textSub};
          cursor: pointer;
          height: 100%;
          padding: 0 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          line-height: 1;
          flex-shrink: 0;
        }
        .combo-clear:hover,
        .combo-toggle:hover {
          color: ${t.strong};
        }
        .combo-menu {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(100% + 4px);
          max-height: 168px;
          overflow-y: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          background: ${t.popover};
          border: none;
          border-radius: 10px;
          box-shadow: ${t.panelShadow};
          z-index: 99;
          padding: 4px;
          display: none;
        }
        .combo.open .combo-menu {
          display: block;
        }
        .combo-menu::-webkit-scrollbar { display: none; width: 0; height: 0; }
        .combo-meta {
          font-size: 10px;
          color: ${t.textSub};
          padding: 3px 7px 5px;
          margin-bottom: 2px;
        }
        .combo-opt {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding: 6px 8px;
          border-radius: 7px;
          font-size: 12px;
          color: ${t.text};
          cursor: pointer;
          user-select: none;
        }
        .combo-opt:hover,
        .combo-opt.hl {
          background: ${chipBg};
          color: ${t.strong};
        }
        .combo-opt.selected {
          background: ${t.accentSoft};
          color: ${t.strong};
          font-weight: 600;
        }
        .combo-opt-name {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .combo-opt-mark {
          font-size: 11px;
          color: ${t.accent};
          flex-shrink: 0;
        }
        .combo-empty {
          padding: 12px 8px;
          text-align: center;
          font-size: 11px;
          color: ${t.textSub};
        }
        .path-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 7px;
        }
        .path-row .field {
          flex: 1;
        }
        .path-btn {
          border: none;
          border-radius: 9px;
          height: 29px;
          padding: 0 10px;
          font-size: 11px;
          cursor: pointer;
          background: ${t.accent};
          color: ${t.accentText};
          white-space: nowrap;
        }
        .img-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
        .notice {
          margin-top: 8px;
          padding: 6px 9px;
          border-radius: 9px;
          background: ${t.accentSoft};
          color: ${t.strong};
          font-size: 11px;
          line-height: 1.4;
          display: ${statusNotice ? 'block' : 'none'};
          word-break: break-all;
        }
      </style>

      <button class="fab" id="oat-fab" title="燕麦阅读皮肤与汉化（可上下拖拽）">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M5 19C5 11.5 10.5 6 19 6C19 14 14 19.5 5 19Z" fill="currentColor" fill-opacity="0.24"/>
          <path d="M6 19C9 15.5 13 11.5 18 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>

      <div class="panel" id="oat-panel">
        <div class="head">
          <span class="title">燕麦阅读皮肤 · 桌面版</span>
          <button class="close-btn" id="oat-close">×</button>
        </div>

        <div class="sec">
          <div class="row">
            <span class="label">启用阅读皮肤</span>
            <button class="switch ${prefs.enabled ? 'on' : ''}" data-toggle="enabled"></button>
          </div>
          <div class="row">
            <span class="label">界面英文汉化（简体中文）</span>
            <button class="switch ${prefs.zhEnabled ? 'on' : ''}" data-toggle="zhEnabled"></button>
          </div>
        </div>

        <div class="sec">
          <div class="sec-title">九套阅读主题</div>
          <div class="theme-grid">${themeButtons}</div>
        </div>

        <div class="sec">
          <div class="sec-title">
            <span>本机字体（中英文分开）</span>
            <span class="sub-meta">英 ${systemFonts.en.length} / 中 ${systemFonts.zh.length}</span>
          </div>
          <div class="row">
            <span class="label">英文字体</span>
            <div class="combo" id="oat-combo-en">
              <div class="combo-box">
                <input type="text" class="combo-input" id="oat-font-en-input" autocomplete="off" spellcheck="false" placeholder="输入筛选或点开选择（默认）" value="${escapeHtml(enFontLabel)}" />
                ${prefs.fontEn ? '<button type="button" class="combo-clear" id="oat-font-en-clear" title="恢复默认">×</button>' : ''}
                <button type="button" class="combo-toggle" id="oat-font-en-toggle" title="展开字体列表">▾</button>
              </div>
              <div class="combo-menu" id="oat-font-en-menu"></div>
            </div>
          </div>
          <div class="row">
            <span class="label">中文字体</span>
            <div class="combo" id="oat-combo-zh">
              <div class="combo-box">
                <input type="text" class="combo-input" id="oat-font-zh-input" autocomplete="off" spellcheck="false" placeholder="输入筛选或点开选择（默认）" value="${escapeHtml(zhFontLabel)}" />
                ${prefs.fontZh ? '<button type="button" class="combo-clear" id="oat-font-zh-clear" title="恢复默认">×</button>' : ''}
                <button type="button" class="combo-toggle" id="oat-font-zh-toggle" title="展开字体列表">▾</button>
              </div>
              <div class="combo-menu" id="oat-font-zh-menu"></div>
            </div>
          </div>
          <div class="img-actions">
            <button class="chip" id="oat-refresh-fonts">刷新本机字体</button>
            ${(prefs.fontEn || prefs.fontZh) ? '<button class="chip" id="oat-reset-fonts">恢复默认字体</button>' : ''}
          </div>
        </div>

        <div class="sec">
          <div class="sec-title">阅读排版与台词高亮</div>
          <div class="row">
            <span class="label">台词高亮</span>
            <div class="chips">${dlgChips}</div>
          </div>
          <div class="row">
            <span class="label">字号</span>
            <input type="range" min="11" max="20" step="0.5" value="${prefs.fontSize}" data-range="fontSize" />
            <span class="val">${prefs.fontSize}px</span>
          </div>
          <div class="row">
            <span class="label">行距</span>
            <input type="range" min="1.5" max="2.2" step="0.04" value="${prefs.lineHeight}" data-range="lineHeight" />
            <span class="val">${prefs.lineHeight.toFixed(2)}</span>
          </div>
          <div class="row">
            <span class="label">段距</span>
            <input type="range" min="0.4" max="1.5" step="0.05" value="${prefs.paragraphGap}" data-range="paragraphGap" />
            <span class="val">${prefs.paragraphGap.toFixed(2)}em</span>
          </div>
          <div class="row">
            <span class="label">字重</span>
            <div class="chips">${weightChips}</div>
          </div>
          <div class="row">
            <span class="label">首行缩进 (2em)</span>
            <button class="switch ${prefs.paragraphIndent ? 'on' : ''}" data-toggle="paragraphIndent"></button>
          </div>
          <div class="row">
            <span class="label">宣纸微颗粒质感</span>
            <button class="switch ${prefs.paperGrain ? 'on' : ''}" data-toggle="paperGrain"></button>
          </div>
          <div class="row">
            <span class="label">输入框风格</span>
            <div class="chips">${compChips}</div>
          </div>
        </div>

        <div class="sec">
          <div class="sec-title">自定义壁纸与通透度</div>
          <div class="row">
            <span class="label">壁纸遮罩</span>
            <input type="range" min="0" max="0.85" step="0.01" value="${prefs.veilOpacity}" data-range="veilOpacity" />
            <span class="val">${veilPct}%</span>
          </div>
          <div class="row">
            <div class="chips">${veilPresets}</div>
          </div>
          <div class="row">
            <span class="label">左侧栏不透明</span>
            <input type="range" min="0" max="0.96" step="0.01" value="${prefs.sidebarOpacity}" data-range="sidebarOpacity" />
            <span class="val">${sidebarPct}%</span>
          </div>
          <div class="row">
            <span class="label">右侧栏不透明</span>
            <input type="range" min="0" max="0.96" step="0.01" value="${prefs.rightSidebarOpacity}" data-range="rightSidebarOpacity" />
            <span class="val">${rightSidebarPct}%</span>
          </div>
          <div class="path-row">
            <input type="text" class="field" id="oat-bg-path" placeholder="本地壁纸路径（如 D:\\壁纸\\bg.png）" value="${escapeHtml(prefs.customBgPath)}" />
            <button class="path-btn" id="oat-apply-bg-path">应用</button>
          </div>
          <div class="path-row">
            <input type="text" class="field" id="oat-hdr-path" placeholder="本地顶栏图路径（可选）" value="${escapeHtml(prefs.customHeaderPath)}" />
            <button class="path-btn" id="oat-apply-hdr-path">应用</button>
          </div>
          <div class="img-actions">
            <button class="chip" id="oat-pick-bg">${images.customBg ? '选择壁纸文件' : '自选壁纸文件'}</button>
            ${(images.customBg || prefs.customBgPath) ? '<button class="chip" id="oat-clear-bg">清除壁纸</button>' : ''}
            <button class="chip" id="oat-pick-hdr">${images.customHeader ? '选择顶栏文件' : '自选顶栏文件'}</button>
            ${(images.customHeader || prefs.customHeaderPath) ? '<button class="chip" id="oat-clear-hdr">清除顶栏</button>' : ''}
          </div>
          <div class="notice" id="oat-notice">${escapeHtml(statusNotice)}</div>
        </div>
      </div>
    `;

    const fab = shadowRoot.getElementById('oat-fab');
    let dragStartY = 0, startTop = prefs.fabTop, dragged = false;
    fab.addEventListener('pointerdown', (e) => {
      dragStartY = e.clientY;
      startTop = prefs.fabTop;
      dragged = false;
      fab.setPointerCapture(e.pointerId);
    });
    fab.addEventListener('pointermove', (e) => {
      if (!fab.hasPointerCapture(e.pointerId)) return;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dy) > 4) dragged = true;
      const nextTop = Math.max(52, Math.min(window.innerHeight - 64, startTop + dy));
      fab.style.top = `${nextTop}px`;
    });
    fab.addEventListener('pointerup', (e) => {
      if (fab.hasPointerCapture(e.pointerId)) fab.releasePointerCapture(e.pointerId);
      if (dragged) {
        const nextTop = Math.round(parseFloat(fab.style.top) || prefs.fabTop);
        updatePrefs({ fabTop: nextTop });
      } else {
        panelOpen = !panelOpen;
        renderPanelContent();
      }
    });

    shadowRoot.getElementById('oat-close')?.addEventListener('click', () => {
      panelOpen = false;
      renderPanelContent();
    });

    shadowRoot.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-toggle');
        updatePrefs({ [key]: !prefs[key] });
      });
    });

    shadowRoot.querySelectorAll('[data-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updatePrefs({ theme: btn.getAttribute('data-theme'), enabled: true });
      });
    });

    shadowRoot.querySelectorAll('[data-dlg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updatePrefs({ dialogueHighlight: btn.getAttribute('data-dlg') });
      });
    });

    shadowRoot.querySelectorAll('[data-veil-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = Number(btn.getAttribute('data-veil-val'));
        updatePrefs({ veilOpacity: v });
      });
    });

    shadowRoot.querySelectorAll('[data-weight]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updatePrefs({ fontWeight: Number(btn.getAttribute('data-weight')) });
      });
    });

    shadowRoot.querySelectorAll('[data-comp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updatePrefs({ composerStyle: btn.getAttribute('data-comp') });
      });
    });

    const comboControllers = [];
    function closeAllCombos(exceptWrap) {
      for (let i = 0; i < comboControllers.length; i++) {
        if (comboControllers[i].wrap !== exceptWrap) {
          comboControllers[i].close(true);
        }
      }
    }
    closeActiveCombos = closeAllCombos;

    function setupFontCombobox(cfg) {
      const wrap = shadowRoot.getElementById(cfg.wrapId);
      const input = shadowRoot.getElementById(cfg.inputId);
      const toggleBtn = shadowRoot.getElementById(cfg.toggleId);
      const clearBtn = shadowRoot.getElementById(cfg.clearId);
      const menu = shadowRoot.getElementById(cfg.menuId);
      if (!wrap || !input || !menu) return;

      let isOpen = false;
      let hlIndex = -1;
      let visibleItems = [];
      let composing = false;
      const savedLabel = getFontDisplayLabel(cfg.list, cfg.currentFamily);

      function renderMenu(query) {
        const q = String(query || '').trim();
        const filtered = filterFontItems(cfg.list, q);
        visibleItems = [];

        const parts = [];
        const metaText = q
          ? `匹配 ${filtered.length} / ${cfg.list.length} 款`
          : `共 ${cfg.list.length} 款本机字体，可直接输入筛选`;
        parts.push(`<div class="combo-meta">${escapeHtml(metaText)}</div>`);

        if (!q || '跟随默认'.includes(q) || '默认'.includes(q) || 'default'.includes(q.toLowerCase())) {
          const isDef = !cfg.currentFamily;
          visibleItems.push({ family: '', label: '跟随默认' });
          parts.push(
            `<div class="combo-opt ${isDef ? 'selected' : ''}" data-font-idx="0" data-font-val="">` +
              `<span class="combo-opt-name">跟随默认</span>` +
              `${isDef ? '<span class="combo-opt-mark">✓</span>' : ''}` +
            `</div>`
          );
        }

        if (filtered.length === 0 && visibleItems.length === 0) {
          parts.push(`<div class="combo-empty">未找到匹配的字体</div>`);
        } else {
          for (let i = 0; i < filtered.length; i++) {
            const item = filtered[i];
            const idx = visibleItems.length;
            visibleItems.push(item);
            const isSel = item.family === cfg.currentFamily || (Array.isArray(item.aliases) && item.aliases.includes(cfg.currentFamily));
            const previewStack = (Array.isArray(item.aliases) && item.aliases.length ? item.aliases : [item.family])
              .map(quoteFontFamily)
              .filter(Boolean)
              .join(', ');
            parts.push(
              `<div class="combo-opt ${isSel ? 'selected' : ''}" data-font-idx="${idx}" data-font-val="${escapeHtml(item.family)}" title="${escapeHtml(item.label)}">` +
                `<span class="combo-opt-name" style="font-family:${escapeHtml(previewStack)}, sans-serif">${escapeHtml(item.label)}</span>` +
                `${isSel ? '<span class="combo-opt-mark">✓</span>' : ''}` +
              `</div>`
            );
          }
        }

        menu.innerHTML = parts.join('');
        hlIndex = q && visibleItems.length > 0 ? 0 : -1;
        syncHighlight();
      }

      function syncHighlight() {
        const opts = menu.querySelectorAll('.combo-opt');
        opts.forEach((el) => {
          const idx = Number(el.getAttribute('data-font-idx'));
          const active = idx === hlIndex;
          el.classList.toggle('hl', active);
          if (active) {
            el.scrollIntoView({ block: 'nearest' });
          }
        });
      }

      function open(query) {
        closeAllCombos(wrap);
        isOpen = true;
        wrap.classList.add('open');
        renderMenu(query);
      }

      function close(restore) {
        if (!isOpen && !restore) return;
        isOpen = false;
        hlIndex = -1;
        wrap.classList.remove('open');
        if (restore) {
          input.value = savedLabel;
        }
      }

      function commitSelection(family) {
        close(false);
        cfg.onSelect(family);
      }

      input.addEventListener('focus', () => {
        const isUneditedSaved = savedLabel && input.value === savedLabel;
        open(isUneditedSaved ? '' : input.value);
        if (isUneditedSaved) {
          setTimeout(() => {
            try { input.select(); } catch {}
          }, 0);
        }
      });

      input.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isOpen) {
          const isUneditedSaved = savedLabel && input.value === savedLabel;
          open(isUneditedSaved ? '' : input.value);
        }
      });

      input.addEventListener('compositionstart', () => {
        composing = true;
      });
      input.addEventListener('compositionend', () => {
        composing = false;
        open(input.value);
      });

      input.addEventListener('input', () => {
        open(input.value);
      });

      input.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (composing) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (!isOpen) {
            open(input.value === savedLabel ? '' : input.value);
            return;
          }
          if (visibleItems.length > 0) {
            hlIndex = (hlIndex + 1) % visibleItems.length;
            syncHighlight();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (!isOpen) {
            open(input.value === savedLabel ? '' : input.value);
            return;
          }
          if (visibleItems.length > 0) {
            hlIndex = (hlIndex - 1 + visibleItems.length) % visibleItems.length;
            syncHighlight();
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (isOpen && visibleItems.length > 0) {
            const pick = visibleItems[hlIndex >= 0 ? hlIndex : 0];
            if (pick) commitSelection(pick.family);
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          close(true);
          input.blur();
        }
      });

      toggleBtn?.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
      toggleBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isOpen) {
          close(true);
        } else {
          input.focus();
          open('');
        }
      });

      clearBtn?.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
      clearBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        commitSelection('');
      });

      menu.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        const opt = e.target?.closest?.('.combo-opt');
        if (opt) {
          e.preventDefault();
          const val = opt.getAttribute('data-font-val') || '';
          commitSelection(val);
        }
      });

      comboControllers.push({ wrap, close });
    }

    setupFontCombobox({
      wrapId: 'oat-combo-en',
      inputId: 'oat-font-en-input',
      toggleId: 'oat-font-en-toggle',
      clearId: 'oat-font-en-clear',
      menuId: 'oat-font-en-menu',
      list: systemFonts.en,
      currentFamily: prefs.fontEn,
      onSelect: (val) => updatePrefs({ fontEn: val }),
    });

    setupFontCombobox({
      wrapId: 'oat-combo-zh',
      inputId: 'oat-font-zh-input',
      toggleId: 'oat-font-zh-toggle',
      clearId: 'oat-font-zh-clear',
      menuId: 'oat-font-zh-menu',
      list: systemFonts.zh,
      currentFamily: prefs.fontZh,
      onSelect: (val) => updatePrefs({ fontZh: val }),
    });

    shadowRoot.getElementById('oat-panel')?.addEventListener('mousedown', (e) => {
      const hitCombo = e.target?.closest?.('.combo');
      if (!hitCombo) closeAllCombos(null);
    });

    shadowRoot.getElementById('oat-refresh-fonts')?.addEventListener('click', () => {
      showNotice('正在扫描本机已安装字体...');
      const nEl = shadowRoot.getElementById('oat-notice');
      if (nEl) {
        nEl.textContent = statusNotice;
        nEl.style.display = 'block';
      }
      callBridge('refreshFonts', {});
    });

    shadowRoot.getElementById('oat-reset-fonts')?.addEventListener('click', () => {
      updatePrefs({ fontEn: '', fontZh: '' });
    });

    shadowRoot.querySelectorAll('[data-range]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.getAttribute('data-range');
        const val = Number(input.value);
        prefs = normalizePrefs({ ...prefs, [key]: val });
        const valEl = input.parentElement?.querySelector('.val');
        if (valEl) {
          if (key === 'fontSize') valEl.textContent = `${val}px`;
          else if (key === 'paragraphGap') valEl.textContent = `${val.toFixed(2)}em`;
          else if (key === 'veilOpacity' || key === 'sidebarOpacity' || key === 'rightSidebarOpacity') valEl.textContent = `${Math.round(val * 100)}%`;
          else valEl.textContent = val.toFixed(2);
        }
        if (key === 'veilOpacity') {
          shadowRoot.querySelectorAll('[data-veil-val]').forEach((chip) => {
            const pv = Number(chip.getAttribute('data-veil-val'));
            chip.classList.toggle('active', Math.abs(val - pv) < 0.015);
          });
        }
        applyTheme(true);
      });
      input.addEventListener('change', () => {
        callBridge('savePrefs', { payload: prefs });
      });
    });

    const bgPathInput = shadowRoot.getElementById('oat-bg-path');
    const hdrPathInput = shadowRoot.getElementById('oat-hdr-path');
    const applyLocalBgPath = () => {
      const fp = String(bgPathInput?.value || '').trim();
      callBridge('setLocalImagePath', { key: 'customBg', filePath: fp });
    };
    const applyLocalHdrPath = () => {
      const fp = String(hdrPathInput?.value || '').trim();
      callBridge('setLocalImagePath', { key: 'customHeader', filePath: fp });
    };

    shadowRoot.getElementById('oat-apply-bg-path')?.addEventListener('click', applyLocalBgPath);
    bgPathInput?.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') applyLocalBgPath();
    });
    shadowRoot.getElementById('oat-apply-hdr-path')?.addEventListener('click', applyLocalHdrPath);
    hdrPathInput?.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') applyLocalHdrPath();
    });

    shadowRoot.getElementById('oat-pick-bg')?.addEventListener('click', () => {
      pickLocalImage(1920, 0.85, (dataUrl) => {
        prefs = normalizePrefs({ ...prefs, customBgPath: '' });
        images.customBg = dataUrl;
        applyTheme();
        callBridge('saveImage', { key: 'customBg', dataUrl });
      });
    });
    shadowRoot.getElementById('oat-clear-bg')?.addEventListener('click', () => {
      prefs = normalizePrefs({ ...prefs, customBgPath: '' });
      images.customBg = '';
      applyTheme();
      callBridge('clearImage', { key: 'customBg' });
    });
    shadowRoot.getElementById('oat-pick-hdr')?.addEventListener('click', () => {
      pickLocalImage(1600, 0.85, (dataUrl) => {
        prefs = normalizePrefs({ ...prefs, customHeaderPath: '' });
        images.customHeader = dataUrl;
        applyTheme();
        callBridge('saveImage', { key: 'customHeader', dataUrl });
      });
    });
    shadowRoot.getElementById('oat-clear-hdr')?.addEventListener('click', () => {
      prefs = normalizePrefs({ ...prefs, customHeaderPath: '' });
      images.customHeader = '';
      applyTheme();
      callBridge('clearImage', { key: 'customHeader' });
    });
  }

  function updatePanelUI() {
    if (shadowRoot) renderPanelContent();
  }

  function mountUI() {
    let host = document.getElementById(UI_HOST_ID);
    if (!host && document.body) {
      host = document.createElement('div');
      host.id = UI_HOST_ID;
      host.setAttribute('translate', 'no');
      host.setAttribute('data-ag-no-i18n', '1');
      host.setAttribute('data-ag-oat-no-i18n', '1');
      shadowRoot = host.attachShadow({ mode: 'open' });
      document.body.appendChild(host);
    } else if (host && host.shadowRoot) {
      shadowRoot = host.shadowRoot;
    }
    renderPanelContent();
  }

  // =========================================================
  // 8. 外部同步 & 卸载钩子
  // =========================================================
  window.__agOatCreamApplyState = function (state) {
    if (state?.prefs) prefs = normalizePrefs(state.prefs);
    if (state?.images) images = { ...images, ...state.images };
    if (state?.fonts && Array.isArray(state.fonts.zh) && Array.isArray(state.fonts.en)) {
      systemFonts = { zh: state.fonts.zh, en: state.fonts.en };
    }
    if (typeof state?.notice === 'string' && state.notice) {
      showNotice(state.notice);
    }
    applyTheme();
  };

  window.__agOatCreamCleanup = function () {
    document.removeEventListener('mousedown', onDocMouseDown, true);
    window.removeEventListener('resize', onWindowResize);
    closeActiveCombos = null;
    if (dialogueTimer) { clearTimeout(dialogueTimer); dialogueTimer = null; }
    if (sidePanelTimer) { clearTimeout(sidePanelTimer); sidePanelTimer = null; }
    if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
    if (dialogueObserver) { dialogueObserver.disconnect(); dialogueObserver = null; }
    clearDialogueHighlights();
    clearSidePanelMarks();
    if (i18nTranslator) {
      try { i18nTranslator.destroy(); } catch {}
      i18nTranslator = null;
    }
    document.documentElement.removeAttribute('data-agy-oat-cream');
    document.documentElement.removeAttribute('data-agy-oat-theme');
    document.getElementById(STYLE_ID)?.remove();
    document.getElementById(BG_LAYER_ID)?.remove();
    document.getElementById(UI_HOST_ID)?.remove();
    window.__agOatCreamInstalled = false;
  };

  // Boot
  window.__agOatCreamInstalled = true;
  mountUI();
  applyTheme();
  startDialogueObserver();
})();
