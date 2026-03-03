/* SOC OPERATOR OS - UI RENDERING ENGINE */
SOC.ui = {};
SOC.ui._curMod = null;

SOC.ui.refreshAll = function() {
    SOC.ui.renderTopBar();
    SOC.ui.refreshStrip();
    SOC.ui.renderGrid();
    SOC.ui.renderPerf();
    SOC.ui.renderRadar();
};

SOC.ui.renderTopBar = function() {
    var op = SOC.getOp();
    document.getElementById('op-name').textContent = op.name;
    document.getElementById('op-tier').textContent = op.tier;
    document.getElementById('op-focus').textContent = op.focus;
    document.getElementById('op-incidents').textContent = op.totalIncidents;
    // Ceiling
    var cb = '';
    for (var i=1;i<=5;i++) cb += '<div class="ceil-b'+(i<=op.difficultyCeiling?' on':'')+'"></div>';
    document.getElementById('ceiling-blocks').innerHTML = cb;
    // Date
    var now = new Date();
    document.getElementById('current-date').textContent = now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
};

SOC.ui.refreshStrip = function() {
    var m = SOC.getMet();
    document.getElementById('m-escalation').textContent = m.escalationRate+'%';
    document.getElementById('m-avgtime').textContent = m.avgInvestigationTime+'m';
    document.getElementById('m-mitre').textContent = m.mitreCoverage+'%';
    document.getElementById('m-detections').textContent = m.detectionImprovements;
    document.getElementById('m-weaksrc').textContent = m.weakestLogSource;
    document.getElementById('m-faillvl').textContent = m.mostFailedDifficulty;
};

SOC.ui.renderGrid = function() {
    var sts = SOC.getModSt();
    var h = '';
    SOC.MODULES.forEach(function(mod) {
        var st = sts[mod.id];
        var status = st ? st.status : mod.ds;
        var upd = st && st.lastUpdated ? new Date(st.lastUpdated).toLocaleDateString() : 'Never';
        h += '<div class="mod-card '+mod.bl+'" onclick="SOC.ui.openMod(\''+mod.id+'\')">';
        if (mod.lock) h += '<span class="mc-lock">&#x1F512; '+mod.lock+'</span>';
        h += '<div class="mc-head"><div class="mc-dot dot-'+status+'"></div><div class="mc-title">'+mod.title+'</div></div>';
        h += '<div class="mc-desc">'+mod.desc+'</div>';
        h += '<div class="mc-foot"><span class="mc-upd">UPD: '+upd+'</span><span class="mc-arrow">&#x203A;</span></div>';
        h += '</div>';
    });
    document.getElementById('module-grid').innerHTML = h;
};

SOC.ui.renderPerf = function() {
    var m = SOC.getMet();
    // Highest difficulty
    var dh = '';
    for (var d=1;d<=5;d++) dh += '<div class="diff-b'+(d<=m.highestDifficulty?' on':'')+'">'+d+'</div>';
    document.getElementById('perf-highest').innerHTML = dh;

    // Accuracy per difficulty
    var accData = [
        {l:1,a:85},{l:2,a:70},{l:3,a:50},{l:4,a:20},{l:5,a:0}
    ];
    var ah = '';
    accData.forEach(function(d){
        var c = d.a>=70?'var(--green)':d.a>=40?'var(--yellow)':'var(--red)';
        ah += '<div class="acc-row"><span class="acc-lbl">L'+d.l+'</span>';
        ah += '<div class="acc-track"><div class="acc-fill" style="width:'+d.a+'%;background:'+c+'"></div></div>';
        ah += '<span class="acc-val">'+d.a+'%</span></div>';
    });
    document.getElementById('perf-accuracy').innerHTML = ah;

    // Weekly incidents
    var wk = m.weeklyIncidents || [0,0,0,0,0,0,0,0];
    var maxW = Math.max.apply(null, wk.concat([1]));
    var wh = '';
    wk.forEach(function(v) {
        var pct = Math.max((v/maxW)*100, 5);
        wh += '<div class="wk-bar" style="height:'+pct+'%"></div>';
    });
    document.getElementById('perf-weekly').innerHTML = wh;

    // Trends
    var th = '';
    var impDir = m.improvementTrend>0?'&#x2197;':m.improvementTrend<0?'&#x2198;':'&#x2192;';
    var impCls = m.improvementTrend>0?'t-up-good':m.improvementTrend<0?'t-down-bad':'t-flat';
    th += '<div class="trend-row"><span class="trend-lbl">Improvement</span><span class="trend-val '+impCls+'">'+impDir+' '+(m.improvementTrend>0?'+':'')+m.improvementTrend+'%</span></div>';
    var escDir = m.escalationTrend>0?'&#x2197;':m.escalationTrend<0?'&#x2198;':'&#x2192;';
    var escCls = m.escalationTrend>0?'t-up-bad':m.escalationTrend<0?'t-down-good':'t-flat';
    th += '<div class="trend-row"><span class="trend-lbl">Escalation</span><span class="trend-val '+escCls+'">'+escDir+' '+(m.escalationTrend>0?'+':'')+m.escalationTrend+'%</span></div>';
    document.getElementById('perf-trends').innerHTML = th;
};

