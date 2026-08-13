<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 회원가입 폼
const userForm = ref({
  email: '',
  agree: false,
})

const handleRegister = () => {
  if (!userForm.value.email.includes('@')) {
    ElMessage.error('올바른 이메일 형식이 아닙니다.')
    return
  }

  if (!userForm.value.agree) {
    ElMessage.warning('이용약관에 동의하셔야 합니다.')
    return
  }

  ElMessage.success('가입 신청이 정상적으로 완료되었습니다!')
}

// 상품 설정
const productQuantity = ref(1)
const productRate = ref(4)

const handleProductConfirm = () => {
  ElMessage.success(`수량 ${productQuantity.value}개, 별점 ${productRate.value}점으로 설정했습니다.`)
}

// 파일 관리
const confirmDelete = () => {
  ElMessageBox.confirm('서버에서 해당 파일을 영구히 삭제하시겠습니까?', '최종 경고', {
    confirmButtonText: '네, 삭제합니다',
    cancelButtonText: '취소',
    type: 'warning',
  })
    .then(() => {
      ElMessage.success('파일이 안전하게 삭제되었습니다.')
    })
    .catch(() => {
      ElMessage.info('삭제 작업이 취소되었습니다.')
    })
}

const downloadProgress = ref(0)
const isDownloading = ref(false)

const startDownload = () => {
  if (isDownloading.value) {
    return
  }

  isDownloading.value = true
  downloadProgress.value = 0

  const interval = setInterval(() => {
    downloadProgress.value += 20

    if (downloadProgress.value >= 100) {
      downloadProgress.value = 100
      clearInterval(interval)

      isDownloading.value = false

      ElMessage.success('대용량 데이터 다운로드가 완료되었습니다!')
    }
  }, 400)
}
</script>

<template>
  <div class="element-plus-practice">
    <el-card class="practice-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>1. 회원가입 Form</span>

          <el-tag type="primary"> Form </el-tag>
        </div>
      </template>

      <el-form :model="userForm" label-width="110px">
        <el-form-item label="이메일 주소">
          <el-input v-model="userForm.email" type="email" placeholder="example@email.com" clearable />
        </el-form-item>

        <el-form-item label="이용약관 동의">
          <el-switch v-model="userForm.agree" active-text="동의" inactive-text="미동의" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleRegister"> 회원가입 </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="practice-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>2. 상품 구매 설정</span>

          <el-tag type="success"> Data </el-tag>
        </div>
      </template>

      <div class="product-row">
        <span class="item-label">구매 수량</span>

        <el-input-number v-model="productQuantity" :min="1" :max="10" />
      </div>

      <div class="product-row">
        <span class="item-label">상품 별점</span>

        <el-rate v-model="productRate" show-score score-template="{value}점" />
      </div>

      <el-alert :title="`현재 선택: ${productQuantity}개 / 별점 ${productRate}점`" type="info" :closable="false" show-icon />

      <el-button class="confirm-button" type="success" @click="handleProductConfirm"> 구매 설정 확인 </el-button>
    </el-card>

    <el-card class="practice-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>3. 파일 관리</span>

          <el-tag type="danger"> Feedback </el-tag>
        </div>
      </template>

      <p class="file-description">파일 삭제 확인창과 다운로드 진행률을 실습합니다.</p>

      <div class="button-group">
        <el-button type="danger" @click="confirmDelete"> 파일 삭제 테스트 </el-button>

        <el-button type="primary" :loading="isDownloading" :disabled="isDownloading" @click="startDownload">
          {{ isDownloading ? '다운로드 진행 중' : '동기화 시작' }}
        </el-button>
      </div>

      <div class="progress-area">
        <el-progress :percentage="downloadProgress" :status="downloadProgress === 100 ? 'success' : undefined" />
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.element-plus-practice {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.practice-card {
  width: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 700;
}

.product-row {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 24px;
}

.item-label {
  width: 90px;
  font-weight: 700;
}

.confirm-button {
  margin-top: 20px;
}

.file-description {
  margin-top: 0;
  color: #606266;
}

.button-group {
  display: flex;
  gap: 10px;
  margin: 20px 0 30px;
}

.progress-area {
  padding: 20px;
  border-radius: 10px;
  background: #f5f7fa;
}

@media (max-width: 600px) {
  .product-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .button-group {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
