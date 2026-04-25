<!--
 *                        _oo0oo_
 *                       o8888888o
 *                       88" . "88
 *                       (| -_- |)
 *                       0\  =  /0
 *                     ___/`---'\___
 *                   .' \\|     |// '.
 *                  / \\|||  :  |||// \
 *                 / _||||| -:- |||||- \
 *                |   | \\\  - /// |   |
 *                | \_|  ''\---/''  |_/ |
 *                \  .-\__  '-'  ___/-. /
 *              ___'. .'  /--.--\  `. .'___
 *           ."" '<  `.___\_<|>_/___.' >' "".
 *          | | :  `- \`.;`\ _ /`;.`/ - ` : | |
 *          \  \ `_.   \_ __\ /__ _/   .-` /  /
 *      =====`-.____`.___ \_____/___.-`___.-'=====
 *                        `=---='
 * 
 * 
 *      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
 * 
 *            佛祖保佑       永不宕机     永无BUG
 * 
 * @Descripttion: 
 * @version: 
 * @Date: 2021-04-28 16:50:05
 * @LastEditors: huzhushan@126.com
 * @LastEditTime: 2021-09-18 17:51:25
 * @Author: huzhushan@126.com
 * @HomePage: https://huzhushan.gitee.io/vue3-element-admin
 * @Github: https://github.com/huzhushan/vue3-element-admin
 * @Donate: https://huzhushan.gitee.io/vue3-element-admin/donate/
 -->

<template>
  <div class="edit-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>编辑列表</span>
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
import { defineComponent, reactive, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

export default defineComponent({
  setup() {
    const router = useRouter()
    const route = useRoute()
    const formRef = ref(null)
    const id = route.params.id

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

    // 模拟获取数据
    const fetchData = () => {
      // 模拟API请求
      setTimeout(() => {
        form.nickName = `测试用户${id}`
        form.userEmail = `test${id}@example.com`
        form.status = 1
      }, 300)
    }

    const submitForm = () => {
      formRef.value.validate(valid => {
        if (valid) {
          // 模拟提交操作
          setTimeout(() => {
            ElMessage.success('编辑成功')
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

    onMounted(() => {
      fetchData()
    })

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
.edit-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
