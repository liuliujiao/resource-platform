// 模拟资源数据：相当于 C 语言里的“结构体数组”
// 每条数据都有 id、title、category、summary、content 五个字段
const resources = [
  {
    id: 1,
    title: "html 基础标签入门",
    category: "前端",
    summary: "介绍常用 HTML 标签和页面基本结构。",
    content: "HTML 负责网页的结构，例如标题、段落、输入框和列表。"
  },
  {
    id: 2,
    title: "CSS Flex 布局笔记",
    category: "前端",
    summary: "用 Flex 实现横向排列和居中布局。",
    content: "Flex 布局适合做导航栏、卡片列表和左右分栏。"
  },
  {
    id: 3,
    title: "JavaScript 数组 filter 方法",
    category: "前端",
    summary: "使用 filter 按条件筛选数组元素。",
    content: "filter 会返回一个新数组，不修改原数组。"
  },
  {
    id: 4,
    title: "JavaScript 数组 slice 方法",
    category: "前端",
    summary: "使用 slice 截取数组的一部分，适合做分页。",
    content: "slice(start, end) 取左闭右开区间。"
  },
  {
    id: 5,
    title: "DOM 查询元素",
    category: "前端",
    summary: "使用 querySelector 找到页面元素。",
    content: "document.querySelector('#list') 可以找到 id 为 list 的元素。"
  },
  {
    id: 6,
    title: "事件监听 addEventListener",
    category: "前端",
    summary: "给按钮绑定点击事件，给输入框绑定输入事件。",
    content: "addEventListener 第一个参数是事件名，第二个参数是处理函数。"
  },
  {
    id: 7,
    title: "Java 基础语法复习",
    category: "后端",
    summary: "变量、数据类型、条件判断和循环。",
    content: "Java 是静态类型语言，变量声明时需要指定类型。"
  },
  {
    id: 8,
    title: "Java 面向对象入门",
    category: "后端",
    summary: "类、对象、封装、继承和多态。",
    content: "类可以理解为自定义数据类型，对象是类的实例。"
  },
  {
    id: 9,
    title: "Java 集合 ArrayList",
    category: "后端",
    summary: "使用 ArrayList 保存和操作一组对象。",
    content: "ArrayList 可以动态扩容，适合频繁增删查改。"
  },
  {
    id: 10,
    title: "Java 异常处理",
    category: "后端",
    summary: "try-catch 捕获异常，避免程序直接崩溃。",
    content: "异常处理让程序在出错时还能给出友好提示。"
  },
  {
    id: 11,
    title: "MySQL 基础查询",
    category: "数据库",
    summary: "SELECT、WHERE、ORDER BY 等基础 SQL。",
    content: "查询语句用于从表中取出符合条件的数据。"
  },
  {
    id: 12,
    title: "MySQL 索引入门",
    category: "数据库",
    summary: "索引可以加快查询速度，但会增加写入成本。",
    content: "常见索引有主键索引、普通索引和联合索引。"
  },
  {
    id: 13,
    title: "MySQL 事务基础",
    category: "数据库",
    summary: "事务保证一组操作要么全部成功，要么全部失败。",
    content: "事务常见特性包括原子性、一致性、隔离性和持久性。"
  },
  {
    id: 14,
    title: "Git 基础命令",
    category: "工具",
    summary: "init、add、commit、push 的简单使用。",
    content: "Git 用于记录代码版本，并同步到远程仓库。"
  },
  {
    id: 15,
    title: "GitHub 公开仓库提交",
    category: "工具",
    summary: "创建 Public 仓库并上传项目文件。",
    content: "提交前要检查是否包含真实姓名、学号、密钥等敏感信息。"
  },
  {
    id: 16,
    title: "VS Code 常用快捷键",
    category: "工具",
    summary: "快速打开文件、格式化代码和查找内容。",
    content: "Ctrl + P 快速打开文件，Ctrl + F 在当前文件查找。"
  },
  {
    id: 17,
    title: "浏览器开发者工具",
    category: "工具",
    summary: "用 F12 查看 Console 报错和页面元素。",
    content: "Console 有红色报错时，先看报错文件和行号。"
  },
  {
    id: 18,
    title: "二分查找入门",
    category: "算法",
    summary: "在有序数组中快速查找目标值。",
    content: "每次比较中间元素，把查找范围缩小一半。"
  },
  {
    id: 19,
    title: "冒泡排序复习",
    category: "算法",
    summary: "通过相邻元素交换把数组排成有序。",
    content: "冒泡排序时间复杂度是 O(n²)，适合理解排序思想。"
  },
  {
    id: 20,
    title: "递归基础",
    category: "算法",
    summary: "函数自己调用自己，需要明确终止条件。",
    content: "递归要有基准情形，否则会无限调用。"
  },
  {
    id: 21,
    title: "HTTP 请求基础",
    category: "网络",
    summary: "请求方法、状态码和请求头的基本概念。",
    content: "GET 用于获取资源，POST 常用于提交数据。"
  },
  {
    id: 22,
    title: "JSON 数据格式",
    category: "网络",
    summary: "JSON 是一种常见的数据交换格式。",
    content: "JSON 由对象、数组、字符串、数字、布尔值和 null 组成。"
  },
  {
    id: 23,
    title: "前端页面结构设计",
    category: "前端",
    summary: "把页面拆成顶部、侧边栏、主内容区和分页区。",
    content: "先搭骨架，再填样式和交互逻辑。"
  },
  {
    id: 24,
    title: "静态原型开发流程",
    category: "工具",
    summary: "先做静态列表，再加搜索、分页和详情。",
    content: "每次只加一个功能，运行通过后再继续。"
  }
];