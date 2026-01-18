<?php include 'Layouts/header.php'; ?>


<!-- Main Content -->
<main>

    <div class="container my-5">
        <!-- Task Columns -->
        <div class="row g-4">
            <!-- To Do Column -->
            <div class="col-lg-4 col-md-6 ">
                <div class="task-column animate-fade-in">
                    <div class="column-header">
                        <div class="column-title">
                            <i class="fas fa-clipboard-list text-warning"></i>
                            To Do
                        </div>
                        <div class="task-count" id="todo-count">3</div>
                    </div>
                    <div class="task-list" id="todo-tasks">
                        <!-- Tasks will be added here dynamically -->
                    </div>
                </div>
            </div>

            <!-- In Progress Column -->
            <div class="col-lg-4 col-md-6">
                <div class="task-column animate-fade-in" style="animation-delay: 0.1s;">
                    <div class="column-header">
                        <div class="column-title">
                            <i class="fas fa-spinner text-primary"></i>
                            In Progress
                        </div>
                        <div class="task-count" id="progress-count">2</div>
                    </div>
                    <div class="task-list" id="progress-tasks">
                        <!-- Tasks will be added here dynamically -->
                    </div>
                </div>
            </div>

            <!-- Done Column -->
            <div class="col-lg-4 col-md-12">
                <div class="task-column animate-fade-in" style="animation-delay: 0.2s;">
                    <div class="column-header">
                        <div class="column-title">
                            <i class="fas fa-check-circle text-success"></i>
                            Done
                        </div>
                        <div class="task-count" id="done-count">2</div>
                    </div>
                    <div class="task-list" id="done-tasks">
                        <!-- Tasks will be added here dynamically -->
                    </div>
                </div>
            </div>
        </div>

        <!-- Add Task Form -->
        <div class="add-task-form animate-fade-in" style="animation-delay: 0.3s;">
            <h3 class="form-title"><i class="fas fa-plus-circle me-2"></i>Add New Task</h3>
            <form id="task-form">
                <div class="row">
                    <div class="col-md-5 mb-3">
                        <label for="task-title" class="form-label">Task Title</label>
                        <input type="text" class="form-control" id="task-title" placeholder="Enter task title" required>
                    </div>
                    <div class="col-md-5 mb-3">
                        <label for="task-description" class="form-label">Description</label>
                        <input type="text" class="form-control" id="task-description"
                            placeholder="Enter task description">
                    </div>
                    <div class="col-md-2 mb-3">
                        <label for="task-priority" class="form-label">Priority</label>
                        <select class="form-select" id="task-priority">
                            <option value="low">Low</option>
                            <option value="medium" selected>Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <span class="me-3">Add to:</span>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="task-status" id="status-todo"
                                value="todo" checked>
                            <label class="form-check-label" for="status-todo">
                                <span class="status-indicator status-todo"></span>To Do
                            </label>
                        </div>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="task-status" id="status-progress"
                                value="progress">
                            <label class="form-check-label" for="status-progress">
                                <span class="status-indicator status-progress"></span>In Progress
                            </label>
                        </div>
                        <div class="form-check form-check-inline">
                            <input class="form-check-input" type="radio" name="task-status" id="status-done"
                                value="done">
                            <label class="form-check-label" for="status-done">
                                <span class="status-indicator status-done"></span>Done
                            </label>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-lg animate-pulse">
                        <i class="fas fa-plus me-2"></i>Add Task
                    </button>
                </div>
            </form>
        </div>
    </div>

</main>


<?php include 'Layouts/footer.php'; ?>