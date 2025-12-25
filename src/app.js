const express = require("express");
const app = express();
app.use(express.json());

// API health-check (dùng cho CI/CD smoke test)
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Trang trạng thái (đẹp) để demo khi thuyết trình/nộp bài
app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(`<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Demo DevOps & CI/CD</title>
  <style>
    :root{--bg:#0b1220;--card:#111a2e;--text:#eaf0ff;--muted:#aab6d6;--ok:#37d67a;--line:#243055;}
    *{box-sizing:border-box;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;}
    body{margin:0;background:linear-gradient(120deg,var(--bg),#050914);color:var(--text);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:28px;}
    .wrap{width:min(860px,100%);}
    .card{background:rgba(17,26,46,.92);border:1px solid var(--line);border-radius:20px;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.35);}
    .top{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
    h1{font-size:22px;margin:0}
    .pill{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;border:1px solid var(--line);background:rgba(0,0,0,.15)}
    .dot{width:10px;height:10px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 6px rgba(55,214,122,.14)}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px}
    .box{border:1px solid var(--line);border-radius:16px;padding:14px 14px;background:rgba(255,255,255,.03)}
    .k{color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
    .v{margin-top:6px;font-size:16px}
    .mono{font-family:ui-monospace,SFMono-Regular,Consolas,Menlo,monospace}
    .footer{margin-top:14px;color:var(--muted);font-size:12px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
    a{color:#9ec5ff;text-decoration:none}
    a:hover{text-decoration:underline}
    .btn{margin-top:14px;display:inline-flex;gap:10px;align-items:center;padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--text);cursor:pointer}
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div class="top">
        <h1>✅ Demo DevOps & CI/CD (VS Code + GitHub Actions)</h1>
        <div class="pill" id="statusPill"><span class="dot"></span><b>Healthy</b></div>
      </div>

      <div class="grid">
        <div class="box">
          <div class="k">API</div>
          <div class="v"><span class="mono">GET /health</span> trả JSON <span class="mono">status: ok</span></div>
        </div>
        <div class="box">
          <div class="k">CI/CD</div>
          <div class="v">Lint → Test → Build Docker → Run → Smoke test <span class="mono">/health</span></div>
        </div>
        <div class="box">
          <div class="k">Thời gian (server)</div>
          <div class="v mono" id="serverTime">...</div>
        </div>
        <div class="box">
          <div class="k">Kết quả /health</div>
          <div class="v mono" id="healthJson">...</div>
        </div>
      </div>

      <button class="btn" id="refreshBtn">🔄 Làm mới trạng thái</button>

      <div class="footer">
        <div>Gợi ý nộp bài: chụp trang này + log <span class="mono">npm test</span> + Actions pass</div>
        <div><a href="/health" target="_blank">Mở /health (JSON)</a></div>
      </div>
    </div>
  </div>

  <script>
    async function loadHealth(){
      const out = document.getElementById("healthJson");
      const time = document.getElementById("serverTime");
      const pill = document.getElementById("statusPill");
      out.textContent = "Đang tải...";
      try{
        const r = await fetch("/health", {cache:"no-store"});
        const j = await r.json();
        out.textContent = JSON.stringify(j, null, 2);
        time.textContent = j.time || new Date().toISOString();
        if(j.status === "ok"){
          pill.innerHTML = '<span class="dot"></span><b>Healthy</b>';
        }else{
          pill.innerHTML = '<span class="dot" style="background:#ff5c5c;box-shadow:0 0 0 6px rgba(255,92,92,.14)"></span><b>Unhealthy</b>';
        }
      }catch(e){
        out.textContent = "Lỗi gọi /health: " + e;
        pill.innerHTML = '<span class="dot" style="background:#ff5c5c;box-shadow:0 0 0 6px rgba(255,92,92,.14)"></span><b>Error</b>';
        time.textContent = new Date().toISOString();
      }
    }
    document.getElementById("refreshBtn").addEventListener("click", loadHealth);
    loadHealth();
  </script>
</body>
</html>`);
});

module.exports = app;
