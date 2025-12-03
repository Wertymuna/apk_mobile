document.addEventListener('DOMContentLoaded', function() {
  // pop up untuk layanan cepat 
  // 1.mutasi rekening 
  // id dari html untuk buka
  const tombolMutasi = document.getElementById('btn-mutasi');
  const modalMutasi = document.getElementById('mutasi-modal');
  const tombolTutup = document.getElementById('close-mutasi');

  // fungsi untuk buka tutup
  function bukaModalMutasi() {modalMutasi.classList.remove('hidden');}
  function tutupModalMutasi() {modalMutasi.classList.add('hidden');}

  // panggil fungsi
  tombolMutasi.addEventListener('click', bukaModalMutasi);
  tombolTutup.addEventListener('click', tutupModalMutasi);
  modalMutasi.addEventListener('click', function(event) {
    if (event.target === modalMutasi) {
      tutupModalMutasi();
    }
  });

  
  //2. tranfer online
  const tombolTranferOnline = document.getElementById('btn-tranfer-online');
  const modalTranferOnline = document.getElementById('tranfer-online-modal');
  const tombolTutupTranferOnline = document.getElementById('close-tranfer-online');

  function bukaModalTranferOnline() {modalTranferOnline.classList.remove('hidden');}
  function tutupModalTranferOnline() {modalTranferOnline.classList.add('hidden');}

  tombolTranferOnline.addEventListener('click', bukaModalTranferOnline);
  tombolTutupTranferOnline.addEventListener('click', tutupModalTranferOnline);
  modalTranferOnline.addEventListener('click', function(event) {
    if (event.target === modalTranferOnline) {
      tutupModalTranferOnline();
    }
  });

  //3. overbooking
  const tombolOverbooking = document.getElementById('btn-overbooking');
  const modalOverbooking = document.getElementById('overbooking-modal');
  const tombolTutupOverbooking = document.getElementById('close-overbooking');

  function bukaModalOverbooking() {modalOverbooking.classList.remove('hidden');}
  function tutupModalOverbooking() {modalOverbooking.classList.add('hidden');}

  tombolOverbooking.addEventListener('click', bukaModalOverbooking);
  tombolTutupOverbooking.addEventListener('click', tutupModalOverbooking);
  modalOverbooking.addEventListener('click', function(event) {
    if (event.target === modalOverbooking) {
      tutupModalOverbooking();
    }
  });

  // menu untuk buka tutup sidebar
  // Ambil elemen-elemen yang kita butuhkan
  const menuToggle = document.getElementById("menu-toggle");
  const closeMenu = document.getElementById("close-menu");
  const sidebar = document.querySelector(".sidebar");

  // 1. Buat fungsi untuk MENAMPILKAN sidebar
  function bukaSidebar() {
      sidebar.classList.add("show-mobile");
      document.body.classList.add("sidebar-open");
  }

  console.log("Elemen closeMenu:", closeMenu);

  // 2. Buat fungsi untuk MENYEMBUNYIKAN sidebar
  function tutupSidebar() {
      sidebar.classList.remove("show-mobile");
      document.body.classList.remove("sidebar-open");
  }

  // 3. Pasang 'listener' ke TOMBOL-nya
  menuToggle.addEventListener("click", bukaSidebar);
  closeMenu.addEventListener("click", tutupSidebar);

  // 5. Pasang 'listener' untuk MENUTUP saat klik di luar (di area redup)
  document.addEventListener("click", function(event) {
    
    // Cek dulu: Apakah sidebar sedang terbuka?
    const isSidebarOpen = sidebar.classList.contains("show-mobile");

    // Cek: Apakah yang diklik ada DI DALAM sidebar?
    const isClickInsideSidebar = event.target.closest(".sidebar");

    // Cek: Apakah yang diklik adalah tombol BUKA-nya (hamburger)?
    const isClickOnMenuToggle = event.target.closest("#menu-toggle");

    // Jika sidebar sedang terbuka, DAN
    // klik-nya BUKAN di dalam sidebar, DAN
    // klik-nya BUKAN di tombol hamburger
    if (isSidebarOpen && !isClickInsideSidebar && !isClickOnMenuToggle) {
        tutupSidebar(); // Maka, jalankan fungsi tutup!
    }
  });


  // --- 4. GANTI AKUN (LOGIN) ---

  // id dari html untuk buka
  const tombolGantiAkun = document.getElementById('btn-ganti-akun');
  const modalLogin = document.getElementById('login-modal');
  const tombolTutupLogin = document.getElementById('close-login-modal');

  // fungsi untuk buka tutup
  function bukaModalLogin() { modalLogin.classList.remove('hidden'); }
  function tutupModalLogin() { modalLogin.classList.add('hidden'); }

  // panggil fungsi
  // (Kita cek 'if' untuk pastikan elemennya ada)
  if (tombolGantiAkun && modalLogin && tombolTutupLogin) {
      
      tombolGantiAkun.addEventListener('click', function(e) {
          e.preventDefault(); // Mencegah link <a> pindah halaman
          bukaModalLogin();
      });
      
      tombolTutupLogin.addEventListener('click', tutupModalLogin);
      
      modalLogin.addEventListener('click', function(event) {
          if (event.target === modalLogin) {
              tutupModalLogin();
          }
      });
  }

  // --- LOGIKA API LOGIN (GANTI AKUN) ---
  
  const loginForm = document.getElementById('modalLoginForm');
  const messageDiv = document.getElementById('modal-message');
  const welcomeMessage = document.querySelector('.main header h2'); // Target "Welcome back, John!"

  if (loginForm) {
      loginForm.addEventListener('submit', function(event) {
          event.preventDefault(); // Hentikan reload halaman
          
          const username = document.getElementById('username').value;
          const pin = document.getElementById('pin').value;

          // Siapkan data JSON
          const dataToSend = {
              username: username,
              pin: pin
          };
          
          // Panggil API 'login.php'
          fetch('http://localhost/banking_api/login.php', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify(dataToSend)
          })
          .then(response => response.json())
          .then(data => {
              if (data.status === 'success') {
                  // Jika login sukses
                  messageDiv.className = 'success';
                  messageDiv.textContent = data.message;
                  
                  // Ganti nama di dashboard
                  welcomeMessage.textContent = 'Welcome back, ' + data.data.nama + '!';
                  
                  // Tutup modal setelah 1 detik
                  setTimeout(() => {
                      tutupModalLogin(); // Panggil fungsi tutup yang sudah kita buat
                      messageDiv.textContent = "";
                      messageDiv.className = "";
                  }, 1000);
                  
              } else {
                  // Jika login gagal
                  messageDiv.className = 'error';
                  messageDiv.textContent = data.message;
              }
          })
          .catch(error => {
              console.error('Error:', error);
              messageDiv.className = 'error';
              messageDiv.textContent = 'Tidak dapat terhubung ke server.';
          });
      });
  }


// (Ini adalah kurung penutup dari 'DOMContentLoaded' Anda, JANGAN TAMBAHKAN INI)
// });
});