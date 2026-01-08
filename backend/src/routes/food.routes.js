const express = require('express')
const foodController = require('../controllers/food.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const multer = require('multer')
const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage()
})

// Post api protected
router.post('/', authMiddleware.authFoodPartnerMiddleware, upload.single("video"), foodController.createFood)


// Get api protected
router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems)


// Like api protected
router.post('/like', authMiddleware.authUserMiddleware, foodController.likeFood)

// save food api protected
router.post('/save', authMiddleware.authUserMiddleware, foodController.saveFood
)

// Get all saved files
router.get('/save', authMiddleware.authUserMiddleware, foodController.getSaveFood
)



module.exports = router