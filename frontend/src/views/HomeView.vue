<template>
  <div>
    <Navbar />
    <Hero />
    <About />
    <Doctors />
    <Diagnostics />
    <Stationary />
    <Infrastructure />
    <Gallery />
    <WhyUs />
    <AppointmentForm />
    <FAQ />
    <Contacts />
    <FooterComp />
    <button class="back-top" :class="{ show: showTop }" @click="scrollTop" aria-label="Tepaga">↑</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import About from '../components/About.vue'
import Doctors from '../components/Doctors.vue'
import Diagnostics from '../components/Diagnostics.vue'
import Stationary from '../components/Stationary.vue'
import Infrastructure from '../components/Infrastructure.vue'
import Gallery from '../components/Gallery.vue'
import WhyUs from '../components/WhyUs.vue'
import AppointmentForm from '../components/AppointmentForm.vue'
import FAQ from '../components/FAQ.vue'
import Contacts from '../components/Contacts.vue'
import FooterComp from '../components/FooterComp.vue'

const showTop = ref(false)
const onScroll = () => { showTop.value = window.scrollY > 400 }
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
