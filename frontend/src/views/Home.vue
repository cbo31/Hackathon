<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'
import EventComponent from '/src/components/EventComponent.vue';
import CreateEventComponent from '/src/components/CreateEventComponent.vue';

const route = useRoute()
const user = ref('')

async function getUserName() {
  const userId = route.params.userId

  console.log('userId récupéré:', userId)
  console.log('Type de userId:', typeof userId) 
  
  try {
    const response = await fetch(`/api/name/${userId}`)
    const data = await response.json()

    console.log('Données reçues du backend:', data)

    user.value = data
  } catch (error) {
    console.error('Erreur:', error)
  }
}

// call getUserName() automaticly on loading
onMounted(() => {
  getUserName()
})

const dialogEvent = ref(false);

</script>


<template>
  <div class="page-wrapper">
  <v-layout class="custom-layout">
    <v-app-bar title="The Old One" style="text-transform: uppercase;" class="custom-appBar" absolute permanent />

    <v-navigation-drawer absolute permanent>

      <v-list nav>

        <!--  Here !!! Add profile picture later ... -->

        <v-list-item class="text-center">
          <v-list-item-title class="text-h6 titre">
            {{ user?.name }}
          </v-list-item-title>
        </v-list-item>

        <v-divider></v-divider>
        
        <v-list-item 
          prepend-icon="mdi-home"
          link title="Accueil"
          class="text-grey-darken-3"
          :to="`/home/${route.params.userId}`"
          exact
        />

        <v-list-item 
          prepend-icon="mdi-account"
          link title="Mon profil"
          class="text-grey-darken-3"
          :to="`/home/${route.params.userId}/profile`"
        />
        
        <v-list-item
          prepend-icon="mdi-calendar-plus"
          title="Créer un événement"
          class="text-grey-darken-3"
          @click="dialogEvent = true"
        />
            
        <v-list-item
          prepend-icon="mdi-account-group"
          title="Famille"
          class="text-grey-darken-3"
          disabled
        />

        <v-list-item
          prepend-icon="mdi-message"
          title="Messagerie"
          disabled
        />

        <v-list-item
          prepend-icon="mdi-cog"
          title="Paramètres"
          disabled
        />
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <v-container class="d-flex ga-3">
        <router-view />
        <EventComponent/>
      </v-container>
    </v-main>

    <CreateEventComponent v-model="dialogEvent" />
  </v-layout>
  </div>
</template>

<style scoped>
.page-wrapper {
  width: 100%;
  min-height: 100vh;
}

.custom-layout {
  max-width: 1300px;
  width: 100%;
  margin: 0 auto;
  position: relative;
  min-height: 100vh;
}

.custom-appBar {
  width: 100%;
}
</style>
