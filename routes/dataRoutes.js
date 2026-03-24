
const express = require('express')

const router = express.Router()

const rateLimiter = require('../middleware/raterLimiter')

const dataController = require('../controllers/dataController')

router.route('/data').get(rateLimiter, dataController.getData)
module.exports = router

