
    const savedName = localStorage.getItem("imathsStudent");
    if (savedName) document.getElementById("student-display").innerText = savedName;

    let studyTasks = [
        { 
            topic: "Complete 2022 & 2023 O/L Part I Questions", 
            due: "Wednesday", 
            status: "Completed" 
        },
        
        { 
            topic: "Revise Quadratic Equations & Logarithms Tute", 
            due: "Saturday", 
            status: "Pending" 
        }
    ];

    function renderTasks() {
        const list = document.getElementById("task-list");
        list.innerHTML = "";
        studyTasks.forEach((t, index) => {
            list.innerHTML += `
                <div class="list-row">
                    <div>
                        <span class="badge">${t.status}</span>
                        <h4 style="margin-top: 5px;">${t.topic}</h4>
                        <p>Target Day: ${t.due}</p>
                    </div>
                    <div>
                        <button class="btn-edit" onclick="editTask(${index})">Edit</button>
                        <button class="btn-delete" onclick="deleteTask(${index})">Delete</button>
                    </div>
                </div>
            `;
        });
    }

    document.getElementById("task-form").addEventListener("submit", function(e) {
        e.preventDefault();
        const topic = document.getElementById("task-topic").value;
        const due = document.getElementById("task-due").value;
        const status = document.getElementById("task-status").value;
        const idx = document.getElementById("task-edit-index").value;

        if (idx === "-1") studyTasks.push({ topic, due, status });
        else studyTasks[idx] = { topic, due, status };

        this.reset();
        document.getElementById("task-edit-index").value = "-1";
        document.getElementById("task-btn").innerText = "Add Task";
        renderTasks();
    });

    function editTask(index) {
        document.getElementById("task-topic").value = studyTasks[index].topic;
        document.getElementById("task-due").value = studyTasks[index].due;
        document.getElementById("task-status").value = studyTasks[index].status;
        document.getElementById("task-edit-index").value = index;
        document.getElementById("task-btn").innerText = "Update Task";
    }

    function deleteTask(index) {
        studyTasks.splice(index, 1);
        renderTasks();
    }

    renderTasks();
