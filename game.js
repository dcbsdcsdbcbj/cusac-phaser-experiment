let config = {
    type: Phaser.AUTO,
    width: 600,
    height: 400,
    backgroundColor: "#111",
    scene: { create }
};

let game = new Phaser.Game(config);

let score = 0;
let rounds = 0;
let startTime = 0;
let reactionTimes = [];

function create() {
    this.add.text(150, 180, "Click when the circle appears", {
        fontSize: "18px",
        fill: "#fff"
    });

    this.time.delayedCall(2000, () => spawnCircle(this));
}

function spawnCircle(scene) {
    let circle = scene.add.circle(300, 200, 30, 0xff0000);
    startTime = performance.now();

    circle.setInteractive();
    circle.on("pointerdown", () => {
        let reaction = performance.now() - startTime;
        reactionTimes.push(reaction);

        score++;
        rounds++;

        circle.destroy();

        if (rounds < 5) {
            scene.time.delayedCall(1000, () => spawnCircle(scene));
        } else {
            endGame(scene);
        }
    });
}

function endGame(scene) {
    let avgReaction =
        reactionTimes.reduce((a, b) => a + b) / reactionTimes.length;

    scene.add.text(200, 150, "Game Over", { fill: "#fff" });
    scene.add.text(180, 180, `Score: ${score}`, { fill: "#fff" });
    scene.add.text(120, 210, `Avg Reaction: ${avgReaction.toFixed(1)} ms`, { fill: "#fff" });

    fetch("back/save_result.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: 1,
            score: score,
            reaction_time: avgReaction,
            rounds: rounds
        })
    })
    .then(res => res.json())
    .then(data => console.log("Saved:", data));
}
