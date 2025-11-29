function navigateTo(page) {
  const status = document.getElementById("status");

  switch (page) {
    case 'profil':
      status.innerHTML = `
        <h3>📝 Profil Kelas</h3>
        <p>Kelas 7H SAINTEK MUCHILD adalah kelas dengan semangat kolaborasi, kreativitas, dan keingintahuan tinggi.</p>

        <h4>Struktur Kelas</h4>
        <ul>
          <li><strong>Wali kelas:</strong> Pak Fajar</li>
          <li><strong>Ketua Kelas:</strong> Shenita</li>
          <li><strong>Waket Kelas:</strong> Akio</li>
          <li><strong>Sekretaris 1:</strong> Shinta</li>
          <li><strong>Sekretaris 2:</strong> Cheva</li>
          <li><strong>Bendahara 1:</strong> Nurul</li>
          <li><strong>Bendahara 2:</strong> Laura</li>
          <li><strong>Keamanan 1:</strong> Sakti</li>
          <li><strong>Keamanan 2:</strong> Alvito</li>
          <li><strong>Si Ibadah:</strong> Fathir</li>
          <li><strong>Si Pengumpul HP 1 :</strong> Arjuna</li>
          <li><strong>Si Pengumpul HP 2 :</strong> Fauzi</li>
          <Li><strong>Si Pengumpul HP 3 :</strong> Zian</li>
        </ul>

        <h4>📚 Jadwal Pelajaran Kelas 7H</h4>
        <div>
          <strong>Senin</strong>
          <ul>
            <li>B. Inggris = Miss Fa</li>
            <li>IPS = Pak Agus Satimin</li>
            <li>B. Indonesia = Bu Afi</li>
            <li>Seni Budaya = Bu Wahyu</li>
          </ul>
          <strong>Selasa</strong>
          <ul>
            <li>Matematika = Pak Fajar</li>
            <li>B. Indonesia = Bu Afi</li>
            <li>IPA = Bu Rahayu</li>
            <li>Informatika = Pak Adit</li>
            <li>B. Arab = Pak Fadel</li>
          </ul>
          <strong>Rabu</strong>
          <ul>
            <li>B. Indonesia = Bu Afi</li>
            <li>Al-Qur'an Hadist = Pak Agus Ridwan</li>
            <li>Matematika = Pak Fajar</li>
            <li>Kemuhammadiyahan = Bu Rika</li>
            <li>Aqidah Akhlak = Bu Rika</li>
          </ul>
          <strong>Kamis</strong>
          <ul>
            <li>PJOK = Bu Diva</li>
            <li>Fikih = Pak Agus Ridwan</li>
            <li>BK = Pak Amirul</li>
            <li>B. Inggris = Miss Fa</li>
            <li>IPS = Pak Agus Satimin </li>
            <li>Kegiatan HW Untuk Semua Murid</li>
          </ul>
          <strong>Jumat</strong>
          <ul>
            <li>IPA = Bu Rahayu</li>
            <li>Tarikh = Pak Fadel</li>
            <li>PKN = Pak Yusuf</li>
            <li>B. Jawa = Bu Via</li>
            <li>Peminatan Saintek</li>
          </ul>
        </div>

        <h4>🧹 Jadwal Piket Kelas 7H</h4>
        <div>
          <strong>Senin</strong>
          <ul>
            <li>Haqqan</li>
            <li>Hanif</li>
            <li>Daffa</li>
            <li>Afifa</li>
            <li>Airin</li>
            <li>Akio</li>
            <li>Livi</li>
          </ul>
          <strong>Selasa</strong>
          <ul>
            <li>Maira</li>
            <li>Alvito</li>
            <li>Nisa</li>
            <li>Alzam</li>
            <li>Juna</li>
            <li>Zian</li>
            <li>Keisya</li>
          </ul>
          <strong>Rabu</strong>
          <ul>
            <li>Ali</li>
            <li>Syifa</li>
            <li>Laura</li>
            <li>Fathir</li>
            <li>Fahmi</li>
            <li>Fauzi</li>
            <li>Neysa</li>
          </ul>
          <strong>Kamis</strong>
          <ul>
            <li>Wildan</li>
            <li>Narendra</li>
            <li>Nimaz</li>
            <li>Nurul</li>
            <li>Resha</li>
            <li>Shenita</li>
          </ul>
          <strong>Jumat</strong>
          <ul>
            <li>Kaleqa</li>
            <li>Sakti</li>
            <li>Fadel</li>
            <li>Shinta</li>
            <li>Aira</li>
            <li>Cheva</li>
            <li>Zoufan</li>
          </ul>
        </div>

        <button id="darkModeToggle" onclick="toggleDarkMode()">🌙 Dark Mode</button>
      `;
      break;

    case 'guru':
      status.innerHTML = `
        <h3>👩‍🏫 Wali Kelas & Siswa</h3>
        <p>WALI KELAS :</p>
        <li> Pak Fajar / 12/06/-/Jalan Jalan </li>
        <p>SISWA :</p>
        <li>Haqqan / 30/07/2013 / Coding</li>
        <li>Hanif / 04/07/2013 / Bermain Bola</li>
        <li>Daffa / 07/12/2012 / Bermain Sepeda</li>
        <li>Afifah / 16/07/2013/ Bermain Biola</li>
        <li>Airin / 11/11/2011 / Menggambar</li>
        <li>Akio / 24/10/2012 / Bermain Bola</li>
        <li>Livi / 17/06/2012 / Futsal</li>
        <li>Maira / 17/05/2013 / Menggambar</li>
        <li>Alvito / 28/01/2012 / Bermain Bola</li>
        <li>Nisa / 17/05/2013 / Mendengarkan Musik</li>
        <li>Alzam / 24/12/2012 / Memancing</li>
        <li>Arjuna / 12/04/2012 / Bermain Bola</li>
        <li>Zian / 09/10/2012 / Bermain Bola</li>
        <li>Keisya / 23/06/2013 / Berdzikir</li>
        <li>Ali / 09/08/2013 / Menggambar</li>
        <li>Syifa /10/04/2013 / Berdzikir</li>
        <li>Laura /23/12/2012 / Bermain Badminton</li>
        <li>Fathir / 24/04/2013 / Bermain Piano</li>
        <li>Fahmi / 06/05/2013 / Bermain Bola</li>
        <li>Fauzi / 24/12/2011 / Bermain Bola</li>
        <li>Wildan / 03/12/2012 / Bermain Bola</li>
        <li>Narendra / 11/04/2012 / Bermain Game</li>
        <li>Neysa / 09/04/2012 / Menggambar</li>
        <li>Nimaz / 18/01/2013 / Editing</li>
        <li>Nurul / 06/09/2013 / Dance</li>
        <li>Kaleqa / 11/11/2013 / Mengoleksi Kartu</li>
        <li>Sakti / 23/11/2011 / Fotografer</li>
        <li>Fadel / 28/11/2012 / Boxing</li>
        <li>Resha / 18/11/2012 / Menggambar</li>
        <li>Shenita / 04/01/2013 / Dance</li>
        <li>Shinta / 19/07/2012 / Bermain Biola</li>
        <li>Aira / 15/03/2013 / Berdzikir</li>
        <li>Cheva / 11/11/2013 / Bermain Sepatu Roda</li>
        <li>Zoufan / 22/05/2013 / Membaca Buku</li>
        <p>Dipandu oleh wali kelas yang ramah dan inspiratif, serta diisi oleh siswa-siswi yang penuh semangat, kompak, dan kreatif.</p>
      `;
      break;

    case 'galeri':
      status.innerHTML = `
        <h3>📸 Galeri</h3>
        <h2>*COMING SOON</h2>
        <p>Dokumentasi kegiatan seru, presentasi kelas, hingga momen kebersamaan kami akan hadir di sini.</p>
      `;
      break;

    case 'berita':
      status.innerHTML = `
        <h3>🗞 Berita Kelas</h3>
        <h2>*COMING SOON</h2>
        <p>Disini kita akan menyampaikan berita tentang kelas 7H untuk teman-teman sekalian.</p>
      `;
      break;

    case 'kontak':
      status.innerHTML = `
        <h3>📬 Kontak</h3>
        <p style="font-size: 1.1em; line-height: 1.8;">
          📧 Email: <a href="mailto:7hsaintek@muchild.sch.id">7hsaintek@muchild.sch.id</a><br>
          <img src="https://img.icons8.com/ios-filled/20/instagram-new.png" style="vertical-align: middle;" />
          Instagram: <a href="https://www.instagram.com/7hearts_science" target="_blank"><strong>7𝑯𝒆𝒂𝒓𝒕𝒔 ─ 𝑺𝒄𝒊𝒆𝒏𝒄𝒆 ✬</strong></a><br>
          <img src="https://img.icons8.com/ios-filled/20/tiktok--v1.png" style="vertical-align: middle;" />
          TikTok: <a href="https://www.tiktok.com/@muchildsaintek" target="_blank"><strong>@muchildsaintek</strong></a><br>
          <img src="" style="vertical-align: middle;" />
          Saweria: <a href="https://saweria.co/KELAS7HSAINTEK" target="_blank"><strong>Kelas_7H_Saintek</strong></a><br>
          ☎ WhatsApp: 
          <div> Saluran Kelas 7H Saintek :</div> <a href="https://whatsapp.com/channel/0029Vb5qarH2ER6cYB32KL38" target="_blank">7𝙝𝙚𝙖𝙧𝙩𝙨 
          <div> Nomer WhatsApp Developer :</div> <a href="https://wa.me/628562915811" target="_blank">08562915811</a><br>
          <div> Nomer WhatsApp Moderator :</div> <a href="https://wa.me/6281375344934" target="_blank">081375344934</a>
        </p>
      `;
      break;

    default:
      status.innerHTML = "";
  }
}

function toggleDarkMode() {
  const body = document.body;
  const overlay = document.querySelector(".background-overlay");

  // Fade smooth, kasih sedikit delay
  overlay.style.opacity = 0;

  setTimeout(() => {
    const isDark = body.classList.toggle("dark-mode");
    overlay.style.opacity = 1;

    const btn = document.getElementById("darkModeToggle");
    if (btn) {
      btn.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";
    }

    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  }, 300);
}