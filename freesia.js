/* 노란 프리지아 꽃병 (v685): a vase of yellow freesia for the rooms (쿠모의 집, 금호도서관, 가치체계관, 유·스퀘어).
   FREESIA.vase({ seed, stems, base }) → a THREE.Group standing on y = 0: a stone-white vase (assets/bed-stone.jpg, the same stone as the park's freesia beds),
   arching stems with one-sided spikes of open blooms (six cupped tepals, golden throat) and buds, and a few folded sword leaves. Colours are given linear. */
(function () {
  window.FREESIA = { msg: "🌼 노란 프리지아 · 꽃말 ‘새로운 시작’ — 여든 해를 지나 다음 100년으로 새 출발하는 금호를 응원해요", vase: function (o) { o = o || {}; const T = THREE, FG = new T.Group();
    let sd = o.seed || 4711; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const lin = (h) => { const c = new T.Color(h); c.convertSRGBToLinear(); return [c.r, c.g, c.b]; }, mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    { const pr = [[0, 0], [0.048, 0], [0.056, 0.012], [0.066, 0.06], [0.064, 0.1], [0.048, 0.15], [0.03, 0.18], [0.028, 0.195], [0.034, 0.205], [0.026, 0.205], [0.022, 0.17]].map(([x, y]) => new T.Vector2(x, y));
      const tx = new T.TextureLoader().load((o.base || "") + "assets/bed-stone.jpg"); tx.encoding = T.sRGBEncoding; tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(1.5, 0.5);
      const m = new T.MeshStandardMaterial({ color: 0xffffff, map: tx, roughness: 0.45, metalness: 0, side: T.DoubleSide }); m.__lin = true;
      const v = new T.Mesh(new T.LatheGeometry(pr, 32), m); v.castShadow = true; FG.add(v); }
    const PET = { p: [], c: [], i: [] }, GRN = { p: [], c: [], i: [] }, V = new T.Vector3();
    const grid = (A, nu, nv, f, Mx) => { const b = A.p.length / 3;
      for (let a = 0; a <= nu; a++) for (let c = 0; c <= nv; c++) { const q = f(a / nu, c / nv); V.set(q[0], q[1], q[2]); if (Mx) V.applyMatrix4(Mx); A.p.push(V.x, V.y, V.z); A.c.push(q[3][0], q[3][1], q[3][2]); }
      for (let a = 0; a < nu; a++) for (let c = 0; c < nv; c++) { const q = b + a * (nv + 1) + c; A.i.push(q, q + nv + 1, q + 1, q + 1, q + nv + 1, q + nv + 2); } };
    const C = { throat: lin("#e2870a"), gold: lin("#ffbe14"), lemon: lin("#ffe45a"), edge: lin("#fff3a0"), streak: lin("#d4700a"), tubeG: lin("#a9b83a"), stem: lin("#4a7a2a"), stem2: lin("#6f9c3a"), budG: lin("#8fae36"), budY: lin("#f2cf38"), lfB: lin("#2f5a20"), lfM: lin("#4f8c36"), lfT: lin("#7aa846"), rib: lin("#9cca68"), lfE: lin("#3d7029") };
    const bloom = (Mx, s, open) => { grid(PET, 2, 8, (u, v) => { const a = v * Math.PI * 2, r = (0.0045 + 0.0075 * Math.pow(u, 1.4)) * s; return [Math.cos(a) * r, u * 0.026 * s, Math.sin(a) * r, mix(C.tubeG, C.gold, u)]; }, Mx);
      for (let k = 0; k < 6; k++) { const inner = k % 2, ang = k * Math.PI / 3 + (rr() - 0.5) * 0.15, Lp = (inner ? 0.026 : 0.03) * s, Wp = (inner ? 0.011 : 0.013) * s, t0 = 0.32, D = (0.45 + 0.9 * open) * (inner ? 0.85 : 1), dx = Math.cos(ang), dz = Math.sin(ang), y0 = 0.023 * s, r0 = 0.0105 * s;
        grid(PET, 5, 6, (u, v) => { const th = t0 + D * u, rad = r0 + Lp * (Math.cos(t0) - Math.cos(th)) / D, y = y0 + Lp * (Math.sin(th) - Math.sin(t0)) / D, w = Wp * Math.pow(Math.sin(Math.PI * (0.08 + 0.84 * u)), 0.6), vv = v * 2 - 1, cup = 0.32 * Wp * (1 - 0.5 * u) * vv * vv, nx = -Math.cos(th), ny = Math.sin(th);
          let c = u < 0.35 ? mix(C.throat, C.gold, u / 0.35) : mix(C.gold, C.lemon, (u - 0.35) / 0.65); if (u < 0.4 && Math.abs(vv) < 0.35) c = mix(c, C.streak, 0.45 * (1 - u / 0.4)); if (u > 0.5 && Math.abs(vv) > 0.8) c = mix(c, C.edge, 0.35); if (inner) c = mix(c, C.lemon, 0.18);
          return [dx * (rad + nx * cup) - dz * vv * w, y + ny * cup, dz * (rad + nx * cup) + dx * vv * w, c]; }, Mx); } };
    const bud = (Mx, s, ripe) => { const bl = 0.034 * s, bw = 0.0075 * s; grid(GRN, 6, 8, (u, v) => { const a = v * Math.PI * 2, r = bw * Math.pow(Math.sin(Math.PI * Math.min(0.98, u * 0.92 + 0.04)), 0.8) * (1 - 0.35 * u); return [Math.cos(a) * r, u * bl, Math.sin(a) * r, mix(C.budG, C.budY, ripe * u)]; }, Mx); };
    const tube = (pts, r0, r1) => { const n = pts.length - 1, up = new T.Vector3(0, 1, 0), ax = new T.Vector3(1, 0, 0), fr = [];
      for (let i = 0; i <= n; i++) { const Tg = new T.Vector3().subVectors(pts[Math.min(n, i + 1)], pts[Math.max(0, i - 1)]).normalize(), Nn = new T.Vector3().crossVectors(Tg, Math.abs(Tg.y) > 0.9 ? ax : up).normalize(); fr.push([Nn, new T.Vector3().crossVectors(Tg, Nn)]); }
      grid(GRN, n, 6, (u, v) => { const i = Math.round(u * n), a = v * Math.PI * 2, r = r0 + (r1 - r0) * u, P = pts[i], A1 = fr[i][0], B1 = fr[i][1], ca = Math.cos(a) * r, sa = Math.sin(a) * r; return [P.x + A1.x * ca + B1.x * sa, P.y + A1.y * ca + B1.y * sa, P.z + A1.z * ca + B1.z * sa, mix(C.stem, C.stem2, u)]; }); };
    const leaf = (bx, by, bz, psi, a0, a1, L, W, tw) => { const cp = Math.cos(psi), sp = Math.sin(psi), D = a1 - a0;
      grid(GRN, 10, 2, (u, v) => { const a = a0 + D * u, out = L * (Math.cos(a0) - Math.cos(a)) / D, up = L * (Math.sin(a) - Math.sin(a0)) / D, vv = v * 2 - 1, w = W * (u < 0.72 ? 0.6 + 0.4 * Math.sin(Math.PI * u / 1.44) : (1 - u) / 0.28), nO = -Math.cos(a), nU = Math.sin(a), fold = 0.4 * w * Math.abs(vv), t = tw * u, la = vv * w * Math.cos(t), ln = vv * w * Math.sin(t) + fold;
        let c = u < 0.5 ? mix(C.lfB, C.lfM, u / 0.5) : mix(C.lfM, C.lfT, (u - 0.5) / 0.5); c = Math.abs(vv) < 0.01 ? mix(c, C.rib, 0.5) : mix(c, C.lfE, 0.25);
        return [bx + cp * (out + nO * ln) - sp * la, by + up + nU * ln, bz + sp * (out + nO * ln) + cp * la, c]; }); };
    const TOP = 0.2, Mx = new T.Matrix4(), Qb = new T.Quaternion(), Qs = new T.Quaternion(), Y = new T.Vector3(0, 1, 0), one = new T.Vector3(1, 1, 1);
    for (let j = 0; j < 5; j++) { const psi = j * 1.3 + rr() * 0.4; leaf(Math.cos(psi) * 0.012, TOP - 0.06, Math.sin(psi) * 0.012, psi, 0.15 + rr() * 0.2, 0.9 + rr() * 0.6, 0.2 + rr() * 0.08, 0.012, (rr() - 0.5) * 1.0); }
    const NS = o.stems || 11; for (let s = 0; s < NS; s++) {
      const phi = s / NS * Math.PI * 2 + rr() * 0.4, cph = Math.cos(phi), sph = Math.sin(phi), tilt = s % 3 === 0 ? 0.08 : 0.28 + rr() * 0.22, Hs = 0.2 + rr() * 0.09 - tilt * 0.06, Ls = 0.08 + rr() * 0.04;
      const b0 = new T.Vector3(cph * 0.008, TOP - 0.08, sph * 0.008), top = new T.Vector3(cph * Math.sin(tilt) * Hs, TOP - 0.08 + Math.cos(tilt) * Hs, sph * Math.sin(tilt) * Hs);
      const cur = new T.CatmullRomCurve3([b0, new T.Vector3(cph * 0.016, TOP + 0.01, sph * 0.016), b0.clone().lerp(top, 0.65).add(new T.Vector3(cph * 0.01, 0, sph * 0.01)), top, top.clone().add(new T.Vector3(cph * Ls * 0.5, 0.004, sph * Ls * 0.5)), top.clone().add(new T.Vector3(cph * Ls, 0.018, sph * Ls))]);
      tube(cur.getSpacedPoints(22), 0.0032, 0.0018);
      const tb = (Hs + 0.08) / (Hs + 0.08 + Ls * 1.05), nOpen = 3 + Math.floor(rr() * 2), nBud = 2 + Math.floor(rr() * 2), nT = nOpen + nBud;
      for (let k = 0; k < nT; k++) { const t = Math.min(0.995, tb + (1 - tb) * (k + 0.3) / nT), P = cur.getPointAt(t), Tg = cur.getTangentAt(t), side = (k % 2 ? 1 : -1) * (0.12 + rr() * 0.15);
        const ax = new T.Vector3(0, 0.85, 0).addScaledVector(Tg, k < nOpen ? 0.42 : 0.75).add(new T.Vector3(-sph * side, 0, cph * side)).normalize();
        Qb.setFromUnitVectors(Y, ax); Qs.setFromAxisAngle(Y, rr() * Math.PI * 2); Qb.multiply(Qs); Mx.compose(P.clone().addScaledVector(ax, 0.002), Qb, one);
        if (k < nOpen) bloom(Mx, (1.08 - k * 0.09) * (0.92 + rr() * 0.12), Math.max(0.25, 1 - k * 0.22)); else bud(Mx, 0.95 - (k - nOpen) * 0.18, k === nOpen ? 1 : 0.45); } }
    const geo = (A) => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(A.p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(A.c, 3)); g.setIndex(A.i); g.computeVertexNormals(); return g; };
    const pmM = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: new T.Color(0x2a1c00).convertSRGBToLinear() }), gmM = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); pmM.__lin = gmM.__lin = true;
    const pm = new T.Mesh(geo(PET), pmM); pm.castShadow = true; FG.add(pm); const gm = new T.Mesh(geo(GRN), gmM); gm.castShadow = true; FG.add(gm);
    { const pk = new T.Mesh(new T.BoxGeometry(0.36, 0.56, 0.36), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); pk.material.__lin = true; pk.position.y = 0.28; pk.userData.idx = "freesia"; FG.add(pk); FG.userData.pick = pk; }   /* a tap anywhere on the vase or its flowers: the page shows FREESIA.msg */
    if (o.scale) FG.scale.setScalar(o.scale); return FG; } };
})();
