// App Todo dòng lệnh theo HOP_DONG.md và HOP_DONG_V2.md.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function validateDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) fail('Ngày phải có dạng YYYY-MM-DD.');
  const date = new Date(value + 'T00:00:00Z');
  // JavaScript có thể tự chuyển ngày 30/02 sang tháng 3.
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    fail('Ngày không tồn tại.');
  }
}

function add(args) {
  const flag = args.indexOf('--han');
  let due;
  if (flag !== -1) {
    due = args[flag + 1];
    if (!due) fail('Thiếu ngày sau --han.');
    if (flag !== args.length - 2) fail('--han và ngày phải nằm cuối lệnh.');
    validateDate(due);
  }
  const title = (flag === -1 ? args : args.slice(0, flag)).join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  const suffix = due ? ` (hạn ${due})` : '';
  console.log(`Đã thêm #${task.id}: ${task.title}${suffix}`);
}

function formatTask(task, overdue = false) {
  const note = overdue ? ', quá hạn' : '';
  const suffix = task.due ? ` (hạn ${task.due}${note})` : '';
  return `#${task.id} [${task.done ? 'x' : ' '}] ${task.title}${suffix}`;
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    console.log(formatTask(t));
  }
}

function today() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function due([day = today()]) {
  validateDate(day);
  const tasks = load().tasks
    .filter(t => !t.done && t.due && t.due <= day)
    .sort((a, b) => a.due.localeCompare(b.due) || a.id - b.id);

  if (tasks.length === 0) {
    console.log('Không có việc đến hạn.');
    return;
  }
  for (const task of tasks) {
    console.log(formatTask(task, task.due < day));
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, due };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số>');
}
commands[command](args);
