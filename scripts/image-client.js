'use strict'

module.exports = require('got').default.extend({
  timeout: { request: 8000 },
  responseType: 'buffer'
})
