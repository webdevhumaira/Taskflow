$(document).ready(function () {
    // Set current date
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    $('#current-date').text(now.toLocaleDateString('en-US', options));

    // Custom cursor
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });

    // Change cursor on hover interactive elements
    $('button, input, select, .task-item').on('mouseenter', function () {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(2)';
        cursorFollower.style.backgroundColor = 'rgba(247, 37, 133, 0.5)';
    }).on('mouseleave', function () {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
        cursorFollower.style.backgroundColor = 'rgba(67, 97, 238, 0.8)';
    });

    // Sample tasks data
    const sampleTasks = {
        todo: [{
            id: 1,
            title: "Design homepage layout",
            description: "Create wireframes for the new homepage",
            priority: "high",
            date: "2023-10-15"
        },
        {
            id: 2,
            title: "Write project proposal",
            description: "Draft proposal for client meeting",
            priority: "medium",
            date: "2023-10-18"
        },
        {
            id: 3,
            title: "Update documentation",
            description: "Add new API endpoints to docs",
            priority: "low",
            date: "2023-10-20"
        }
        ],
        progress: [{
            id: 4,
            title: "Fix login bug",
            description: "Resolve issue with login on mobile devices",
            priority: "high",
            date: "2023-10-10"
        },
        {
            id: 5,
            title: "Implement search feature",
            description: "Add advanced search functionality",
            priority: "medium",
            date: "2023-10-12"
        }
        ],
        done: [{
            id: 6,
            title: "Setup development environment",
            description: "Configure all tools and dependencies",
            priority: "medium",
            date: "2023-10-05"
        },
        {
            id: 7,
            title: "Create database schema",
            description: "Design and implement database structure",
            priority: "high",
            date: "2023-10-08"
        }
        ]
    };

    // Initialize tasks
    function initializeTasks() {
        renderTasks('todo', sampleTasks.todo);
        renderTasks('progress', sampleTasks.progress);
        renderTasks('done', sampleTasks.done);
        updateTaskCounts();
    }

    // Render tasks to a column
    function renderTasks(columnId, tasks) {
        const columnElement = $(`#${columnId}-tasks`);
        columnElement.empty();

        if (tasks.length === 0) {
            columnElement.html(`
                        <div class="empty-state">
                            <i class="fas fa-clipboard"></i>
                            <h5>No tasks</h5>
                            <p>Add a new task to get started</p>
                        </div>
                    `);
            return;
        }

        tasks.forEach(task => {
            const taskElement = createTaskElement(task, columnId);
            columnElement.append(taskElement);
        });
    }

    // Create task HTML element
    function createTaskElement(task, status) {
        const priorityClass = `priority ${task.priority}`;
        const priorityText = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

        return $(`
                    <div class="task-item ${status}" data-id="${task.id}">
                        <div class="task-title">${task.title}</div>
                        <div class="task-description">${task.description}</div>
                        <div class="task-meta">
                            <div>
                                <span class="${priorityClass}">${priorityText}</span>
                                <span class="ms-2"><i class="far fa-calendar me-1"></i>${task.date}</span>
                            </div>
                            <div class="task-actions">
                                <button class="move-btn" title="Move to next status">
                                    <i class="fas fa-arrow-right"></i>
                                </button>
                                <button class="delete-btn" title="Delete task">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `);
    }

    // Update task counts
    function updateTaskCounts() {
        $('#todo-count').text(sampleTasks.todo.length);
        $('#progress-count').text(sampleTasks.progress.length);
        $('#done-count').text(sampleTasks.done.length);
    }

    // Add new task
    $('#task-form').on('submit', function (e) {
        e.preventDefault();

        const title = $('#task-title').val().trim();
        const description = $('#task-description').val().trim();
        const priority = $('#task-priority').val();
        const status = $('input[name="task-status"]:checked').val();

        if (!title) {
            alert('Please enter a task title');
            return;
        }

        // Create new task object
        const newTask = {
            id: Date.now(), // Simple unique ID
            title: title,
            description: description || 'No description provided',
            priority: priority,
            date: new Date().toISOString().split('T')[0] // Today's date in YYYY-MM-DD
        };

        // Add to the appropriate array
        sampleTasks[status].push(newTask);

        // Render the updated tasks
        renderTasks(status, sampleTasks[status]);
        updateTaskCounts();

        // Reset form
        $('#task-form')[0].reset();
        $('#task-priority').val('medium');
        $('#status-todo').prop('checked', true);

        // Show feedback animation
        $('.btn-primary').addClass('animate-pulse');
        setTimeout(() => {
            $('.btn-primary').removeClass('animate-pulse');
        }, 1500);

        // Animate the new task
        $(`#${status}-tasks .task-item:last`).addClass('animate-slide-in');
    });

    // Handle task actions (move and delete)
    $(document).on('click', '.move-btn', function () {
        const taskElement = $(this).closest('.task-item');
        const taskId = parseInt(taskElement.data('id'));
        const currentStatus = taskElement.hasClass('todo') ? 'todo' :
            taskElement.hasClass('progress') ? 'progress' : 'done';

        // Determine next status
        let nextStatus;
        if (currentStatus === 'todo') nextStatus = 'progress';
        else if (currentStatus === 'progress') nextStatus = 'done';
        else return; // Can't move from done

        // Find and move the task
        const taskIndex = sampleTasks[currentStatus].findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            const task = sampleTasks[currentStatus][taskIndex];
            sampleTasks[currentStatus].splice(taskIndex, 1);
            sampleTasks[nextStatus].push(task);

            // Re-render both columns
            renderTasks(currentStatus, sampleTasks[currentStatus]);
            renderTasks(nextStatus, sampleTasks[nextStatus]);
            updateTaskCounts();

            // Animate the moved task
            $(`#${nextStatus}-tasks .task-item:last`).addClass('animate-slide-in');
        }
    });

    // Handle delete task
    $(document).on('click', '.delete-btn', function () {
        const taskElement = $(this).closest('.task-item');
        const taskId = parseInt(taskElement.data('id'));
        const currentStatus = taskElement.hasClass('todo') ? 'todo' :
            taskElement.hasClass('progress') ? 'progress' : 'done';

        // Find and remove the task
        const taskIndex = sampleTasks[currentStatus].findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            sampleTasks[currentStatus].splice(taskIndex, 1);

            // Animate removal
            taskElement.addClass('animate-slide-in');
            taskElement.css('transform', 'translateX(100px)');
            taskElement.css('opacity', '0');

            setTimeout(() => {
                renderTasks(currentStatus, sampleTasks[currentStatus]);
                updateTaskCounts();
            }, 300);
        }
    });

    // Initialize the app with sample tasks
    initializeTasks();
});