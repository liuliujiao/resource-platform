// 找到页面中 id 为 list 的列表容器
// 相当于 C 语言里先拿到要操作的那块内存地址
const listElement = document.querySelector("#list");

// 渲染资源列表的函数
// 目前只负责把 resources 数组中的标题和摘要显示到页面上
function renderList() {
  // 如果页面里没有 #list，就直接返回，避免报错
  if (!listElement) {
    return;
  }

  // 用字符串拼接生成列表的 HTML 内容
  let html = "";

  // 遍历 resources 数组，相当于 C 语言里的 for 循环
  for (let i = 0; i < resources.length; i++) {
    const item = resources[i];

    // 使用模板字符串把标题和摘要放进 li 标签
    html += `
      <li class="resource-item">
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </li>
    `;
  }

  // 把生成的 HTML 放进列表容器
  listElement.innerHTML = html;
}

// 页面加载后执行一次渲染
renderList();