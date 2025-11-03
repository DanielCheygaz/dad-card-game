import { defineStore } from 'pinia'
import axios from 'axios'
import { inject } from 'vue'

export const useAPIStore = defineStore('api', () => {

  const API_BASE_URL = inject('apiBaseURL')
  const postGame = (game) => {
    console.log(API_BASE_URL)
    return axios.post(`${API_BASE_URL}/games`, game)
  }

  const getGames = () => {
    return axios.get(`${API_BASE_URL}/games`)
  }

  return {
    postGame,
    getGames,
  }
})
