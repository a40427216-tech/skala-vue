import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', () => {
  const unit = ref('celsius')
  const runningGoal = ref('jogging')
  const recentCities = ref([])
  const favoriteCities = ref([])
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))

  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  function addRecentCity(city) {
    recentCities.value = [city, ...recentCities.value.filter((item) => item.id !== city.id)].slice(0, 3)
  }

  function toggleFavoriteCity(city) {
    const isFavorite = favoriteCities.value.some((item) => item.id === city.id)

    favoriteCities.value = isFavorite ? favoriteCities.value.filter((item) => item.id !== city.id) : [...favoriteCities.value, city]
  }

  return {
    unit,
    unitSymbol,
    runningGoal,
    recentCities,
    favoriteCities,
    toggleUnit,
    addRecentCity,
    toggleFavoriteCity,
  }
})
