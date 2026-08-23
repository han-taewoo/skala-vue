<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'

const router = useRouter()
const route = useRoute()

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

const cities = [
  {
    id: 'gyeonggi_01',
    province: '경기도',
    region: '서울특별시',
    name: '서울',
    latitude: 37.5665,
    longitude: 126.978,
  },
  {
    id: 'gyeonggi_02',
    province: '경기도',
    region: '인천광역시',
    name: '인천',
    latitude: 37.4563,
    longitude: 126.7052,
  },
  {
    id: 'gyeonggi_03',
    province: '경기도',
    region: '경기도',
    name: '수원',
    latitude: 37.2636,
    longitude: 127.0286,
  },
  {
    id: 'gyeonggi_04',
    province: '경기도',
    region: '경기도',
    name: '성남',
    latitude: 37.42,
    longitude: 127.1265,
  },

  {
    id: 'gangwon_01',
    province: '강원특별자치도',
    region: '강원특별자치도',
    name: '춘천',
    latitude: 37.8813,
    longitude: 127.73,
  },
  {
    id: 'gangwon_02',
    province: '강원특별자치도',
    region: '강원특별자치도',
    name: '원주',
    latitude: 37.3422,
    longitude: 127.9202,
  },
  {
    id: 'gangwon_03',
    province: '강원특별자치도',
    region: '강원특별자치도',
    name: '강릉',
    latitude: 37.7519,
    longitude: 128.8761,
  },
  {
    id: 'gangwon_04',
    province: '강원특별자치도',
    region: '강원특별자치도',
    name: '속초',
    latitude: 38.207,
    longitude: 128.5918,
  },

  {
    id: 'chungbuk_01',
    province: '충청북도',
    region: '충청북도',
    name: '청주',
    latitude: 36.6424,
    longitude: 127.489,
  },
  {
    id: 'chungbuk_02',
    province: '충청북도',
    region: '충청북도',
    name: '충주',
    latitude: 36.991,
    longitude: 127.9259,
  },
  {
    id: 'chungbuk_03',
    province: '충청북도',
    region: '충청북도',
    name: '제천',
    latitude: 37.1326,
    longitude: 128.191,
  },
  {
    id: 'chungbuk_04',
    province: '충청북도',
    region: '충청북도',
    name: '단양',
    latitude: 36.9845,
    longitude: 128.3655,
  },

  {
    id: 'chungnam_01',
    province: '충청남도',
    region: '대전광역시',
    name: '대전',
    latitude: 36.3504,
    longitude: 127.3845,
  },
  {
    id: 'chungnam_02',
    province: '충청남도',
    region: '세종특별자치시',
    name: '세종',
    latitude: 36.48,
    longitude: 127.289,
  },
  {
    id: 'chungnam_03',
    province: '충청남도',
    region: '충청남도',
    name: '천안',
    latitude: 36.8151,
    longitude: 127.1139,
  },
  {
    id: 'chungnam_04',
    province: '충청남도',
    region: '충청남도',
    name: '홍성',
    latitude: 36.6012,
    longitude: 126.6608,
  },

  {
    id: 'jeonbuk_01',
    province: '전북특별자치도',
    region: '전북특별자치도',
    name: '전주',
    latitude: 35.8242,
    longitude: 127.148,
  },
  {
    id: 'jeonbuk_02',
    province: '전북특별자치도',
    region: '전북특별자치도',
    name: '익산',
    latitude: 35.9483,
    longitude: 126.9576,
  },
  {
    id: 'jeonbuk_03',
    province: '전북특별자치도',
    region: '전북특별자치도',
    name: '군산',
    latitude: 35.9677,
    longitude: 126.7366,
  },
  {
    id: 'jeonbuk_04',
    province: '전북특별자치도',
    region: '전북특별자치도',
    name: '정읍',
    latitude: 35.5699,
    longitude: 126.856,
  },

  {
    id: 'jeonnam_01',
    province: '전라남도',
    region: '광주광역시',
    name: '광주',
    latitude: 35.1595,
    longitude: 126.8526,
  },
  {
    id: 'jeonnam_02',
    province: '전라남도',
    region: '전라남도',
    name: '목포',
    latitude: 34.8118,
    longitude: 126.3922,
  },
  {
    id: 'jeonnam_03',
    province: '전라남도',
    region: '전라남도',
    name: '여수',
    latitude: 34.7604,
    longitude: 127.6622,
  },
  {
    id: 'jeonnam_04',
    province: '전라남도',
    region: '전라남도',
    name: '순천',
    latitude: 34.9506,
    longitude: 127.4872,
  },

  {
    id: 'gyeongbuk_01',
    province: '경상북도',
    region: '대구광역시',
    name: '대구',
    latitude: 35.8714,
    longitude: 128.6014,
  },
  {
    id: 'gyeongbuk_02',
    province: '경상북도',
    region: '경상북도',
    name: '포항',
    latitude: 36.019,
    longitude: 129.3435,
  },
  {
    id: 'gyeongbuk_03',
    province: '경상북도',
    region: '경상북도',
    name: '경주',
    latitude: 35.8562,
    longitude: 129.2247,
  },
  {
    id: 'gyeongbuk_04',
    province: '경상북도',
    region: '경상북도',
    name: '안동',
    latitude: 36.5684,
    longitude: 128.7294,
  },

  {
    id: 'gyeongnam_01',
    province: '경상남도',
    region: '부산광역시',
    name: '부산',
    latitude: 35.1796,
    longitude: 129.0756,
  },
  {
    id: 'gyeongnam_02',
    province: '경상남도',
    region: '울산광역시',
    name: '울산',
    latitude: 35.5384,
    longitude: 129.3114,
  },
  {
    id: 'gyeongnam_03',
    province: '경상남도',
    region: '경상남도',
    name: '창원',
    latitude: 35.2281,
    longitude: 128.6811,
  },
  {
    id: 'gyeongnam_04',
    province: '경상남도',
    region: '경상남도',
    name: '진주',
    latitude: 35.18,
    longitude: 128.1076,
  },

  {
    id: 'jeju_01',
    province: '제주특별자치도',
    region: '제주특별자치도',
    name: '제주',
    latitude: 33.4996,
    longitude: 126.5312,
  },
  {
    id: 'jeju_02',
    province: '제주특별자치도',
    region: '제주특별자치도',
    name: '서귀포',
    latitude: 33.2541,
    longitude: 126.5601,
  },
  {
    id: 'jeju_03',
    province: '제주특별자치도',
    region: '제주특별자치도',
    name: '성산',
    latitude: 33.4581,
    longitude: 126.9425,
  },
  {
    id: 'jeju_04',
    province: '제주특별자치도',
    region: '제주특별자치도',
    name: '애월',
    latitude: 33.462,
    longitude: 126.3273,
  },
]

