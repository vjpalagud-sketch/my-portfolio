<template>
  <v-container fluid class="fill-height overflow-hidden position-relative pa-0 bg-background">
    
    <!-- CODE BACKGROUND (UNCHANGED) -->
    <div class="code-background-layer">
      <div 
        v-for="(snippet, i) in codeSnippets" 
        :key="i"
        class="floating-code"
        :style="snippet.style"
      >
        {{ snippet.text }}
      </div>
    </div>

    <!-- MAIN CONTENT -->
    <v-container
      class="d-flex align-center justify-center h-100 position-relative"
      style="max-width: 1200px; padding-top: 80px; padding-bottom: 80px; z-index: 2;"
    >
      <v-row align="center" justify="center" class="gy-10">
        
        <!-- LEFT COLUMN -->
        <v-col
          cols="12"
          md="6"
          class="text-center text-md-left order-2 order-md-1"
        >
          <h1 class="text-h3 text-sm-h2 text-md-h1 font-weight-black mb-6 fade-up delay-100">
            <span class="text-high-emphasis">Hi, I'm </span>
            <span class="text-primary d-inline-block">Vj</span>
          </h1>

          <p
            class="text-body-1 text-sm-h6 text-medium-emphasis mb-8 fade-up delay-200"
            style="max-width: 550px; line-height: 1.6; margin-left: auto; margin-right: auto;"
          >
            I'm a passionate developer specializing in building scalable applications,
            modern user interfaces, and robust backend systems. Let's create something
            amazing together.
          </p>

          <div class="d-flex flex-column flex-sm-row gap-4 justify-center justify-md-start fade-up delay-300">
            <!-- 
               BUTTON 1: VIEW EXPERIENCE 
               Emits 'change-section' with 'about' ID
            -->
            <v-btn
              color="primary"
              size="x-large"
              class="text-capitalize px-8"
              elevation="6"
              height="56"
              rounded="lg"
              @click="$emit('change-section', 'about')"
            >
              View Experience
            </v-btn>

            <!-- 
               BUTTON 2: CONTACT ME
               Emits 'change-section' with 'contact' ID
            -->
            <v-btn
              variant="outlined"
              size="x-large"
              class="text-capitalize px-8 text-high-emphasis"
              height="56"
              border
              rounded="lg"
              @click="$emit('change-section', 'contact')"
            >
              Contact Me
            </v-btn>
          </div>
        </v-col>

        <!-- RIGHT COLUMN (IMAGE) - UNCHANGED -->
        <v-col
          cols="12"
          md="6"
          class="d-flex justify-center align-center position-relative fade-in delay-500 order-1 order-md-2"
        >
          <div class="visual-wrapper">
            <div class="shape circle"></div>
            <div class="shape triangle"></div>
            <div class="shape square"></div>

            <div class="blob-glow-wrapper">
              <div class="blob">
                <v-img
                  src="https://wallpapers-clan.com/wp-content/uploads/2023/12/jujutsu-kaisen-grimacing-satoru-gojo-wallpaper-scaled.jpg"
                  alt="Gojo Satoru"
                  cover
                  class="blob-image"
                ></v-img>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-container>
</template>

<script>
export default {
  name: 'HomeSection',
  // Define the events this component can emit
  emits: ['change-section'],
  data() {
    return {
      codeSnippets: [],
      rawSnippets: [
        '<div>', 'function init()', 'const data = []', 'return true;', 
        'import { ref }', 'v-if="loading"', 'npm install', 
        '.class { flex }', 'console.log()', 'await fetch()', 
        'padding: 0;', 'z-index: 99;', 'git push', 
        'if (err) throw', '</div>', '=>', 'Array.map()'
      ]
    };
  },
  mounted() {
    this.codeSnippets = this.rawSnippets.map((text) => ({
      text,
      style: {
        top: `${Math.random() * 90}%`,
        left: `${Math.random() * 90}%`,
        animationDuration: `${10 + Math.random() * 20}s`,
        animationDelay: `-${Math.random() * 10}s`,
        fontSize: `${0.8 + Math.random() * 0.5}rem`,
        opacity: 0.08 + Math.random() * 0.1,
      }
    }));
  }
};
</script>

<style scoped>
/* (KEEP ALL YOUR EXISTING STYLES HERE) */
/* I omitted them for brevity, but copy the styles from your previous code block */
/* ... */
/* ... */
</style>

<style scoped>
/* --- 1. BACKGROUND CODE LAYER --- */

.code-background-layer {
  position: absolute;
  inset: 0; /* Cover full parent */
  overflow: hidden;
  pointer-events: none; /* Let clicks pass through to buttons */
  z-index: 1; /* Behind main content */
}

