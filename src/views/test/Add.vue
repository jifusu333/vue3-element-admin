<!--
 * @Descripttion: 
 * @version: 
 * @Date: 2021-04-20 11:06:21
 * @LastEditors: huzhushan@126.com
 * @LastEditTime: 2022-09-24 18:16:03
 * @Author: huzhushan@126.com
 * @HomePage: https://huzhushan.gitee.io/vue3-element-admin
 * @Github: https://github.com/huzhushan/vue3-element-admin
 * @Donate: https://huzhushan.gitee.io/vue3-element-admin/donate/
-->
<template>
  <div class="add-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>添加列表</span>
        </div>
      </template>
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="姓名" prop="nickName">
          <el-input v-model="form.nickName" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="userEmail">
          <el-input v-model="form.userEmail" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio label="1">已发布</el-radio>
            <el-radio label="0">未发布</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
          <el-button @click="goBack">返回</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { defineComponent, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

export default defineComponent({
  setup() {
    const router = useRouter()
    const formRef = ref(null)

    const form = reactive({
      nickName: '',
      userEmail: '',
      status: 1,
    })

    const rules = reactive({
      nickName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
      userEmail: [
        { required: true, message: '请输入邮箱', trigger: 'blur' },
        { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
      ],
    })

    const submitForm = () => {
      formRef.value.validate(valid => {
        if (valid) {
          // 模拟提交操作
          setTimeout(() => {
            ElMessage.success('添加成功')
            router.push('/test')
          }, 500)
        } else {
          return false
        }
      })
    }

    const resetForm = () => {
      formRef.value.resetFields()
    }

    const goBack = () => {
      router.push('/test')
    }

    return {
      form,
      rules,
      formRef,
      submitForm,
      resetForm,
      goBack,
    }
  },
})
</script>

<style scoped>
.add-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
