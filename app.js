(function() {
    'use strict';

    const CONFIG = {
        strings: 6,
        frets: 5,
        stringSpacing: 45,
        fretHeight: 55,
        dotRadius: 14,
        markerRadius: 12,
        paddingTop: 70,
        paddingBottom: 30,
        paddingLeft: 30,
        paddingRight: 30,
        nutHeight: 8
    };

    let currentChord = null;
    let isLeftHanded = false;
    let customPositions = null;
    let isCustomMode = false;
    let canvas, ctx;

    document.addEventListener('DOMContentLoaded', init);

    function init() {
        canvas = document.getElementById('chordCanvas');
        ctx = canvas.getContext('2d');

        renderChordList();
        selectChord(CHORD_DATABASE[0]);
        setupEventListeners();
        updateChordCount();
    }

    function setupEventListeners() {
        canvas.addEventListener('click', handleCanvasClick);
        document.getElementById('searchInput').addEventListener('input', handleSearch);
        document.getElementById('toggleHandBtn').addEventListener('click', toggleHandMode);
        document.getElementById('exportBtn').addEventListener('click', exportAsPNG);
        document.getElementById('clearBtn').addEventListener('click', clearCustom);
    }

    function renderChordList(filter = '') {
        const list = document.getElementById('chordList');
        list.innerHTML = '';

        const filtered = CHORD_DATABASE.filter(chord => 
            chord.name.toLowerCase().includes(filter.toLowerCase()) ||
            chord.fullName.toLowerCase().includes(filter.toLowerCase())
        );

        filtered.forEach(chord => {
            const item = document.createElement('div');
            item.className = 'chord-item' + (currentChord && currentChord.name === chord.name ? ' active' : '');
            item.innerHTML = `
                <span class="chord-short">${chord.name}</span>
                <span class="chord-full">${chord.fullName}</span>
            `;
            item.addEventListener('click', () => selectChord(chord));
            list.appendChild(item);
        });

        updateChordCount(filtered.length);
    }

    function updateChordCount(count) {
        const el = document.getElementById('chordCount');
        if (el) el.textContent = count || CHORD_DATABASE.length;
    }

    function selectChord(chord) {
        currentChord = chord;
        customPositions = JSON.parse(JSON.stringify(chord.positions));
        isCustomMode = false;

        document.getElementById('currentChordName').textContent = chord.name;
        document.getElementById('currentChordFullName').textContent = chord.fullName;
        document.getElementById('matchedChords').innerHTML = '';

        document.querySelectorAll('.chord-item').forEach(item => {
            item.classList.toggle('active', item.querySelector('.chord-short').textContent === chord.name);
        });

        drawFretboard();
    }

    function clearCustom() {
        if (currentChord) {
            selectChord(currentChord);
        }
    }

    function handleSearch(e) {
        renderChordList(e.target.value);
    }

    function toggleHandMode() {
        isLeftHanded = !isLeftHanded;
        document.getElementById('handModeText').textContent = isLeftHanded ? '右手模式' : '左手模式';
        drawFretboard();
    }

    function getStringX(posIndex) {
        if (isLeftHanded) {
            const fretWidth = CONFIG.stringSpacing * (CONFIG.strings - 1);
            return CONFIG.paddingLeft + (fretWidth - posIndex * CONFIG.stringSpacing);
        }
        return CONFIG.paddingLeft + posIndex * CONFIG.stringSpacing;
    }

    function handleCanvasClick(e) {
        const rect = canvas.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        x *= scaleX;
        y *= scaleY;

        const fretWidth = CONFIG.stringSpacing * (CONFIG.strings - 1);
        let position;
        
        if (isLeftHanded) {
            position = Math.round((fretWidth - (x - CONFIG.paddingLeft)) / CONFIG.stringSpacing);
        } else {
            position = Math.round((x - CONFIG.paddingLeft) / CONFIG.stringSpacing);
        }
        
        const stringIndex = position;
        
        if (stringIndex < 0 || stringIndex >= CONFIG.strings) return;

        if (y < CONFIG.paddingTop - 10) {
            toggleStringMarker(stringIndex);
            return;
        }

        const fretIndex = Math.floor((y - CONFIG.paddingTop - CONFIG.nutHeight) / CONFIG.fretHeight);
        
        if (fretIndex >= 0 && fretIndex < CONFIG.frets) {
            toggleFretPosition(stringIndex, fretIndex + 1);
        }
    }

    function toggleStringMarker(stringIndex) {
        if (!customPositions) return;
        
        isCustomMode = true;
        const current = customPositions[stringIndex].fret;
        
        if (current === 'x') {
            customPositions[stringIndex].fret = 0;
            customPositions[stringIndex].finger = 0;
        } else if (current === 0) {
            customPositions[stringIndex].fret = 'x';
            customPositions[stringIndex].finger = 0;
        } else {
            customPositions[stringIndex].fret = 0;
            customPositions[stringIndex].finger = 0;
        }

        updateChordDisplay();
    }

    function toggleFretPosition(stringIndex, fret) {
        if (!customPositions) return;
        
        isCustomMode = true;
        
        if (customPositions[stringIndex].fret === fret) {
            customPositions[stringIndex].fret = 0;
            customPositions[stringIndex].finger = 0;
        } else {
            customPositions[stringIndex].fret = fret;
            customPositions[stringIndex].finger = 1;
        }

        updateChordDisplay();
    }

    function updateChordDisplay() {
        document.getElementById('currentChordName').textContent = '自定义';
        document.getElementById('currentChordFullName').textContent = 'Custom Chord';
        drawFretboard();
        matchChords();
    }

    function matchChords() {
        const matches = [];

        CHORD_DATABASE.forEach(chord => {
            const similarity = calculateSimilarity(customPositions, chord.positions);
            if (similarity >= 50) {
                matches.push({
                    name: chord.name,
                    fullName: chord.fullName,
                    similarity: similarity
                });
            }
        });

        matches.sort((a, b) => b.similarity - a.similarity);
        displayMatchedChords(matches);
    }

    function calculateSimilarity(pos1, pos2) {
        let matches = 0;
        let total = 0;

        for (let i = 0; i < CONFIG.strings; i++) {
            total++;
            const p1 = pos1[i].fret;
            const p2 = pos2[i].fret;
            
            if (p1 === p2 || (p1 === 'x' && p2 === 'x')) {
                matches++;
            }
        }

        return Math.round((matches / total) * 100);
    }

    function displayMatchedChords(matches) {
        const container = document.getElementById('matchedChords');
        
        if (matches.length === 0) {
            container.innerHTML = '<span style="color: #8D6E63;">未找到匹配的和弦</span>';
            return;
        }

        container.innerHTML = '<span style="color: #5D4037; margin-right: 8px;">可能的和弦：</span>' + 
            matches.slice(0, 5).map(m => `
                <span class="match-item">
                    <span class="match-name">${m.name}</span>
                    <span class="match-percent">${m.similarity}%</span>
                </span>
            `).join('');
    }

    function drawFretboard() {
        const positions = customPositions || (currentChord ? currentChord.positions : []);
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawBackground();
        drawFretLines();
        drawStrings();
        drawMarkers(positions);
        drawDots(positions);
        drawFretNumbers();
    }

    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#E8D5B7');
        gradient.addColorStop(0.5, '#D4C4A8');
        gradient.addColorStop(1, '#E8D5B7');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(10, 10, canvas.width - 20, canvas.height - 20, 12);
        ctx.fill();

        ctx.strokeStyle = '#B8A888';
        ctx.lineWidth = 2;
        ctx.stroke();

        for (let i = 0; i < canvas.height; i += 4) {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(139, 115, 85, 0.05)';
            ctx.lineWidth = 1;
            ctx.moveTo(15, 15 + i);
            ctx.lineTo(canvas.width - 15, 15 + i);
            ctx.stroke();
        }
    }

    function drawFretLines() {
        const fretWidth = CONFIG.stringSpacing * (CONFIG.strings - 1);
        const startX = CONFIG.paddingLeft;
        const startY = CONFIG.paddingTop;

        ctx.fillStyle = '#3E2723';
        ctx.fillRect(startX - 3, startY, fretWidth + 6, CONFIG.nutHeight);

        ctx.strokeStyle = '#3E2723';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(startX - 3, startY + CONFIG.nutHeight);
        ctx.lineTo(startX + fretWidth + 3, startY + CONFIG.nutHeight);
        ctx.stroke();

        for (let i = 1; i <= CONFIG.frets; i++) {
            const y = startY + CONFIG.nutHeight + i * CONFIG.fretHeight;
            
            ctx.strokeStyle = '#8B7355';
            ctx.lineWidth = i === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(startX - 3, y);
            ctx.lineTo(startX + fretWidth + 3, y);
            ctx.stroke();

            ctx.strokeStyle = '#6B5344';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(startX - 3, y + 1);
            ctx.lineTo(startX + fretWidth + 3, y + 1);
            ctx.stroke();
        }

        const sideX = isLeftHanded ? startX + fretWidth + 10 : startX - 15;
        ctx.fillStyle = '#5D4037';
        ctx.fillRect(sideX, startY, 8, CONFIG.nutHeight + CONFIG.frets * CONFIG.fretHeight);
    }

    function drawStrings() {
        const startY = CONFIG.paddingTop;
        const endY = CONFIG.paddingTop + CONFIG.nutHeight + CONFIG.frets * CONFIG.fretHeight;

        for (let i = 0; i < CONFIG.strings; i++) {
            const x = getStringX(i);
            const stringThickness = 1 + (CONFIG.strings - 1 - i) * 0.5;
            
            const gradient = ctx.createLinearGradient(x - 2, 0, x + 2, 0);
            gradient.addColorStop(0, 'rgba(200, 180, 150, 0.8)');
            gradient.addColorStop(0.5, 'rgba(255, 240, 220, 1)');
            gradient.addColorStop(1, 'rgba(200, 180, 150, 0.8)');
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = stringThickness;
            ctx.beginPath();
            ctx.moveTo(x, startY);
            ctx.lineTo(x, endY);
            ctx.stroke();

            ctx.fillStyle = '#8B7355';
            ctx.beginPath();
            ctx.arc(x, startY, stringThickness + 1, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawMarkers(positions) {
        const y = CONFIG.paddingTop - 25;

        for (let i = 0; i < CONFIG.strings; i++) {
            const x = getStringX(i);
            const pos = positions[i];

            if (pos && pos.fret === 'x') {
                drawXMarker(x, y);
            } else if (pos && pos.fret === 0) {
                drawOMarker(x, y);
            }
        }
    }

    function drawXMarker(x, y) {
        ctx.strokeStyle = '#D32F2F';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        const r = CONFIG.markerRadius;
        ctx.beginPath();
        ctx.moveTo(x - r, y - r);
        ctx.lineTo(x + r, y + r);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x + r, y - r);
        ctx.lineTo(x - r, y + r);
        ctx.stroke();
    }

    function drawOMarker(x, y) {
        ctx.strokeStyle = '#388E3C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, CONFIG.markerRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#81C784';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, CONFIG.markerRadius - 3, 0, Math.PI * 2);
        ctx.stroke();
    }

    function drawDots(positions) {
        for (let i = 0; i < CONFIG.strings; i++) {
            const pos = positions[i];
            if (!pos || pos.fret === 'x' || pos.fret === 0) continue;

            const fret = parseInt(pos.fret);
            if (fret > CONFIG.frets) continue;

            const x = getStringX(i);
            const y = CONFIG.paddingTop + CONFIG.nutHeight + (fret - 1) * CONFIG.fretHeight + CONFIG.fretHeight / 2;

            const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, CONFIG.dotRadius);
            gradient.addColorStop(0, '#5D4037');
            gradient.addColorStop(0.7, '#3E2723');
            gradient.addColorStop(1, '#2C1810');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, CONFIG.dotRadius, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.beginPath();
            ctx.arc(x - 4, y - 4, CONFIG.dotRadius * 0.4, 0, Math.PI * 2);
            ctx.fill();

            if (pos.finger > 0) {
                ctx.fillStyle = '#FFF';
                ctx.font = 'bold 12px Noto Sans SC';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(pos.finger.toString(), x, y);
            }
        }
    }

    function drawFretNumbers() {
        const startY = CONFIG.paddingTop + CONFIG.nutHeight + CONFIG.frets * CONFIG.fretHeight + 20;
        const fretWidth = CONFIG.stringSpacing * (CONFIG.strings - 1);
        const leftX = CONFIG.paddingLeft - 20;
        const rightX = CONFIG.paddingLeft + fretWidth + 20;

        ctx.fillStyle = '#5D4037';
        ctx.font = 'bold 14px Playfair Display';
        ctx.textAlign = 'center';

        for (let i = 1; i <= CONFIG.frets; i++) {
            const y = startY - (CONFIG.frets - i) * CONFIG.fretHeight - CONFIG.fretHeight / 2;
            const numX = isLeftHanded ? rightX : leftX;
            ctx.fillText(i.toString(), numX, y);
        }
    }

    function exportAsPNG() {
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;
        const exportCtx = exportCanvas.getContext('2d');

        exportCtx.fillStyle = '#FFF8E7';
        exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        exportCtx.drawImage(canvas, 0, 0);

        if (currentChord && !isCustomMode) {
            exportCtx.fillStyle = '#3E2723';
            exportCtx.font = 'bold 24px Playfair Display';
            exportCtx.textAlign = 'center';
            exportCtx.fillText(currentChord.name, exportCanvas.width / 2, 35);
        }

        const chordName = (currentChord && !isCustomMode) ? currentChord.name : 'custom_chord';
        const fileName = chordName + '_guitar.png';

        const link = document.createElement('a');
        link.href = exportCanvas.toDataURL('image/png');
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    if (!CanvasRenderingContext2D.prototype.roundRect) {
        CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
            if (w < 2 * r) r = w / 2;
            if (h < 2 * r) r = h / 2;
            this.moveTo(x + r, y);
            this.arcTo(x + w, y, x + w, y + h, r);
            this.arcTo(x + w, y + h, x, y + h, r);
            this.arcTo(x, y + h, x, y, r);
            this.arcTo(x, y, x + w, y, r);
            this.closePath();
            return this;
        };
    }

})();
