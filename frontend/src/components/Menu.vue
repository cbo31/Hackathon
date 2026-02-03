<!-- frontend/src/components/Menu.vue MENU LATERAL GAUCHE -->
<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'

const route = useRoute()

// Fonction pour récupérer le nom du user
const user = ref('')

async function getUserName() {
  const userId = route.params.userId

  console.log('userId récupéré:', userId)
  console.log('Type de userId:', typeof userId) 
  
  try {
    const response = await fetch(`http://localhost:8081/api/name/${userId}`)
    const data = await response.json()

    console.log('Données reçues du backend:', data)


    user.value = data
  } catch (error) {
    console.error('Erreur:', error)
  }
}

// Appelle getUserName() automatiquement au chargement
onMounted(() => {
  getUserName()
})
</script>

<template>

        <v-navigation-drawer permanent>
            <v-list-item title="Menu" subtitle=""></v-list-item>

            <!--  ICI !!! Ajouter photo de profil plus tard ... -->

            <v-list-item class="text-center">
                <v-list-item-title>
                    {{ user.name }}
                </v-list-item-title>
            </v-list-item>

            <v-divider></v-divider>

            <v-list nav>

                <v-list-item 
                    prepend-icon="mdi-home"
                    link title="Accueil"
                    :to="`/home/${route.params.userId}`"

                />

                <v-list-item 
                    prepend-icon="mdi-account"
                    link title="Mon profil"
                    :to="`/home/${route.params.userId}/profile`"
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
                    disabled
                />

                <v-list-item
                    prepend-icon="mdi-cog"
                    title="Paramètres"
                    disabled
                />

            </v-list>
            
        </v-navigation-drawer>

</template>

<style scoped>

</style>
