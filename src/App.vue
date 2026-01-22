
<template>
  <v-app>
    <!-- ==============================
         NAVIGATION BAR
         ============================== -->
    <v-app-bar app class="px-md-10" color="surface" elevation="2">
      <v-toolbar-title class="font-weight-bold text-h5">
        My<span class="text-blue">Portfolio.</span>
      </v-toolbar-title>

      <v-spacer></v-spacer>

      <!-- DESKTOP MENU LINKS -->
      <div class="d-none d-md-flex align-center">
        <v-btn
          v-for="item in navItems"
          :key="item.id"
          variant="text"
          class="text-capitalize font-weight-medium mx-1"
          :class="{ 'active-nav-item': activeSection === item.id }"
          @click="scrollToSection(item.id)"
        >
          {{ item.title }}
        </v-btn>
      </div>
      
      <!-- THEME TOGGLE BUTTON (Visible on Mobile & Desktop) -->
      <!-- We use a divider to separate it from links on desktop -->
      <v-divider vertical class="mx-3 d-none d-md-flex" inset></v-divider>

      <v-btn 
        icon 
        variant="text" 
        color="medium-emphasis"
        @click="toggleTheme"
        class="ml-2"
      >
        <v-icon size="24">
          {{ $vuetify.theme.global.name === 'light' ? 'mdi-weather-night' : 'mdi-weather-sunny' }}
        </v-icon>
      </v-btn>

      <!-- MOBILE HAMBURGER ICON -->
      <v-app-bar-nav-icon 
        class="d-md-none ml-1" 
        @click="drawer = !drawer"
      ></v-app-bar-nav-icon>
    </v-app-bar>

    <!-- ==============================
         NAVIGATION DRAWER (MOBILE)
         ============================== -->
    <v-navigation-drawer 
      v-model="drawer" 
      temporary 
      location="right"
    >
      <!-- Mobile Drawer Header -->
      <div class="pa-4 d-flex align-center">
        <span class="text-h6 font-weight-bold">Menu</span>
        <v-spacer></v-spacer>
        <!-- Close Button -->
        <v-btn icon="mdi-close" variant="text" @click="drawer = false"></v-btn>
      </div>
      <v-divider></v-divider>

      <v-list class="mt-2">
        <v-list-item
          v-for="item in navItems"
          :key="item.id"
          :value="item.id"
          :active="activeSection === item.id"
          color="blue"
          @click="scrollToSection(item.id)"
        >
          <template v-slot:prepend>
            <v-icon :icon="item.icon"></v-icon>
          </template>
          <v-list-item-title class="font-weight-bold">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- ==============================
         MAIN CONTENT (STACKED PAGES)
         ============================== -->
    <v-main>
      <!-- Sections with Intersect Observers -->
      
      <section 
        id="home" 
        class="page-section"
        v-intersect="{ handler: onIntersect, options: { threshold: 0.5 } }"
      >
        <Home @change-section="scrollToSection" />
      </section>

      <section 
        id="about" 
        class="page-section"
        v-intersect="{ handler: onIntersect, options: { threshold: 0.5 } }"
      >
        <About />
      </section>

      <section 
        id="services" 
        class="page-section"
        v-intersect="{ handler: onIntersect, options: { threshold: 0.5 } }"
      >
        <Services />
      </section>

      <section 
        id="projects" 
        class="page-section"
        v-intersect="{ handler: onIntersect, options: { threshold: 0.5 } }"
      >
        <Projects />
      </section>

      <section 
        id="contact" 
        class="page-section"
        v-intersect="{ handler: onIntersect, options: { threshold: 0.5 } }"
      >
        <Contact />
      </section>

    </v-main>
  </v-app>
</template>


<script>
import Home from './pages/Home.vue';
import About from './pages/About.vue';
import Projects from './pages/Projects.vue';
import Services from './pages/Services.vue';
import Contact from './pages/Contact.vue';

export default {
  name: 'App',
  components: {
    Home,
    About,
    Projects,
    Services,
    Contact
  },
  data() {
    return {
      drawer: false,
      activeSection: 'home',
      navItems: [
        { title: 'Home', id: 'home', icon: 'mdi-home-outline' },
        { title: 'About', id: 'about', icon: 'mdi-account-outline' },
        { title: 'Services', id: 'services', icon: 'mdi-cog-outline' },
        { title: 'Projects', id: 'projects', icon: 'mdi-briefcase-outline' },
        { title: 'Contact', id: 'contact', icon: 'mdi-email-outline' },
      ],
    };
  },
  methods: {
    // 1. Toggle Theme Logic
    toggleTheme() {
      // Access Vuetify's global theme object and switch names
      this.$vuetify.theme.global.name = this.$vuetify.theme.global.name === 'light' ? 'dark' : 'light';
    },

    // 2. Click to Scroll
    scrollToSection(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.drawer = false;
      }
    },

    // 3. Scroll Spy
    onIntersect(isIntersecting, entries) {
      if (isIntersecting) {
        this.activeSection = entries[0].target.id;
      }
    }
  }
};
</script>


<style scoped>
/* Active State Styling */
.active-nav-item {
  color: #2196F3 !important;
  position: relative;
}

.active-nav-item::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background-color: #2196F3;
  border-radius: 2px;
  animation: widthGrow 0.3s ease forwards;
}

@keyframes widthGrow {
  from { width: 0; }
  to { width: 20px; }
}

/* Section Spacing */
.page-section {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (max-width: 600px) {
  .page-section {
    min-height: auto;
    padding-bottom: 50px;
  }
}
</style>