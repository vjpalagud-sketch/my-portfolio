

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
      <v-row class="mb-10">
        <v-col cols="12" md="8">
          <h1 
            class="text-h3 font-weight-bold mb-4 hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
          >
            Featured Projects
          </h1>
          <p 
            class="text-body-1 text-medium-emphasis hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
            style="transition-delay: 0.1s; animation-delay: 0.1s;"
          >
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. Here are some of the projects I have worked on.
          </p>
        </v-col>
      </v-row>

      <!-- PROJECTS GRID -->
      <!-- 'align-stretch' ensures all columns in a row have the same height -->
      <v-row align="stretch">
        <v-col 
          v-for="(project, index) in projects" 
          :key="project.id"
          cols="12" 
          md="4"
          class="d-flex" 
        >
          <!-- 
             WRAPPER DIV: 
             Added 'w-100' so it fills the column width.
             It flexes to fill height so the card inside can fill height.
          -->
          <div 
            class="hidden-bottom w-100"
            :class="{ 'animate-slide-up': isVisible }"
            :style="{ animationDelay: (index * 0.2 + 0.3) + 's' }"
          >
            
            <!-- CARD COMPONENT -->
            <!-- 'h-100' forces the card to fill the parent wrapper's height -->
            <!-- 'd-flex flex-column' allows us to push tags to the bottom -->
            <v-card 
              class="mx-auto rounded-xl project-card d-flex flex-column h-100" 
              elevation="2"
            >
              
              <!-- IMAGE AREA -->
              <div class="image-wrapper position-relative overflow-hidden">
                <v-img 
                  :src="project.image" 
                  height="220" 
                  cover
                  class="project-image"
                ></v-img>

                <!-- REVEAL OVERLAY -->
                <div class="description-overlay d-flex align-center justify-center pa-4 text-center">
                  <p class="text-white text-body-2 font-weight-medium">
                    {{ project.description }}
                  </p>
                </div>
              </div>

              <!-- CONTENT AREA -->
              <!-- flex-grow-1 pushes the card-text (tags) to the bottom -->
              <v-card-item class="flex-grow-1 pt-5">
                <v-card-title class="text-h6 font-weight-bold text-high-emphasis mb-1 text-wrap" style="line-height: 1.4;">
                  {{ project.title }}
                </v-card-title>
              </v-card-item>

              <!-- TAGS AREA -->
              <v-card-text class="pt-2">
                <div class="d-flex flex-wrap gap-2">
                  <!-- CHANGED: Color is now static 'blue' -->
                  <v-chip
                    v-for="tag in project.tags"
                    :key="tag"
                    color="blue"
                    variant="outlined"
                    size="small"
                    class="font-weight-bold mb-2 mr-2"
                    style="border-width: 1.5px;"
                  >
                    {{ tag }}
                  </v-chip>
                </div>
              </v-card-text>

            </v-card>
          </div>
        </v-col>
      </v-row>

    </v-container>
  </v-container>
</template>


<script>
export default {
  name: 'ProjectsPage',
  data() {
    return {
      // Animation Trigger State
      isVisible: false,

      // Sample Project Data
      projects: [
        {
          id: 1,
          title: 'MIS - Management System',
          image: 'https://cdn.vuetifyjs.com/images/cards/sunshine.jpg', 
          description: 'A comprehensive management system designed to streamline organizational workflows. Features include real-time data tracking, user role management, and automated reporting services to enhance productivity.',
          tags: ['HTML', 'CSS', 'Javascript', 'Vue2', 'Node.js']
        },
        {
          id: 2,
          title: 'E-Commerce Dashboard',
          image: 'https://cdn.vuetifyjs.com/images/cards/docks.jpg',
          description: 'An analytical dashboard for online retailers. Provides visualization for sales trends, inventory levels, and customer demographics using interactive charts and dark mode support.',
          tags: ['React', 'Tailwind', 'Next.js', 'Firebase']
        },
        {
          id: 3,
          title: 'Portfolio Website',
          image: 'https://cdn.vuetifyjs.com/images/cards/house.jpg',
          description: 'A personal portfolio website showcasing skills and projects. Built with modern UI/UX principles, featuring smooth animations, responsive layout, and theme switching capabilities.',
          tags: ['Vue3', 'Vuetify', 'Vite', 'Three.js']
        },
      ]
    };
  },
  methods: {
    // Scroll Trigger Logic
    onIntersect(isIntersecting) {
      this.isVisible = isIntersecting;
    },
  }
};
</script>

<style scoped>
/* =========================================
   1. ENTRANCE ANIMATIONS
   ========================================= */
.hidden-top {
  opacity: 0;
  transform: translateY(-30px);
  transition: opacity 0.3s, transform 0.3s;
}

.hidden-bottom {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 0.3s, transform 0.3s;
}

.animate-fade-down {
  animation: fadeDown 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-slide-up {
  animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

@keyframes fadeDown {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  to { opacity: 1; transform: translateY(0); }
}

/* =========================================
   2. CARD STYLING & HOVER FOCUS
   ========================================= */

.project-card {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  border: 1px solid transparent;
  background-color: rgb(var(--v-theme-surface));
}

/* Light Mode */
.v-theme--light .project-card {
  border-color: #e0e0e0;
}
.v-theme--light .project-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15) !important;
  border-color: #2196F3;
}

/* Dark Mode */
.v-theme--dark .project-card {
  border-color: #333;
}
.v-theme--dark .project-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 0 25px rgba(33, 150, 243, 0.6) !important; 
  border-color: #64B5F6;
  background-color: #1E1E1E;
}

/* =========================================
   3. IMAGE & DESCRIPTION REVEAL
   ========================================= */

.image-wrapper {
  position: relative; 
  width: 100%;
}

.project-image {
  transition: transform 0.6s ease;
}

.project-card:hover .project-image {
  transform: scale(1.1);
}

.description-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(4px);
  
  opacity: 0;
  transform: translateY(100%); 
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  padding: 20px;
}

.project-card:hover .description-overlay {
  opacity: 1;
  transform: translateY(0);
}
</style>