const provinces = [
  '경기도',
  '강원특별자치도',
  '충청북도',
  '충청남도',
  '전북특별자치도',
  '전라남도',
  '경상북도',
  '경상남도',
  '제주특별자치도',
]

const weatherList = ref([])
const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

const loading = ref(false)
const errorMessage = ref('')

const loadWeather = async () => {
  loading.value = true
  errorMessage.value = ''
  weatherList.value = []

  try {
    for (const city of cities) {
      const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          lat: city.latitude,
          lon: city.longitude,
          appid: API_KEY,
          units: 'metric',
          lang: 'kr',
        },
      })

      weatherList.value.push({
        id: city.id,
        province: city.province,
        region: city.region,
        name: city.name,
        temp: Math.round(response.data.main.temp),
        status: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        wind: response.data.wind.speed,
      })
    }
  } catch (error) {
    console.error(error)
    errorMessage.value = '날씨 데이터를 불러오지 못했습니다.'
  } finally {
    loading.value = false
  }
}

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()

  if (!query) {
    return weatherList.value
  }

  return weatherList.value.filter((item) => {
    return item.name.includes(query) || item.region.includes(query) || item.province.includes(query)
  })
})

const getCitiesByProvince = (province) => {
  return filteredWeatherList.value.filter((item) => {
    return item.province === province
  })
}

