<script setup>
import { nextTick, ref } from 'vue'
import axios from 'axios'

const inputMessage = ref('')
const messages = ref([])
const messageList = ref(null)
const isLoading = ref(false)

const scrollToBottom = async () => {
  await nextTick()

  messageList.value?.scrollTo({
    top: messageList.value.scrollHeight,
    behavior: 'smooth',
  })
}

const sendMessage = async () => {
  const message = inputMessage.value.trim()

  if (!message || isLoading.value) {
    return
  }

  messages.value.push({
    id: Date.now(),
    role: 'user',
    content: message,
  })

  inputMessage.value = ''
  isLoading.value = true
  await scrollToBottom()

  try {
    const response = await axios.post('/api/chat', {
      message,
    })

    messages.value.push({
      id: Date.now(),
      role: 'assistant',
      content: response.data.message,
      isError: false,
    })
  } catch (error) {
    console.error('장사 조언 요청 실패:', error)

    messages.value.push({
      id: Date.now(),
      role: 'assistant',
      content: error.response?.data?.message || '서버 연결에 실패했습니다.',
      isError: true,
    })
  } finally {
    isLoading.value = false
    await scrollToBottom()
  }
}
</script>

<template>
  <section class="chat-view">
    <h2>공명의 장사 상담</h2>
    <p class="chat-description">
      요식업 운영에 관한 고민을 AI 장사 전략가 공명에게 물어보세요.
    </p>

    <div ref="messageList" class="message-list">
      <div v-if="messages.length === 0" class="empty-message">
        <p>공명에게 장사 계책을 물어보세요.</p>

        <ul>
          <li>비 오는 날 카페 운영 전략을 알려줘.</li>
          <li>치킨집 배달 주문이 몰릴 때 어떻게 준비해야 해?</li>
          <li>베이커리 재고 폐기를 줄이는 방법을 알려줘.</li>
        </ul>
      </div>

      <div
        v-for="message in messages"
        :key="message.id"
        class="message"
        :class="[message.role, { error: message.isError }]"
      >
        {{ message.content }}
      </div>

      <div v-if="isLoading" class="message assistant loading-message">
        AI 장사 전략가 공명이 계책을 고민하고 있습니다...
      </div>
    </div>

    <form class="chat-form" @submit.prevent="sendMessage">
      <input
        v-model="inputMessage"
        type="text"
        maxlength="2000"
        placeholder="예: 비 오는 날 카페 운영 전략을 알려줘"
        aria-label="장사 조언 질문"
        :disabled="isLoading"
      />

      <button type="submit" :disabled="isLoading || !inputMessage.trim()">
        {{ isLoading ? '계책 구상 중...' : '계책 묻기' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.chat-view {
  width: min(100%, 720px);
  margin: 32px auto;
}

.chat-description {
  margin-bottom: 16px;
  color: #606266;
}

.message-list {
  min-height: 400px;
  max-height: 60vh;
  padding: 20px;
  overflow-y: auto;
  border: 1px solid rgba(184, 146, 69, 0.55);
  border-radius: 12px;
  background: rgba(248, 241, 223, 0.78);
}

.empty-message {
  color: #909399;
  text-align: center;
}

.empty-message ul {
  width: fit-content;
  margin: 24px auto 0;
  text-align: left;
}

.message {
  width: fit-content;
  max-width: 75%;
  margin-bottom: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.message.user {
  margin-left: auto;
  color: white;
  background: var(--deep-green);
}

.message.assistant {
  margin-right: auto;
  color: #303133;
  background: #fffdf6;
}

.message.error {
  color: #b42318;
  border: 1px solid #f3b4ae;
  background: #fff1f0;
}

.loading-message {
  color: #606266;
  font-style: italic;
}

.chat-form {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.chat-form input {
  flex: 1;
  padding: 12px;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
}

.chat-form button {
  padding: 0 20px;
  color: white;
  background: var(--deep-green);
  border: 1px solid var(--gold);
  border-radius: 8px;
  cursor: pointer;
}

.chat-form button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

@media (max-width: 650px) {
  .chat-form {
    flex-direction: column;
  }

  .chat-form input {
    width: 100%;
  }

  .chat-form button {
    min-height: 42px;
  }

  .message {
    max-width: 90%;
  }
}
</style>
