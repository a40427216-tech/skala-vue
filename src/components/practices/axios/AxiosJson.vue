<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const BASE_URL = 'https://jsonplaceholder.typicode.com/posts'
const items = ref([])
const textInput = ref('')
const isLoading = ref(false)
const message = ref('')

// 게시글 조회
const handleRead = async () => {
  isLoading.value = true
  message.value = ''

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        _limit: 3,
      },
    })

    items.value = response.data
    message.value = '게시글 3개를 조회했습니다.'

    console.log('GET 성공:', response.data)
  } catch (error) {
    message.value = '게시글 조회에 실패했습니다.'
    console.error('GET 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// 게시글 등록
const handleCreate = async () => {
  const title = textInput.value.trim()

  if (!title) {
    message.value = '등록할 게시글 제목을 입력해주세요.'
    return
  }

  isLoading.value = true
  message.value = ''

  try {
    const response = await axios.post(BASE_URL, {
      title,
      body: 'Axios를 이용해 등록한 게시글입니다.',
      userId: 1,
    })

    items.value.unshift(response.data)

    textInput.value = ''
    message.value = '새 게시글을 등록했습니다.'

    console.log('POST 성공:', response.data)
  } catch (error) {
    message.value = '게시글 등록에 실패했습니다.'
    console.error('POST 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// 게시글 수정
const handleUpdate = async (item) => {
  const changedTitle = window.prompt('수정할 제목을 입력하세요.', item.title)

  if (changedTitle === null) {
    return
  }

  if (!changedTitle.trim()) {
    message.value = '수정할 제목을 입력해주세요.'
    return
  }

  isLoading.value = true
  message.value = ''

  try {
    const response = await axios.put(`${BASE_URL}/${item.id}`, {
      id: item.id,
      title: changedTitle.trim(),
      body: item.body,
      userId: item.userId,
    })

    const index = items.value.findIndex((currentItem) => currentItem.id === item.id)

    if (index !== -1) {
      items.value[index] = response.data
    }

    message.value = `${item.id}번 게시글을 수정했습니다.`

    console.log('PUT 성공:', response.data)
  } catch (error) {
    message.value = '게시글 수정에 실패했습니다.'
    console.error('PUT 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// 게시글 삭제
const handleDelete = async (id) => {
  const isConfirmed = window.confirm(`${id}번 게시글을 삭제하시겠습니까?`)

  if (!isConfirmed) {
    return
  }

  isLoading.value = true
  message.value = ''

  try {
    await axios.delete(`${BASE_URL}/${id}`)

    items.value = items.value.filter((item) => item.id !== id)

    message.value = `${id}번 게시글을 삭제했습니다.`

    console.log('DELETE 성공:', id)
  } catch (error) {
    message.value = '게시글 삭제에 실패했습니다.'
    console.error('DELETE 실패:', error)
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  handleRead()
})
</script>

<template>
  <section class="axios-json">
    <h2>Axios JSONPlaceholder CRUD</h2>

    <p class="description">Axios를 이용해 GET, POST, PUT, DELETE 요청을 실습합니다.</p>

    <div class="input-area">
      <input v-model="textInput" type="text" placeholder="새 게시글 제목을 입력하세요" @keyup.enter="handleCreate" />

      <button type="button" :disabled="isLoading" @click="handleCreate">POST 등록</button>
    </div>

    <div class="toolbar">
      <button type="button" :disabled="isLoading" @click="handleRead">GET 새로고침</button>

      <span v-if="isLoading">서버와 통신 중...</span>
    </div>

    <p v-if="message" class="message">
      {{ message }}
    </p>

    <ul class="post-list">
      <li v-for="item in items" :key="item.id" class="post-card">
        <div class="post-content">
          <span class="post-id">ID: {{ item.id }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
        </div>

        <div class="button-area">
          <button type="button" class="update-button" :disabled="isLoading" @click="handleUpdate(item)">PUT 수정</button>

          <button type="button" class="delete-button" :disabled="isLoading" @click="handleDelete(item.id)">DELETE 삭제</button>
        </div>
      </li>
    </ul>

    <p v-if="items.length === 0 && !isLoading">표시할 게시글이 없습니다.</p>
  </section>
</template>

<style scoped>
.axios-json {
  max-width: 800px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 18px;
  background: #f8fafc;
  box-shadow: 0 8px 24px rgb(0 0 0 / 8%);
}

.axios-json h2 {
  margin-top: 0;
  color: #172554;
}

.description {
  color: #64748b;
}

.input-area {
  display: flex;
  gap: 10px;
  margin: 24px 0 12px;
}

.input-area input {
  flex: 1;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
}

button {
  padding: 10px 14px;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.input-area button,
.toolbar button {
  background: #2563eb;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.message {
  padding: 12px;
  border-radius: 8px;
  background: #dbeafe;
  color: #1e40af;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0;
  list-style: none;
}

.post-card {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding: 18px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: white;
}

.post-content {
  flex: 1;
}

.post-content h3 {
  margin: 8px 0;
  font-size: 18px;
}

.post-content p {
  margin-bottom: 0;
  color: #64748b;
}

.post-id {
  color: #2563eb;
  font-size: 13px;
  font-weight: 700;
}

.button-area {
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
}

.update-button {
  background: #f59e0b;
}

.delete-button {
  background: #dc2626;
}

@media (max-width: 600px) {
  .input-area,
  .post-card {
    flex-direction: column;
  }

  .button-area {
    flex-direction: row;
  }
}
</style>
