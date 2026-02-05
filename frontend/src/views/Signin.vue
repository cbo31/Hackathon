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
      width="325"
      height="365"
      elevation="16"
      color="#FAF9F7"
    >
      <h2 class="text-center mt-4 mb-4">Sign In</h2>
    
      <div class="d-flex flex-column align-center">
        <v-form @submit.prevent="handleSignin">
          <v-text-field
            v-model="email"
            label="EMAIL"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-3"
          ></v-text-field>
          <v-text-field
            v-model="pwd"
            label="PASSWORD"
            variant="outlined"
            width="225"
            density="compact"
            class="mb-6"
          ></v-text-field>

          <div class="d-flex flex-column align-center ga-4">
            <v-btn
            color="#C45A3B"
            width="100"
            type="submit"
            >
            sign in
            </v-btn>

            <v-btn
              variant="text"
              color="#C45A3B"
              width="100"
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