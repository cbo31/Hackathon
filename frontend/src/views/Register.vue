<script setup>
  import { ref } from "vue"
  import router from '/src/router' 
  import { authMail } from "../../lib/state.mjs";

  const email = ref();
  const error = ref(false)
    
  async function handleVerify(){
    const res = await fetch('/api/check_register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email:email.value }),
    })

    if (res.status === 200){
      authMail.value = email.value
      console.log("ok => Envoie code à utilisateur")
      router.push('/register_verify')
    } else if (res.status === 403){
      console.log(" !! => l'utilisateur a déjà un compte. Aucun code envoyé")
    }
  }

</script>


<template>
  <v-container class="d-flex align-center justify-center flex-column">

    <h1 class="mb-16" style="text-transform: uppercase;">the old one</h1>

    <v-sheet 
      width="325"
      height="315"
      elevation="16"
      color="#FAF9F7"
      rounded="xl"
      class="pa-2 auth-sheet"
    >
      <h3 class="text-center mt-10 mb-10 text-grey-darken-3">Rejoignez <span class="mb-16" style="text-transform: uppercase;">the old one</span> aujourd'hui !</h3>
    
      <div class="d-flex flex-column align-center">
        <v-form @submit.prevent="handleVerify">
          <v-text-field
            v-model="email"
            label="EMAIL"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-3"
          ></v-text-field>

          <div class="d-flex justify-center">
            <v-btn
            color="#C45A3B"
            width="150"
            type="submit"
            >
            Continuer
            </v-btn>
          </div>
        </v-form>
      </div>
    </v-sheet>
  </v-container>
</template>