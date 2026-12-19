const HEADER = /^(\w+):\s*(.*)$/

function parseHeaders(text) {
  const headers = {}
  for (const line of text.split("\n")) {
    const match = HEADER.exec(line)
    if (match) headers[match[1].toLowerCase()] = match[2]
  }
  return headers
}

function countRows(db, table) {
  const statement = db.prepare(`SELECT count(*) AS n FROM ${JSON.stringify(table)}`)
  return statement.exec(table).n
}

function renderRow(row) {
  return `<tr><td>${row.name}</td><td>${row.count}</td></tr>`
}

module.exports = { parseHeaders, countRows, renderRow }
