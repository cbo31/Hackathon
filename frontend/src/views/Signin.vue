<script setup>
  import { ref } from "vue"
  import router from '/src/router' 

  const email = ref()
  const pwd = ref()
  const isError = ref(false)

  async function handleSignin() {
    // const res = await fetch("/api/check_signin", {
    //   method: "POST",
    //   headers: {
    //     'Content-Type' : "application/json",
    //   },
    //   body: JSON.stringify({
    //     email: email.value,
    //     pwd: pwd.value,
    //   }),
    // });

    // if (res.status === 200) {
    //   router.push('/home');
    // } else {
    //   console.log('Ca fonctionne pas');
    // }











    if ( email.value === 'monique' ) {
      router.push('/home');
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

          <div class="d-flex justify-center">
            <v-btn
            color="#C45A3B"
            width="100"
            type="submit"
            >
            sign in
            </v-btn>
          </div>
        </v-form>
      </div>
    </v-sheet>
  </v-container>
</template>