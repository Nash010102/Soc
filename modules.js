/* SOC OPERATOR OS - 12 MODULE CONTENT RENDERERS */
SOC.mod = {};

SOC.mod.render = function(id, el) {
    var fn = SOC.mod[id.replace(/-/g,'_')];
    if (fn) fn(el);
};

// 1. INCIDENT VAULT
SOC.mod.incident_vault = function(el) {
    var incs = SOC.getInc();
    var h = '<div class="sec-sub">LOG NEW INCIDENT</div>';
    h += '<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:12px">';
    h += '<input id="iv-title" class="fi" placeholder="Incident title...">';
    h += '<div style="display:flex;gap:4px">';
    h += '<select id="iv-diff" class="fi" style="flex:1">';
    for(var d=1;d<=5;d++) h+='<option value="'+d+'">Difficulty '+d+'</option>';
    h += '</select>';
    h += '<input id="iv-mitre" class="fi" style="flex:1" placeholder="MITRE Technique">';
    h += '<input id="iv-log" class="fi" style="flex:1" placeholder="Log Source">';
    h += '</div>';
    h += '<button class="btn-accent" style="align-self:flex-start" onclick="SOC.mod._addInc()">+ LOG INCIDENT</button>';
    h += '</div>';
    if(incs.length>0){
        h += '<div class="sec-sub">LOGGED INCIDENTS ('+incs.length+')</div>';
        incs.slice().reverse().forEach(function(inc){
            var dc = inc.difficulty>=4?'var(--red)':inc.difficulty>=2?'var(--yellow)':'var(--green)';
            h += '<div class="inc-row"><div class="dot" style="background:'+dc+'"></div>';
            h += '<span class="ttl">'+SOC.esc(inc.title)+'</span>';
            h += '<span class="meta">D'+inc.difficulty+'</span>';
            if(inc.mitre) h+='<span class="meta" style="color:var(--blue)">'+SOC.esc(inc.mitre)+'</span>';
            if(inc.logSource) h+='<span class="meta">'+SOC.esc(inc.logSource)+'</span>';
            h += '<span class="meta">'+new Date(inc.date).toLocaleDateString()+'</span>';
            h += '</div>';
        });
    }
    el.innerHTML = h;
};
SOC.mod._addInc = function() {
    var t = document.getElementById('iv-title').value.trim();
    if(!t) return;
    var incs = SOC.getInc();
    incs.push({id:Date.now(),title:t,difficulty:parseInt(document.getElementById('iv-diff').value),mitre:document.getElementById('iv-mitre').value.trim(),logSource:document.getElementById('iv-log').value.trim(),date:new Date().toISOString()});
    SOC.saveInc(incs);
    var op=SOC.getOp(); op.totalIncidents=incs.length; SOC.saveOp(op);
    SOC.ui.refreshAll();
    SOC.mod.incident_vault(document.getElementById('mod-body'));
};

// 2. ALERT SIMULATOR
SOC.mod.alert_simulator = function(el) {
    var lvls=[
        {n:1,lbl:'Basic log review & triage',c:'var(--green)'},
        {n:2,lbl:'Multi-source correlation',c:'var(--green)'},
        {n:3,lbl:'Lateral movement detection',c:'var(--yellow)'},
        {n:4,lbl:'Advanced persistence analysis',c:'var(--orange)'},
        {n:5,lbl:'Full kill chain reconstruction',c:'var(--red)'}
    ];
    var h='<div class="sec-sub">DIFFICULTY LEVELS</div>';
    lvls.forEach(function(lv){
        h+='<div class="diff-level"><div class="dl-num" style="background:'+lv.c+';color:var(--bg0)">'+lv.n+'</div><span>'+lv.lbl+'</span></div>';
    });
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Design challenge scenarios in the notes below. Track investigation process and outcomes.</div>';
    el.innerHTML=h;
};

// 3. MITRE MASTERY MATRIX
SOC.mod.mitre_matrix = function(el) {
    var tactics=['Initial Access','Execution','Persistence','Privilege Escalation','Defense Evasion','Credential Access','Discovery','Lateral Movement','Collection','Exfiltration','Command & Control','Impact'];
    var mast = SOC.getMitre();
    var h='<div class="sec-sub">MITRE ATT&CK TACTICS &mdash; CLICK TO TOGGLE MASTERY</div>';
    h+='<div class="tactic-grid">';
    tactics.forEach(function(t){
        var k=t.toLowerCase().replace(/[^a-z]/g,'-');
        h+='<div class="tactic-cell'+(mast[k]?' mastered':'')+'" onclick="SOC.mod._togMitre(\''+k+'\',this)">'+t+'</div>';
    });
    h+='</div>';
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Green = mastered. Map every incident to its tactics. Track coverage growth.</div>';
    el.innerHTML=h;
};
SOC.mod._togMitre = function(k, cell) {
    var m=SOC.getMitre(); m[k]=!m[k]; SOC.saveMitre(m);
    cell.classList.toggle('mastered');
    var total=12,covered=Object.values(m).filter(Boolean).length;
    var met=SOC.getMet(); met.mitreCoverage=Math.round((covered/total)*100); SOC.saveMet(met);
    SOC.ui.refreshStrip();
};

