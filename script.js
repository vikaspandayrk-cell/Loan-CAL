const byId = id => document.getElementById(id);
const money = new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR"});
function estimate(principal, annualPercent, term, unit) {
  const rate = annualPercent / 100 / (unit === 'days' ? 365 : 12);
  const count = term * (unit === 'years' ? 12 : 1);
  if (!(principal > 0 && rate >= 0 && count > 0 && Number.isSafeInteger(count))) return null;
  const payment = rate === 0 ? principal / count :
    principal * rate / -Math.expm1(-count * Math.log1p(rate));
  const total = rate === 0 ? principal : Math.max(principal, payment * count);
  if (!Number.isFinite(total)) return null;
  return [payment, total, total - principal];
}
const outputs = ['monthly-payment','total-payment','total-interest'];
byId('loan-form').oninput = () => {
  const daily = byId('time-unit').value === 'days';
  byId('unit').textContent = daily ? 'Daily Payment' : 'Monthly Payment';
  byId('note').textContent = daily ? 'Daily instalments using a 365-day year.' : 'Fixed-rate estimate with monthly payments.';
  outputs.forEach(id=>byId(id).textContent = '—');
};
byId('loan-form').onsubmit = event => {
  event.preventDefault();
  const values = estimate(byId('amount').valueAsNumber, byId('rate').valueAsNumber, byId('time-value').valueAsNumber, byId('time-unit').value);
  if (!values) {byId('note').textContent = 'Please check the amount, duration and rate.'; return;}
  outputs.forEach((id,i)=>byId(id).textContent = money.format(values[i]));
};
