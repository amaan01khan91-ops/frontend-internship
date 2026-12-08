# 🚀 Frontend Development Fresher Internship - MOHAMMAD AMAAN

Animated 3D themed projects (Three.js background, glass cards, emojis) for all 6 internship tasks.

| Page | Task |
|---|---|
| task1-hello-world | Task 1 - Fundamentals and Setup |
| task2-core-concepts | Task 2 - Core Concepts and Skills |
| task3-todo-app | Task 3 - Practical Project |
| task3-todo-app/tests.html | Task 4 - Testing and QA |
| task5-deployment | Task 5 - Deployment and Production |
| task6-portfolio | Task 6 - Final Project |

Shared design: `assets/theme.css` and `assets/common.js` (navbar, footer, 3D background, tilt cards).

🌐 Live: https://amaan01khan91-ops.github.io/frontend-internship/

## Architecture and technical guide
- **Structure:** one repo, one folder per task, shared design in `assets/`.
- **Logic vs display:** `task3-todo-app/logic.js` holds pure functions (addTask, toggleTask, deleteTask). `script.js` only draws the UI. `tests.html` tests the same logic file.
- **Theme:** white and blue, defined by CSS variables at the top of `assets/theme.css`.
- **Deploy:** GitHub Pages from branch `main`, folder `/ (root)`. Roll back with `git revert`.
- **Run locally:** open the folder in VS Code and use Live Server.
