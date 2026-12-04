<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-between font-sans antialiased">
    
    <!-- Header Minimalis -->
    <header class="w-full bg-white border-b border-slate-200/60 shadow-sm py-3 px-4 sm:px-8 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-white p-1 shadow-sm border border-slate-200 flex items-center justify-center overflow-hidden">
          <img src="/logo-astra.png" alt="Logo" class="w-full h-full object-contain" />
        </div>
        <div>
          <h1 class="font-black text-rose-600 text-xs sm:text-sm tracking-tight">ASTRA DAIHATSU</h1>
          <span class="block text-[10px] font-bold text-slate-800 uppercase tracking-wider">STATUS PENGAJUAN KPM</span>
        </div>
      </div>
      <router-link to="/" class="text-xs font-semibold text-blue-600 hover:underline">
        ← Kembali Cari
      </router-link>
    </header>

    <!-- Konten Utama -->
    <main class="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-center">
      
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12 space-y-3">
        <div class="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="text-xs sm:text-sm text-slate-500 font-medium">Memuat data pengajuan Anda...</p>
      </div>

      <!-- Error / Not Found State -->
      <div v-else-if="errorMsg" class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm text-center space-y-4">
        <div class="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
          !
        </div>
        <h2 class="text-base sm:text-lg font-bold text-slate-800">Data Tidak Ditemukan</h2>
        <p class="text-xs sm:text-sm text-slate-500">{{ errorMsg }}</p>
        <div class="pt-2">
          <router-link 
            to="/" 
            class="inline-block py-2.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md"
          >
            Coba NIK / Registrasi Lain
          </router-link>
        </div>
      </div>

      <!-- Success Data Display -->
      <div v-else-if="trackingData" class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-6">
        
        <!-- Informasi Karyawan -->
        <div class="border-b border-slate-100 pb-4 flex flex-wrap justify-between items-center gap-2">
          <div>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nama Karyawan</span>
            <h2 class="text-base sm:text-lg font-extrabold text-slate-900">
              {{ trackingData[DB_CONFIG.colName] || '-' }}
            </h2>
          </div>
          <div class="text-right">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NIK / Registrasi</span>
            <p class="text-xs sm:text-sm font-mono font-bold text-slate-700">
              {{ trackingData[DB_CONFIG.colNik] || '-' }} / {{ trackingData[DB_CONFIG.colRegNumber] || '-' }}
            </p>
          </div>
        </div>

        <!-- Detail Cabang & Unit -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Cabang / Wilayah</span>
            <p class="text-xs sm:text-sm font-bold text-slate-800">
              {{ trackingData[DB_CONFIG.colBranch] || '-' }}
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tipe Motor</span>
            <p class="text-xs sm:text-sm font-bold text-slate-800">
              {{ trackingData[DB_CONFIG.colMotorType] || '-' }}
            </p>
          </div>
        </div>

        <!-- Detail Status Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Approval HRD</span>
            <p class="text-xs sm:text-sm font-bold text-blue-600">
              {{ trackingData[DB_CONFIG.colHrdStatus] || 'Menunggu Verifikasi' }}
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nomor Antrean</span>
            <p class="text-xs sm:text-sm font-bold text-slate-800 font-mono">
              {{ trackingData[DB_CONFIG.colQueueNumber] || '-' }}
            </p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 sm:col-span-2">
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimasi Bulan Proses ke Dealer</span>
            <p class="text-xs sm:text-sm font-extrabold text-emerald-600">
              {{ trackingData[DB_CONFIG.colEstimatedMonth] || 'Dalam Penjadwalan' }}
            </p>
          </div>
        </div>

        <!-- Tombol Kembali -->
        <div class="pt-2">
          <router-link 
            to="/" 
            class="block w-full py-3 text-center rounded-2xl text-xs sm:text-sm font-bold text-white bg-[#00529C] hover:bg-blue-800 transition-all shadow-md shadow-blue-900/20"
          >
            Kembali ke Beranda Utama
          </router-link>
        </div>

      </div>

    </main>

    <!-- Footer -->
    <footer class="py-3 sm:py-4 text-center border-t border-slate-200/60 bg-white/50">
      <p class="text-[10px] sm:text-[11px] font-medium text-slate-500">
        © 2026 Fathin Fikry dev. All rights reserved.
      </p>
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase'

// =========================================================================
// PENGATURAN NAMA TABEL & KOLOM SUPABASE (Sesuai tabel pengajuan_kpm)
// =========================================================================
const DB_CONFIG = {
  tableName: 'pengajuan_kpm',
  colNik: 'nik_karyawan',               // Sesuai kolom nik_karyawan di tabel
  colRegNumber: 'no_registrasi',        // Sesuai kolom no_registrasi di tabel
  colName: 'nama_karyawan',             // Sesuai kolom nama_karyawan di tabel
  colBranch: 'cabang',                  // Sesuai kolom cabang di tabel
  colMotorType: 'tipe_motor',           // Cek apakah di tabel bernama tipe_motor
  colHrdStatus: 'status_hrd',           // Cek nama kolom status di tabel (misal: status_approval / status_hrd)
  colQueueNumber: 'no_antrean',         // Cek nama kolom nomor antrean di tabel (misal: nomor_antrean / no_antrean)
  colEstimatedMonth: 'estimasi_bulan'   // Cek nama kolom estimasi bulan di tabel (misal: estimasi_proses / estimasi_bulan)
}
// =========================================================================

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