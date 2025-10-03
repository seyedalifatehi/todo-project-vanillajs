const taskInput = document.getElementById('taskInput');
const addBtn    = document.getElementById('addBtn');
const taskList  = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

// ذخیره در localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.querySelector(".text").textContent,
      done: li.classList.contains('done')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// افزودن وظیفه
function addTask(text, done = false) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = text;
  span.classList.add("text");

  const delBtn = document.createElement('button');
  delBtn.textContent = "حذف";
  delBtn.classList.add("delete-btn");

  li.appendChild(span);
  li.appendChild(delBtn);

  if (done) li.classList.add("done");

  // علامت‌گذاری
  span.addEventListener('click', () => {
    li.classList.toggle("done");
    saveTasks();
    applyFilters();
  });

  // حذف
  delBtn.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  // ویرایش
  span.addEventListener("dblclick", () => {
    const newText = prompt("متن جدید را وارد کنید:", span.textContent);
    if (newText && newText.trim() !== "") {
      span.textContent = newText.trim();
      saveTasks();
    }
  });

  taskList.appendChild(li);
  saveTasks();
}

// افزودن با دکمه
addBtn.addEventListener('click', () => {
  if (taskInput.value.trim()) {
    addTask(taskInput.value.trim());
    taskInput.value = '';
  }
});

// افزودن با Enter
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && taskInput.value.trim()) {
    addTask(taskInput.value.trim());
    taskInput.value = '';
  }
});

// فیلتر
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    applyFilters();
  });
});

// جستجو
searchInput.addEventListener("input", applyFilters);

// اعمال فیلتر + جستجو
function applyFilters() {
  const filter = document.querySelector(".filter-btn.active").dataset.filter;
  const searchText = searchInput.value.toLowerCase();

  document.querySelectorAll("#taskList li").forEach(li => {
    const text = li.querySelector(".text").textContent.toLowerCase();
    let visible = true;

    // فیلتر وضعیت
    if (filter === "done" && !li.classList.contains("done")) visible = false;
    if (filter === "not-done" && li.classList.contains("done")) visible = false;

    // فیلتر جستجو
    if (!text.includes(searchText)) visible = false;

    li.style.display = visible ? "flex" : "none";
  });
}

// بارگذاری اولیه
const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
saved.forEach(t => addTask(t.text, t.done));
