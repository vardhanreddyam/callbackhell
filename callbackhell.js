function FreeFireContinueWith(callback){
        callback("Continue with Face book")
}

function login(callback){
    callback("Logined with Face book successfully")
}

function getUsername(callback){
    callback("JohnDoe")
}   

function Startgame(callback){
    callback("Start")
}

FreeFireContinueWith((res1)=>{
    console.log(res1)
    login((res2)=>{
        console.log(res2)
        getUsername((res3)=>{
            console.log(res3)
            Startgame((res4)=>{
                console.log(res4)
            })
        })
    })
})
