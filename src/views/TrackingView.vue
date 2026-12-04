<template>
  <div class="h-[100dvh] bg-slate-100 flex flex-col justify-between font-sans antialiased overflow-hidden">
    
    <!-- Header / Banner Edge-to-Edge -->
    <header class="w-full bg-white border-b border-slate-200 shadow-sm shrink-0">
      <div class="w-full relative h-28 sm:h-36 overflow-hidden bg-slate-900 flex items-center justify-center">
        <!-- Banner Gambar Membentang Full (Edge-to-Edge) -->
        <img 
          src="/astradaihatsu-2172x724.png" 
          alt="Astra Daihatsu Banner" 
          class="w-full h-full object-cover opacity-90"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent flex items-center justify-between px-4 sm:px-8">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-white p-1.5 shadow-md border border-slate-200 flex items-center justify-center overflow-hidden">
              <img src="/logo-astra.png" alt="Logo" class="w-full h-full object-contain" />
            </div>
            <div>
              <h1 class="font-extrabold text-white text-sm sm:text-lg tracking-wide uppercase drop-shadow">ASTRA DAIHATSU</h1>
              <span class="block text-[11px] font-bold text-rose-400 uppercase tracking-widest drop-shadow">STATUS PENGAJUAN KPM</span>
            </div>
          </div>
          <router-link 
            to="/" 
            class="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold backdrop-blur-md transition-all shadow-sm"
          >
            ← Kembali
          </router-link>
        </div>
      </div>
    </header>

    <!-- Konten Utama (Centered Vertikal & Horizontal) -->
    <main class="flex-1 w-full max-w-xl mx-auto p-4 sm:p-6 flex flex-col justify-center overflow-y-auto">
      
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12 space-y-3">
        <div class="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="text-xs sm:text-sm text-slate-600 font-semibold">Memuat data pengajuan Anda...</p>
      </div>

      <!-- Error / Not Found State -->
      <div v-else-if="errorMsg" class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-lg text-center space-y-4">
        <div class="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
          !
        </div>
        <h2 class="text-base sm:text-lg font-extrabold text-slate-900">Data Tidak Ditemukan</h2>
        <p class="text-xs sm:text-sm text-slate-600 font-medium">{{ errorMsg }}</p>
        <div class="pt-2">
          <router-link 
            to="/" 
            class="inline-block py-3 px-6 rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md"
          >
            Coba NIK / Registrasi Lain
          </router-link>
        </div>
      </div>

      <!-- Success Data Display -->
      <div v-else-if="trackingData" class="bg-white p-5 sm:p-7 rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-300/50 space-y-4">
        
        <!-- Informasi Karyawan -->
        <div class="border-b border-slate-100 pb-3 flex flex-wrap justify-between items-center gap-2">
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nama Karyawan</span>
            <h2 class="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              {{ trackingData[DB_CONFIG.colName] || '-' }}
            </h2>
          </div>
          <div class="text-right">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NIK / Registrasi</span>
            <p class="text-xs sm:text-sm font-mono font-extrabold text-slate-700">
              {{ trackingData[DB_CONFIG.colNik] || '-' }} / {{ trackingData[DB_CONFIG.colRegNumber] || '-' }}
            </p>
          </div>
        </div>

        <!-- Detail Cabang & Unit -->
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cabang / Wilayah</span>
            <p class="text-xs sm:text-sm font-extrabold text-slate-800">
              {{ trackingData[DB_CONFIG.colBranch] || '-' }}
            </p>
          </div>
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tipe Motor</span>
            <p class="text-xs sm:text-sm font-extrabold text-slate-800">
              {{ trackingData[DB_CONFIG.colMotorType] || '-' }}
            </p>
          </div>
        </div>

        <!-- Detail Status Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Approval HRD</span>
            <p class="text-xs sm:text-sm font-black text-blue-600">
              {{ trackingData[DB_CONFIG.colHrdStatus] || 'Menunggu Verifikasi' }}
            </p>
          </div>
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nomor Antrean</span>
            <p class="text-xs sm:text-sm font-black text-slate-800 font-mono">
              {{ trackingData[DB_CONFIG.colQueueNumber] || '-' }}
            </p>
          </div>
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-0.5 sm:col-span-2">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimasi Bulan Proses ke Dealer</span>
            <p class="text-xs sm:text-sm font-black text-emerald-600">
              {{ trackingData[DB_CONFIG.colEstimatedMonth] || 'Dalam Penjadwalan' }}
            </p>
          </div>
        </div>

        <!-- Tombol Aksi -->
        <div class="pt-1">
          <router-link 
            to="/" 
            class="block w-full py-3 text-center rounded-2xl text-xs sm:text-sm font-black text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md shadow-blue-900/20"
          >
            Cek NIK Lain
          </router-link>
        </div>

      </div>

    </main>

    <!-- Footer -->
    <footer class="py-3 text-center border-t border-slate-200 bg-white shrink-0">
      <p class="text-[10px] sm:text-[11px] font-bold text-slate-500 tracking-wider">
        © 2026 Fathin Fikry dev. All rights reserved.
      </p>
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase'

const DB_CONFIG = {
  tableName: 'pengajuan_kpm',
  colNik: 'nik_karyawan',
  colRegNumber: 'no_registrasi',
  colName: 'nama_karyawan',
  colBranch: 'cabang',
  colMotorType: 'tipe_motor',
  colHrdStatus: 'status_hrd',
  colQueueNumber: 'no_antrean',
  colEstimatedMonth: 'estimasi_bulan'
}

const route = useRoute()
const loading = ref(true)
const trackingData = ref(null)
const errorMsg = ref('')

onMounted(async () => {
  const rawParam = route.query.q || route.query.nik
  const queryParam = rawParam ? String(rawParam).trim() : ''

  if (!queryParam) {
    errorMsg.value = 'Nomor NIK atau Registrasi tidak ditemukan pada tautan.'
    loading.value = false
    return
  }

  try {
    const { data, error } = await supabase
      .from(DB_CONFIG.tableName)
      .select('*')
      .or(`${DB_CONFIG.colNik}.eq.${queryParam},${DB_CONFIG.colRegNumber}.eq.${queryParam}`)
      .maybeSingle()

    if (error) throw error

    if (!data) {
      errorMsg.value = `Data pengajuan dengan NIK / Registrasi "${queryParam}" tidak ditemukan.`
    } else {
      trackingData.value = data
    }
  } catch (err) {
    console.error('Supabase error:', err.message)
    errorMsg.value = `Gagal memuat data: ${err.message}`
  } finally {
    loading.value = false
  }
})
</script>