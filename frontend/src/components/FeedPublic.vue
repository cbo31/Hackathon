<script setup>

import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const imageUrl = ref('')

const dialog = ref(false)

const route = useRoute()
const posts = ref([]) 

// Fonction pour récupérer tous les posts depuis le backend
async function getAllPosts() { 
  
  try {
    const response = await fetch("http://localhost:8081/api/posts")
    const data = await response.json()

    console.log('Données reçues du backend:', data)


    posts.value = data  // Remplit posts avec les données du backend
  } catch (error) {
    console.error('Erreur:', error)
  }
}

// Appelle getPosts() automatiquement au chargement
onMounted(() => {
  getAllPosts()
})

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
  imageUrl.value = '' 
  previews.value.forEach((u) => URL.revokeObjectURL(u))
  previews.value = []
}


function publish() {
  // récupérer le texte tapé par le user et l'url de l'image :
  const texte = message.value.trim()
  const url = imageUrl.value.trim()

  // si le user ne fait rien : on ne fait rien
  if (texte === '' && url === '' && previews.value.length === 0) {
    return
  }
  // créer une publication
  const newPost = {
    id: Date.now(),
    text: texte,
    user_id: '666', // récupérer par la suite le vrai user dans la bd
    user_name: "Laure is the best", // récupérer par la suite le vrai user dans la bd
    user_icon: defaultUserIcon, // icon par défaut en attendant photo de profil dans la bd
    date: new Date().toLocaleDateString('fr-FR'),
    srcImg: url || previews.value[0] || null // 1ère photo si elle existe
  }

  // afficher la publication au début de la liste
  posts.value.unshift(newPost)

  // fermer et vider le popup
  dialog.value = false
  resetForm()
}

</script>




<template>

<div class="feed">

<v-container style="padding: 0px;">
  <v-sheet class="pa-4" max-width="720" rounded="xl">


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
        <!-- Url image -->
        <v-text-field
          v-model="imageUrl"
          class="mt-4"
          label="URL d’image (optionnel)"
          placeholder="https://..."
          variant="outlined"
        />
        <!-- upload photos -->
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
          :disabled="message.trim() === '' && imageUrl.trim() === '' && previews.length === 0"
          @click="publish"
        >
          Publier
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>


<!-- post public -->
    <div v-for="post in posts" :key="post.id">
      <!-- <div v-if="id_user === userId"> -->
        <v-card class="card">
          <v-card-item>
            <div class="post-header">

              <div class="post-user">
                <!-- <v-icon icon="mdi-account" / -->
                <v-avatar class="post-usericon" :image="post.user_icon"></v-avatar>
                <!-- <v-avatar image="https://resize.elle.fr/article/var/plain_site/storage/images/loisirs/cinema/news/avatar-2-une-premiere-bande-annonce-en-mai-4010741/96462268-1-fre-FR/Avatar-2-une-premiere-bande-annonce-en-mai.jpg"></v-avatar> -->
                <span class="post-username">{{ post.user_name}}</span>
              </div>

              <span class="post-date">{{ post.date }}</span>
            </div>
          </v-card-item>

          <v-card-text>
              <div style="display:flex; gap:12px;">
                  <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                  <img
                      v-if="post.srcImg"
                      :src="post.srcImg"
                      style="object-fit:cover; display:block;"/>
                  </div>
              </div>
              <br/> <br/>
              {{ post.text }} 
          </v-card-text>
        </v-card>
      </div>
  </v-sheet>
</v-container>

</div>
</template>



