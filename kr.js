/* 아테라 타운 종합 순위: one three-letter name with a four-digit PIN per player, the best record of each game kept on the archive's
   Google Sheet (Apps Script v11, g=rk). Every page that keeps a score loads this file: the park and the archive (index.html),
   the race, the bounce and the tower. Nothing here draws in 3D, so it costs the iPad no picture memory. */
(function () {
  if (window.KR) return;
  var API = "https://script.google.com/macros/s/AKfycbySopn9AP97bvTs8GiDATmPhoVBbAaJLc_NVdStkFx-lH49sVOeUJwW14bX4ZnNW5ad4w/exec";
  var mmss = function (t) { var m = Math.floor(t / 60), r = t - m * 60; return m ? m + "분 " + r.toFixed(2).padStart(5, "0") + "초" : t.toFixed(2) + "초"; };
  var GM = {
    race:   { name: "금호고속 레이스", ico: "🚌", f: mmss },
    bounce: { name: "금호 바운스", ico: "🦘", f: function (t) { return (+t).toFixed(2) + "초"; } },
    tower:  { name: "금호 타워", ico: "🏢", f: function (t) { return Math.round(t) + "층"; } },
    quiz:   { name: "금호 퀴즈", ico: "❓", f: function (t) { return Math.round(t) + "문제"; } },
    hoop:   { name: "농구", ico: "🏀", f: function (t) { return Math.round(t) + "골"; } },
    puzzle: { name: "사진 퍼즐", ico: "🧩", f: function (t) { return Math.round(t) + "개"; } },
    coin:   { name: "소원 동전", ico: "🪙", f: function () { return "완료"; } },
    taxi:   { name: "창업택시 그랑프리", ico: "🚕", f: mmss },   /* v729: 3바퀴 기록 · 점수 2배(1등 40점) */
    jam:    { name: "금호고속 버스 탈출", ico: "🚍", f: function (t) { return Math.round(t) + "단계 클리어"; } }   /* v994: 순위와 상관없이 단계별 점수 — v996: 8단계, 누적 1·2·4·6·9·12·16·20점 (Apps Script v29) */
  };
  var ITEMS = ["kumhoMapGot", "kumhoEasyGot", "kumhoSchGot", "kumhoBusGot", "kumhoTicket", "kumhoGuideGot", "kumhoAirGot", "kumhoCgGot"];
  var items = function () { var n = 0; ITEMS.forEach(function (k) { try { if (sessionStorage.getItem(k) === "1") n++; } catch (e) {} }); return n; };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var idGet = function () { try { var o = JSON.parse(localStorage.getItem("kumhoID") || "null"); return o && o.n && /^\d{4}$/.test(o.p) ? o : null; } catch (e) { return null; } };
  var idSet = function (n, p) { try { localStorage.setItem("kumhoID", JSON.stringify({ n: n, p: p })); } catch (e) {} };
  var call = function (q) { var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);   /* the sheet script can take a while to wake up */
    return fetch(API + "?g=rk&" + q + "&_=" + Date.now(), { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(tm); if (!j || j.g !== "rk") throw new Error("noboard"); return j; }, function (e) { clearTimeout(tm); throw e; }); };
  var norm = function (v) { return String(v || "").toUpperCase().replace(/[^A-Z0-9가-힣]/g, "").slice(0, 3); };
  var fire = function () { try { window.dispatchEvent(new Event("kr-me")); } catch (e) {} };
  var KR = { GM: GM, items: items, id: idGet, me: null, fmt: function (g, t) { return GM[g] ? GM[g].f(+t) : String(t); } };
  KR.setMe = function (m) { if (m) { KR.me = m; fire(); } };
  KR.top = function (g) { return call("action=top&game=" + g).then(function (j) { return j.top || []; }); };
  KR.dash = function () { return call("action=dash").then(function (j) { if (j && j.top) j.top = j.top.filter(function (r) { return +r.s > 0; }); return j; }); };   /* 0점은 종합 순위에 안 보임 */
  KR.sync = function () { var id = idGet(); if (!id) return Promise.resolve(null); KR.lastIt = items();
    return call("action=sync&n=" + encodeURIComponent(id.n) + "&p=" + id.p + "&it=" + KR.lastIt).then(function (j) { if (j.ok) KR.setMe(j.me); else if (j.err === "badpin" || j.err === "none") { try { localStorage.removeItem("kumhoID"); } catch (e) {} KR.me = null; fire(); } return j; }).catch(function () { return null; }); };
  KR.rec = function (g, t, n, p) { return call("action=rec&game=" + g + "&t=" + t + "&n=" + encodeURIComponent(n) + "&p=" + p + "&it=" + items()).then(function (j) { if (j.ok) { idSet(j.n || n, p); KR.setMe(j.me); } return j; }); };
  KR.login = function (n, p) { return call("action=login&n=" + encodeURIComponent(n) + "&p=" + p + "&it=" + items()).then(function (j) { if (j.ok) { idSet(norm(n), p); KR.setMe(j.me); } return j; }); };

  /* ---- the look: a cream card like the other score boxes ---- */
  var css = function () { if (document.getElementById("krCSS")) return; var st = document.createElement("style"); st.id = "krCSS";
    st.textContent = "#krBox{position:fixed;inset:0;z-index:100700;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,rgba(70,48,10,.55),rgba(8,6,4,.9) 72%);font-family:'Noto Sans KR','Apple SD Gothic Neo',system-ui,sans-serif;padding:12px;box-sizing:border-box}#krBox[hidden]{display:none}" +
      "#krBox .in{position:relative;width:min(520px,100%);max-height:calc(100dvh - 24px);overflow:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(160deg,#fffaf0,#f3e5c6);border:3px solid #c9a86a;border-radius:20px;padding:20px 20px 16px;box-sizing:border-box;color:#2a2219;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.55)}" +
      "#krBox .k{font-size:12px;letter-spacing:.3em;color:#b07a1a;font-weight:800}#krBox h3{margin:4px 0 6px;font-size:22px;color:#1d2a5a}#krBox .sc{font-size:40px;font-weight:900;color:#c4161c;line-height:1.1;margin:2px 0 6px}#krBox .ds{font-size:13px;line-height:1.6;color:#5a4a34;margin:4px 0}" +
      "#krBox .f{display:flex;gap:8px;justify-content:center;align-items:flex-end;flex-wrap:wrap;margin:10px 0 4px}#krBox label{display:flex;flex-direction:column;gap:3px;font-size:11px;font-weight:700;color:#8a6a3a;text-align:left}#krBox input{width:112px;font:800 22px/1 inherit;font-family:inherit;text-align:center;letter-spacing:.25em;padding:8px 6px;border:2px solid #c9a86a;border-radius:10px;background:#fff;color:#1d2a5a;box-sizing:border-box}#krBox input.pin{width:104px}" +
      "#krBox button{font-family:inherit;font-size:15px;font-weight:700;border-radius:999px;padding:10px 18px;cursor:pointer;border:1px solid #b08b55;background:#fff;color:#5a3d1d}#krBox button.go{background:#c4161c;border-color:#c4161c;color:#fff}#krBox button:disabled{opacity:.55}#krBox .row{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}" +
      "#krBox .msg{min-height:1.3em;font-size:13px;font-weight:700;color:#b3261e;margin:4px 0}#krBox .ok{color:#1d7a4a}#krBox .meb{background:#1d2a5a;color:#fff;border-radius:12px;padding:8px 12px;margin:8px 0;font-weight:800;font-size:15px}" +
      "#krBox table{width:100%;border-collapse:collapse;margin:8px 0 4px;font-size:14px}#krBox th{font-size:11px;color:#8a6a3a;font-weight:700;padding:3px 0;border-bottom:1px solid #d9c49a}#krBox td{padding:4px 0;border-bottom:1px dashed #e2d2ae}#krBox tr.me td{background:#ffe7a6;font-weight:800}#krBox td.r{color:#b07a1a;font-weight:800;width:40px}#krBox .no{font-size:13px;color:#8a7a62;padding:8px 0}" +
      "#krBox .ch{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:6px;margin:8px 0}#krBox .ch div{background:#fff;border:1px solid #e2d2ae;border-radius:10px;padding:6px;font-size:12px;color:#5a4a34}#krBox .ch b{display:block;font-size:15px;color:#1d2a5a}" +
      "#krBox .x2{position:absolute;right:12px;top:10px;width:36px;height:36px;padding:0;border-radius:50%;background:#2a2219;color:#fff;border:2px solid #fff;font-size:16px}";
    document.head.appendChild(st); };
  var box = function (html) { css(); var el = document.getElementById("krBox"); if (!el) { el = document.createElement("div"); el.id = "krBox"; document.body.appendChild(el);
      ["pointerdown", "pointerup", "wheel", "touchstart", "keydown", "mousedown"].forEach(function (ev) { el.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: ev !== "keydown" }); }); }
    el.innerHTML = '<div class="in"><button type="button" class="x2" aria-label="닫기">✕</button>' + html + "</div>"; el.hidden = false; el.querySelector(".x2").onclick = function () { el.hidden = true; if (KR.onClose) { var f = KR.onClose; KR.onClose = null; f(); } }; return el; };
  KR.close = function () { var el = document.getElementById("krBox"); if (el) el.hidden = true; };
  var table = function (top, me, g) { if (!top || !top.length) return '<div class="no">아직 기록이 없어요 · 첫 번째 주인공이 되어 보세요!</div>';
    return "<table><tr><th>순위</th><th>이니셜</th><th>" + (g ? "기록" : "종합 점수") + "</th></tr>" + top.map(function (r, i) { return "<tr" + (i === me ? ' class="me"' : "") + '><td class="r">' + (i + 1) + "</td><td>" + esc(r.n) + "</td><td>" + (g ? KR.fmt(g, r.t) : r.s + "점") + "</td></tr>"; }).join("") + "</table>"; };
  var meLine = function (m) { return m ? '<div class="meb">🏆 ' + esc(m.n) + " · 종합 " + m.s + "점 · " + m.r + "위</div>" : ""; };
  var fields = function () { var id = idGet(); return '<div class="f"><label>이니셜(영문·한글 3글자)<input class="ini" maxlength="3" placeholder="ABC·홍길동" autocomplete="off" spellcheck="false" value="' + (id ? esc(id.n) : "") + '"></label><label>비밀번호(숫자 4자리)<input class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="••••" autocomplete="off" value="' + (id ? id.p : "") + '"></label></div>'; };
  var wire = function (el, go) { var ini = el.querySelector(".ini"), pin = el.querySelector(".pin");
    ini.addEventListener("input", function (e) { if (e.isComposing) return; var v = ini.value.toUpperCase().replace(/[^A-Z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/g, "").slice(0, 3); if (v !== ini.value) ini.value = v; });   /* Hangul names too: never cut into a syllable while it is still being typed */ pin.addEventListener("input", function () { pin.value = pin.value.replace(/\D/g, "").slice(0, 4); });
    [ini, pin].forEach(function (i) { i.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); }); }); return { ini: ini, pin: pin }; };
  var bad = function (j) { return (j && j.msg) || "기록하지 못했어요 · 잠시 뒤 다시 해 보세요"; };

  /* a score to put on the board: KR.panel("tower", 37, { again: fn, title: "…" }) */
  KR.panel = function (g, t, o) { o = o || {}; var G = GM[g];
    var el = box('<div class="k">ARTERA TOWN RANKING</div><h3>' + G.ico + " " + G.name + (o.title ? " · " + esc(o.title) : "") + '</h3><div class="sc">' + KR.fmt(g, t) + "</div>" +
      '<div class="ds">' + (idGet() ? '' : '<b style="color:#1d2a5a">처음이라면 꼭 읽어 주세요!</b><br>') + '레이스·바운스·타워·퀴즈·농구·퍼즐·소원 동전·택시 그랑프리·버스 탈출 기록이 <b>이니셜 하나로 모두 합쳐져요.</b><br>그러니 <b>늘 같은 이니셜과 비밀번호(숫자 4자리)</b>로 기록해 주세요. 처음 쓰는 이니셜이면 새로 만들어져요.<br>종합 점수는 <b>아카이브관 왼편 ‘아테라 타운 종합 순위’ 판</b>과 <b>오른쪽 위 아이템 칸 아래 내 점수</b>에서 볼 수 있어요.</div>' + fields() +
      '<div class="msg"></div><div class="row"><button type="button" class="go sv">🏆 기록 남기기</button>' + (o.again ? '<button type="button" class="ag">다시 하기</button>' : "") + '<button type="button" class="cl">닫기</button></div>' +
      '<div style="font-weight:800;color:#1d2a5a;margin-top:12px">' + G.name + ' TOP 20</div><div class="tb"><div class="no">순위를 불러오는 중…</div></div>');
    var msg = el.querySelector(".msg"), sv = el.querySelector(".sv"), tb = el.querySelector(".tb"), F;
    KR.top(g).then(function (top) { if (!sv.dataset.done) tb.innerHTML = table(top, -1, g); }).catch(function () { tb.innerHTML = '<div class="no">순위표에 연결할 수 없어요</div>'; });
    var go = function () { var n = norm(F.ini.value), p = F.pin.value; if (!n) { F.ini.focus(); return; } if (!/^\d{4}$/.test(p)) { msg.textContent = "비밀번호는 숫자 4자리예요"; F.pin.focus(); return; } if (sv.disabled) return;
      sv.disabled = true; sv.textContent = "저장 중…"; msg.textContent = "";
      KR.rec(g, t, n, p).then(function (j) { if (!j.ok) { sv.disabled = false; sv.textContent = "🏆 기록 남기기"; msg.textContent = bad(j); return; }
        sv.dataset.done = "1"; tb.innerHTML = meLine(j.me) + table(j.top, j.rank, g); msg.className = "msg ok"; msg.textContent = (j.fresh ? "새 이니셜로 등록했어요 · 비밀번호를 꼭 기억해 두세요! " : "") + (j.better ? "기록을 남겼어요!" : "이전 기록이 더 좋아서 그대로 두었어요");
        el.querySelector(".f").remove(); sv.remove(); if (o.done) o.done(j); })
        .catch(function () { sv.disabled = false; sv.textContent = "🏆 기록 남기기"; msg.textContent = "순위표에 연결할 수 없어요 · 잠시 뒤 다시 해 보세요"; }); };
    F = wire(el, go); sv.onclick = go; el.querySelector(".cl").onclick = function () { el.hidden = true; if (o.close) o.close(); };
    var ag = el.querySelector(".ag"); if (ag) ag.onclick = function () { el.hidden = true; o.again(); };
    if (!idGet()) setTimeout(function () { try { F.ini.focus(); } catch (e) {} }, 250);
    return el; };

  /* the whole ranking, large: KR.board() */
  KR.board = function () { var id = idGet();
    var el = box('<div class="k">ARTERA TOWN RANKING</div><h3>🏆 아테라 타운 종합 순위</h3><div class="mine">' + meLine(KR.me) + '</div><div class="tb"><div class="no">순위를 불러오는 중…</div></div><div style="font-weight:800;color:#1d2a5a;margin-top:10px">항목별 점수</div><div class="ds" style="margin:0">각 항목의 점수 기준과 현재 1등' + (KR.me ? ' · 그리고 내 점수' : '') + '이에요</div><div class="ch"></div>' +
      (id ? "" : '<div style="font-weight:800;color:#1d2a5a;margin-top:12px">내 점수 보기</div>' + fields() + '<div class="msg"></div><div class="row"><button type="button" class="go lg">내 점수 불러오기</button></div>'));
    KR.dash().then(function (j) { var mi = -1; (j.top || []).forEach(function (r, i) { if (KR.me && r.n === KR.me.n) mi = i; }); el.querySelector(".tb").innerHTML = table(j.top, mi);
      var me = KR.me, mine = function (t) { return me ? '<i style="display:block;font-style:normal;color:#c4161c;font-weight:800;margin-top:2px">내 점수 ' + t + "</i>" : ""; };
      el.querySelector(".ch").innerHTML = Object.keys(GM).map(function (g) { var c = j.champ && j.champ[g], m = me && me.g && me.g[g];
          return "<div>" + GM[g].ico + " " + GM[g].name + "<b>" + (g === "coin" ? (c ? "완료한 사람 있음" : "—") : g === "jam" ? "8단계 · 다 깨면 20점" : c ? "1등 " + esc(c.n) + " · " + KR.fmt(g, c.t) : "—") + "</b>" + mine(m ? m.pt + "점" + (g === "coin" ? "" : g === "jam" ? " (" + Math.round(m.t) + "단계)" : " (" + m.r + "등)") : "0점") + "</div>"; }).join("") +
        '<div>✍ 축하글 남기기<b>축하의 벽</b>' + mine(me && me.gb ? "20점" : "0점") + "</div>" +
        '<div>🎒 아이템<b>오른쪽 위 아이템 칸</b>' + mine(me ? (me.it || 0) * 5 + "점 (" + (me.it || 0) + "개)" : "0점") + "</div>"; })
      .catch(function () { el.querySelector(".tb").innerHTML = '<div class="no">순위표에 연결할 수 없어요 · 잠시 뒤 다시 해 보세요</div>'; });
    if (!id) { var msg = el.querySelector(".msg"), lg = el.querySelector(".lg"), F;
      var go = function () { var n = norm(F.ini.value), p = F.pin.value; if (!n || !/^\d{4}$/.test(p)) { msg.textContent = "이니셜과 숫자 4자리 비밀번호를 넣어 주세요"; return; } lg.disabled = true;
        KR.login(n, p).then(function (j) { lg.disabled = false; if (!j.ok) { msg.textContent = bad(j); return; } KR.board(); }).catch(function () { lg.disabled = false; msg.textContent = "순위표에 연결할 수 없어요"; }); };
      F = wire(el, go); lg.onclick = go; }
    else KR.sync().then(function () { var mi = el.querySelector(".mine"); if (mi) mi.innerHTML = meLine(KR.me); });
    return el; };
  window.KR = KR;
})();
