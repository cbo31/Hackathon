<script setup>
  import { ref } from "vue"
  import router from '/src/router' 
  import { userEvents } from '/lib/state.mjs'
  import { userId } from "../state.mjs"
  

  const email = ref();
  const pwd = ref();
  const isError = ref(false)
  const events = userEvents;

  async function handleSignin() {
    const res = await fetch("/api/check_signin", {
      method: "POST",
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        email: email.value,
        pwd: pwd.value,
      }),
    });

    if (!res.ok) {
      isError.value = true;
      return
    }

    const data = await res.json();
    userId.value = data.userId

    router.push(`/home/${data.userId}`);
  }

</script>


<template>
  <v-container class="d-flex align-center justify-center flex-column">

    <h1 class="mb-16" style="text-transform: uppercase;">the old one</h1>

    <v-sheet 
      width="340"
      height="470"
      elevation="16"
      color="#FAF9F7"
      rounded="xl"
      class="pa-4"
    >
      <h3 class="text-center mt-4 mb-4 text-grey-darken-3">Avec THE OLD ONE, partagez et restez en contact avec vos proches, et uniquement vos proches.</h3>
    
      <div class="d-flex flex-column align-center pa-6">
        <v-form @submit.prevent="handleSignin" class="text-center">
          <v-text-field
            v-model="email"
            label="Email"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-3 mb-3 mx-auto"
            
          ></v-text-field>
          <v-text-field
            v-model="pwd"
            label="Mot de passe"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-4 mb-3 mx-auto"
          ></v-text-field>

          <div class="warning" v-if="isError">Email ou mot de passe incorrecte</div>

          <div class="d-flex flex-column align-center ga-4">
            <v-btn
            color="#C45A3B"
            width="160"
            type="submit"
            >
            Se connecter
            </v-btn>

            <v-btn
              variant="text"
              color="#C45A3B"
              width="160"
              to="/register"
            >
              S'inscrire
            </v-btn>

          </div>
        </v-form>
      </div>
    </v-sheet>
  </v-container>
</template>