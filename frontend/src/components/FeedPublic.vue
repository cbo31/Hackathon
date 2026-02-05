<script setup>

import { ref, onMounted } from 'vue'
import { userId } from "../state.mjs"


const imageUrl = ref('')
const dialog = ref(false)
const defaultUserIcon = 'https://resize.elle.fr/article/var/plain_site/storage/images/loisirs/cinema/news/avatar-2-une-premiere-bande-annonce-en-mai-4010741/96462268-1-fre-FR/Avatar-2-une-premiere-bande-annonce-en-mai.jpg'
// Warning : need to modify defaultUserIcon with a true version in Prisma (need to create the user profil picture) - Laure
const posts = ref([]) 
const currentUserId = ref(null)

async function getAllPosts() { 
  try {
    const response = await fetch("/api/posts")
    const data = await response.json()
    posts.value = data  
  } catch (error) {
    console.error('Error:', error)
  }
}
onMounted(() => {
  getAllPosts()
})


const openDialog = () => {
  dialog.value = true
}

// pop up informations
const message = ref('')
const photos = ref([]) 
const previews = ref([])


function onPhotosChange(files) {
  const arr = Array.isArray(files) ? files : (files ? [files] : [])
  photos.value = arr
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


async function publish() {
  const texte = message.value.trim()
  const url = imageUrl.value.trim()
  const authorId = userId.value

  if (!authorId) {
    console.error('No connected user')
    return
  }

  if (texte === '' && url === '' && previews.value.length === 0) {
    return
  }
  try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: texte, srcImg: url, userId: authorId})
      })
      if (!res.ok) {
        console.error(await res.text())
        return
      }
      const created = await res.json()
    posts.value.unshift(created)
  // close the popup :
    dialog.value = false
    resetForm()
  } catch(e) {
    console.error(e)
  }
}

</script>




<template>

<div class="feed">

<v-container style="padding: 0px;">
  <v-sheet class="pa-4" width="700" rounded="xl">


<!-- button to open the pop up -->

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
        <!-- upload images -->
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
        >Publier</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>


<!-- POSTS DISPLAY -->
    <div v-for="post in posts" :key="post.id">
        <v-card class="card">
          <v-card-item>
            <div class="post-header">

              <div class="post-user">
                <v-avatar class="post-usericon" :image="post.user_icon ?? defaultUserIcon"></v-avatar>
                <span class="post-username">{{ post.user_name}}</span>
              </div>

              <span class="post-date">{{ new Date(post.createdAt).toLocaleDateString('fr-FR') }}</span>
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



