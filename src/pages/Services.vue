

<template>
  <v-container 
    fluid 
    class="pa-0 overflow-hidden"
    v-intersect="{
      handler: onIntersect,
      options: { threshold: 0.1 }
    }"
  >
    <v-container class="py-10">
      
      <!-- HEADER SECTION -->
      <v-row class="text-center justify-center mb-10">
        <v-col cols="12" md="8">
          
          <!-- Overline -->
          <div 
            class="text-button text-blue font-weight-bold mb-2 hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
          >
            TECHNICAL PROFICIENCY
          </div>

          <!-- Main Title -->
          <h1 
            class="text-h3 font-weight-bold mb-4 hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
            style="transition-delay: 0.1s; animation-delay: 0.1s;"
          >
            My Tech Stack
          </h1>

          <!-- Subtitle -->
          <p 
            class="text-body-1 text-medium-emphasis hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
            style="transition-delay: 0.2s; animation-delay: 0.2s;"
          >
            A curated selection of technologies and frameworks I use to build robust, scalable, and beautiful digital experiences.
          </p>
        </v-col>
      </v-row>

      <!-- TECH STACK GRID -->
      <v-row align="stretch">
        <v-col 
          v-for="(category, index) in techCategories" 
          :key="index"
          cols="12" 
          md="4"
          class="d-flex"
        >
          <!-- Animation Wrapper -->
          <div 
            class="hidden-bottom w-100"
            :class="{ 'animate-slide-up': isVisible }"
            :style="{ animationDelay: (index * 0.1 + 0.3) + 's' }"
          >
            <!-- CARD -->
            <v-card 
              class="mx-auto rounded-xl tech-card d-flex flex-column h-100 pa-6" 
              elevation="2"
            >
              
              <!-- Card Header (Icon + Title) -->
              <div class="d-flex align-center mb-6">
                <v-icon color="blue" class="mr-3" size="28">{{ category.icon }}</v-icon>
                <span class="text-h6 font-weight-bold">{{ category.title }}</span>
              </div>

              <!-- Tech Items Grid (Inside Card) -->
              <v-row no-gutters>
                <v-col 
                  v-for="(item, i) in category.items" 
                  :key="i"
                  cols="3" 
                  class="text-center"
                >
                  <div class="d-flex flex-column align-center item-hover">
                    <!-- Tech Icon (Grey by default, Color on hover/theme) -->
                    <v-icon 
                      size="40" 
                      class="mb-2 tech-icon"
                    >
                      {{ item.icon }}
                    </v-icon>
                    
                    <!-- Tech Name -->
                    <span class="text-caption text-medium-emphasis font-weight-medium">
                      {{ item.name }}
                    </span>
                  </div>
                </v-col>
              </v-row>

            </v-card>
          </div>
        </v-col>
      </v-row>

      <!-- FOOTER TEXT -->
      <v-row class="text-center mt-12">
        <v-col cols="12">
          <p 
            class="text-caption text-disabled hidden-bottom"
            :class="{ 'animate-slide-up': isVisible }"
            style="animation-delay: 1.0s;"
          >
            Always learning new tools and staying up to date with the latest industry trends.
          </p>
        </v-col>
      </v-row>

    </v-container>
  </v-container>
</template>