// 4. LOG SOURCE LIBRARY
SOC.mod.log_library = function(el) {
    var src={
        'Windows':'Event IDs 4624/4625 (Logon), 4688 (Process Creation), 4720 (Account Created), 7045 (Service Install), 4768/4769 (Kerberos). High signal for credential abuse and lateral movement.\n\nNoise: Routine logons, scheduled tasks, system service events.',
        'EDR':'Process trees, file writes, registry modifications, network connections, module loads. Best signal for execution chains, LOLBin abuse, injection techniques.\n\nNoise: AV scans, update processes, backup agents.',
        'Firewall':'Allow/deny logs, port scanning patterns, C2 beaconing intervals. Signal: unusual outbound to rare IPs/ports, high-frequency connections.\n\nNoise: CDN traffic, cloud service connections, DNS over HTTPS.',
        'Proxy':'HTTP/HTTPS traffic, URL categories, user-agent strings, content types. Signal: DGA domains, abnormal POST sizes, rare user-agents, base64 in URLs.\n\nNoise: Ad networks, analytics beacons, software updates.',
        'Cloud':'API calls, IAM changes, resource creation/deletion, cross-region activity. Signal: new admin roles, unusual API patterns, data access spikes.\n\nNoise: Automated scaling, health checks, monitoring agents.',
        'Email':'Sender reputation, attachment hashes, URL analysis, header anomalies. Signal: spoofed domains, known malware hashes, credential harvesting links.\n\nNoise: Marketing emails, newsletters, automated notifications.'
    };
    var keys=Object.keys(src);
    var h='<div class="log-tabs" id="log-tabs">';
    keys.forEach(function(k,i){ h+='<button class="log-tab'+(i===0?' active':'')+'" onclick="SOC.mod._logTab(\''+k+'\',this)">'+k+'</button>'; });
    h+='</div><div id="log-content" class="log-content" style="white-space:pre-wrap">'+src[keys[0]]+'</div>';
    el.innerHTML=h;
    SOC.mod._logSources=src;
};
SOC.mod._logTab = function(k, btn) {
    document.querySelectorAll('.log-tab').forEach(function(t){t.classList.remove('active')});
    btn.classList.add('active');
    document.getElementById('log-content').textContent=SOC.mod._logSources[k];
};

// 5. DETECTION ENGINEERING LAB
SOC.mod.detection_lab = function(el) {
    var areas=[
        {t:'Sigma Rules',d:'Write and refine generic detection rules. Test against real log samples. Track rule maturity.',c:'var(--blue)'},
        {t:'False Positive Reduction',d:'Document FP patterns. Build tuning notes per rule. Track noise-to-signal improvements.',c:'var(--yellow)'},
        {t:'Blind Spot Analysis',d:'What techniques have zero detection coverage? Where are your visibility gaps?',c:'var(--red)'},
        {t:'Query Optimization',d:'Track SIEM query improvements. Measure performance gains. Document search patterns.',c:'var(--cyan)'}
    ];
    var h='<div class="sec-sub">DETECTION ENGINEERING AREAS</div>';
    areas.forEach(function(a){
        h+='<div class="info-box"><div class="ib-title" style="color:'+a.c+'">'+a.t+'</div><div class="ib-desc">'+a.d+'</div></div>';
    });
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Tier 2+ material. Use notes to track your Sigma rules and detection improvements.</div>';
    el.innerHTML=h;
};

// 6. ROOT CAUSE & ATTACK PATH
SOC.mod.root_cause = function(el) {
    var stages=[
        {n:'1',l:'Reconnaissance &mdash; Target profiling, OSINT, scanning'},
        {n:'2',l:'Weaponization &mdash; Exploit selection, payload crafting'},
        {n:'3',l:'Delivery &mdash; Phishing, drive-by, supply chain compromise'},
        {n:'4',l:'Exploitation &mdash; Vulnerability trigger, code execution'},
        {n:'5',l:'Installation &mdash; Backdoor, implant, persistence mechanism'},
        {n:'6',l:'Command & Control &mdash; C2 channel establishment'},
        {n:'7',l:'Actions on Objectives &mdash; Data theft, destruction, ransom'}
    ];
    var h='<div class="sec-sub">CYBER KILL CHAIN STAGES</div>';
    stages.forEach(function(s){
        h+='<div class="kc-stage"><span class="kc-num">'+s.n+'</span><span>'+s.l+'</span></div>';
    });
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">For L2+ growth. Map attacker objectives, trace root cause, identify pivoting opportunities. Document in notes.</div>';
    el.innerHTML=h;
};

