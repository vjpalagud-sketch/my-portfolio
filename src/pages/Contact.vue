
<template>
  <v-container 
    fluid 
    class="pa-0 overflow-hidden fill-height" 
    style="min-height: 80vh;"
    v-intersect="{
      handler: onIntersect,
      options: { threshold: 0.2 }
    }"
  >
    <v-container class="d-flex flex-column justify-center align-center py-10">
      
      <!-- 1. HEADER SECTION -->
      <v-row class="text-center justify-center mb-12 w-100">
        <v-col cols="12">
          <h1 
            class="text-h2 font-weight-bold hidden-top"
            :class="{ 'animate-fade-down': isVisible }"
          >
            Contact<span class="text-blue">.</span>
          </h1>
        </v-col>
      </v-row>

      <!-- 2. SOCIAL ICONS ROW -->
      <!-- 'justify-center' keeps them centered, 'gap' adds spacing -->
      <div class="d-flex flex-wrap justify-center gap-lg mb-12 w-100">
        <div 
          v-for="(item, index) in socials" 
          :key="index"
          class="hidden-scale"
          :class="{ 'animate-pop-in': isVisible }"
          :style="{ animationDelay: (index * 0.1 + 0.3) + 's' }"
        >
          <!-- Circular Button Wrapper -->
          <v-hover v-slot="{ isHovering, props }">
            <div 
              v-bind="props"
              class="social-circle d-flex align-center justify-center cursor-pointer"
              @click="openLink(item.url)"
            >
              <v-icon 
                size="48" 
                :color="isHovering ? item.color : ''"
                class="social-icon"
              >
                {{ item.icon }}
              </v-icon>
            </div>
          </v-hover>
        </div>
      </div>

      <!-- 3. TEXT SECTION -->
      <v-row class="text-center justify-center mb-8 w-100">
        <v-col cols="12" md="6">
          <p 
            class="text-body-1 text-medium-emphasis hidden-bottom"
            :class="{ 'animate-slide-up': isVisible }"
            style="animation-delay: 0.8s;"
          >
            I'm currently open for new collaborations. Let's create something extraordinary together.
          </p>
        </v-col>
      </v-row>

      <!-- 4. BUTTON SECTION -->
      <div 
        class="hidden-bottom"
        :class="{ 'animate-slide-up': isVisible }"
        style="animation-delay: 1.0s;"
      >
        <v-btn
          theme="dark"
          size="x-large"
          rounded="pill"
          class="px-8 text-capitalize font-weight-bold elevation-4 say-hello-btn"
          href="mailto:youremail@gmail.com"
        >
          Say Hello 
          <v-icon end icon="mdi-arrow-top-right" size="small" class="ml-2"></v-icon>
        </v-btn>
      </div>

    </v-container>
  </v-container>
</template>


<script>
export default {
  name: 'ContactPage',
  data() {
    return {
      // Animation Trigger State
      isVisible: false,

      // Social Media Links
      socials: [
        { 
          name: 'LinkedIn', 
          icon: 'mdi-linkedin', 
          url: 'https://linkedin.com',
          color: '#0077B5' 
        },
        { 
          name: 'Facebook', 
          icon: 'mdi-facebook', 
          url: 'https://facebook.com',
          color: '#1877F2' 
        },
        { 
          name: 'Gmail', 
          icon: 'mdi-gmail', 
          url: 'mailto:youremail@gmail.com',
          color: '#DB4437' 
        },
        { 
          name: 'Instagram', 
          icon: 'mdi-instagram', 
          url: 'https://instagram.com',
          color: '#E1306C' 
        }
      ]
    };
  },
  methods: {
    // Reused Scroll Trigger Logic
    onIntersect(isIntersecting) {
      this.isVisible = isIntersecting;
    },
    
    openLink(url) {
      window.open(url, '_blank');
    }
  }
};
</script>


<style scoped>
/* =========================================
   1. CUSTOM SPACING
   ========================================= */
.gap-lg {
  gap: 40px; /* Space between icons */
}

/* =========================================
   2. SOCIAL CIRCLE DESIGN
   ========================================= */
.social-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

/* Light Mode: White circle with soft shadow */
.v-theme--light .social-circle {
  background-color: #ffffff;
  /* Very soft, diffuse shadow like the image */
  box-shadow: 0 10px 40px rgba(0,0,0,0.05); 
}

/* Dark Mode: Dark circle with subtle glow */
.v-theme--dark .social-circle {
  background-color: #1E1E1E;
  box-shadow: 0 10px 40px rgba(0,0,0,0.3);
}

/* Hover Effects */
.social-circle:hover {
  transform: translateY(-10px) scale(1.1);
}

.v-theme--light .social-circle:hover {
  box-shadow: 0 20px 50px rgba(0,0,0,0.1);
}

.v-theme--dark .social-circle:hover {
  background-color: #252525;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.05);
}

/* Icon Colors */
.social-icon {
  color: #9E9E9E; /* Default grey */
  transition: color 0.3s ease;
}

/* =========================================
   3. BUTTON DESIGN
   ========================================= */
.say-hello-btn {
  transition: transform 0.3s, box-shadow 0.3s;
  background: #1765bf;
}

.say-hello-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(91, 88, 243, 0.4);
}

/* =========================================
   4. ANIMATIONS (Scroll Trigger)
   ========================================= */

/* Hidden States */
.hidden-top {
  opacity: 0;
  transform: translateY(-30px);
  transition: opacity 0.3s, transform 0.3s;
}

.hidden-bottom {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.3s, transform 0.3s;
}

.hidden-scale {
  opacity: 0;
  transform: scale(0.5);
  transition: opacity 0.3s, transform 0.3s;
}

/* Active Classes */
.animate-fade-down {
  animation: fadeDown 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-slide-up {
  animation: slideUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-pop-in {
  animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Keyframes */
@keyframes fadeDown {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes popIn {
  to { opacity: 1; transform: scale(1); }
}

/* Mobile Responsiveness for icons */
@media (max-width: 600px) {
  .gap-lg {
    gap: 20px;
  }
  .social-circle {
    width: 70px;
    height: 70px;
  }
}
</style>