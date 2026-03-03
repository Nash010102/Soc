/* SOC OPERATOR OS - BOOT SEQUENCE & EVENTS */
(function() {
    var msgs = [
        '> Initializing SOC Operator OS v1.0',
        '> Loading operator profile...',
        '> Connecting threat intelligence feeds...',
        '> Calibrating detection matrix...',
        '> Mapping MITRE ATT&CK surface...',
        '> Establishing log source connections...',
        '> Loading performance metrics...',
        '> Building growth radar...',
        '> All systems nominal.',
        '> SYSTEM READY.'
    ];

    var container = document.getElementById('boot-messages');
    var bar = document.getElementById('boot-progress');
    var pct = document.getElementById('boot-percent');
    var idx = 0;

    var bootTimer = setInterval(function() {
        if (idx < msgs.length) {
            var line = document.createElement('div');
            line.className = 'boot-line';
            line.textContent = msgs[idx];
            container.appendChild(line);
            var p = Math.round(((idx+1)/msgs.length)*100);
            bar.style.width = p + '%';
            pct.textContent = p + '%';
            idx++;
        } else {
            clearInterval(bootTimer);
            setTimeout(function() {
                document.getElementById('boot-screen').classList.add('fade-out');
                setTimeout(function() {
                    document.getElementById('boot-screen').style.display = 'none';
                    document.getElementById('dashboard').classList.remove('hidden');
                    SOC.ui.refreshAll();
                }, 500);
            }, 400);
        }
    }, 180);

    // Event bindings
    document.getElementById('mod-modal').addEventListener('click', function(e) {
        if (e.target === this) SOC.ui.closeModal();
    });
    document.getElementById('cfg-modal').addEventListener('click', function(e) {
        if (e.target === this) SOC.ui.closeCfg();
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            SOC.ui.closeModal();
            SOC.ui.closeCfg();
        }
    });
})();
