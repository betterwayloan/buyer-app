/* "All your loans together": what someone pays now on every loan and card, against one home loan.
 *
 * Sums only, no wording and no rates of its own: the app passes in the loans typed by the shopper and the product it
 * recommended. Tested by the platform's tools/loan-check/check_allloans.js.
 *
 * Rules that keep the comparison fair:
 *  - Rolling a short debt into a long home loan can cut the month but cost more overall, so the total is always worked
 *    out next to the monthly figure. A total that cannot be worked out from the answers is null, never guessed.
 *  - The new loan's rate is the one for the LVR AFTER the other debts are added, not the rate before.
 *  - Another property's loan, a tax debt and HECS/HELP are listed and counted but never rolled in here.
 *  - Totals are what is still to pay (balance, interest and, on the new loan, the fees its rate sheet states).
 */
(function (root) {
  'use strict';
  var MAX_M = 600;   // a debt not cleared in 50 years at the repayment given has no usable total
  var CARD_MIN = 0.03;   // a card or buy now, pay later repayment that was not given: about 3% of what is owing
  var CARDS = ['Credit card', 'Buy now, pay later'], ROLL = CARDS.concat(['Car loan', 'Personal loan', 'Other debt']);
  var WHY = { 'Other home loan': 'property', 'Tax debt (ATO)': 'tax', 'HECS / HELP': 'hecs' };

  function pmt(rate, bal, months) { var i = rate / 1200; return i ? bal * i / (1 - Math.pow(1 + i, -months)) : bal / months; }

  // Month by month until the balance is gone. pay: an amount, or a function of the month. steps: [{ from, rate, months? }]
  // (months: re-spread the balance over that many months from there). null = never cleared.
  function run(bal, steps, pay) {
    var total = 0, m = 0, rate = 0, last = 0;
    while (bal > 0.005) {
      if (m >= MAX_M) return null;
      for (var k = 0; k < steps.length; k++) if (steps[k].from === m) { rate = steps[k].rate; if (steps[k].months) pay = pmt(rate, bal, steps[k].months); }
      var i = bal * rate / 1200, want = typeof pay === 'function' ? pay(m) : pay;
      if (want <= i && steps.length < 2) return null;
      var p = Math.min(want, bal + i); total += p; last = p; bal = bal + i - p; m++;
    }
    return { total: total, months: m, last: last };
  }

  // One debt as it stands: { bal, pay, est, total, months }. total/months are null when the answers do not settle them.
  function asIs(d) {
    var card = CARDS.indexOf(d.type) >= 0, bal = d.bal || 0, est = false, pay = d.pay || 0, r = null;
    if (card && !pay && bal) { pay = bal * CARD_MIN; est = true; }
    var rate = d.rate > 0 ? d.rate : d.type === 'Buy now, pay later' ? 0 : null;
    if (bal > 0 && pay > 0) {
      if (rate != null) r = run(bal, [{ from: 0, rate: rate }], pay);
      else if (d.yrs > 0 && pay * d.yrs * 12 >= bal * 0.999) r = { total: pay * d.yrs * 12, months: Math.round(d.yrs * 12) };   // less than the balance: a balloon, or a slip
    }
    return { bal: bal, pay: pay, est: est, total: r && r.total, months: r && r.months, last: r && (r.last != null ? r.last : pay) };
  }

  /* o.home: { lender, bal, rate, pay, yrs, io }   (pay or rate may be 0 when not given; yrs is the years left)
   * o.debts: [{ type, lender, bal, pay, rate, yrs, keep }]
   * o.prod: { tier: fn(lvr) -> { rate, comp } | null, min, max, annualFee, upfront, fixYrs, revert, extra }
   * o.value (property), o.yrs (new loan term) */
  function compute(o) {
    var H = o.home, P = o.prod, n = Math.round(o.yrs * 12);
    var hPay = H.pay || (H.rate ? (H.io ? H.bal * H.rate / 1200 : pmt(H.rate, H.bal, H.yrs * 12)) : 0);
    var hr = null;
    if (!H.io && hPay && H.rate) hr = run(H.bal, [{ from: 0, rate: H.rate }], hPay + 0.005);
    var home = { type: 'Home loan', lender: H.lender || '', bal: H.bal, pay: hPay, est: !H.pay && hPay > 0, total: hr && hr.total, months: hr && hr.months, roll: true, isHome: true };
    var rows = [home].concat((o.debts || []).map(function (d, i) {
      var a = asIs(d), can = ROLL.indexOf(d.type) >= 0 && a.bal > 0;
      a.type = d.type; a.lender = d.lender || ''; a.i = i; a.can = can; a.roll = can && !d.keep; a.why = can ? null : WHY[d.type] || null;
      return a;
    }));
    var sum = function (list, k) { return list.reduce(function (t, r) { return t + (r[k] || 0); }, 0); };
    var allKnown = function (list) { return list.every(function (r) { return r.total != null; }); };
    var maxM = function (list) { return list.reduce(function (t, r) { return Math.max(t, r.months || 0); }, 0); };
    var rolled = rows.filter(function (r) { return r.roll; }), extra = rolled.slice(1), kept = rows.filter(function (r) { return !r.roll; });
    var nowPay = sum(rows, 'pay'), keptPay = sum(kept, 'pay'), rolledPay = sum(rolled, 'pay'), extraPay = sum(extra, 'pay'), extraBal = sum(extra, 'bal');
    var out = { rows: rows, nowPay: nowPay, nowBal: sum(rows, 'bal'), keptPay: keptPay, extraBal: extraBal, extraPay: extraPay, n: rolled.length, yrs: o.yrs,
      nowTotal: allKnown(rolled) ? sum(rolled, 'total') : null, nowMonths: allKnown(rolled) ? maxM(rolled) : null,
      missing: rolled.filter(function (r) { return r.total == null; }) };

    // The new loan at a balance: what it costs a month, and in total with the fees on its rate sheet
    function loan(bal, payWanted) {
      var lvr = o.value ? bal / o.value * 100 : 0, t = P.tier(lvr);
      if (!t) return { ok: false, lvr: lvr, why: 'lvr' };
      if (P.min && bal < P.min) return { ok: false, lvr: lvr, why: 'min' };
      if (P.max && bal > P.max) return { ok: false, lvr: lvr, why: 'max' };
      var pay = pmt(t.rate, bal, n), fixM = P.fixYrs ? Math.round(P.fixYrs * 12) : 0, r = null;
      if (payWanted) r = run(bal, [{ from: 0, rate: t.rate }], payWanted);
      else if (!fixM || fixM >= n) r = run(bal, [{ from: 0, rate: t.rate }], pay + 1e-6);
      else if (P.revert != null) r = run(bal, [{ from: 0, rate: t.rate }, { from: fixM, rate: P.revert, months: n - fixM }], pay);
      var fees = r ? (P.upfront || 0) + (P.annualFee || 0) * Math.ceil(r.months / 12) : 0;
      return { ok: true, lvr: lvr, rate: t.rate, comp: t.comp, loanPay: payWanted ? payWanted(0) : pay, months: r && r.months, fees: fees, total: r ? r.total + fees : null };
    }
    var opt = function (L, others, pay) {
      if (!L.ok) return L;
      L.pay = L.loanPay + pay; L.change = nowPay - L.pay;
      L.total = L.total != null && allKnown(others) ? L.total + sum(others, 'total') : null;
      L.months = L.months != null && L.total != null ? Math.max(L.months, maxM(others)) : null;
      L.diff = L.total != null && out.nowTotal != null ? L.total - out.nowTotal : null;   // above zero: costs more overall
      return L;
    };
    // Every option covers the same debts (home loan plus those ticked to roll in), so the totals can be compared
    out.sw = opt(loan(H.bal), extra, extraPay + keptPay);
    if (extra.length) {
      out.one = opt(loan(H.bal + extraBal), [], keptPay);
      // The same single loan, paid with the same money as now: each old debt's repayment carries on only until that debt
      // would have ended, so the saving shown comes from the rate and not from paying more. Variable loans only, and only when the
      // home loan repayment alone still covers the new loan's minimum once the old debts would have ended.
      if (out.one.ok && !P.fixYrs && P.extra !== false && allKnown(extra) && hPay >= out.one.loanPay - 0.5) {
        out.fast = opt(loan(H.bal + extraBal, function (m) { return hPay + extra.reduce(function (t, r) { return t + (m < r.months - 1 ? r.pay : m === r.months - 1 ? r.last : 0); }, 0); }), [], keptPay);
      }
      if (out.one.ok) {
        // the rolled-in debts on their own: interest on the home loan over the whole term, against staying as they are
        out.extraNewInt = pmt(out.one.rate, extraBal, n) * n - extraBal;
        out.extraNowInt = allKnown(extra) ? sum(extra, 'total') - extraBal : null;
      }
    }
    return out;
  }
  /* Switching the home loan on its own, against what is really paid now (not the lender's minimum): the monthly change and the
   * total still to pay go together, because a lower repayment can run longer and cost more. Same sums as the "Switch the home
   * loan only" line above, so the two never disagree. o: home, prod, value, yrs as in compute; o.newPay (the new repayment).
   * keep: the new loan at today's repayment (variable loans that take extra repayments, and only when that is more than the new
   * repayment). Totals are null when they cannot be known, such as an interest-only loan. */
  function swap(o) {
    var C = compute({ home: o.home, debts: [], prod: o.prod, value: o.value, yrs: o.yrs }), L = o.newIO || !C.sw.ok ? null : C.sw, P = o.prod, bal = o.home.bal, now = C.nowPay;
    var known = L && L.total != null && C.nowTotal != null;
    var out = { now: now, pay: o.newPay, change: now - o.newPay, nowTotal: C.nowTotal, nowMonths: C.nowMonths, known: !!known, total: known ? L.total : null, months: known ? L.months : null,
      fees: known ? L.fees : null, diff: known ? L.diff : null, nowInt: known ? C.nowTotal - bal : null, newInt: known ? L.total - L.fees - bal : null, keep: null };
    if (known && !P.fixYrs && P.extra !== false && now > o.newPay + 1) {
      var r = run(bal, [{ from: 0, rate: L.rate }], now), t = r && r.total + (P.upfront || 0) + (P.annualFee || 0) * Math.ceil(r.months / 12);
      if (r && t < C.nowTotal - 50) out.keep = { total: t, months: r.months, less: C.nowTotal - t, sooner: C.nowMonths - r.months };
    }
    return out;
  }
  var api = { compute: compute, swap: swap, pmt: pmt, run: run, asIs: asIs, CARD_MIN: CARD_MIN };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BWL_ALL_LOANS = api;
})(typeof window !== 'undefined' ? window : this);
