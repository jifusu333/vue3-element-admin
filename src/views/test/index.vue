<template>
  <pro-table
    ref="table"
    :title="$t('test/list.title')"
    :request="getList"
    :columns="columns"
    :search="searchConfig"
    @selectionChange="handleSelectionChange"
  >
    <!-- 工具栏 -->
    <template #toolbar>
      <el-button type="primary" icon="Delete" @click="batchDelete">
        {{ $t('test/list.batchDelete') }}
      </el-button>
      <el-button type="primary" icon="Plus" @click="$router.push('/test/add')">
        {{ $t('test/list.add') }}
      </el-button>
      <el-button type="primary" icon="Refresh" @click="refresh">
        {{ $t('test/list.refresh') }}
      </el-button>
    </template>
    <template #status="{row}">
      <el-tag :type="row.status === 1 ? 'success' : 'error'">
        {{ row.status === 1 ? $t('public.enabled') : $t('public.disabled') }}
      </el-tag>
    </template>
    <template #operate="scope">
      <el-button
        size="small"
        type="primary"
        @click="$router.push(`/test/edit/${scope.row.id}`)"
      >
        {{ $t('public.edit') }}
      </el-button>
      <el-button
        v-if="scope.row.status === 0"
        size="small"
        type="success"
        @click="handlePublish(scope.row.id)"
      >
        发布
      </el-button>
      <el-button
        size="small"
        :type="isFavorited(scope.row.id) ? 'warning' : 'info'"
        @click="handleFavorite(scope.row)"
      >
        {{ isFavorited(scope.row.id) ? '取消收藏' : '收藏' }}
      </el-button>
      <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">
        {{ $t('public.delete') }}
      </el-button>
    </template>
  </pro-table>

  <!-- 我的收藏模块 -->
  <el-card v-if="favorites.length > 0" class="favorites-card">
    <template #header>
      <div class="card-header">
        <span>我的收藏</span>
        <el-button size="small" type="danger" @click="clearFavorites">
          清空收藏
        </el-button>
      </div>
    </template>
    <el-table :data="favorites" style="width: 100%">
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="nickName" label="姓名" width="180" />
      <el-table-column prop="userEmail" label="邮箱" min-width="200" />
      <el-table-column label="状态" width="180">
        <template #default="{row}">
          <el-tag :type="row.status === 1 ? 'success' : 'error'">
            {{
              row.status === 1 ? $t('public.enabled') : $t('public.disabled')
            }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" align="center">
        <template #default="{row}">
          <el-button
            size="small"
            type="primary"
            @click="$router.push(`/test/edit/${row.id}`)"
          >
            {{ $t('public.edit') }}
          </el-button>
          <el-button size="small" type="danger" @click="handleDelete(row.id)">
            {{ $t('public.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script>
import { defineComponent, reactive, ref, toRefs } from 'vue'
import { getUsers } from '@/api/test'
import { ElMessage, ElMessageBox } from 'element-plus'

export default defineComponent({
  name: 'testList',
  setup() {
    const table = ref(null)

    const state = reactive({
      columns: [
        { type: 'selection', width: 56 },
        { label: 'test/list.index', type: 'index', width: 80 },
        {
          label: 'test/list.name',
          prop: 'nickName',
          sortable: true,
          width: 180,
        },
        { label: 'test/list.email', prop: 'userEmail', minWidth: 200 },
        { label: 'public.status', tdSlot: 'status', width: 180 },
        {
          label: 'public.operate',
          width: 180,
          align: 'center',
          tdSlot: 'operate',
        },
      ],
      searchConfig: {
        labelWidth: '90px',
        inputWidth: '400px',
        fields: [
          {
            type: 'text',
            label: 'test/list.name',
            name: 'nickName',
            placeholder: '请输入姓名搜索',
          },
          {
            type: 'text',
            label: 'test/list.email',
            name: 'userEmail',
            placeholder: '请输入邮箱搜索',
          },
          {
            label: 'public.status',
            name: 'status',
            type: 'select',
            defaultValue: 1,
            options: [
              {
                name: 'test/list.publish',
                value: 1,
              },
              {
                name: 'test/list.nopublish',
                value: 0,
              },
            ],
          },
          {
            label: 'test/list.gender',
            name: 'sex',
            type: 'radio',
            options: [
              {
                name: 'public.male',
                value: 1,
              },
              {
                name: 'public.female',
                value: 0,
              },
            ],
          },
          {
            label: 'test/list.city',
            name: 'city',
            type: 'radio-button',
            options: [
              {
                name: 'test/list.bj',
                value: 'bj',
              },
              {
                name: 'test/list.sh',
                value: 'sh',
              },
              {
                name: 'test/list.gz',
                value: 'gz',
              },
              {
                name: 'test/list.sz',
                value: 'sz',
              },
            ],
          },
          {
            label: 'test/list.hobby',
            name: 'hobby',
            type: 'checkbox',
            defaultValue: ['eat'],
            options: [
              {
                name: 'test/list.eat',
                value: 'eat',
              },
              {
                name: 'test/list.sleep',
                value: 'sleep',
              },
              {
                name: 'test/list.bit',
                value: 'bit',
              },
            ],
          },
          {
            label: 'test/list.fruit',
            name: 'fruit',
            type: 'checkbox-button',
            options: [
              {
                name: 'test/list.apple',
                value: 'apple',
              },
              {
                name: 'test/list.banana',
                value: 'banana',
              },
              {
                name: 'test/list.orange',
                value: 'orange',
              },
              {
                name: 'test/list.grape',
                value: 'grape',
              },
            ],
            transform: val => val.join(','),
          },
          {
            label: 'test/list.date',
            name: 'date',
            type: 'date',
          },
          {
            label: 'test/list.time',
            name: 'datetime',
            type: 'datetime',
            defaultValue: '2020-10-10 8:00:00',
          },
          {
            label: 'test/list.daterange',
            name: 'daterange',
            type: 'daterange',
            trueNames: ['startDate', 'endDate'],
            style: { width: '400px' },
          },
          {
            label: 'test/list.timerange',
            name: 'datetimerange',
            type: 'datetimerange',
            trueNames: ['startTime', 'endTime'],
            style: { width: '400px' },
            defaultValue: ['2020-10-10 9:00:00', '2020-10-11 18:30:00'],
          },
          {
            label: 'test/list.num',
            name: 'num',
            type: 'number',
            min: 0,
            max: 10,
          },
          {
            type: 'text',
            label: '搜索',
            name: 'keyword',
            placeholder: '请输入姓名或邮箱搜索',
          },
        ],
      },
      selectedItems: [],
      favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
      batchDelete() {
        if (state.selectedItems.length === 0) {
          ElMessage.warning('请选择要删除的项')
          return
        }
        const ids = state.selectedItems.map(item => item.id)
        ElMessageBox.confirm('确定要删除选中的项吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            setTimeout(() => {
              ElMessage.success('删除成功')
              // 模拟删除后刷新表格
              if (table.value) {
                table.value.refresh()
              }
            }, 500)
          })
          .catch(() => {})
      },
      handleDelete(id) {
        ElMessageBox.confirm('确定要删除该项吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            setTimeout(() => {
              ElMessage.success('删除成功')
              // 模拟删除后刷新表格
              if (table.value) {
                table.value.refresh()
              }
            }, 500)
          })
          .catch(() => {})
      },
      handlePublish(id) {
        ElMessageBox.confirm('确定要发布该项吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            setTimeout(() => {
              ElMessage.success('发布成功')
              table.value.refresh()
            }, 500)
          })
          .catch(() => {})
      },
      isFavorited(id) {
        return state.favorites.some(item => item.id === id)
      },
      handleFavorite(row) {
        const index = state.favorites.findIndex(item => item.id === row.id)
        if (index > -1) {
          state.favorites.splice(index, 1)
          ElMessage.success('取消收藏成功')
        } else {
          state.favorites.push(row)
          ElMessage.success('收藏成功')
        }
        localStorage.setItem('favorites', JSON.stringify(state.favorites))
      },
      clearFavorites() {
        ElMessageBox.confirm('确定要清空所有收藏吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            state.favorites = []
            localStorage.removeItem('favorites')
            ElMessage.success('清空收藏成功')
          })
          .catch(() => {})
      },
      handleSelectionChange(arr) {
        state.selectedItems = arr
      },
      async getList(params) {
        console.log(params)
        const { data } = await getUsers(params)
        return {
          data: data.list,
          total: +data.total,
        }
      },
    })

    const refresh = () => {
      table.value.refresh()
    }

    return { ...toRefs(state), refresh, table }
  },
})
</script>

<style scoped>
.favorites-card {
  margin-top: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