// 7. ESCALATION TRACKER
SOC.mod.escalation_tracker = function(el) {
    var escs=SOC.getEsc();
    var h='<div class="sec-sub">LOG NEW ESCALATION</div>';
    h+='<div style="display:flex;flex-direction:column;gap:4px;margin-bottom:12px">';
    h+='<input id="et-reason" class="fi" placeholder="Why did you escalate?">';
    h+='<input id="et-gap" class="fi" placeholder="Skill gap identified">';
    h+='<input id="et-t2" class="fi" placeholder="Tier 2 resolution (what happened after?)">';
    h+='<button class="btn-accent" style="align-self:flex-start" onclick="SOC.mod._addEsc()">+ LOG ESCALATION</button>';
    h+='</div>';
    if(escs.length>0){
        h+='<div class="sec-sub">ESCALATION LOG ('+escs.length+')</div>';
        escs.slice().reverse().forEach(function(e){
            h+='<div class="esc-row">';
            h+='<div class="e-date">'+new Date(e.date).toLocaleDateString()+'</div>';
            h+='<div class="e-reason">'+SOC.esc(e.reason)+'</div>';
            if(e.skillGap) h+='<div class="e-gap">GAP: '+SOC.esc(e.skillGap)+'</div>';
            if(e.t2) h+='<div class="e-t2">T2: '+SOC.esc(e.t2)+'</div>';
            h+='</div>';
        });
    }
    el.innerHTML=h;
};
SOC.mod._addEsc = function() {
    var r=document.getElementById('et-reason').value.trim();
    if(!r) return;
    var escs=SOC.getEsc();
    escs.push({id:Date.now(),reason:r,skillGap:document.getElementById('et-gap').value.trim(),t2:document.getElementById('et-t2').value.trim(),date:new Date().toISOString()});
    SOC.saveEsc(escs);
    SOC.mod.escalation_tracker(document.getElementById('mod-body'));
};

// 8. THREAT CASE STUDIES
SOC.mod.threat_cases = function(el) {
    var h='<div class="sec-sub">BREACH ANALYSIS TEMPLATE</div>';
    h+='<div style="font-size:9px;color:var(--tx3);line-height:1.8">';
    h+='For each breach studied, document:<br>';
    h+='<span style="color:var(--red)">1.</span> Attack vector &amp; initial access method<br>';
    h+='<span style="color:var(--orange)">2.</span> Techniques used (mapped to MITRE ATT&amp;CK)<br>';
    h+='<span style="color:var(--yellow)">3.</span> Detection gaps &amp; what defenders missed<br>';
    h+='<span style="color:var(--green)">4.</span> Lessons learned &amp; defensive improvements<br>';
    h+='<span style="color:var(--blue)">5.</span> Your own "what would I have done differently?"<br>';
    h+='<span style="color:var(--purple)">6.</span> IOCs and signatures you would create</div>';
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Use notes to document your breach analyses. One study per session builds deep understanding.</div>';
    el.innerHTML=h;
};

// 9. ADVERSARY PROFILE BOARD
SOC.mod.adversary_board = function(el) {
    var items=[
        {t:'Living Off The Land (LOLBins)',d:'PowerShell, certutil, mshta, rundll32, regsvr32, wmic, bitsadmin...'},
        {t:'Persistence Mechanisms',d:'Registry run keys, scheduled tasks, WMI subscriptions, DLL hijacking, services...'},
        {t:'C2 Infrastructure',d:'Beacon intervals, jitter, domain fronting, DNS tunneling, HTTP/S channels...'},
        {t:'Credential Harvesting',d:'Mimikatz, LSASS dumps, Kerberoasting, AS-REP roasting, credential files...'},
        {t:'Lateral Movement',d:'PsExec, WMI, WinRM, RDP, SMB, Pass-the-Hash, Pass-the-Ticket, DCOM...'},
        {t:'Data Staging & Exfil',d:'Compression, encryption, staging directories, cloud storage, DNS exfil...'}
    ];
    var h='<div class="sec-sub">ADVERSARY TRACKING AREAS</div>';
    items.forEach(function(a){
        h+='<div class="info-box"><div class="ib-title" style="color:var(--purple)">'+a.t+'</div><div class="ib-desc">'+a.d+'</div></div>';
    });
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Build behavioral profiles of threat actors. Pattern recognition is your superpower.</div>';
    el.innerHTML=h;
};

