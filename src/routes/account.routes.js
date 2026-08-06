const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountController = require("../controllers/account.controllers")



const router = express.Router()

//create a new account
router.post("/", authMiddleware.authMiddleware, accountController.createAccountController)


//get all accounts of logged in user
router.get("/", authMiddleware.authMiddleware, accountController.getUserAccountsController)


/**
 * - GET /api/accounts/balance/:accountId
 */
router.get("/balance/:accountId", authMiddleware.authMiddleware, accountController.getAccountBalanceController)




module.exports = router