const $ = (id) => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
let lang = 'en';
const say = (ar, en) => (lang === 'ar' ? ar : en);

/* ---------- the controls ---------- */
const asks = all('.ask');

// An Arabic word is found with or without its article, and however its hamza, its last ya or its ta marbuta is typed
const plain = (text) => text.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/(^|[^\u0621-\u064a])[وفبك]?ال(?=[\u0621-\u064a]{3})/g, '$1').replace(/(^|[^\u0621-\u064a])[وف]?لل(?=[\u0621-\u064a]{3})/g, '$1');

function filterControls() {
  const group = Number($('igFilter').value);
  const words = plain($('searchControl').value.trim());
  const number = /^\d+(\.\d+)?$/.test(words); // 8 is a control and 8.2 a safeguard, so 18.2 does not answer to 8.2
  let controls = 0;
  let safeguards = 0;
  asks.forEach((ask) => {
    let hits = 0;
    const inTitle = !words || (number ? ask.id === `c${words}` : plain(`${ask.querySelector('summary').textContent} ${ask.querySelector('.inside > p').textContent}`).includes(words));
    all('.guards li', ask).forEach((li) => {
      const inLine = number ? li.querySelector('.code').textContent === words : plain(li.textContent).includes(words);
      const show = Number(li.dataset.g) <= group && (inTitle || inLine);
      li.hidden = !show;
      if (show) hits += 1;
    });
    all('.cells i', ask).forEach((cell) => cell.classList.toggle('off', Number(cell.dataset.g) > group));
    ask.hidden = !hits;
    if (hits) controls += 1;
    safeguards += hits;
  });
  if (words && controls === 1) asks.find((ask) => !ask.hidden).open = true;
  $('none').hidden = controls > 0;
  $('count').textContent = say(`الضوابط ${controls} والإجراءات ${safeguards}`, `${controls} ${controls === 1 ? 'control' : 'controls'}, ${safeguards} ${safeguards === 1 ? 'safeguard' : 'safeguards'}`);
}

/* ---------- the group ---------- */
const totals = { 1: 56, 2: 130, 3: 153 };
const answer = (name) => Number(document.querySelector(`input[name="${name}"]:checked`)?.value || 0);

function showGroup() {
  const box = $('groupResult');
  const [data, harm, team] = ['data', 'harm', 'team'].map(answer);
  box.classList.toggle('waiting', !data || !harm || !team);
  if (!data || !harm || !team) {
    box.innerHTML = `<p>${say('أجب عن الأسئلة الثلاثة فتظهر مجموعتك هنا.', 'Answer the three questions and your group appears here.')}</p>`;
    return;
  }
  // The data and the harm decide the group, the team only says how fast it can be reached
  const group = Math.max(data, harm);
  const text = {
    1: say('تطلب المجموعة الأولى 56 إجراء لا غنى عنها لأي مؤسسة.', 'IG1 asks for 56 safeguards, the ones no organization can do without.'),
    2: say('تطلب المجموعة الثانية 130 إجراء، أي إجراءات الأولى وعددها 56 ومعها 74 إجراء.', 'IG2 asks for 130 safeguards: the 56 of IG1 and 74 more.'),
    3: say('تطلب المجموعة الثالثة الإجراءات كلها وعددها 153.', 'IG3 asks for all 153 safeguards.')
  }[group];
  const small = team < group ? `<p>${say('فريقك أصغر مما تحتاج إليه هذه المجموعة، فابدأ بالأولى ثم زد الفريق أو استعن بمقدم خدمة كلما تقدمت.', 'Your team is smaller than this group needs. Begin with IG1, then add people or a service provider as you move on.')}</p>` : '';
  box.innerHTML = `<strong>IG${group}</strong><p>${text}</p>${small}<button type="button" class="btn" data-list="${group}">${say(`نزل قائمة الإجراءات (${totals[group]})`, `Download the ${totals[group]} safeguards`)}</button>`;
}

// The list of a group as a table to fill in, in the language of the page
function downloadList(group) {
  const cell = (x) => `"${String(x).replace(/"/g, '""')}"`;
  const lines = [[say('الرقم', 'Number'), say('الإجراء الوقائي', 'Safeguard'), say('المجموعة', 'Group'), say('الحالة', 'State'), say('المسؤول', 'Owner'), say('ملاحظات', 'Notes')]];
  all('.guards li').filter((li) => Number(li.dataset.g) <= group).forEach((li) => {
    lines.push([li.querySelector('.code').textContent, li.querySelector(`.t .${lang}`).textContent, `IG${li.dataset.g}`, '', '', '']);
  });
  const url = URL.createObjectURL(new Blob(['\ufeff' + lines.map((l) => l.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `cis-controls-ig${group}-${lang}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- the five levels ---------- */
const levels = [['أولي', 'Initial'], ['قيد التطوير', 'Developing'], ['محدد', 'Defined'], ['مدار', 'Managed'], ['محسن', 'Optimized']];

function showLevel(scale) {
  const steps = all('label', scale);
  const chosen = steps.findIndex((s) => s.querySelector('input').checked);
  steps.forEach((s, i) => s.classList.toggle('done', i <= chosen));
  const verdict = scale.querySelector('.verdict');
  verdict.classList.toggle('waiting', chosen < 0);
  if (chosen < 0) { verdict.textContent = say('اختر واحدا من المستويات الخمسة.', 'Choose one of the five.'); return; }
  const name = say(...levels[chosen]);
  const next = steps[chosen + 1]?.querySelector(`.${lang}`).textContent;
  verdict.textContent = next
    ? say(`المستوى ${chosen + 1}، ${name}، والمستوى الذي بعده: ${next}`, `Level ${chosen + 1}, ${name}. The next level: ${next[0].toLowerCase()}${next.slice(1)}`)
    : say(`المستوى ${chosen + 1}، ${name}، وبقي أن تحافظ عليه.`, `Level ${chosen + 1}, ${name}. What is left is to keep it there.`);
}

/* ---------- language ---------- */
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = say('rtl', 'ltr');
  document.title = say('الأداة التعليمية لضوابط CIS: الضوابط في 18 سؤالا', 'CIS Controls Education Tool: the controls in 18 questions');
  $('langToggle').textContent = say('English', 'العربية');
  $('langToggle').lang = say('en', 'ar');
  all('option[data-ar]').forEach((o) => { o.textContent = o.dataset[lang]; });
  $('searchControl').placeholder = $('searchControl').dataset[lang];
  filterControls();
  showGroup();
  all('.scale').forEach(showLevel);
}

$('langToggle').addEventListener('click', () => setLanguage(say('en', 'ar')));
$('igFilter').addEventListener('change', filterControls);
$('searchControl').addEventListener('input', filterControls);
$('groupForm').addEventListener('change', showGroup);
all('.scale').forEach((scale) => scale.addEventListener('change', () => showLevel(scale)));
document.addEventListener('click', (e) => {
  const list = e.target.closest('[data-list]');
  if (list) downloadList(Number(list.dataset.list));
});
setLanguage(new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');
