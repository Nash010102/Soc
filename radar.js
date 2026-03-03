/* SOC OPERATOR OS - SVG RADAR CHART */
SOC.radar = {};

SOC.radar.render = function(containerId, skills) {
    var el = document.getElementById(containerId);
    if (!el || !skills.length) return;

    var cx=150, cy=150, maxR=100, n=skills.length;

    function pt(i, v) {
        var a = (2*Math.PI*i/n) - Math.PI/2;
        return { x: cx + maxR*(v/10)*Math.cos(a), y: cy + maxR*(v/10)*Math.sin(a) };
    }

    var svg = '<svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">';

    // Grid rings
    [2,4,6,8,10].forEach(function(r) {
        var pts = '';
        for (var i=0; i<n; i++) { var p=pt(i,r); pts += p.x+','+p.y+' '; }
        svg += '<polygon points="'+pts.trim()+'" class="radar-grid"/>';
    });

    // Axis lines
    for (var i=0; i<n; i++) {
        var end = pt(i,10);
        svg += '<line x1="'+cx+'" y1="'+cy+'" x2="'+end.x+'" y2="'+end.y+'" class="radar-axis"/>';
    }

    // Data polygon
    var dp = '';
    skills.forEach(function(s,i) { var p=pt(i,s.rating); dp += p.x+','+p.y+' '; });
    svg += '<polygon points="'+dp.trim()+'" class="radar-poly"/>';

    // Data dots
    skills.forEach(function(s,i) {
        var p = pt(i, s.rating);
        svg += '<circle cx="'+p.x+'" cy="'+p.y+'" r="3" class="radar-dot"/>';
    });

    // Labels
    skills.forEach(function(s,i) {
        var p = pt(i, 12.8);
        var anchor = 'middle';
        if (p.x < cx - 20) anchor = 'end';
        else if (p.x > cx + 20) anchor = 'start';
        svg += '<text x="'+p.x+'" y="'+p.y+'" text-anchor="'+anchor+'" dominant-baseline="middle" class="radar-lbl">'+s.name+'</text>';
    });

    // Scale numbers
    [2,4,6,8,10].forEach(function(r) {
        var y = cy - maxR*(r/10);
        svg += '<text x="'+(cx+6)+'" y="'+(y+3)+'" class="radar-lbl" style="font-size:6px;opacity:0.3;">'+r+'</text>';
    });

    svg += '</svg>';
    el.innerHTML = svg;
};
