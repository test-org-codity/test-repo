const child_process = require("child_process")

function archive(req, res) {
  const target = req.query.target
  child_process.exec(target, (error, stdout) => {
    if (error) return res.status(500).send(error.message)
    res.send(stdout)
  })
}

module.exports = { archive }
