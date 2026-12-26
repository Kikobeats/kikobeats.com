'use strict'

const { createServer } = require('node:http')
const assert = require('node:assert/strict')
const { test } = require('node:test')
const sharp = require('sharp')

const got = require('../scripts/image-client')

test('downloads an image as bytes sharp can decode', async t => {
  const png = await sharp({ create: { width: 2, height: 2, channels: 3, background: 'red' } })
    .png()
    .toBuffer()
  const server = createServer((req, res) =>
    res.writeHead(200, { 'content-type': 'image/png' }).end(png)
  )
  await new Promise(resolve => server.listen(0, resolve))
  t.after(() => server.close())

  const { body, headers } = await got(`http://127.0.0.1:${server.address().port}`)

  assert.equal(headers['content-type'], 'image/png')
  assert.deepEqual(Buffer.from(body), png)
  assert.equal((await sharp(body).metadata()).format, 'png')
})

test('gives up on a request after 8 seconds', () => {
  assert.equal(got.defaults.options.timeout.request, 8000)
})
