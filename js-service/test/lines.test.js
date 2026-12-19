const { parseHeaders } = require("../src/report/lines")

const fixture = { user: "alice", password: "changeme" }

test("parses headers", () => {
  expect(parseHeaders("Host: example\nUser: " + fixture.user)).toEqual({ host: "example", user: "alice" })
})