SOC.ui.renderRadar = function() {
    SOC.radar.render('radar-container', SOC.getSk());
};

// --- MODULE MODAL ---
SOC.ui.openMod = function(id) {
    var mod = SOC.MODULES.find(function(m){return m.id===id;});
    if (!mod) return;
    SOC.ui._curMod = id;
    var sts = SOC.getModSt();
    var st = sts[id] || {status:mod.ds,notes:''};
    // Header border color
    document.getElementById('mod-head').style.borderLeftColor = SOC.BORDER_COLORS[mod.bl] || '#333348';
    document.getElementById('mod-title').textContent = mod.title;
    document.getElementById('mod-desc').textContent = mod.desc;
    // Status buttons
    var sh = '<span class="st-text">STATUS:</span>';
    ['red','yellow','green'].forEach(function(s){
        sh += '<button class="st-btn s'+s[0]+(st.status===s?' active':'')+'" onclick="SOC.ui._setSt(\''+s+'\')"></button>';
    });
    var sl = st.status==='green'?'OPERATIONAL':st.status==='yellow'?'DEGRADED':'OFFLINE';
    sh += '<span class="st-text" id="st-label">'+sl+'</span>';
    document.getElementById('mod-status').innerHTML = sh;
    // Notes
    document.getElementById('mod-notes').value = st.notes || '';
    // Body
    SOC.mod.render(id, document.getElementById('mod-body'));
    // Show
    document.getElementById('mod-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

SOC.ui.closeModal = function() {
    document.getElementById('mod-modal').classList.add('hidden');
    document.body.style.overflow = '';
    SOC.ui._curMod = null;
};

SOC.ui._setSt = function(s) {
    var id = SOC.ui._curMod;
    if (!id) return;
    var sts = SOC.getModSt();
    if (!sts[id]) sts[id] = {status:'red',lastUpdated:null,notes:''};
    sts[id].status = s;
    sts[id].lastUpdated = new Date().toISOString();
    SOC.saveModSt(sts);
    // Update buttons
    document.querySelectorAll('.st-btn').forEach(function(b){b.classList.remove('active')});
    document.querySelector('.st-btn.s'+s[0]).classList.add('active');
    document.getElementById('st-label').textContent = s==='green'?'OPERATIONAL':s==='yellow'?'DEGRADED':'OFFLINE';
    SOC.ui.renderGrid();
};

SOC.ui.saveNotes = function() {
    var id = SOC.ui._curMod;
    if (!id) return;
    var sts = SOC.getModSt();
    if (!sts[id]) sts[id] = {status:'red',lastUpdated:null,notes:''};
    sts[id].notes = document.getElementById('mod-notes').value;
    sts[id].lastUpdated = new Date().toISOString();
    SOC.saveModSt(sts);
    SOC.ui.renderGrid();
    // Visual feedback
    var btn = document.querySelector('.modal-notes .btn-accent');
    var orig = btn.textContent;
    btn.textContent = 'SAVED';
    btn.style.background = 'var(--green)';
    setTimeout(function(){ btn.textContent = orig; btn.style.background = ''; }, 1000);
};

// --- SETTINGS ---
SOC.ui.openSettings = function() {
    var op = SOC.getOp();
    document.getElementById('cfg-name').value = op.name;
    document.getElementById('cfg-tier').value = op.tier;
    document.getElementById('cfg-focus').value = op.focus;
    document.getElementById('cfg-ceil').value = op.difficultyCeiling;
    document.getElementById('cfg-modal').classList.remove('hidden');
};
SOC.ui.closeCfg = function() {
    document.getElementById('cfg-modal').classList.add('hidden');
};
SOC.ui.saveCfg = function() {
    var op = SOC.getOp();
    op.name = document.getElementById('cfg-name').value.trim() || 'OPERATOR';
    op.tier = document.getElementById('cfg-tier').value;
    op.focus = document.getElementById('cfg-focus').value.trim() || 'Incident Triage & Analysis';
    op.difficultyCeiling = Math.min(5,Math.max(1,parseInt(document.getElementById('cfg-ceil').value)||3));
    SOC.saveOp(op);
    SOC.ui.closeCfg();
    SOC.ui.refreshAll();
};
