import httpClient from './httpClient'

const fakeDelay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export const aiService = {
  summarize: async (content) => {
    try {
      const { data } = await httpClient.post('/ai/summarize', { content })
      return data?.result
    } catch {
      await fakeDelay()
      return `Summary generated for: "${content.slice(0, 80)}..."`
    }
  },
  translate: async (content, language) => {
    try {
      const { data } = await httpClient.post('/ai/translate', { content, language })
      return data?.result
    } catch {
      await fakeDelay()
      return `Translated to ${language}: "${content.slice(0, 80)}..."`
    }
  },
  explain: async (content, language) => {
    try {
      const { data } = await httpClient.post('/ai/explain', { content, language })
      return data?.result
    } catch {
      await fakeDelay()
      return `Explanation in ${language}: "${content.slice(0, 80)}..."`
    }
  },
  chat: async (message) => {
    try {
      const { data } = await httpClient.post('/ai/chat', { message })
      return data?.result
    } catch {
      await fakeDelay()
      return `AI Tutor: Great question! Let's break down "${message}" with a contextual example.`
    }
  },
}

export const userService = {
  saveProfile: async (payload, token) => {
    const { data } = await httpClient.post('/users/profile', payload, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
    return data
  },
}

export const adminService = {
  login: async (email, password) => {
    const { data } = await httpClient.post('/admin/login', { email, password })
    return data
  },
}
