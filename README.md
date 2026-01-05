**CUSAC Phaser.js Consciousness Experiment Game**



This project is a browser-based HTML5 mini-game built using Phaser.js, JavaScript, and a PHP + MySQL backend, designed to simulate small-scale cognitive and perception experiments. Inspired by the research-oriented approach of CUSAC, the game collects user interaction data to study reaction times and responses under controlled conditions. The primary goal is to demonstrate how interactive web applications can serve as lightweight experimental tools for perception, reaction, and consciousness-related studies.



The gameplay is simple yet effective: targets appear on the screen at random intervals, and the player is tasked with clicking them as quickly as possible. Each round records critical metrics, including the user’s reaction time, score, and round number. These results are sent to a PHP backend using AJAX/fetch requests and stored securely in a MySQL database. This setup allows for scalable experiments where multiple users can participate simultaneously, and data can be collected and analyzed efficiently.



The frontend is powered by Phaser.js (v3), leveraging HTML5 Canvas for smooth animations and interactive gameplay. JavaScript handles game logic, timing, and communication with the backend. On the backend, PHP scripts process incoming data and store it in a MySQL database. This architecture demonstrates a complete full-stack web application, integrating a game environment with persistent data storage, which is a core requirement for interactive experimental platforms.



Project structure is straightforward, making it easy for others to understand and extend. The main game logic resides in game.js, the entry point is index.html, and all backend functionality is contained in the backend/ folder, including database connection scripts and result storage. Users can set up the project locally using XAMPP by placing the project folder in the htdocs directory and creating a MySQL database table to store game results.



This project is also intended as a showcase of my development skills, combining front-end development, backend programming, database management, and full-stack integration. It reflects best practices in version control (Git/GitHub), modular code structure, and experiment-oriented design. A short walkthrough video complements this repository, demonstrating gameplay, backend connectivity, and database updates in real time.



Future improvements for this project could include adding user authentication using systems like UserSpice, multiple experiment modes, adaptive difficulty levels, and visualization dashboards for analyzing participant data. Overall, this project not only highlights technical proficiency but also aligns closely with CUSAC’s mission to leverage interactive technology for consciousness and perception research.



**Author: Rayane Samssar**

**Bachelor of Software Engineering — University of New Brunswick**

**Fredericton, Canada**

**Email: rayansamssar123@gmail.com**



**GitHub: https://github.com/dcbsdcsdbcbj/cusac-phaser-experiment**

