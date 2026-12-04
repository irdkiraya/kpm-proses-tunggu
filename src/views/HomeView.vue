<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-between font-sans antialiased">
    
    <!-- Banner Utama Membentang Penuh dari Kanan ke Kiri (Edge-to-Edge) -->
    <div class="w-full bg-white border-b border-slate-200/60 shadow-sm overflow-hidden">
      <div class="w-full h-36 sm:h-48 md:h-56 relative">
        <img 
          src="/astradaihatsu-2172x724.png" 
          alt="Astra Daihatsu Banner" 
          class="w-full h-full object-cover object-center" 
        />
      </div>
    </div>

    <!-- Konten Utama di Tengah Secara Vertikal & Horizontal -->
    <div class="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 my-auto">
      <div class="w-full max-w-md mx-auto space-y-6">
        
        <!-- Bagian Judul & Deskripsi -->
        <div class="text-center space-y-2 px-2">
          <p class="text-[11px] sm:text-xs font-bold text-rose-600 uppercase tracking-widest">
            PORTAL PROSES TUNGGU KPM
          </p>
          <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Cek Status Pengajuan KPM Anda
          </h1>
          <p class="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Masukkan <span class="font-semibold text-slate-700">NIK Karyawan</span> atau <span class="font-semibold text-slate-700">Nomor Registrasi KPM</span> untuk memantau status secara real-time.
          </p>
        </div>

        <!-- Kotak Form Pencarian -->
        <div class="bg-white p-5 sm:p-6 shadow-xl shadow-slate-200/50 border border-slate-200/80 rounded-3xl space-y-4">
          <div class="relative flex items-center">
            <span class="absolute left-4 text-slate-400 text-sm">
              🔍
            </span>
            <input
              type="text"
              placeholder="Contoh: 20240199 atau KPM-2026-001"
              class="w-full pl-11 pr-4 py-3 text-xs sm:text-sm border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50/50 transition-all font-mono"
            />
          </div>
          <button
            type="button"
            class="w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md shadow-blue-900/20 cursor-pointer active:scale-[0.99]"
          >
            Cek Status
          </button>
        </div>

      </div>
    </div>

    <!-- Footer Dinamis -->
    <footer class="py-6 text-center border-t border-slate-200/60 bg-white/50 backdrop-blur-sm">
      <p class="text-xs font-medium text-slate-500">
        © 2026 Fathin Fikry dev. All rights reserved.
      </p>
    </footer>

  </div>
</template>

<script setup>
// Logika halaman pencarian publik
</script>