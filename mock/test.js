/*
 * @Descripttion:
 * @version:
 * @Date: 2021-04-20 11:06:21
 * @LastEditors: huzhushan@126.com
 * @LastEditTime: 2022-09-25 12:27:50
 * @Author: huzhushan@126.com
 * @HomePage: https://huzhushan.gitee.io/vue3-element-admin
 * @Github: https://github.com/huzhushan/vue3-element-admin
 * @Donate: https://huzhushan.gitee.io/vue3-element-admin/donate/
 */
export default [
  {
    url: '/api/get', // 请求地址
    method: 'get', // 请求方法
    response: ({ query }) => {
      // 响应内容
      return {
        code: 0,
        data: {
          name: 'hello world',
        },
      }
    },
  },
  {
    url: '/api/post',
    method: 'post',
    timeout: 2000,
    response: {
      code: 0,
      data: {
        name: 'hello world',
      },
    },
  },
  {
    url: '/api/500',
    method: 'get',
    statusCode: 500,
    response: {
      code: 500,
      message: '内部错误',
      data: null,
    },
  },
  // 请求用户列表
  {
    url: '/api/test/users',
    method: 'post',
    timeout: 1000,
    response: (req) => {
      // 响应内容
      const { nickName, userEmail, status } = req.body
      
      // 生成模拟数据
      let list = []
      for (let i = 1; i <= 50; i++) {
        list.push({
          id: i,
          nickName: `测试用户${i}`,
          userEmail: `test${i}@example.com`,
          status: i % 2,
        })
      }
      
      // 过滤数据
      if (nickName) {
        list = list.filter(item => item.nickName.includes(nickName))
      }
      if (userEmail) {
        list = list.filter(item => item.userEmail.includes(userEmail))
      }
      if (req.body.keyword) {
        const keyword = req.body.keyword
        list = list.filter(item => 
          item.nickName.includes(keyword) || item.userEmail.includes(keyword)
        )
      }
      if (status !== undefined) {
        list = list.filter(item => item.status === parseInt(status))
      }
      
      // 分页
      const page = req.body.page || 1
      const pageSize = req.body.pageSize || 10
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const paginatedList = list.slice(start, end)
      
      return {
        code: 200,
        message: '获取成功',
        data: {
          list: paginatedList,
          total: list.length,
        },
      }
    },
  },
]
