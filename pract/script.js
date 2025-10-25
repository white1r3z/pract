const form = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const title = document.getElementById('taskTitle').value.trim();
  const desc = document.getElementById('taskDesc').value.trim();

  if (title === "") {
    alert("Введите название задачи!");
    return;
  }

  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';

  const taskTitle = document.createElement('h3');
  taskTitle.textContent = title;

  const taskDesc = document.createElement('p');
  taskDesc.textContent = desc;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';

  deleteBtn.addEventListener('click', function() {
    taskDiv.remove();
  });

  taskDiv.appendChild(taskTitle);
  if (desc) taskDiv.appendChild(taskDesc);
  taskDiv.appendChild(deleteBtn);

  taskList.appendChild(taskDiv);

  form.reset();
});
