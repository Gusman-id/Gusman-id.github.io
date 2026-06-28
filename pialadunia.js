// Ganti URL dengan endpoint API Piala Dunia Anda
const API_URL = "https://football-data.org"; 
const API_TOKEN = "5346335e687d4f50a9ad8ea68b4c402d"; // Didapat gratis setelah daftar di website mereka

// Fungsi untuk mengambil data dari server API
async function ambilDataPialaDunia() {
    try {
        const response = await fetch(API_URL, {
            headers: { 'X-Auth-Token': API_TOKEN }
        });
        const data = await response.json();
        
        // Kirim data pertandingan ke fungsi pembaru bagan
        prosesDataBagan(data.matches);
    } catch (error) {
        console.error("Gagal memuat data skor dari API:", error);
    }
}

// Fungsi untuk memasukkan data API ke dalam HTML bagan secara otomatis
function prosesDataBagan(matches) {
    // Contoh: Mencari pertandingan babak gugur pertama (Match 1)
    const match1 = matches.find(m => m.matchday === 4 && m.stage === "ROUND_OF_16"); 

    if (match1) {
        const team1Element = document.querySelector('#m1 .team-1');
        const team2Element = document.querySelector('#m1 .team-2');

        // Isi nama tim dan skor ke HTML
        team1Element.textContent = `${match1.homeTeam.name} (${match1.score.fullTime.home ?? 0})`;
        team2Element.textContent = `${match1.awayTeam.name} (${match1.score.fullTime.away ?? 0})`;

        // Jika pertandingan selesai, otomatis kunci pemenang dan oper ke kotak m17 (Babak Berikutnya)
        if (match1.status === "FINISHED") {
            const pemenang = match1.score.winner === "HOME_TEAM" ? match1.homeTeam.name : match1.awayTeam.name;
            
            // Tandai warna hijau untuk tim pemenang
            if (match1.score.winner === "HOME_TEAM") team1Element.classList.add('winner');
            else team2Element.classList.add('winner');

            // Masukkan pemenang ke slot babak berikutnya (m17)
            document.querySelector('#m17 .team-1').textContent = pemenang;
        }
    }
}

// Jalankan fungsi otomatis saat halaman web dibuka
ambilDataPialaDunia();
