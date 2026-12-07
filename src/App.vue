<script setup lang="ts">
import { RouterView } from 'vue-router'
import { euDisclaimer, euFundingStatement, logos } from '@/brand'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-purple-grey">
      <div class="mx-auto max-w-6xl px-4 py-4">
        <img :src="logos.euLockup" alt="UNCAN-Connect, funded by the European Union" class="h-14" />
      </div>
    </header>
    <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <RouterView />
    </main>
    <footer class="bg-light-purple">
      <div class="mx-auto max-w-6xl space-y-1 px-4 py-4 text-disclaimer text-dark-purple">
        <p>{{ euFundingStatement }}</p>
        <p>{{ euDisclaimer }}</p>
      </div>
    </footer>
  </div>
</template>
