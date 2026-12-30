<script setup lang="ts">
// The privacy page (board T-1056). Text lives in src/content/privacy.ts, shared
// with the static HTML the build writes for this path.
import { PRIVACY_CONTACT_EMAIL, PRIVACY_SECTIONS, PRIVACY_UPDATED } from '@/content/privacy'
</script>

<template>
  <div class="privacy-page page">
    <div class="container">
      <header class="privacy-header">
        <h1>Privacy</h1>
        <p>Last updated {{ PRIVACY_UPDATED }}</p>
      </header>

      <section v-for="section in PRIVACY_SECTIONS" :key="section.heading" class="privacy-section">
        <h2>{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </section>

      <p class="privacy-contact">
        Contact: <a :href="`mailto:${PRIVACY_CONTACT_EMAIL}`">{{ PRIVACY_CONTACT_EMAIL }}</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.privacy-header {
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.privacy-header h1 {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--space-sm);
}

.privacy-header p {
  color: var(--color-text-secondary);
}

.privacy-section {
  max-width: 42rem;
  margin: 0 auto var(--space-xl);
}

.privacy-section h2 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--space-sm);
}

.privacy-section p {
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-md);
  overflow-wrap: anywhere;
}

.privacy-contact {
  max-width: 42rem;
  margin: 0 auto;
}
</style>
