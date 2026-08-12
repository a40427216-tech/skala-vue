<script setup>
// 부모 컴포넌트에서 받을 데이터의 규칙을 정의한다.
// 부모가 값을 넘겨주면 자식에서는 읽어서 사용할 수 있다.
defineProps({
  parentData: {
    type: String,
    required: true,
  },

  studentName: {
    type: String,
    default: '이름 없음',
  },
})

// 자식이 부모에게 보낼 이벤트 이름을 등록한다.
// 이벤트 이름은 HTML에서 사용하기 편하도록 kebab-case로 작성했다.
const emit = defineEmits(['update-request'])

// 버튼을 클릭했을 때 부모에게 새로운 데이터를 전달한다.
const sendUpdate = () => {
  const newMessage = '자식 컴포넌트에서 보낸 새로운 메시지'

  // 첫 번째 값: 이벤트 이름
  // 두 번째 값: 부모에게 전달할 데이터(payload)
  emit('update-request', newMessage)
}
</script>

<template>
  <div class="child-box">
    <h3>자식 컴포넌트</h3>

    <!-- Props로 받은 값은 화면에서는 일반 변수처럼 사용한다. -->
    <p>
      부모에게 받은 메시지:
      <strong>{{ parentData }}</strong>
    </p>

    <p>
      실습자:
      <strong>{{ studentName }}</strong>
    </p>

    <!-- 클릭하면 부모에게 update-request 이벤트를 전달한다. -->
    <button @click="sendUpdate">부모에게 메시지 변경 요청</button>
  </div>
</template>

<style scoped>
.child-box {
  margin-top: 15px;
  padding: 15px;
  border: 1px solid #aaa;
  border-radius: 6px;
}
</style>
