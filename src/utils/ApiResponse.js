class ApiResponse {
    constructor(statusCode,data,message = "Success"){
       this.statusCode = statusCode // tells the status of the response
       this.data = data // actual data jo client ko bhejna hai
       this.message = message
       this.success = statusCode < 400
    }
}

export default ApiResponse