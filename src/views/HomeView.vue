<template>
  <div class="h-[100dvh] w-screen overflow-hidden fixed inset-0 bg-slate-50 flex flex-col justify-between font-sans antialiased select-none">
    
    <!-- Banner Utama dengan Efek Gradient Border Modern (Atas & Bawah) -->
    <div class="w-full pt-3 sm:pt-4 shrink-0 flex flex-col items-center">
      <!-- Garis Gradasi Atas -->
      <div class="w-full max-w-lg h-[3px] bg-gradient-to-r from-transparent via-rose-500 to-transparent opacity-80 mb-1.5"></div>
      
      <!-- Kontainer Gambar Banner -->
      <div class="w-full max-w-lg px-3">
        <div class="w-full h-24 sm:h-36 md:h-44 relative overflow-hidden rounded-2xl shadow-md border border-slate-200/60 bg-white">
          <img 
            src="/astradaihatsu-2172x724.png" 
            alt="Astra Daihatsu Banner" 
            class="w-full h-full object-cover object-center" 
          />
        </div>
      </div>

      <!-- Garis Gradasi Bawah -->
      <div class="w-full max-w-lg h-[3px] bg-gradient-to-r from-transparent via-blue-600 to-transparent opacity-80 mt-1.5"></div>
    </div>

    <!-- Konten Utama di Tengah Secara Presisi -->
    <div class="flex-1 w-full max-w-md mx-auto flex flex-col items-center justify-center px-4 sm:px-6 my-auto">
      <div class="w-full space-y-3 sm:space-y-4">
        
        <!-- Bagian Judul & Deskripsi -->
        <div class="text-center space-y-1 sm:space-y-2">
          <p class="text-[10px] sm:text-xs font-bold text-rose-600 uppercase tracking-widest">
            PORTAL PROSES TUNGGU KPM
          </p>
          <h1 class="text-base sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Cek Status Pengajuan KPM Anda
          </h1>
          <p class="text-[11px] sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Masukkan <span class="font-semibold text-slate-700">NIK Karyawan</span> atau <span class="font-semibold text-slate-700">Nomor Registrasi KPM</span> untuk memantau status secara real-time.
          </p>
        </div>

        <!-- Kotak Form Pencarian -->
        <form @submit.prevent="handleCheckStatus" class="bg-white p-4 sm:p-5 shadow-xl shadow-slate-200/50 border border-slate-200/80 rounded-3xl space-y-3">
          <div class="relative flex items-center">
            <span class="absolute left-4 text-slate-400 text-sm">
              🔍
            </span>
            <input
              v-model.trim="searchQuery"
              type="text"
              placeholder="Contoh: 20240199 atau KPM-2026-001"
              required
              class="w-full pl-11 pr-4 py-2.5 sm:py-3 text-xs sm:text-sm border border-slate-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-slate-50/50 transition-all font-mono"
            />
          </div>
          <button
            type="submit"
            class="w-full py-2.5 sm:py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md shadow-blue-900/20 cursor-pointer active:scale-[0.99]"
          >
            Cek Status
          </button>
        </form>

      </div>
    </div>

    <!-- Footer Tetap di Bawah -->
    <footer class="py-2.5 sm:py-3 text-center border-t border-slate-200/60 bg-white/50 backdrop-blur-sm shrink-0">
      <p class="text-[10px] sm:text-[11px] font-medium text-slate-500">
        © 2026 Fathin Fikry dev. All rights reserved.
      </p>
    </footer>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchQuery = ref('')

const handleCheckStatus = () => {
  if (!searchQuery.value) return
  // Mengarahkan ke halaman hasil pencarian/tracking publik dengan membawa parameter NIK atau No Registrasi
  router.push({ path: '/tracking', query: { q: searchQuery.value } })
}
</script>