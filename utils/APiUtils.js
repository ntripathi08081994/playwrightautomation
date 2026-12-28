

class APiUtils
{
    //Constructor
        constructor(apiContext,loginPayLoad){

            this.apiContext=apiContext;
            this.loginPayLoad=loginPayLoad;

        }

//Method 1 toget login token
 async getToken(){
    const loginResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data: this.loginPayLoad
    })
    const loginResponseJson=await loginResponse.json();
    console.log(loginResponseJson);
    const token=loginResponseJson.token;
    console.log(token);
    return token;

}

//Method 2toget order ID
    async createOrder(orderPayLoad){
        //JavaScript Object
        let response={};
        response.token=await this.getToken();
         const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
        data: orderPayLoad,headers:{
            'Authorization':response.token,
            'Content-Type': 'application/json'
        }
    });
        const orderResponseJson= await orderResponse.json();
        console.log(orderResponseJson);
        
        const orderID=orderResponseJson.orders[0];
        response.orderID=orderID;
        return response;

    }

}

module.exports={APiUtils};