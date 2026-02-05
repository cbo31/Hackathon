<script setup>
  import { ref } from "vue"
  import router from '/src/router' 
  import { authMail } from "../../lib/state.mjs";
    
  const code = ref()
  const codeError = ref(false)
    
  async function handleVerifyCode(){
      const res = await fetch('/api/check_register_code', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email:authMail.value, code:code.value }),
      })
      if (res.status === 200) {
          console.log("Code valide : -> /register_new_user")
          router.push('/register_new_user')
      
      } else if (res.status === 403){
          codeError.value = true
          setTimeout( () => codeError.value = false, 10000)
      }
  }
  
</script>

<template>
  <v-container class="d-flex align-center justify-center flex-column">

    <h1 class="mb-16" style="text-transform: uppercase;">the old one</h1>

    <v-sheet 
      width="325"
      height="410"
      elevation="16"
      color="#FAF9F7"
      rounded="xl"
    >
      <h3 class="text-center ma-10 mt-10 mb-10 text-grey-darken-2">{{ authMail }}</h3>

      <h3 class="text-center ma-10 mt-10 mb-10 text-grey-darken-3">Entrez le code reçu sur votre boîte mail.</h3>
    
      <div class="d-flex flex-column align-center">
        <v-form @submit.prevent="handleVerifyCode" class="d-flex flex-column align-center">
          <v-text-field
            v-model="code"
            label="Entrez le code ici"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-3"
          ></v-text-field>

          <div class="warning" v-if="codeError">Code de confirmation incorrecte</div>

          <div class="d-flex justify-center">
            <v-btn
            color="#C45A3B"
            width="150"
            class="mb-3"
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