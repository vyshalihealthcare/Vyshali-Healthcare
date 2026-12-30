(async function () {
  try {
    const response = await fetch('/health-tips.json', {cache: 'no-cache'});
    if (!response.ok) return;
    const items = await response.json();
    const today = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date());
    const part = type => today.find(p => p.type === type)?.value;
    const key = [part('year'),part('month'),part('day')].join('-');
    const eligible = items.filter(t => /^\d{4}-\d{2}-\d{2}$/.test(t.date) && t.date <= key && typeof t.title === 'string' && typeof t.body === 'string' && typeof t.department === 'string' && typeof t.source === 'string' && typeof t.url === 'string' && /^https:\/\//.test(t.url));
    const tip = eligible.sort((a,b) => b.date.localeCompare(a.date))[0];
    if (!tip) return;
    document.getElementById('tip-department').textContent = tip.department;
    document.getElementById('health-tip-title').textContent = tip.title;
    document.getElementById('tip-body').textContent = tip.body;
    const source = document.getElementById('tip-source');
    source.href = tip.url;
    source.textContent = 'Source: ' + tip.source;
    document.getElementById('tip-date').textContent = tip.date === key ? 'of the day' : '· ' + new Intl.DateTimeFormat('en-IN', {day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(tip.date + 'T00:00:00Z'));
  } catch (e) {
    // Keep the static sourced fallback when the network or data is unavailable.
  }
})();
