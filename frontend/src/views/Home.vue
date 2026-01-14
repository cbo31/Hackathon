<!-- frontend/src/components/Menu.vue MENU LATERAL GAUCHE -->
<script setup>
import FeedPublic from '/src/components/FeedPublic.vue';
import Menu from '/src/components/Menu.vue';
<<<<<<< HEAD
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.userId)
=======
import EventComponent from '/src/components/EventComponent.vue';
>>>>>>> origin/main

</script>

<!--<template>
  <v-layout class="rounded rounded-md border d-flex flex-wrap">
    <v-app-bar title="The Old One" style="text-transform: uppercase;"></v-app-bar>
      <div class="d-flex justify-right">
        <v-app>
          <Menu ></Menu>
        </v-app>
        <v-main>
          <FeedPublic />
          <EventComponent />
        </v-main>
      </div>
    </v-layout>
</template>-->




<template>
<<<<<<< HEAD
=======
  <v-layout class="rounded rounded-md border d-flex flex-wrap">
    <v-app-bar title="The Old One" style="text-transform: uppercase;"></v-app-bar>
>>>>>>> origin/main

    <div class="d-flex flex-wrap">
    <v-navigation-drawer>
      <v-list nav>
        <v-list-item 
          prepend-icon="mdi-home"
          link title="Accueil"
        />

<<<<<<< HEAD
=======
        <v-list-item 
          prepend-icon="mdi-account"
          link title="Mon profil"
        />
            
        <v-list-item
          prepend-icon="mdi-account-group"
          title="Famille"
          disabled
        />

        <v-list-item
          prepend-icon="mdi-message"
          title="Messagerie"
          disabled
        />

        <v-list-item
          prepend-icon="mdi-calendar-plus"
          title="Créer un événement"
        />
>>>>>>> origin/main

        <v-list-item
          prepend-icon="mdi-cog"
          title="Paramètres"
          disabled
        />
      </v-list>
    </v-navigation-drawer>
    </div>

    <v-main>
      <v-container class="d-flex justify-space-between">
        <FeedPublic />
        <EventComponent/>
      </v-container>
    </v-main>
  </v-layout>
</template>
