<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-sans">
    <div class="sm:mx-auto sm:w-full sm:max-w-md text-center">
      <!-- Logo Dibuat Lebih Proporsional & Mengisi Kotak -->
      <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white p-3 shadow-lg flex items-center justify-center mx-auto border border-slate-200/80 overflow-hidden">
        <img src="/logo-astra.png" alt="Logo Astra Daihatsu" class="w-full h-full object-contain scale-110" />
      </div>
      <!-- Tulisan Astra Daihatsu Biru Khas Astra International dengan jarak lebih rapat -->
      <h2 class="mt-3 text-2xl sm:text-3xl font-black text-[#00529C] tracking-tight">
        ASTRA DAIHATSU
      </h2>
      <p class="mt-0.5 text-xs font-bold text-rose-600 uppercase tracking-widest">
        PORTAL PROSES TUNGGU KPM
      </p>
    </div>

    <div class="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
      <div class="bg-white py-8 px-6 shadow-xl shadow-slate-200/60 border border-slate-200 rounded-2xl sm:px-10">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div v-if="errorMsg" class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <span>{{ errorMsg }}</span>
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Email Akun
            </label>
            <input
              v-model.trim="email"
              type="email"
              placeholder="contoh: dki@kpm.com atau hrd@kpm.com"
              required
              class="w-full px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C] focus:ring-2 focus:ring-blue-900/10 transition-all placeholder:text-slate-400"
            />
          </div>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Password
            </label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              class="w-full px-4 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-[#00529C] focus:ring-2 focus:ring-blue-900/10 transition-all placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-4 rounded-xl text-sm font-extrabold text-white bg-[#00529C] hover:bg-blue-800 disabled:bg-slate-400 transition-all shadow-md shadow-blue-900/20 cursor-pointer"
          >
            <span>{{ loading ? 'Memverifikasi...' : 'Masuk ke Portal' }}</span>
          </button>
        </form>

        <div class="mt-6 pt-5 border-t border-slate-100 text-center">
          <router-link to="/" class="text-xs font-semibold text-slate-500 hover:text-[#00529C]">
            ← Kembali ke Cek Status Karyawan (Publik)
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value
    })
    if (authError) throw authError

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role, nik')
      .eq('id', authData.user.id)
      .single()

    if (profileError) throw profileError

    if (profile.role === 'pic_wilayah') {
      router.push('/pic-dashboard')
    } else if (profile.role === 'hrd_ho') {
      router.push('/ho-approval')
    } else {
      router.push(`/?nik=${profile.nik}`)
    }
  } catch (err) {
    errorMsg.value = 'Gagal login: ' + err.message
  } finally {
    loading.value = false
  }
}
</script>