<script setup>
//import { ref } from 'vue'
//import router from "/src/router"


</script>




<template>

    <button class="faux-input" type="button">
        Publier…
    </button>
    <br/><br/>


    

<!-- faux post 1 -->
    <v-card class="card">
        <v-card-item>
            <div class="card-header">
            <v-card-title class="card-title">
                <v-icon
                    icon="mdi-account">   
                </v-icon>
                Monique Ranou
            </v-card-title>

            <v-card-subtitle class="card-subtitle">
                Date
            </v-card-subtitle>
            </div>
        </v-card-item>


        <v-card-text>
            <div style="display:flex; gap:12px;">
                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50sgw5ZO2wZKoCvZkxsbcmXAOHsw21nmlEw&s"
                    style="object-fit:cover; display:block;"/>
                </div>
            </div>
            <br/> <br/>
            Je viens de lancer une nouvelle marque de jambon les enfants regardez ! 🎉 
        </v-card-text>
    </v-card>

<!-- faux post 2 -->
    <v-card class="card">
        
        <v-card-item>
            <div class="card-header">
            <v-card-title class="card-title">
                <v-icon
                    icon="mdi-account">   
                </v-icon>
                Jean MichMich
            </v-card-title>

            <v-card-subtitle class="card-subtitle">
                Date
            </v-card-subtitle>
            </div>
        </v-card-item>

       <v-card-text>
            <div style="display:flex; gap:12px;">
                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUC8eat6SO_lSLY-5qiFtlvPlHinXdJTRrDA&s"
                    style="width:100%; height:100%; object-fit:cover; display:block;"
                />
                </div>

                <div style="flex:1; height:220px; overflow:hidden; border-radius:16px;">
                <img
                    src="https://cdn.shopify.com/s/files/1/0786/5424/3150/files/be5a45a4-323d-4646-b7f8-009c5cfb23dc_480x480.jpg?v=1720444001"
                    style="width:100%; height:100%; object-fit:cover; display:block;"
                />
                </div>
            </div> <br/>
             Hey les cocos ! Je rentre tout juste de vacances, on se prévoit un apéro avec les ptis ?
        </v-card-text>
    </v-card>



</template>



