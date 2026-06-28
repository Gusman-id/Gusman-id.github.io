// Mengambil data dari file skor.json
fetch('skor.json')
    .then(response => response.json())
    .then(data => {
        updateBagan(data.matches);
    });

function updateBagan(matches) {
    // 1. Update skor di Babak 32 Besar (Match m1)
    const m1 = matches.m1;
    if (m1) {
        document.querySelector('#m1 .team-1').textContent = `${m1.team1.name} (${m1.team1.score})`;
        document.querySelector('#m1 .team-2').textContent = `${m1.team2.name} (${m1.team2.score})`;
        
        // 2. Otomatis loloskan pemenang m1 ke babak 16 besar (Match m17)
        if (m1.winner) {
            document.querySelector('#m17 .team-1').textContent = m1.winner;
        }
    }
}