<script>
export default {
  name: 'ServicesPage',
  data() {
    return {
      // Animation Trigger State
      isVisible: false,

      // Data Structure matching the image layout
      techCategories: [
        {
          title: 'Front-end',
          icon: 'mdi-code-tags', // Header icon
          items: [
            { name: 'HTML5', icon: 'mdi-language-html5' },
            { name: 'CSS3', icon: 'mdi-language-css3' },
            { name: 'JavaScript', icon: 'mdi-language-javascript' },
            { name: 'Sass', icon: 'mdi-sass' }
          ]
        },
        {
          title: 'FE Frameworks',
          icon: 'mdi-layers-outline',
          items: [
            { name: 'Vue 3', icon: 'mdi-vuejs' },
            { name: 'Vuetify', icon: 'mdi-vuetify' },
            { name: 'Bootstrap', icon: 'mdi-bootstrap' },
            { name: 'Tailwind', icon: 'mdi-tailwind' }
          ]
        },
        {
          title: 'Back-end',
          icon: 'mdi-server-network',
          items: [
            { name: 'PHP', icon: 'mdi-language-php' },
            { name: 'Python', icon: 'mdi-language-python' },
            { name: 'Node.js', icon: 'mdi-nodejs' },
            { name: 'Ruby', icon: 'mdi-language-ruby' }
          ]
        },
        {
          title: 'BE Frameworks',
          icon: 'mdi-puzzle-outline',
          items: [
            { name: 'Laravel', icon: 'mdi-laravel' },
            { name: 'Express', icon: 'mdi-api' }, // Icon proxy for Express
            { name: 'Django', icon: 'mdi-language-python' }, // Icon proxy
            { name: 'Rails', icon: 'mdi-train-car' } // Icon proxy
          ]
        },
        {
          title: 'Databases',
          icon: 'mdi-database-outline',
          items: [
            { name: 'MySQL', icon: 'mdi-database' },
            { name: 'MongoDB', icon: 'mdi-leaf' },
            { name: 'PostgreSQL', icon: 'mdi-elephant' },
            { name: 'AWS RDS', icon: 'mdi-aws' }
          ]
        },
        {
          title: 'Web Servers',
          icon: 'mdi-server-security',
          items: [
            { name: 'Apache', icon: 'mdi-feather' },
            { name: 'Firebase', icon: 'mdi-firebase' },
            { name: 'Nginx', icon: 'mdi-server' },
            { name: 'Docker', icon: 'mdi-docker' }
          ]
        }
      ]
    };
  },
  methods: {
    // Scroll Trigger Logic (Reused)
    // Plays animation when visible, resets when user leaves
    onIntersect(isIntersecting) {
      this.isVisible = isIntersecting;
    },
  }
};
</script>

<style scoped>
/* =========================================
   1. ENTRANCE ANIMATIONS (Reused Logic)
   ========================================= */

/* Initial Hidden States */
.hidden-top {
  opacity: 0;
  transform: translateY(-30px);
  transition: opacity 0.3s, transform 0.3s;
}

.hidden-bottom {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.3s, transform 0.3s;
}

/* Active Animation Classes */
.animate-fade-down {
  animation: fadeDown 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-slide-up {
  animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

/* Keyframes */
@keyframes fadeDown {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  to { opacity: 1; transform: translateY(0); }
}

/* =========================================
   2. CARD STYLING & HOVER (Adaptive)
   ========================================= */

.tech-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  border: 1px solid transparent;
  background-color: rgb(var(--v-theme-surface));
}

/* --- LIGHT MODE --- */
.v-theme--light .tech-card {
  border-color: #e0e0e0;
}
.v-theme--light .tech-card:hover {
  transform: translateY(-6px);
  /* Blue Shadow Glow */
  box-shadow: 0 12px 30px rgba(33, 150, 243, 0.2) !important;
  border-color: #2196F3;
}
/* Icon default color in light mode */
.v-theme--light .tech-icon {
  color: #757575; /* Grey darken-1 */
  transition: color 0.3s;
}
.v-theme--light .tech-card:hover .tech-icon {
  color: #1565C0; /* Blue darken-3 on card hover */
}

/* --- DARK MODE --- */
.v-theme--dark .tech-card {
  border-color: #333;
}
.v-theme--dark .tech-card:hover {
  transform: translateY(-6px);
  /* Neon Blue Glow */
  box-shadow: 0 0 25px rgba(33, 150, 243, 0.5) !important;
  border-color: #64B5F6;
  background-color: #1E1E1E; /* Keep background solid */
}
/* Icon default color in dark mode */
.v-theme--dark .tech-icon {
  color: #9E9E9E; /* Grey lighten-1 */
  transition: color 0.3s;
}
.v-theme--dark .tech-card:hover .tech-icon {
  color: #64B5F6; /* Blue lighten-2 on card hover */
}

/* --- ITEM HOVER EFFECT --- */
/* Small bounce for individual icons inside the card */
.item-hover {
  transition: transform 0.2s ease;
}
.item-hover:hover {
  transform: translateY(-3px);
}
</style>