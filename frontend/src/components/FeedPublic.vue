<script setup>

import { ref } from 'vue'
import { userId } from "../state.mjs"

const posts = ref([
  {
  id:1, 
  text:"Je viens de lancer une nouvelle marque de jambon les enfants regardez ! 🎉",
  user_id:"Monique Ranou",
  date:"20/03/2025",
  srcImg:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50sgw5ZO2wZKoCvZkxsbcmXAOHsw21nmlEw&s"
  },
  {
  id:2, 
  text:"Hey les cocos ! Je rentre tout juste de vacances, on se prévoit un apéro avec les ptis ?",
  user_id:"Jean MichMich",
  date:"21/03/2025",
  srcImg:"https://cdn.shopify.com/s/files/1/0786/5424/3150/files/be5a45a4-323d-4646-b7f8-009c5cfb23dc_480x480.jpg?v=1720444001"
  }
])

const imageUrl = ref('')


const dialog = ref(false)

// ici modifier la fonction pour afficher les données dans le feed
const openDialog = () => {
  dialog.value = true
}

// contenu du pop up
const message = ref('')
const photos = ref([]) 
const previews = ref([]) // pour afficher les mignatures


function onPhotosChange(files) {
  const arr = Array.isArray(files) ? files : (files ? [files] : [])
  photos.value = arr

  // nettoyer les anciens previews
  previews.value.forEach((u) => URL.revokeObjectURL(u))
  previews.value = arr.map((f) => URL.createObjectURL(f))
}

function resetForm() {
  message.value = ''
  photos.value = []
  previews.value.forEach((u) => URL.revokeObjectURL(u))
  previews.value = []
}

function publish() {
  // Pour l’instant : on simule
  console.log('MESSAGE:', message.value)
  console.log('PHOTOS:', photos.value)

  dialog.value = false
  resetForm()
}

</script>




<template>

<div class="feed">

<!--<v-container class="py-6">-->
  <v-sheet class="mx-auto pa-4" max-width="720" rounded="xl">


<!-- bouton qui ouvre le pop up -->

    <v-btn class="faux-input" variant="outlined" @click="openDialog">
      Publier…
    </v-btn>
    <br/><br/>

<!-- pop up -->

<v-dialog v-model="dialog" max-width="650" >
    <v-card title="Nouvelle publication">
      <v-card-text>
        <!-- texte -->
        <v-textarea
          v-model="message"
          label="Quoi de neuf ?"
          auto-grow
          rows="3"
          variant="outlined"
        />

        <!-- ajout photos -->
        <v-file-input
          class="mt-4"
          label="Ajouter des photos"
          accept="image/*"
          multiple
          show-size
          prepend-icon="mdi-image"
          @update:modelValue="onPhotosChange"
        />

        <!-- previews -->
        <div v-if="previews.length" class="mt-4" style="display:flex; gap:10px; flex-wrap:wrap;">
          <div
            v-for="(src, i) in previews"
            :key="i"
            style="width:110px; height:110px; overflow:hidden; border-radius:12px;"
          >
            <img :src="src" style="width:100%; height:100%; object-fit:cover; display:block;" />
          </div>
        </div>
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-btn variant="plain" @click="dialog = false">Annuler</v-btn>
        <v-spacer />

        <v-btn
          color="primary"
          variant="tonal"
          :disabled="!message.trim() && photos.length === 0"
          @click="publish"
        >
          Publier
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

<!-- faux post 1 -->
    <v-card class="card">

      <v-card-item>
        <div class="post-header">

          <div class="post-user">
            <v-icon icon="mdi-account" />
            <span class="post-username">Monique Ranou</span>
          </div>

          <span class="post-date">Date</span>

        </div>
      </v-card-item>

        <v-card-text>
            <div style="display:flex; gap:12px;">
                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50sgw5ZO2wZKoCvZkxsbcmXAOHsw21nmlEw&s"
                    style="object-fit:cover; display:block;"/>
                </div>
            </div>
            <br/> <br/>
            Je viens de lancer une nouvelle marque de jambon les enfants regardez ! 🎉 
        </v-card-text>
    </v-card>

<!-- faux post 2 -->
    <v-card class="card">
        
      <v-card-item>
        <div class="post-header">

          <div class="post-user">
            <v-icon icon="mdi-account" />
            <span class="post-username">Jean MichMich</span>
          </div>

          <span class="post-date">Date</span>

        </div>
      </v-card-item>

       <v-card-text>
            <div style="display:flex; gap:12px;">
                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUC8eat6SO_lSLY-5qiFtlvPlHinXdJTRrDA&s"
                    style="width:100%; height:100%; object-fit:cover; display:block;"
                />
                </div>

                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://cdn.shopify.com/s/files/1/0786/5424/3150/files/be5a45a4-323d-4646-b7f8-009c5cfb23dc_480x480.jpg?v=1720444001"
                    style="width:100%; height:100%; object-fit:cover; display:block;"
                />
                </div>
            </div> <br/>
             Hey les cocos ! Je rentre tout juste de vacances, on se prévoit un apéro avec les ptis ?
        </v-card-text>
    </v-card>


    </v-sheet>
  <!--</v-container>-->

</div>
</template>



