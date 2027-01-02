const topics = [['All topics','ሁሉም'],['Newcomers','ለአዲስ መጤዎች'],['Education','ትምህርት'],['Jobs','ሥራ'],['Health','ጤና'],['Daily needs','የዕለት ተዕለት ፍላጎቶች']];
const areas = {DMV:['All areas','ሁሉም አካባቢዎች'],DC:['Washington, DC','ዋሽንግተን ዲሲ'],MD:['Maryland','ሜሪላንድ'],VA:['Virginia','ቨርጂኒያ']};

function normalizeSearch(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/ሥ/g, 'ስ')
    .replace(/[።፣.,!?]/g, ' ')
    .trim();
}

function matches(item, area, query, topic) {
  if (topic && item.topic !== topic) return false;
  if (area !== 'DMV' && item.area !== 'DMV' && item.area !== area) return false;
  const words = normalizeSearch([item.name,item.area,...areas[item.area],...topics[item.topic],...item.info,item.tags].join(' '));
  return normalizeSearch(query).split(/\s+/).every(word => words.includes(word));
}

if (typeof module !== 'undefined') module.exports = { matches };
