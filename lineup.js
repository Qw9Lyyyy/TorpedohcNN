(function () {
  function tsOf(e) {
    var v = Number(e.start_at);
    if (!isFinite(v) || !v) return 0;
    return v < 1e11 ? v * 1000 : v;
  }
  function nextGame() {
    var d = window.lastData;
    if (!d || !d.games) return null;
    var list = d.games.map(function (g) { return g.event || g; })
      .filter(function (e) { return e.game_state_key !== 'finished'; })
      .sort(function (a, b) { return tsOf(a) - tsOf(b); });
    return list[0] || null;
  }
  function paint() {
    var box = document.getElementById('preview-box');
    if (!box) return;
    var pv = box.querySelector('.pv');
    if (!pv) return;
    var old = pv.querySelector('.lineup-btn-wrap');
    var e = nextGame();
    var show = false;
    if (e && e.khl_id && e.outer_stage_id) {
      var t = tsOf(e);
      var left = t - Date.now();
      show = e.game_state_key === 'in_progress' || (t && left <= 90 * 60000);
    }
    if (!show) { if (old) old.remove(); return; }
    if (old) return;
    var url = 'https://www.khl.ru/game/' + encodeURIComponent(e.outer_stage_id) + '/' + encodeURIComponent(e.khl_id) + '/teams/';
    var wrap = document.createElement('div');
    wrap.className = 'lineup-btn-wrap';
    wrap.innerHTML = '<h3>Состав на игру</h3><a class="mt-link" href="' + url + '" target="_blank" rel="noopener">Открыть составы на khl.ru</a>';
    var vote = pv.querySelector('.pv-vote');
    var anchor = vote ? vote.previousElementSibling : null;
    if (anchor && anchor.parentNode === pv) pv.insertBefore(wrap, anchor);
    else pv.appendChild(wrap);
  }
  setInterval(paint, 2000);
  paint();
})();
