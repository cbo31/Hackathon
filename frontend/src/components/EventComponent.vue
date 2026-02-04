<script setup>
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  const userId = route.params.userId;

  const events = ref([]);

  onMounted( async () => {
    const res = await fetch(`/api/${userId}/load_events`);
    const data = await res.json();
    console.log("fetch donne : ", data);

    events.value = data;
  })
  
  

  //const events = res;

  // const events = [
  //   {"id": 1,
  //     "title": "Birthday",
  //     "date": "2026-01-23",
  //     "adress": "",
  //     "text": "Clement's birthday",
  //     "user_id": 1,
  //   },
  //   {"id": 2,
  //     "title": "Cake Party",
  //     "date": "2026-02-04",
  //     "adress": "330 st row street",
  //     "text": "",
  //     "user_id": 1,
  //   },
  // ]

</script>

<template>
  <!--<v-container class="py-6 d-flex align-center">-->
    
    <v-sheet class="mx-auto" rounded="xl" height="793" width="270" elevation="2" color="#FAF9F7">
      <div class="d-flex flex-wrap justify-center ga-4">
        <div 
          style="font-size: 20px;"
          class="mt-4"
        >EVENTS</div>

        <v-divider size="small"></v-divider>

        <v-card v-for="event in events" :key="event.id"
          width="220"
          class=""
          elevation="3"
        >
          <v-card-item>
            <v-card-title style="text-transform: uppercase; font-size: 16px">
              <v-icon
                icon="mdi-account-circle"
                start
              ></v-icon>
              <span>{{ event.title }}</span>
            </v-card-title>

            <v-divider class="mt-1 mb-1"></v-divider>

            <div>
                <div>
                  <v-icon icon="mdi-calendar" start size="small"></v-icon>
                  <span style="font-size: 14px;">{{ event.date }}</span>
                </div>

                <div style="text-transform: uppercase; font-size: 12px;">
                  {{ event.text }}
                  {{ event.adress }}
                </div>
              </div>
          </v-card-item>
        </v-card>
      </div>
        
    </v-sheet>
    
  <!--</v-container>-->
</template>