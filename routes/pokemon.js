const express = require("express");
const router = express.Router();
const request = require("request");

router.get("/", (req, res) => {
  const randomId = Math.floor(Math.random() * 151) + 1;
  request(
    `https://pokeapi.co/api/v2/pokemon/${randomId}`,
    (error, response, body) => {
      if (!error && response.statusCode === 200) {
        const data = JSON.parse(body);
        const moves = data.moves;
        const movesCount = moves.length;
        const randomIndices = [];
        while (randomIndices.length < 4 && randomIndices.length < movesCount) {
          const randomIndex = Math.floor(Math.random() * movesCount);
          if (!randomIndices.includes(randomIndex)) {
            randomIndices.push(randomIndex);
          }
        }
        const randomMoves = randomIndices.map(
          (index) => moves[index].move.name,
        );
        res.json({ name: data.name, moves: randomMoves });
      }
    },
  );
});

module.exports = router;
