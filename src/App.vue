<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-slate-50 text-slate-900">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto max-w-6xl px-4 py-4">
        <span class="text-lg font-semibold">UNCAN Central Platform</span>
      </div>
    </header>
    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <RouterView />
    </main>
    <footer class="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
      BBMRI-ERIC · AGPL-3.0
    </footer>
  </div>
</template>
