const $ = selector => document.querySelector(selector);
const topics = [['All topics','ሁሉም'],['Newcomers','ለአዲስ መጤዎች'],['Education','ትምህርት'],['Jobs','ሥራ'],['Health','ጤና'],['Daily needs','የዕለት ተዕለት ፍላጎቶች']];
const areas = {DMV:['All areas','ሁሉም አካባቢዎች'],DC:['Washington, DC','ዋሽንግተን ዲሲ'],MD:['Maryland','ሜሪላንድ'],VA:['Virginia','ቨርጂኒያ']};
const colors = ['', '#d8efdf','#ffedbd','#e2e9ff','#ffe2dc','#ebe5fa'];
let lang = 0, topic = 0, resources = [];
const t = (en,am) => lang ? am : en;
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function matches(item,area,query) {
  if (topic && item.topic !== topic) return false;
  if (area !== 'DMV' && item.area !== 'DMV' && item.area !== area) return false;
  const words = [item.name,item.area,...areas[item.area],...topics[item.topic],...item.info,item.tags].join(' ').toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(word => words.includes(word));
}
function render() {
  const cards = $('#cards');
  const results = resources.filter(item => matches(item,$('select').value,$('input').value));
  $('#clear').hidden = !topic && !$('input').value && $('select').value === 'DMV';
  $('h2').textContent = t(results.length + (results.length===1?' resource':' resources'),results.length+(results.length===1?' የአገልግሎት ምንጭ':' የአገልግሎት ምንጮች'));
  cards.replaceChildren();
  if (!results.length) cards.textContent = t('No matches. Try another word or clear the filters.','ውጤት አልተገኘም። ሌላ ቃል ይሞክሩ ወይም ማጣሪያዎቹን ያጽዱ።');
  for (const item of results) {
    const card = element('article','');
    const meta = element('div','');
    const tag = element('span',topics[item.topic][lang]);
    tag.style.background = colors[item.topic];
    meta.append(tag,areas[item.area][lang]);
    const link = element('a',t('Visit website','ድረ ገጹን ይክፈቱ'));
    link.href = item.url;
    link.setAttribute('aria-label',link.textContent+' · '+item.name);
    const title = element('h3',item.name);
    title.lang = 'en';
    card.append(meta,title,element('p',item.info[lang]),link);
    cards.append(card);
  }
}
function refresh() {
  document.documentElement.lang = lang ? 'am':'en';
  $('.switch').querySelectorAll('button').forEach((button,i)=>{
    button.setAttribute('aria-pressed',i===lang);
    button.onclick=()=>{lang=i;refresh()};
  });
  $('#intro').textContent=t('Ethiopian community · DMV','የኢትዮጵያውያን ማኅበረሰብ · DMV');
  $('h1').textContent=t('What do you need?','ምን ያስፈልግዎታል?');
  $('input').placeholder=t('Search jobs, English classes, clinics…','ሥራ፣ ትምህርት፣ ክሊኒክ ይፈልጉ…');
  $('input').setAttribute('aria-label',$('input').placeholder);
  const select=$('select');
  select.setAttribute('aria-label',t('Area','አካባቢ'));
  const area=select.value || 'DMV';
  select.replaceChildren(...Object.entries(areas).map(([code,names])=>new Option(names[lang],code)));
  select.value=area;
  $('nav').replaceChildren(...topics.map((names,i)=>{
    const button=element('button',names[lang]);
    button.setAttribute('aria-pressed',topic===i);
    button.onclick=()=>{topic=i;refresh();$('nav').children[i].focus()};
    return button;
  }));
  $('#clear').textContent=t('Clear filters','ማጣሪያዎችን ያጽዱ');
  $('footer').textContent=t('Check availability and language support with each provider. Some websites are in English only.','የአገልግሎቱንና የቋንቋ ድጋፍን መገኘት ከአቅራቢው ጋር ያረጋግጡ። አንዳንድ ድረ ገጾች በእንግሊዝኛ ብቻ ናቸው።');
  render();
}
$('input').oninput=render;
$('select').onchange=render;
$('#clear').onclick=()=>{topic=0;$('input').value='';$('select').value='DMV';refresh();$('input').focus()};
fetch('resources.json').then(response=>response.json()).then(data=>{
  resources=data;
  refresh();
}).catch(()=>{$('h1').textContent='Please reload the page · ገጹን እንደገና ይክፈቱ'});
