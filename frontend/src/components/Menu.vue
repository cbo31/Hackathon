<!-- frontend/src/components/Menu.vue MENU LATERAL GAUCHE -->
<script setup>

const user = {
    id: 1,
    name: 'Monique Ranou',
    email: 'Monique.ranou@yopmail.fr',
}

</script>

<template>
    <v-navigation-drawer permanent>
        <v-list-item title="Menu" subtitle=""></v-list-item>

        <v-divider></v-divider>

        <v-list nav>

            <v-list-item>{{  user.name }}</v-list-item>

            <v-list-item 
                prepend-icon="mdi-home"
                link title="Accueil"
                to="/home/userID"
            />

            <v-list-item 
                prepend-icon="mdi-account"
                link title="Mon profil"
                to="/home/usedID/profile"
            />
            
            <v-list-item
                prepend-icon="mdi-account-group"
                title="Famille"
                disabled
            />

            <v-list-item
                prepend-icon="mdi-message"
                title="Messagerie"
                disabled
            />

            <v-list-item
                prepend-icon="mdi-calendar-plus"
                title="Créer un événement"
                to="/home/userID/event/create_event"
            />

            <v-list-item
                prepend-icon="mdi-cog"
                title="Paramètres"
                disabled
            />

        </v-list>
        
    </v-navigation-drawer>

</template>

<style scoped>

</style>
