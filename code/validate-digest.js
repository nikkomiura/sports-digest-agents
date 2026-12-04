const digest = $('Writer agent').first().json.output;
const articles = $('Aggregate').first().json.data;
const urls = (digest.match(/https?:\/\/[^\s)]+/g) || []).map(u => u.replace(/[.,;]+$/, ''));
const known = new Set(articles.map(a => a.link));
const used = articles.filter(a => urls.includes(a.link));

// Number check: every number in the digest must appear in the source text
const srcText = used.map(a => a.title + ' ' + (a.contentSnippet || '')).join(' ');
const digestNoUrls = digest.replace(/https?:\/\/\S+/g, '');
const nums = digestNoUrls.match(/\d+(?:[-–]\d+)?/g) || [];
const unsupportedNumbers = [...new Set(nums.filter(n => !new RegExp('(^|[^\\d])' + n + '([^\\d]|$)').test(srcText)))];

return [{ json: {
  output: digest,
  sources: used.map(a => a.title + ' | ' + a.link + ' | ' + (a.contentSnippet || '')).join('\n'),
  unknownUrls: urls.filter(u => !known.has(u)),
  linksOk: urls.length > 0 && urls.every(u => known.has(u)),
  unsupportedNumbers,
  numbersOk: unsupportedNumbers.length === 0
}}];
