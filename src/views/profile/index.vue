<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <span>{{ $t('menu.profile') }}</span>
        </div>
      </template>
      <div class="profile-content">
        <div class="avatar-section">
          <el-avatar :size="100" :src="userinfo.avatar" class="avatar">
            {{ userinfo.name.charAt(0).toUpperCase() }}
          </el-avatar>
          <el-button
            type="primary"
            size="small"
            @click="handleAvatarUpload"
            class="avatar-upload-btn"
          >
            {{ $t('profile.changeAvatar') }}
          </el-button>
          <input
            type="file"
            ref="fileInput"
            style="display: none"
            accept="image/*"
            @change="handleFileChange"
          />
        </div>
        <div class="user-info">
          <el-form :model="userinfo" label-width="80px">
            <el-form-item label="{{ $t('profile.username') }}">
              <el-input v-model="userinfo.name" disabled />
            </el-form-item>
            <el-form-item label="{{ $t('profile.email') }}">
              <el-input v-model="userinfo.email" disabled />
            </el-form-item>
            <el-form-item label="{{ $t('profile.role') }}">
              <el-input v-model="userinfo.role" disabled />
            </el-form-item>
            <el-form-item label="{{ $t('profile.createdAt') }}">
              <el-input v-model="userinfo.createdAt" disabled />
            </el-form-item>
          </el-form>
        </div>
        <div class="action-section">
          <el-button type="primary" @click="handleChangePassword">
            {{ $t('profile.changePassword') }}
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- 修改密码对话框 -->
    <el-dialog
      v-model="passwordDialogVisible"
      :title="$t('profile.changePassword')"
      width="400px"
    >
      <el-form
        :model="passwordForm"
        :rules="passwordRules"
        ref="passwordFormRef"
      >
        <el-form-item :label="$t('profile.oldPassword')" prop="oldPassword">
          <el-input v-model="passwordForm.oldPassword" type="password" />
        </el-form-item>
        <el-form-item :label="$t('profile.newPassword')" prop="newPassword">
          <el-input v-model="passwordForm.newPassword" type="password" />
        </el-form-item>
        <el-form-item
          :label="$t('profile.confirmPassword')"
          prop="confirmPassword"
        >
          <el-input v-model="passwordForm.confirmPassword" type="password" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="passwordDialogVisible = false">
            {{ $t('profile.cancel') }}
          </el-button>
          <el-button type="primary" @click="submitPasswordForm">
            {{ $t('profile.confirm') }}
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { defineComponent, ref, reactive } from 'vue'
import { useUserinfo } from '@/components/Avatar/hooks/useUserinfo'
import { ElMessage } from 'element-plus'

export default defineComponent({
  setup() {
    const { userinfo } = useUserinfo()
    const passwordDialogVisible = ref(false)
    const fileInput = ref(null)
    const passwordFormRef = ref(null)

    const passwordForm = reactive({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    })

    const passwordRules = {
      oldPassword: [
        { required: true, message: '请输入原密码', trigger: 'blur' },
      ],
      newPassword: [
        { required: true, message: '请输入新密码', trigger: 'blur' },
        { min: 6, message: '密码长度不能少于6位', trigger: 'blur' },
      ],
      confirmPassword: [
        { required: true, message: '请确认新密码', trigger: 'blur' },
        {
          validator: (rule, value, callback) => {
            if (value !== passwordForm.newPassword) {
              callback(new Error('两次输入密码不一致'))
            } else {
              callback()
            }
          },
          trigger: 'blur',
        },
      ],
    }

    const handleAvatarUpload = () => {
      fileInput.value.click()
    }

    const handleFileChange = e => {
      const file = e.target.files[0]
      if (file) {
        // 这里可以添加文件上传逻辑
        // 模拟上传成功，更新头像
        const reader = new FileReader()
        reader.onload = e => {
          userinfo.avatar = e.target.result
        }
        reader.readAsDataURL(file)
      }
    }

    const handleChangePassword = () => {
      passwordDialogVisible.value = true
    }

    const submitPasswordForm = () => {
      passwordFormRef.value.validate(valid => {
        if (valid) {
          // 这里可以添加修改密码的API调用
          console.log('修改密码:', passwordForm)
          // 模拟修改成功
          ElMessage.success('密码修改成功')
          passwordDialogVisible.value = false
          // 重置表单
          passwordForm.oldPassword = ''
          passwordForm.newPassword = ''
          passwordForm.confirmPassword = ''
        } else {
          return false
        }
      })
    }

    return {
      userinfo,
      passwordDialogVisible,
      passwordForm,
      passwordRules,
      passwordFormRef,
      fileInput,
      handleAvatarUpload,
      handleFileChange,
      handleChangePassword,
      submitPasswordForm,
    }
  },
})
</script>

<style lang="scss" scoped>
.profile-container {
  padding: 20px;
}

.profile-card {
  max-width: 800px;
  margin: 0 auto;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.avatar-section {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  .avatar {
    border: 2px solid #409eff;
  }
  .avatar-upload-btn {
    margin-top: 10px;
  }
}

.user-info {
  width: 100%;
}

.action-section {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
