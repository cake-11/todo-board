// main.js
// 从 localStorage 读取数据，如果没有则用默认值
let tasks = JSON.parse(localStorage.getItem('todoTasks')) || [
  { id: Date.now() + 1, text: '回顾HTML骨架', done: false },
  { id: Date.now() + 2, text: '写下第一行CSS', done: true },
];

// 获取 DOM 元素
const pendingList = document.getElementById('pendingList');
const doneList = document.getElementById('doneList');
const pendingCount = document.getElementById('pendingCount');
const doneCount = document.getElementById('doneCount');
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const clockEl = document.getElementById('clock');

// 渲染函数
function render() {
  const pendingTasks = tasks.filter(task => !task.done);
  const doneTasks = tasks.filter(task => task.done);

  pendingCount.textContent = pendingTasks.length;
  doneCount.textContent = doneTasks.length;

  // 生成待办列表 HTML
  pendingList.innerHTML = pendingTasks.map(task => `
    <li>
      <span>${task.text}</span>
      <div>
        <button onclick="window.toggleTask(${task.id})">✅ 完成</button>
        <button onclick="window.deleteTask(${task.id})">🗑️ 删除</button>
      </div>
    </li>
  `).join('');

  // 生成已完成列表 HTML
  doneList.innerHTML = doneTasks.map(task => `
    <li class="done-task">
      <span>${task.text}</span>
      <div>
        <button onclick="window.toggleTask(${task.id})">↩️ 恢复</button>
        <button onclick="window.deleteTask(${task.id})">🗑️ 删除</button>
      </div>
    </li>
  `).join('');
  // 每次渲染时，都将数据保存到 localStorage
  localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

// 操作函数
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return alert('请输入任务内容');
  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = '';
  render();
}

window.toggleTask = (id) => {
  const task = tasks.find(t => t.id === id);
  if (task) { task.done = !task.done; render(); }
};

window.deleteTask = (id) => {
  if (!confirm('确定删除吗？')) return;
  tasks = tasks.filter(t => t.id !== id);
  render();
};

// 绑定事件
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => e.key === 'Enter' && addTask());

// 时钟
function updateClock() {
  clockEl.textContent = new Date().toLocaleTimeString('zh-CN');
}
setInterval(updateClock, 1000);

// 启动
render();
updateClock();