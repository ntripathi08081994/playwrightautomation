Feature: Ecommerce validations

    @Regression
    Scenario Outline: Placing the Order
        Given a login to Ecommerce application with "<username>" and "<password>"
        When Add "<productName>" to Cart
        Then Verify "<productName>" is displayed in the Cart
        When Enter valid details and Place the Order
        Then Verify order is present in OrderHistory

        Examples:
            | username                | password        | productName     |
            | ntripathi0894@gmail.com | Nilesh@08081994 | ZARA COAT 3     |
            # | ntripathi0894@gmail.com | Nilesh@08081994 | ADIDAS ORIGINAL |

    @Validation
    Scenario Outline: Validation Ecommerce2
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username           | password    |
            | rahulshettyacademy | password    |
            | hello@123.com      | Iamhello@12 |