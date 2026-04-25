<!--
 * @Descripttion: 
 * @version: 
 * @Date: 2021-04-20 11:06:21
 * @LastEditors: huzhushan@126.com
 * @LastEditTime: 2022-09-24 18:18:43
 * @Author: huzhushan@126.com
 * @HomePage: https://huzhushan.gitee.io/vue3-element-admin
 * @Github: https://github.com/huzhushan/vue3-element-admin
 * @Donate: https://huzhushan.gitee.io/vue3-element-admin/donate/
-->
<template>
  <div class="home-container">
    <el-card class="welcome-card">
      <template #header>
        <div class="card-header">
          <span>欢迎回来，{{ userinfo.name || 'admin' }}</span>
        </div>
      </template>
      <div class="welcome-content">
        <p>这是您的工作台，您可以在这里管理您的项目和任务。</p>
        <div class="stats-grid">
          <el-card class="stat-card">
            <div class="stat-icon blue">
              <i class="el-icon-s-marketing"></i>
            </div>
            <div class="stat-content">
              <div class="stat-number">128</div>
              <div class="stat-label">项目数量</div>
            </div>
          </el-card>
          <el-card class="stat-card">
            <div class="stat-icon green">
              <i class="el-icon-data-line"></i>
            </div>
            <div class="stat-content">
              <div class="stat-number">99.9%</div>
              <div class="stat-label">系统可用性</div>
            </div>
          </el-card>
          <el-card class="stat-card">
            <div class="stat-icon orange">
              <i class="el-icon-chat-dot-round"></i>
            </div>
            <div class="stat-content">
              <div class="stat-number">24</div>
              <div class="stat-label">未读消息</div>
            </div>
          </el-card>
          <el-card class="stat-card">
            <div class="stat-icon purple">
              <i class="el-icon-s-flag"></i>
            </div>
            <div class="stat-content">
              <div class="stat-number">8</div>
              <div class="stat-label">待办任务</div>
            </div>
          </el-card>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import { useUserinfo } from '@/components/Avatar/hooks/useUserinfo'

export default defineComponent({
  setup() {
    const { userinfo } = useUserinfo()

    return {
      userinfo,
    }
  },
})
</script>

<style lang="scss" scoped>
.home-container {
  padding: 0;
}

.welcome-card {
  margin-bottom: 24px;
}

.card-header {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.welcome-content {
  padding: 20px 0;
  p {
    font-size: 16px;
    color: #606266;
    margin-bottom: 30px;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  padding: 20px;
  border-radius: 8px;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 24px;
  &.blue {
    background-color: #ecf5ff;
    color: #409eff;
  }
  &.green {
    background-color: #f0f9eb;
    color: #67c23a;
  }
  &.orange {
    background-color: #fdf6ec;
    color: #e6a23c;
  }
  &.purple {
    background-color: #faf5ff;
    color: #909399;
  }
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}
</style>
