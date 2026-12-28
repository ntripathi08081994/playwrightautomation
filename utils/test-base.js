const base = require("@playwright/test");

exports.customtest = base.test.extend({

    testDataForOrder: {
        username: "ntripathi0894@gmail.com",
        password: "Nilesh@08081994",
        productName: "ZARA COAT 3"
    }
})