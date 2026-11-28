<script setup>
import { ref, onMounted } from 'vue'
import { getPokemon } from './api/pokemon.js'

const pokemon = ref(null)

onMounted(async () => { 
    pokemon.value = await getPokemon("pikachu") 
    console.log(pokemon.value) 
    loading.value = false
})

</script>

<template>
    <main class="contenedor">
        <div class="equipo_r">
            <p>Equipo Rojo</p>
            <img :src="pokemon?.sprites?.other.home.front_default" :alt="pokemon?.name" width="500" class="imagen-pokemon" />

            <div class="contenedor1 información_p">
                <h3>{{ pokemon.name }}</h3>
            </div>

        </div>
    
        <div class="equipo_b">
            <p>Equipo Azul</p>
        </div>
    </main>
</template>