.floating-code {
  position: absolute;
  font-family: "Courier New", monospace;
  font-weight: 600;
  white-space: nowrap;
  user-select: none;
  
  /* THEME ADAPTATION: 
     Uses Vuetify CSS variable for text color. 
     Automatically turns White in Dark Mode / Black in Light Mode.
  */
  color: rgb(var(--v-theme-on-surface));
  
  /* The drift animation */
  animation-name: drift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

/* Background Animation Keyframes */
@keyframes drift {
  0% {
    transform: translate(0, 0) rotate(0deg);
  }
  33% {
    transform: translate(30px, -50px) rotate(2deg);
  }
  66% {
    transform: translate(-20px, 40px) rotate(-1deg);
  }
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
}

/* --- 2. MAIN CONTENT ANIMATIONS --- */

.fade-up {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.fade-in {
  opacity: 0;
  animation: fadeIn 1.2s ease-out forwards;
}

.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }
.delay-300 { animation-delay: 0.3s; }
.delay-500 { animation-delay: 0.5s; }

@keyframes fadeInUp {
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  to { opacity: 1; }
}

/* --- 3. LAYOUT UTILS --- */

.gap-4 { gap: 16px; }

@media (min-width: 960px) {
  p { margin-left: 0 !important; margin-right: 0 !important; }
}

/* --- 4. VISUAL WRAPPER --- */

.visual-wrapper {
  position: relative;
  width: 100%;
  height: 550px; 
  display: flex;
  justify-content: center;
  align-items: center;
}

.blob-glow-wrapper {
  position: relative;
  width: 450px; 
  height: 450px;
  z-index: 2;
  filter: drop-shadow(0 0 20px rgba(var(--v-theme-primary), 0.6))
    drop-shadow(0 0 60px rgba(var(--v-theme-primary), 0.3));
  animation: float 6s ease-in-out infinite;
}

.blob {
  width: 100%;
  height: 100%;
  background-color: rgb(var(--v-theme-surface-variant)); 
  overflow: hidden;
  clip-path: shape(
    from 46.63% 13.27%,
    curve to 59.23% 11.21% with 52.74% 6.48%,
    curve to 75.55% 15.86% with 65.73% 15.93%,
    curve to 84.72% 25.71% with 85.37% 15.79%,
    curve to 89.72% 42.14% with 84.08% 35.63%,
    curve to 89.78% 55.38% with 95.37% 48.66%,
    curve to 83.5% 70.14% with 84.2% 62.1%,
    curve to 76.54% 83.01% with 82.81% 78.18%,
    curve to 62.5% 88.22% with 70.26% 87.85%,
    curve to 46.51% 92.46% with 54.73% 88.59%,
    curve to 31.04% 91.63% with 38.28% 96.34%,
    curve to 22.97% 77.66% with 23.79% 86.93%,
    curve to 15.92% 63.59% with 22.15% 68.4%,
    curve to 10.16% 51.31% with 9.68% 58.78%,
    curve to 15.89% 38.57% with 10.63% 43.84%,
    curve to 23.62% 26.75% with 21.15% 33.3%,
    curve to 33.3% 20.14% with 26.09% 20.21%,
    curve to 46.63% 13.27% with 40.52% 20.07%
  );
}

.blob-image {
  width: 130%;
  height: 130%;
  transform: translateY(15px) translateX(10px);
}

.shape {
  position: absolute;
  z-index: 0;
  opacity: 0.8;
}

/* Shapes color fixed to use Theme Primary/Secondary */
.circle {
  width: 12px; height: 12px;
  border-radius: 50%;
  background: rgb(var(--v-theme-primary));
  opacity: 0.3;
  top: 70px; left: 80px;
}

.triangle {
  width: 0; height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 18px solid rgb(var(--v-theme-secondary));
  top: 180px; left: -20px;
  transform: rotate(-30deg);
}

.square {
  width: 14px; height: 14px;
  background: rgb(var(--v-theme-primary));
  opacity: 0.4;
  top: 220px; right: 0;
  transform: rotate(15deg);
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
}

/* --- 5. MOBILE RESPONSIVENESS --- */

@media (max-width: 960px) {
  .visual-wrapper {
    height: 380px;
    margin-bottom: 20px;
  }
  
  .blob-glow-wrapper {
    width: 300px; 
    height: 300px;
  }
  
  /* On mobile, reduce background noise slightly */
  .floating-code {
    font-size: 0.7rem !important;
  }
}

@media (max-width: 600px) {
  .visual-wrapper {
    height: 300px;
  }
  .blob-glow-wrapper {
    width: 250px; 
    height: 250px;
  }
}
</style>