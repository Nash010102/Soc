/* SOC OPERATOR OS - DATA LAYER (localStorage) */
var SOC = window.SOC || {};

SOC.KEYS = {
    OP: 'soc_operator',
    MET: 'soc_metrics',
    SK: 'soc_skills',
    MOD: 'soc_modules',
    INC: 'soc_incidents',
    REF: 'soc_reflections',
    ESC: 'soc_escalations',
    MITRE: 'soc_mitre'
};

SOC.DEFAULTS = {
    op: { name:'OPERATOR', tier:'L1', focus:'Incident Triage & Analysis', totalIncidents:0, difficultyCeiling:3 },
    met: { escalationRate:0, avgInvestigationTime:0, mitreCoverage:0, detectionImprovements:0, weakestLogSource:'Cloud', mostFailedDifficulty:3, highestDifficulty:1, weeklyIncidents:[0,0,0,0,0,0,0,0], improvementTrend:0, escalationTrend:0 },
    sk: [
        { name:'Log Analysis', rating:3 },
        { name:'AD Knowledge', rating:2 },
        { name:'Detection Eng.', rating:1 },
        { name:'Threat Modeling', rating:2 },
        { name:'Malware Awareness', rating:2 },
        { name:'Cloud Security', rating:1 },
        { name:'Network Security', rating:3 }
    ]
};

SOC.MODULES = [
    { id:'incident-vault', title:'INCIDENT VAULT', desc:'All alerts handled. Structured investigation logs. Build pattern recognition.', bl:'bl-red', ds:'red' },
    { id:'alert-simulator', title:'ALERT SIMULATOR', desc:'Practice structured investigation thinking. Difficulty 1-5 challenges.', bl:'bl-orange', ds:'yellow' },
    { id:'mitre-matrix', title:'MITRE MASTERY MATRIX', desc:'Interactive ATT&CK mapping. Track techniques seen and mastered.', bl:'bl-yellow', ds:'red' },
    { id:'log-library', title:'LOG SOURCE LIBRARY', desc:'Deep breakdown: Windows, EDR, Firewall, Proxy, Cloud, Email. Signal/noise.', bl:'bl-green', ds:'green' },
    { id:'detection-lab', title:'DETECTION ENGINEERING LAB', desc:'Query improvements. Sigma rules. False positive reduction. Blind spots.', bl:'bl-blue', ds:'yellow', lock:'L2+' },
    { id:'root-cause', title:'ROOT CAUSE & ATTACK PATH', desc:'Attacker objectives. Kill chain stage. Potential pivoting analysis.', bl:'bl-purple', ds:'yellow', lock:'L2+' },
    { id:'escalation-tracker', title:'ESCALATION TRACKER', desc:'Why did you escalate? Skill gap? Tier 2 resolution understood?', bl:'bl-neutral', ds:'green' },
    { id:'threat-cases', title:'THREAT CASE STUDIES', desc:'Real-world breaches studied. Your breakdown. Mapped to MITRE.', bl:'bl-dim', ds:'red' },
    { id:'adversary-board', title:'ADVERSARY PROFILE BOARD', desc:'Attacker behavior patterns. LOLBins. Persistence methods observed.', bl:'bl-cyan', ds:'yellow' },
    { id:'skill-map', title:'SKILL EVOLUTION MAP', desc:'Manual rating: Log Analysis, AD, Detection, Malware, Threat Hunting. Monthly.', bl:'bl-red', ds:'green' },
    { id:'boss-fight', title:'MONTHLY BOSS FIGHT', desc:'Design 1 complex scenario. Investigate fully. Rate your performance.', bl:'bl-orange', ds:'red' },
    { id:'daily-reflection', title:"WHAT I DIDN'T KNOW TODAY", desc:'Daily 3-question reflection. Prevent stagnation. Track growth.', bl:'bl-blue', ds:'green' }
];

SOC.BORDER_COLORS = {
    'bl-red':'#ff4455','bl-orange':'#ff8844','bl-yellow':'#ffcc33',
    'bl-green':'#33ff88','bl-blue':'#4488ff','bl-purple':'#aa66ff',
    'bl-cyan':'#44ccff','bl-neutral':'#555570','bl-dim':'#333348'
};

SOC.load = function(k, fb) {
    try { var r=localStorage.getItem(k); return r ? JSON.parse(r) : JSON.parse(JSON.stringify(fb)); }
    catch(e) { return JSON.parse(JSON.stringify(fb)); }
};
SOC.save = function(k, d) { localStorage.setItem(k, JSON.stringify(d)); };
SOC.esc = function(s) { return s ? s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') : ''; };

SOC.getOp = function() { return SOC.load(SOC.KEYS.OP, SOC.DEFAULTS.op); };
SOC.saveOp = function(d) { SOC.save(SOC.KEYS.OP, d); };
SOC.getMet = function() { return SOC.load(SOC.KEYS.MET, SOC.DEFAULTS.met); };
SOC.saveMet = function(d) { SOC.save(SOC.KEYS.MET, d); };
SOC.getSk = function() { return SOC.load(SOC.KEYS.SK, SOC.DEFAULTS.sk); };
SOC.saveSk = function(d) { SOC.save(SOC.KEYS.SK, d); };
SOC.getModSt = function() {
    var stored = SOC.load(SOC.KEYS.MOD, {}), r = {};
    SOC.MODULES.forEach(function(m) { r[m.id] = stored[m.id] || { status:m.ds, lastUpdated:null, notes:'' }; });
    return r;
};
SOC.saveModSt = function(d) { SOC.save(SOC.KEYS.MOD, d); };
SOC.getInc = function() { return SOC.load(SOC.KEYS.INC, []); };
SOC.saveInc = function(d) { SOC.save(SOC.KEYS.INC, d); };
SOC.getRef = function() { return SOC.load(SOC.KEYS.REF, []); };
SOC.saveRef = function(d) { SOC.save(SOC.KEYS.REF, d); };
SOC.getEsc = function() { return SOC.load(SOC.KEYS.ESC, []); };
SOC.saveEsc = function(d) { SOC.save(SOC.KEYS.ESC, d); };
SOC.getMitre = function() { return SOC.load(SOC.KEYS.MITRE, {}); };
SOC.saveMitre = function(d) { SOC.save(SOC.KEYS.MITRE, d); };
