const FORMAT_META = {
  'dry-dog': { kcal: 1650, median: 2.29, label: 'US dry dog kibble' },
  'dry-cat': { kcal: 1650, median: 3.15, label: 'US dry cat kibble' },
  'wet-dog': { kcal: 460, median: 4.85, label: 'US wet dog food' },
  'wet-cat': { kcal: 460, median: 6.40, label: 'US wet cat food' },
  'freeze-dried': { kcal: 2100, median: 31.99, label: 'US freeze-dried raw' },
  'air-dried': { kcal: 2000, median: 16.50, label: 'US air-dried food' },
  'litter': { kcal: 0, median: 0.72, label: 'US cat litter' },
};

const ACTIVITY_MULT = {
  low: { dog: 1.4, cat: 1.15 },
  normal: { dog: 1.6, cat: 1.25 },
  active: { dog: 2.0, cat: 1.45 },
  puppy: { dog: 2.4, cat: 2.0 },
};

const $ = (id) => document.getElementById(id);

function setTab(which) {
  const isUnit = which === 'unit';
  $('tab-unit').classList.toggle('active', isUnit);
  $('tab-unit').setAttribute('aria-selected', String(isUnit));
  $('tab-monthly').classList.toggle('active', !isUnit);
  $('tab-monthly').setAttribute('aria-selected', String(!isUnit));
  $('panel-unit').classList.toggle('hidden', !isUnit);
  $('panel-monthly').classList.toggle('hidden', isUnit);
}

function recalc() {
  const price = Math.max(0.01, parseFloat($('price').value) || 0);
  const count = Math.max(1, parseInt($('count').value, 10) || 1);
  const weight = Math.max(0.01, parseFloat($('weight').value) || 0);
  const unit = $('unit').value;
  const fmtKey = $('format').value;
  const fmt = FORMAT_META[fmtKey] || FORMAT_META['dry-dog'];

  let totalLb = weight * count;
  if (unit === 'oz') totalLb = (weight * count) / 16;
  else if (unit === 'kg') totalLb = weight * count * 2.20462;

  const totalOz = totalLb * 16;
  const pplb = price / totalLb;
  const ppoz = price / totalOz;
  const pp1k = fmt.kcal > 0 ? (pplb / fmt.kcal) * 1000 : null;

  $('out-pplb').textContent = `$${pplb.toFixed(2)}/lb`;
  $('out-ppoz').textContent = `$${ppoz.toFixed(2)}/oz`;
  $('out-kcal').textContent = pp1k !== null ? `~$${pp1k.toFixed(2)}` : 'N/A';
  $('out-net').textContent = totalLb >= 1 ? `${totalLb.toFixed(1)} lb` : `${totalOz.toFixed(1)} oz`;

  const benchEl = $('out-bench');
  const diffPct = Math.round(((fmt.median - pplb) / fmt.median) * 100);
  if (pplb <= fmt.median) {
    benchEl.className = 'bench good';
    benchEl.textContent = `${Math.max(1, diffPct)}% below ${fmt.label} median ($${fmt.median.toFixed(2)}/lb) — Great value`;
  } else {
    benchEl.className = 'bench';
    benchEl.textContent = `${Math.abs(diffPct)}% above ${fmt.label} median ($${fmt.median.toFixed(2)}/lb)`;
  }

  // Monthly feeding cost tab
  const pet = $('pet').value;
  const petLb = Math.max(2, parseFloat($('pet-weight').value) || 50);
  const act = ACTIVITY_MULT[$('activity').value] || ACTIVITY_MULT.normal;
  const weightKg = petLb * 0.453592;
  const dailyKcal = Math.round(70 * Math.pow(weightKg, 0.75) * act[pet]);

  $('out-kcal-day').textContent = `${dailyKcal.toLocaleString()} kcal`;
  if (fmt.kcal > 0) {
    const lbsPerDay = dailyKcal / fmt.kcal;
    const dailyCost = lbsPerDay * pplb;
    const monthlyCost = dailyCost * 30;
    const daysPerBag = totalLb / lbsPerDay;
    $('out-monthly').textContent = `~$${Math.round(monthlyCost)}/mo`;
    $('out-days').textContent = `${Math.round(daysPerBag)} days`;
    $('out-daily').textContent = `$${dailyCost.toFixed(2)}`;
    $('out-mo-note').textContent = `Based on $${pplb.toFixed(2)}/lb (${fmt.kcal.toLocaleString()} kcal/lb) and veterinary RER math.`;
  } else {
    $('out-monthly').textContent = 'Food only';
    $('out-days').textContent = '—';
    $('out-daily').textContent = '—';
    $('out-mo-note').textContent = 'Switch Product Format to a dog or cat food to calculate monthly feeding cost.';
  }
}

$('tab-unit').addEventListener('click', () => setTab('unit'));
$('tab-monthly').addEventListener('click', () => setTab('monthly'));

['price', 'count', 'weight', 'unit', 'format', 'pet', 'pet-weight', 'activity'].forEach((id) => {
  $(id).addEventListener('input', recalc);
  $(id).addEventListener('change', recalc);
});

recalc();
