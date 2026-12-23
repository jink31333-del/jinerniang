// 锦二娘讲史：SillyTavern 入口。人物和书页都在 erniang.js，这里只管和酒馆打交道。
import { start } from './erniang.js';

const KEY = 'jinerniang';
const base = new URL('.', import.meta.url).href;
const ctx = () => SillyTavern.getContext();
const lastMes = () => { const a = document.querySelectorAll('#chat .mes'); return a[a.length - 1] || null; };
// 屏幕上真正看得见的正文；隐藏的思维链、折叠的推理都不算
const seen = m => { const t = m && m.getAttribute('is_user') !== 'true' && m.querySelector('.mes_text'); return t ? t.innerText.replace(/[\s.…]/g, '') : ''; };

async function init() {
  const c = ctx(), all = c.extensionSettings;
  if (!all[KEY]) all[KEY] = {};
  const json = async f => { const r = await fetch(base + 'data/' + f); if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); };
  const jin = await start({
    settings: all[KEY],
    save: () => ctx().saveSettingsDebounced(),
    img: f => base + 'img/' + f,
    json,
    ground: ['#form_sheld', '#send_form'],
    yieldTo: 'dzxr',          // 大周版在场就让位
  });

  // 等消息
  let timer = 0, began = 0, before = '';
  const end = () => { clearInterval(timer); timer = 0; jin.waiting(false); };
  const begin = (type, _o, dry) => {
    if (dry || type === 'quiet' || type === 'impersonate') return;
    clearInterval(timer); began = Date.now();
    const old = lastMes(), n = old && old.getAttribute('mesid'); before = seen(old);
    jin.waiting(true);
    timer = setInterval(() => {
      const m = lastMes(), now = seen(m);
      const fresh = m && m.getAttribute('mesid') !== n;
      // 续写：比原来长了；重写或左右滑：和原来不一样且不是空的
      if ((fresh && now.length > 6) || (!fresh && now.length > 6 && now !== before && !before.startsWith(now)) || Date.now() - began > 6e5) end();
    }, 300);
  };
  const { eventSource: es, event_types: et } = c;
  es.on(et.GENERATION_STARTED, begin);
  [et.GENERATION_ENDED, et.GENERATION_STOPPED, et.CHAT_CHANGED].forEach(e => e && es.on(e, end));

  // 扩展面板
  const box = document.querySelector('#extensions_settings2') || document.querySelector('#extensions_settings');
  if (box) {
    const d = document.createElement('div'); d.className = 'jinerniang-settings';
    d.innerHTML = `<div class="inline-drawer"><div class="inline-drawer-toggle inline-drawer-header"><b>锦二娘讲史</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
<div class="inline-drawer-content"><label class="checkbox_label"><input type="checkbox" data-k="show"><span>让二娘出来走动</span></label>
<label class="checkbox_label"><input type="checkbox" data-k="wait"><span>等消息时讲史</span></label>
<label class="checkbox_label"><input type="checkbox" data-k="idle"><span>平时也念叨</span></label>
<div class="menu_button" data-open>翻开史书</div></div></div>`;
    d.querySelectorAll('[data-k]').forEach(i => { i.checked = jin.get(i.dataset.k); i.addEventListener('change', () => jin.set(i.dataset.k, i.checked)); });
    jin.onChange((k, v) => { const i = d.querySelector(`[data-k="${k}"]`); if (i) i.checked = v; });
    d.querySelector('[data-open]').addEventListener('click', () => jin.open());
    box.append(d);
  }
  // 魔棒菜单里也放一个入口
  const menu = document.querySelector('#extensionsMenu');
  if (menu) {
    const b = document.createElement('div'); b.className = 'list-group-item flex-container flexGap5 interactable'; b.tabIndex = 0;
    b.innerHTML = '<div class="fa-solid fa-book-open extensionsMenuExtensionButton"></div>翻开史书';
    b.addEventListener('click', () => jin.open()); menu.append(b);
  }
}
init().catch(e => console.error('[锦二娘讲史] 没能出来：', e));
