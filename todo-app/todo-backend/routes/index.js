const express = require('express');
const router = express.Router();
const redis = require('../redis')

const configs = require('../util/config')

let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});

/* GET todos metadata */
router.get('/statistics', async (_, res) => {
  const todos = await redis.get("added_todos")
  res.send({ added_todos: Number(todos) ?? 0 })
})

router.get('/test', async (_, res) => {
  res.send({ test_text: "does this appear now? What about now? No mites vieläkö laitetaan täältä tulemaan?" })
})

module.exports = router;
