<script setup>
import { ref, onBeforeMount } from 'vue'
import { getPokemon, getPokemonOther, getPokemonWeaknesses, obtenerPokemon, obtenerPokemon1 } from '../api/pokemon.js'

const loading = ref(false)
const currentId = ref(1)
let pokemon = ref(null)
let weaknesess = ref ([])
let weaknesess1 = ref ([])
let pokemon1 = ref(null)

onBeforeMount(async () => { 
    pokemon.value = await getPokemon("pikachu") 
    pokemon1.value = await getPokemonOther("mankey")

    const tipos = pokemon.value.types.map(t => t.type.name)
    weaknesess.value = await obtenerPokemon(tipos)

    const tipos1 = pokemon1.value.types.map(t => t.type.name)
    weaknesess1.value = await obtenerPokemon1(tipos1)
    console.log(pokemon.value) 
    console.log(pokemon1.value) 
    console.log(weaknesess.value)
    // loading.value = false
})

// Diccionario de colores por tipo
const coloresPorTipo = {
  fuego: '#F08030',
  agua: '#6890F0',
  planta: '#78C850',
  electrico: '#F8D030',
  hielo: '#98D8D8',
  lucha: '#C03028',
  veneno: '#A040A0',
  tierra: '#E0C068',
  volador: '#A890F0',
  psiquico: '#F85888',
  bicho: '#A8B820',
  roca: '#B8A038',
  fantasma: '#705898',
  dragon: '#7038F8',
  siniestro: '#705848',
  acero: '#B8B8D0',
  hada: '#EE99AC',
  normal: '#A8A878'
}

// Función para obtener el color o devolver uno por defecto
const obtenerColor = (tipo) => {
  return coloresPorTipo[tipo.toLowerCase()] || '#777777'
}

// Funciones para cambiar hacia atrás o adelante
const prevPokemon = () => {
  if (currentId.value > 1) {
    currentId.value--
  }
}

const nextPokemon = () => {
  // Puedes poner un límite máximo si lo deseas (ej. 1025)
  currentId.value++
}

// // Observar cambios en currentId para recargar el Pokémon automáticamente
// watch(currentId, (newId) => {
//   onBeforeMount(newId)
// }, { immediate: true }) // immediate: true carga el primero al iniciar

</script>

<template>
    <main class="contenedor">
        <div class="equipo_r">
            <p class="nombre_e">Equipo Rojo</p>
            
            <div class="cambiar_P">
                <button @click="prevPokemon" :disabled="currentId <= 1 || loading">
                    ⬅️ 
                </button>
    
                <img :src="pokemon?.sprites?.other.home.front_default" :alt="pokemon?.name" width="280" height="210" class="imagen-pokemon" />
    
                <button @click="nextPokemon" :disabled="loading">
                    ➡️
                </button>
            </div>

            <div class="contenedor1">
                <div class="informacion_p">
                    <h3 class="nombre_p">{{ pokemon?.name }}</h3>
    
                    <p v-for="type in pokemon?.types" :key="type.slot" class="Tipos" :style="{ backgroundColor: coloresPorTipo[type.type.name] }">
                        {{ type.type.name }}
                    </p>
                </div>
            </div>

        </div>
    
        <div class="equipo_b">
            <div class="nombre_e2">
                <p class="nombre_e_a">Equipo Azul</p>
            </div>
            <img :src="pokemon1?.sprites?.other.home.front_default" :alt="pokemon?.name" width="280" height="210" class="imagen-pokemon" />

            <div class="contenedor1">
                <div class="informacion_p">
                    <h3 class="nombre_p">{{ pokemon1?.name }}</h3>

                    <p v-for="type in pokemon1?.types" :key="type.slot" class="Tipos1" :style="{ backgroundColor: coloresPorTipo[type.type.name] }">
                        {{ type.type.name }}
                    </p>
                </div>
            </div>

        </div>
    </main>
</template>