const visibleProvinces = computed(() => {
  return provinces.filter((province) => {
    return getCitiesByProvince(province).length > 0
  })
})

onMounted(() => {
  if (route.query.search) {
    searchQuery.value = route.query.search
  }

  loadWeather()
})

watch(searchQuery, (newQuery) => {
  router.push({
    path: route.path,
    query: {
      search: newQuery || undefined,
    },
  })
})

const handleDetailJump = (city) => {
  router.push({
    name: 'WeatherDetail',
    params: {
      cityId: city.id,
    },
    query: {
      region: city.region,
      name: city.name,
      temp: city.temp,
      status: city.status,
      humidity: city.humidity,
      wind: city.wind,
    },
  })
}
</script>

<template>
  <div class="dashboard-wrapper">
    <BaseDashboardCard>
      <SearchBar :current-query="searchQuery" @update-query="(value) => (searchQuery = value)" />

      <button class="refresh-button" :disabled="loading" @click="loadWeather">
        {{ loading ? '천기를 살피는 중...' : '🔄 오늘의 천기 새로고침' }}
      </button>
    </BaseDashboardCard>

    <p v-if="loading" class="loading-message">전국 주요 도시의 천기를 살피고 있습니다...</p>

    <div v-else-if="errorMessage" class="error-message">
      <p>{{ errorMessage }}</p>
      <button @click="loadWeather">다시 시도</button>
    </div>

    <div v-else>
      <div class="dashboard-heading">
        <h3 class="dashboard-title">🇰🇷 전국 주요 도시 오늘의 천기</h3>
        <p>지역별 현재 날씨를 확인하고 상세 화면에서 AI 영업 비책을 받아보세요.</p>
      </div>

      <div class="province-grid">
        <BaseDashboardCard v-for="province in visibleProvinces" :key="province">
          <h3 class="province-title">📍 {{ province }}</h3>

          <WeatherCard
            v-for="item in getCitiesByProvince(province)"
            :key="item.id"
            :city-item="item"
            @select-card="(message) => (selectedCityInfo = message)"
            @click-detail="handleDetailJump(item)"
          />
        </BaseDashboardCard>
      </div>

      <p v-if="filteredWeatherList.length === 0" class="empty-message">
        😭 검색 결과와 일치하는 지역이 없습니다.
      </p>
    </div>

    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>
  </div>
</template>

<style scoped>
.refresh-button {
  margin-top: 10px;
  padding: 8px 12px;
  background-color: var(--deep-green);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

.refresh-button:disabled {
  background-color: #95a5a6;
  cursor: wait;
}

.loading-message {
  padding: 20px;
  text-align: center;
  color: var(--jade-green);
}

.error-message {
  padding: 20px;
  text-align: center;
  color: #c0392b;
  background-color: #fdecea;
  border-radius: 8px;
}

.error-message button {
  padding: 8px 12px;
  cursor: pointer;
}

.empty-message {
  padding: 10px 0;
  text-align: center;
  color: #e74c3c;
}

.dashboard-title {
  margin-bottom: 4px;
  text-align: center;
  color: var(--deep-green);
  font-family: Georgia, 'Times New Roman', serif;
}

.dashboard-heading {
  margin-bottom: 20px;
  text-align: center;
}

.dashboard-heading p {
  color: #665f50;
}

.province-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  align-items: start;
}

.province-title {
  padding-bottom: 10px;
  margin-bottom: 15px;
  color: var(--deep-green);
  border-bottom: 2px solid var(--gold);
}

@media (max-width: 1000px) {
  .province-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 650px) {
  .province-grid {
    grid-template-columns: 1fr;
  }
}
</style>
