<script setup>
  import { ref } from "vue"
  import router from '../router'
  import { authMail } from '../../lib/state.mjs'

  const passwordError = ref(false)
  const name = ref()
  const password1 = ref()
  const password2 = ref()
  const showPassword1 = ref(false)
  const showPassword2 = ref(false)
  
  async function registration(){
      const res = await fetch('/api/check_name_password', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email:authMail.value, name:name.value, password1:password1.value, password2:password2.value }),
      })
      if (res.status === 200) {
          console.log("Inscription ok  : -> vers login")
          router.push('/')
      
      } else if (res.status === 403){
          passwordError.value = true
          setTimeout( () => passwordError.value = false, 10000)
      }
  }
</script>

<template>
  <v-container class="d-flex align-center justify-center flex-column">

    <h1 class="mb-16" style="text-transform: uppercase;">the old one</h1>

    <v-sheet 
      width="340"
      height="560"
      elevation="16"
      color="#FAF9F7"
      rounded="xl"
    >
      <h3 class="text-center ma-10 mt-10 mb-10 text-grey-darken-2">{{ authMail }}</h3>

      <h3 class="text-center ma-10 mt-10 mb-10 text-grey-darken-3">Renseignez les champs pour finaliser l'inscription</h3>
    
      <div class="d-flex flex-column align-center">
        <v-form @submit.prevent="registration" class="d-flex flex-column align-center">
          <v-text-field
            v-model="name"
            label="Votre nom"
            variant="outlined"
            width="250"
            density="compact"
            class="mb-3"
          ></v-text-field>

          <v-text-field
            v-model="password1"
            label="Mot de passe"
            variant="outlined"
            width="250"
            density="compact"
            class="mb-3"
            :type="showPassword1 ? 'text' : 'password'"
            :append-inner-icon="showPassword1 ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword1 = !showPassword1"
          ></v-text-field>

          <v-text-field
            v-model="password2"
            label="Validez le mot de passe"
            variant="outlined"
            width="250"
            density="compact"
            class="mb-4"
            :type="showPassword2 ? 'text' : 'password'"
            :append-inner-icon="showPassword2 ? 'mdi-eye-off' : 'mdi-eye'"
            @click:append-inner="showPassword2 = !showPassword2"
          ></v-text-field>

          <div class="warning" v-if="passwordError">Les mots de passes ne sont pas identiques</div>

          <div class="d-flex justify-center">
            <v-btn
            color="#C45A3B"
            width="230"
            type="submit"
            >
            finaliser l'inscription
            </v-btn>
          </div>
          
        </v-form>
      </div>
    </v-sheet>
  </v-container>
</template>