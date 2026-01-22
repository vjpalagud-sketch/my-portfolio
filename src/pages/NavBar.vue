<!-- src/components/NavBar.vue -->
<template>
  <v-app-bar flat color="transparent" height="64" class="px-md-8">
    <template v-slot:prepend>
      <div class="d-flex align-center cursor-pointer">
        <v-icon icon="mdi-lightning-bolt" size="small" color="primary" class="mr-2"></v-icon>
        <span class="text-subtitle-1 font-weight-bold text-high-emphasis">Logo</span>
      </div>
    </template>

    <v-spacer></v-spacer>

    <v-sheet 
      class="rounded-xl d-flex align-center px-2" 
      color="surface" 
      height="46"
      border
    >
      <v-tabs
        v-model="activeTab"
        color="primary"
        height="46"
        density="compact"
        hide-slider
      >
        <!-- Loop through items objects, not just strings -->
        <v-tab 
          v-for="(item, index) in menuItems" 
          :key="index" 
          :value="index"
          class="text-capitalize text-caption font-weight-medium letter-spacing-normal"
          rounded="xl"
          :ripple="false"
          @click="handleNavClick(item.id)" 
        >
          {{ item.name }}
        </v-tab>
      </v-tabs>

      <v-divider vertical class="mx-1 my-3" inset></v-divider>

      <v-btn 
        icon 
        variant="text" 
        density="compact"
        class="ml-1"
        color="medium-emphasis"
        @click="toggleTheme"
      >
        <v-icon size="small">{{ themeIcon }}</v-icon>
      </v-btn>
    </v-sheet>
  </v-app-bar>
</template>

<script>
export default {
  name: "NavBar",
  data() {
    return {
      activeTab: 0,
      // Update menuItems to have Name AND the ID to scroll to
      menuItems: [
        { name: 'Home', id: 'home' },
        { name: 'About Me', id: 'about' },
        { name: 'Projects', id: 'projects' },
        { name: 'Services', id: 'services' }, // Make sure you have <section id="services">
        { name: 'Feedback', id: 'feedback' },
        { name: 'Contact', id: 'contact' }
      ]
    };
  },
  computed: {
    themeIcon() {
      return this.$vuetify.theme.global.current.dark ? 'mdi-weather-sunny' : 'mdi-weather-night';
    }
  },
  methods: {
    toggleTheme() {
      this.$vuetify.theme.global.name = this.$vuetify.theme.global.current.dark ? 'light' : 'dark';
    },
    // When a tab is clicked, tell the parent (App.vue) to scroll
    handleNavClick(id) {
      this.$emit('scroll-to', id);
    }
  }
};
</script>