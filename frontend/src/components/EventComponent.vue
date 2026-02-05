<script setup>
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';

  const route = useRoute();
  const userId = route.params.userId;

  const events = ref([]);

  onMounted( async () => {
    const res = await fetch(`/api/${userId}/load_events`);
    const data = await res.json();
    // console.log("fetch donne : ", data);

    // sort list by date incoming first to the latest date, ex : 2025-12-25 -> 2026-01-23
    events.value = data.sort((a,b) => new Date(a.date) - new Date(b.date));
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
    
    <v-sheet class="mx-auto" rounded="xl" auto-grow width="270" elevation="2">
      <div class="d-flex flex-wrap justify-center ga-4">
        <div 
          style="font-size: 20px;"
          class="mt-4 titre"
        >EVENEMENTS</div>

        <v-divider size="small"></v-divider>

        <v-card v-for="event in events" :key="event.id"
          width="220"
          class=""
          rounded="xl"
          elevation="3"
        >
          <v-card-item>
            <v-card-title class="titre" style="text-transform: uppercase; font-size: 16px">
              <v-icon
                icon="mdi-account-circle"
                class="titre"
                start
              ></v-icon>
              <span>{{ event.title }}</span>
            </v-card-title>

            <v-divider class="mt-1 mb-1"></v-divider>

            <div>
                <div>
                  <v-icon icon="mdi-calendar" start size="small" class="text-grey-darken-1"></v-icon>
                  <span style="font-size: 14px;" >{{ event.date.split('T')[0] }}</span>
                </div>

                <div style="text-transform: uppercase; font-size: 12px;">
                  {{ event.text }}
                </div>

                <div v-if="event.adress !== ''" style="text-transform: uppercase; font-size: 12px;">
                  <v-icon icon="mdi-map-marker" start size="small" class="text-grey-darken-1"></v-icon>
                  {{ event.adress }}
                </div>
              </div>
          </v-card-item>
        </v-card>
      </div>
        
    </v-sheet>
    
  <!--</v-container>-->
</template>