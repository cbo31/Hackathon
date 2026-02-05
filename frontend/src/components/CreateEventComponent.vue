<script setup>
  import { ref } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  const userId = route.params.userId;

  const eventTitle = ref('');
  const eventText = ref('');
  const eventDate = ref(null);
  const eventAddress = ref('');

  const dialog = defineModel({ type: Boolean, default: false });

  async function publish() {
    const res = await fetch(`/api/${userId}/save_event`, {
      method: 'POST',
      headers: {
        'Content-Type' : "application/json",
      },
      body: JSON.stringify({
        eventTitle: eventTitle.value,
        eventText: eventText.value,
        eventDate: eventDate.value,
        eventAddress: eventAddress.value,
        userId,
      }),
    });

    if (res.status === 200) {
      // Clean values
      eventText.value = ''; //reinitialize textarea after closed the pop-up
      eventTitle.value = '';
      eventDate.value = null;
      dialog.value = false;

      location.reload();
    } else {
      console.log("ERROR");
    }
  }
</script>

<template>
  <v-dialog v-model="dialog" max-width="650">
    <v-card title="Nouvel événement">
      <v-card-text>
        <div class="d-flex ga-4">
          <v-text-field 
            v-model="eventTitle"
            label="Nom de l'événement"
            variant="outlined"
            width="100"
          />

          <v-date-input 
          v-model="eventDate"
          label="Quand ça ?"
          prepend-icon="mdi-calendar"
          varian="outlined"
          width="200"
          />
        </div>

        <v-textarea
          v-model="eventText"
          label="Description de l'événement"
          auto-grow
          rows="3"
          variant="outlined"
        />

        <v-textarea
          v-model="eventAddress"
          label="Où ça ?"
          auto-grow
          rows="1"
          variant="outlined"
        />
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-btn variant="plain" @click="dialog = false">annuler</v-btn>
        <v-spacer />

        <v-btn
          color="primary"
          variant="tonal"
          :disabled="eventTitle.trim() === '' || eventDate === null"          
          @click="publish"
        >Créer
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>