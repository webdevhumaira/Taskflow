<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TaskFlow - Task Management App</title>
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Font Awesome for icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Custom CSS -->
    <link rel="stylesheet" href="Assets/CSS/style.css">

</head>

<body>
    
    <!-- Custom Cursor -->
    <div class="cursor"></div>
    <div class="cursor-follower"></div>

    <!-- Header -->
    <header class="app-header">

        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-8">
                    <h1 class="display-5 fw-bold animate-slide-in">
                        <i class="fas fa-tasks me-2"></i>TaskFlow
                    </h1>
                    <p class="lead animate-slide-in" style="animation-delay: 0.1s;">Manage your tasks efficiently with
                        drag & drop functionality</p>
                </div>
                <div class="col-md-4 text-md-end animate-slide-in" style="animation-delay: 0.2s;">
                    <div class="d-inline-block bg-white text-primary px-3 py-2 rounded-pill shadow-sm">
                        <span id="current-date"></span>
                    </div>
                </div>
            </div>
        </div>

    </header>