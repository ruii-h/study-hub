<!--
  Name: <your name>
  Email: <your email>
-->
<script setup>
import { ref, computed } from 'vue'
import workshopData from './data.js'   // the grader swaps this file: never copy the values

const workshops = ref(workshopData)    // Part A
const query = ref('')                  // Part B
const showEnrolment = ref(false)       // Part C

// Part B: name OR track, case-insensitive
const filteredWorkshops = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (q === '') return workshops.value
  return workshops.value.filter(w =>
    w.name.toLowerCase().includes(q) || w.track.toLowerCase().includes(q)
  )
})

// Part C: under 50% full
function isLow(w) {
  return w.enrolled / w.capacity < 0.5
}
</script>

<template>
  <div class="container">
    <div class="app">
      <header class="app-header">
        <h1>FairHub Workshop Finder</h1>
        <p>Search and browse available workshops</p>
      </header>
    </div>

    <div class="search-bar">
      <input type="text" placeholder="Search by name or track ..." v-model="query">
    </div>

    <!-- Part B: empty result message (separate v-if, not v-else on the v-for) -->
    <p v-if="filteredWorkshops.length === 0" class="no-results">No workshops found</p>

    <div class="workshop-grid">
      <!-- Part A: key on the element that has v-for -->
      <div class="workshop-card" v-for="w in filteredWorkshops" :key="w.id">
        <h3>{{ w.name }}</h3>
        <p>Track: {{ w.track }}</p>
        <p>Level: {{ w.level }}</p>
        <p>Date: {{ w.date }}</p>
        <!-- Part C: shown only when ticked; class added dynamically -->
        <p v-if="showEnrolment" :class="{ lowEnrolment: isLow(w) }">
          Enrolment: {{ w.enrolled }} / {{ w.capacity }}
        </p>
      </div>
    </div>

    <!-- Part B: the checkbox is hidden when nothing matches -->
    <div v-if="filteredWorkshops.length > 0">
      <input type="checkbox" id="showEnrolment" v-model="showEnrolment">
      <label for="showEnrolment">Show enrolment details</label>
    </div>
  </div>
</template>
