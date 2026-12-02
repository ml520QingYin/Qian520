/* Live class market for "The Price of Knowing".
   Uses the free public relay ntfy.sh: phones POST bets to a random topic,
   the slide listens to that topic. No account, no server of your own. */
(function () {
  var NTFY = 'https://ntfy.sh';
  function rid(n) {
    var a = 'abcdefghijkmnpqrstuvwxyz23456789', s = '';
    var buf = new Uint32Array(n);
    (window.crypto || window.msCrypto).getRandomValues(buf);
    for (var i = 0; i < n; i++) s += a[buf[i] % a.length];
    return s;
  }
  function newTopic() { return 'pok-' + rid(10); }
  function post(topic, obj) {
    return fetch(NTFY + '/' + encodeURIComponent(topic), { method: 'POST', body: JSON.stringify(obj) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r; });
  }
  function poll(topic) {
    return fetch(NTFY + '/' + encodeURIComponent(topic) + '/json?poll=1&since=all')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) {
        return t.split('\n').filter(Boolean).map(function (l) { try { return JSON.parse(l); } catch (e) { return null; } })
          .filter(function (e) { return e && e.event === 'message'; });
      });
  }
  function subscribe(topic, onMsg, onState) {
    var es = new EventSource(NTFY + '/' + encodeURIComponent(topic) + '/sse?since=all');
    es.onopen = function () { onState(true); };
    es.onerror = function () { onState(false); };
    es.addEventListener('message', function (e) {
      try { var d = JSON.parse(e.data); if (d.event === 'message') onMsg(d); } catch (x) {}
    });
    return es;
  }
  /* Rebuild the market from the message history. Last bet per person counts.
     Bets after "close" are ignored. Payouts are pari-mutuel: winners share the whole pot. */
  function tally(events) {
    var ev = events.slice().sort(function (a, b) { return a.time - b.time; });
    var bets = {}, closed = false, settle = null;
    ev.forEach(function (m) {
      var p; try { p = JSON.parse(m.message); } catch (e) { return; }
      if (!p || typeof p !== 'object') return;
      if (p.k === 'bet' && !closed && !settle && (p.side === 'ODD' || p.side === 'EVEN')) {
        var stake = Math.max(1, Math.min(100, Math.round(+p.stake || 0)));
        bets[String(p.id).slice(0, 40)] = { side: p.side, stake: stake, name: String(p.name || '').slice(0, 16) };
      } else if (p.k === 'close') closed = true;
      else if (p.k === 'open') { closed = false; }
      else if (p.k === 'settle' && (p.result === 'ODD' || p.result === 'EVEN')) { settle = { result: p.result, count: +p.count || 0 }; closed = true; }
    });
    var t = { ODD: { coins: 0, people: 0 }, EVEN: { coins: 0, people: 0 } };
    Object.keys(bets).forEach(function (id) { var b = bets[id]; t[b.side].coins += b.stake; t[b.side].people++; });
    var pot = t.ODD.coins + t.EVEN.coins;
    var winners = [];
    if (settle) {
      var W = t[settle.result].coins;
      Object.keys(bets).forEach(function (id) {
        var b = bets[id];
        b.payout = (b.side === settle.result && W) ? Math.round(b.stake * pot / W) : 0;
        if (b.payout) winners.push({ id: id, name: b.name, stake: b.stake, payout: b.payout });
      });
      winners.sort(function (a, b) { return b.payout - a.payout; });
    }
    return { bets: bets, totals: t, pot: pot, closed: closed, settle: settle, winners: winners };
  }
  window.LIVE = { rid: rid, newTopic: newTopic, post: post, poll: poll, subscribe: subscribe, tally: tally };
})();