// 10. SKILL EVOLUTION MAP
SOC.mod.skill_map = function(el) {
    var skills=SOC.getSk();
    var h='<div class="sec-sub">RATE EACH SKILL (1-10)</div>';
    skills.forEach(function(s,i){
        h+='<div class="skill-row"><span class="sk-name">'+s.name+'</span>';
        h+='<input type="range" min="1" max="10" value="'+s.rating+'" id="sk-'+i+'" oninput="document.getElementById(\'skv-'+i+'\').textContent=this.value">';
        h+='<span class="sk-val" id="skv-'+i+'">'+s.rating+'</span></div>';
    });
    h+='<button class="btn-accent" onclick="SOC.mod._saveSk()">UPDATE SKILLS &amp; RADAR</button>';
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">Update monthly. Be brutally honest. The radar chart reflects these ratings.</div>';
    el.innerHTML=h;
};
SOC.mod._saveSk = function() {
    var skills=SOC.getSk();
    skills.forEach(function(s,i){ var inp=document.getElementById('sk-'+i); if(inp) s.rating=parseInt(inp.value); });
    SOC.saveSk(skills);
    SOC.ui.refreshAll();
};

// 11. MONTHLY BOSS FIGHT
SOC.mod.boss_fight = function(el) {
    var h='<div class="sec-sub">BOSS FIGHT PROTOCOL</div>';
    h+='<div style="font-size:9px;color:var(--tx3);line-height:1.8">';
    h+='<span style="color:var(--red);font-weight:700">SCENARIO:</span> Design a complex multi-stage attack scenario<br>';
    h+='<span style="color:var(--orange);font-weight:700">INVESTIGATE:</span> Work through it as if it were a real incident<br>';
    h+='<span style="color:var(--yellow);font-weight:700">DOCUMENT:</span> Every step, every decision, every assumption<br>';
    h+='<span style="color:var(--green);font-weight:700">RATE:</span> Score yourself 1-10 on:<br>';
    h+='&nbsp;&nbsp;&#x25B8; Speed of identification<br>';
    h+='&nbsp;&nbsp;&#x25B8; Accuracy of scoping<br>';
    h+='&nbsp;&nbsp;&#x25B8; Completeness of investigation<br>';
    h+='&nbsp;&nbsp;&#x25B8; Quality of documentation</div>';
    h+='<div style="font-size:8px;color:var(--tx4);margin-top:8px">One boss fight per month. This is your proving ground. Use notes to design and document.</div>';
    el.innerHTML=h;
};

// 12. DAILY REFLECTION
SOC.mod.daily_reflection = function(el) {
    var refs=SOC.getRef();
    var h='<div class="ref-field"><div class="rf-lbl" style="color:var(--red)">What confused me?</div><input id="rf-c" placeholder="What didn\'t make sense..."></div>';
    h+='<div class="ref-field"><div class="rf-lbl" style="color:var(--yellow)">What assumption was wrong?</div><input id="rf-w" placeholder="What I thought was true but wasn\'t..."></div>';
    h+='<div class="ref-field"><div class="rf-lbl" style="color:var(--green)">What new concept did I discover?</div><input id="rf-n" placeholder="Something I learned today..."></div>';
    h+='<button class="btn-accent" onclick="SOC.mod._addRef()">+ LOG REFLECTION</button>';
    if(refs.length>0){
        h+='<div class="sec-sub" style="margin-top:16px">RECENT REFLECTIONS</div>';
        refs.slice().reverse().slice(0,10).forEach(function(r){
            h+='<div class="ref-entry">';
            h+='<div class="re-date">'+new Date(r.date).toLocaleDateString()+'</div>';
            if(r.confused) h+='<div class="re-c">? '+SOC.esc(r.confused)+'</div>';
            if(r.wrong) h+='<div class="re-w">&#x2717; '+SOC.esc(r.wrong)+'</div>';
            if(r.newConcept) h+='<div class="re-n">&#x2713; '+SOC.esc(r.newConcept)+'</div>';
            h+='</div>';
        });
    }
    el.innerHTML=h;
};
SOC.mod._addRef = function() {
    var c=document.getElementById('rf-c').value.trim(),w=document.getElementById('rf-w').value.trim(),n=document.getElementById('rf-n').value.trim();
    if(!c&&!w&&!n) return;
    var refs=SOC.getRef();
    refs.push({id:Date.now(),confused:c,wrong:w,newConcept:n,date:new Date().toISOString()});
    SOC.saveRef(refs);
    SOC.mod.daily_reflection(document.getElementById('mod-body'));
};
