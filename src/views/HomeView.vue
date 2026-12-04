<template>
  <div class="min-h-screen bg-slate-50 flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased">
    <!-- Kontainer Utama dengan Lebar Maksimal yang Elegan -->
    <div class="w-full max-w-lg mx-auto space-y-6">
      
      <!-- Banner Logo dari folder public -->
      <div class="w-full flex justify-center mb-2">
        <div class="w-full max-w-[280px] sm:max-w-[320px] overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 bg-white p-2">
          <img src="/astradaihatsu-2172x724.png" alt="Astra Daihatsu" class="w-full h-auto object-contain" />
        </div>
      </div>

      <!-- Bagian Judul (Centered & Responsive Font) -->
      <div class="text-center space-y-2 px-2">
        <p class="text-[11px] sm:text-xs font-bold text-rose-600 uppercase tracking-widest">
          PORTAL PROSES TUNGGU KPM
        </p>
        <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
          Cek Status Pengajuan KPM Anda
        </h1>
        <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Masukkan <span class="font-semibold text-slate-700">NIK Karyawan</span> atau <span class="font-semibold text-slate-700">Nomor Registrasi KPM</span> untuk memantau status approval HRD, nomor antrean, dan estimasi bulan proses secara real-time.
        </p>
      </div>

      <!-- Kotak Pencarian / Form -->
      <div class="bg-white p-4 sm:p-6 shadow-xl shadow-slate-200/50 border border-slate-200/80 rounded-3xl space-y-4">
        <div class="relative flex items-center">
          <span class="absolute left-4 text-slate-400 text-base">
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

      <!-- Footer / Hak Cipta Ringkas -->
      <div class="text-center pt-2">
        <p class="text-[11px] text-slate-400 font-medium">
          © 2026 Astra Daihatsu • Sistem Monitoring KPM Internal
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
// Logika halaman pencarian publik Anda tetap dapat diletakkan di sini sesuai kebutuhan
</script>