

<template>
  <v-container 
    fluid 
    class="pa-0 overflow-hidden" 
    v-intersect="{
      handler: onIntersect,
      options: { 
        threshold: 0.1 // Trigger when 10% of the section is visible
      }
    }"
  >
    <v-container class="py-10">
      <v-row>
        
        <!-- =========================
             LEFT COLUMN (EDUCATION)
             ========================= -->
        <v-col cols="12" md="6">
          <h2 
            class="text-h4 font-weight-bold mb-6 pl-2 text-high-emphasis hidden-top"
            :class="{ 'animate-from-top': isVisible }"
          >
            Educational Journey
          </h2>

          <div 
            v-for="(item, index) in education" 
            :key="'edu-' + index"
            class="hidden-left"
            :class="{ 'animate-from-left': isVisible }"
            :style="{ animationDelay: (index * 0.4 + 0.2) + 's' }" 
          >
            <v-card 
              class="mb-4 d-flex align-center py-4 px-4 rounded-lg styled-card" 
              elevation="2"
            >
              <v-avatar :color="item.bgColor" rounded="lg" size="54" class="mr-5 icon-box">
                <v-icon :color="item.iconColor" size="28">{{ item.icon }}</v-icon>
              </v-avatar>

              <div class="d-flex flex-column">
                <span class="text-subtitle-1 font-weight-bold text-high-emphasis">
                  {{ item.title }}
                </span>
                <span class="text-body-2 text-medium-emphasis mt-1">
                  {{ item.subtitle }}
                </span>
              </div>
            </v-card>
          </div>
        </v-col>

        <!-- =========================
             RIGHT COLUMN (CAREER)
             ========================= -->
        <v-col cols="12" md="6">
          <h2 
            class="text-h4 font-weight-bold mb-6 pl-2 text-high-emphasis hidden-top"
            :class="{ 'animate-from-top': isVisible }"
            style="animation-delay: 0.1s;"
          >
            Career Path
          </h2>

          <div 
            v-for="(item, index) in career" 
            :key="'car-' + index"
            class="hidden-right"
            :class="{ 'animate-from-right': isVisible }"
            :style="{ animationDelay: (index * 0.4 + 0.4) + 's' }"
          >
            <v-card 
              class="mb-4 d-flex align-center py-4 px-4 rounded-lg styled-card" 
              elevation="2"
            >
              <v-avatar :color="item.bgColor" rounded="lg" size="54" class="mr-5 icon-box">
                <v-icon :color="item.iconColor" size="28">{{ item.icon }}</v-icon>
              </v-avatar>

              <div class="d-flex flex-column">
                <span class="text-subtitle-1 font-weight-bold text-high-emphasis">
                  {{ item.title }}
                </span>
                <span class="text-body-2 text-medium-emphasis mt-1">
                  {{ item.subtitle }}
                </span>
              </div>
            </v-card>
          </div>
        </v-col>

      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  name: 'AboutPage',
  data() {
    return {
      // Controls the animation trigger
      isVisible: false, 

      education: [
        {
          title: 'BS Computer Science',
          subtitle: 'Cavite State University | 2018 - 2023',
          icon: 'mdi-school-outline',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Humanities and Social Sciences (HUMMS)',
          subtitle: 'San Sebastian College-Recoletos de Cavite | 2016 - 2018',
          icon: 'mdi-school-outline',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Cavite National High School',
          subtitle: 'Caridad, Cavite | 2012 - 2016',
          icon: 'mdi-school-outline',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Inamotan Elementary School',
          subtitle: 'Manaoag, Pangasinan | 2005 - 2012',
          icon: 'mdi-school-outline',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
      ],
      career: [
        {
          title: 'Full Stack Developer',
          subtitle: 'H.R.D. Singapore Pte. Ltd | 2023 - Present',
          icon: 'mdi-xml',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Mentoring / Training',
          subtitle: 'H.R.D. Singapore Pte. Ltd | 2023 - Present',
          icon: 'mdi-monitor-shimmer',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Data Entry Intern (OJT)',
          subtitle: 'Cavite City Hall | 240 hours rendered',
          icon: 'mdi-account-outline',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
        {
          title: 'Freelance Web Support (WordPress)',
          subtitle: 'Cavite City - Remote/WFH | 240 hours rendered',
          icon: 'mdi-wordpress',
          bgColor: 'blue-lighten-5',
          iconColor: 'blue-darken-3'
        },
      ],
    };
  },
  methods: {
    // UPDATED LOGIC:
    // If intersecting (visible) -> isVisible = true (Play Animation)
    // If NOT intersecting (user scrolled away) -> isVisible = false (Hide elements/Reset)
    onIntersect(isIntersecting) {
      this.isVisible = isIntersecting;
      // console.log(this.isVisible,'test');
    
    },
  },
};
</script>

<style scoped>
/* =========================================
   1. Initial States (Hidden)
   When 'isVisible' is false, these styles apply immediately, 
   making the elements invisible and displaced.
   ========================================= */
.hidden-top {
  opacity: 0;
  transform: translateY(-30px);
  /* Ensure transitions are instant when resetting */
  transition: opacity 0.2s, transform 0.2s; 
}

.hidden-left {
  opacity: 0;
  transform: translateX(-50px);
  transition: opacity 0.2s, transform 0.2s;
}

.hidden-right {
  opacity: 0;
  transform: translateX(50px);
  transition: opacity 0.2s, transform 0.2s;
}

/* =========================================
   2. Active Animation Classes
   When 'isVisible' is true, these classes are added, 
   overriding the hidden states with keyframe animations.
   ========================================= */

.animate-from-top {
  animation: fadeDown 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-from-left {
  animation: slideInLeft 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.animate-from-right {
  animation: slideInRight 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

/* =========================================
   3. Keyframes
   ========================================= */
@keyframes fadeDown {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideInLeft {
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slideInRight {
  to { opacity: 1; transform: translateX(0); }
}

/* =========================================
   4. Card Styling (Neon Glow + Theme)
   ========================================= */
.styled-card {
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

/* Light Mode */
.v-theme--light .styled-card {
  background-color: #ffffff;
  border-color: #e0e0e0;
}

.v-theme--light .styled-card:hover {
  background-color: #E3F2FD !important; 
  /* Soft Blue Neon Glow */
  box-shadow: 0 0 20px rgba(33, 150, 243, 0.6) !important;
  border-color: #2196F3;
  transform: translateY(-4px);
}

/* Dark Mode */
.v-theme--dark .styled-card {
  background-color: #1e1e1e;
  border-color: #333333;
}

.v-theme--dark .styled-card:hover {
  background-color: rgba(33, 150, 243, 0.15) !important; 
  /* Intense Blue Neon Glow */
  box-shadow: 0 0 25px rgba(33, 150, 243, 0.8) !important;
  border-color: #64B5F6;
  transform: translateY(-4px);
}

.v-theme--dark .icon-box {
  opacity: 0.85; 
}
</style>