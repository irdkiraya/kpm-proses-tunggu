<template>
  <div class="min-h-[100dvh] bg-slate-50 flex flex-col justify-between font-sans antialiased">
    
    <!-- Konten Utama (Centered Vertikal & Horizontal) -->
    <main class="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 flex flex-col items-center justify-center">
      
      <!-- Banner Utama -->
      <div class="w-full mb-8">
        <div class="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg shadow-slate-300/60 border border-slate-200/80 bg-white">
          <img 
            src="/astradaihatsu-2172x724.png" 
            alt="Astra Daihatsu Kredit Kepemilikan Motor" 
            class="w-full h-auto object-cover block"
          />
        </div>
      </div>

      <!-- Judul & Subjudul Portal -->
      <div class="text-center space-y-2 mb-7 max-w-md mx-auto">
        <span class="block text-[11px] sm:text-xs font-extrabold text-rose-600 uppercase tracking-widest">
          PORTAL PROSES TUNGGU KPM
        </span>
        <h1 class="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Cek Status Pengajuan KPM Anda
        </h1>
        <p class="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
          Masukkan <strong class="text-slate-700 font-bold">NIK Karyawan</strong> atau <strong class="text-slate-700 font-bold">Nomor Registrasi KPM</strong> untuk memantau status secara real-time.
        </p>
      </div>

      <!-- Kotak Pencarian -->
      <div class="w-full max-w-md bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50">
        <form @submit.prevent="handleSearch" class="space-y-4">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg class="w-4 h-4 sm:w-5 sm:h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              v-model.trim="searchQuery"
              type="text"
              placeholder="Contoh: 20240199 atau KPM-2026-001"
              required
              class="w-full pl-11 pr-4 py-3.5 text-xs sm:text-sm font-mono font-semibold text-slate-800 bg-slate-50/50 border border-slate-200 rounded-2xl focus:outline-none focus:bg-white focus:border-[#00529C] focus:ring-2 focus:ring-blue-900/10 transition-all placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            class="w-full py-3.5 px-6 rounded-2xl text-xs sm:text-sm font-extrabold text-white bg-[#00529C] hover:bg-blue-800 active:scale-[0.99] transition-all shadow-md shadow-blue-900/20 cursor-pointer"
          >
            Cek Status
          </button>
        </form>
      </div>

    </main>

    <!-- Footer Halaman Utama -->
    <footer class="py-4 text-center border-t border-slate-200/60 bg-white/50 space-y-1">
      <p class="text-[10px] sm:text-[11px] font-medium text-slate-500">
        © 2026 Fathin Fikry dev. All rights reserved.
      </p>
      <!-- Tautan Login Khusus PIC & HRD -->
      <div>
        <router-link to="/login" class="text-[10px] font-semibold text-slate-400 hover:text-[#00529C] transition-all">
          🔒 Masuk sebagai PIC / HRD
        </router-link>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const searchQuery = ref('')

// Jika ada parameter ?nik= di URL (misalnya redirect dari akun non-PIC/HRD), otomatis arahkan ke /tracking
onMounted(() => {
  if (route.query.nik) {
    router.push({ path: '/tracking', query: { q: String(route.query.nik).trim() } })
  }
})

const handleSearch = () => {
  const cleanQuery = searchQuery.value.trim()
  if (!cleanQuery) return

  router.push({
    path: '/tracking',
    query: { q: cleanQuery }
  })
}
</script>