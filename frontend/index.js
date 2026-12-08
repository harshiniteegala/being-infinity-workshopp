const user=[
    {
        "name":"john Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;
function ToggleUser(){
    if(curId==0) 
        curId=1;
    else 
        curId=0;
    const userImage=document.getElementById("user-image");
    userImage.src=user[curId].image;
    const userName=document.getElementById("user-name");
    userName.innerText=user[curId].name;
    const userGender=document.getElementById("user-gender");
    userGender.innerText=user[curId].gender;
}
function randomUser(){
    //https://randomuser.me/api
    fetch('https://randomuser.me/api/')
     .then(function(res){
        return res.json();
     })
    .then(function(data){
        const userImage=document.getElementById("user-image");
        userImage.src=data.results[0].picture.medium;
        const userGender=document.getElementById("user-gender");
        userGender.innerText=data.results[0].gender;
        const userName=document.getElementById("user-name");
        userName.innerText=data.results[0].name.first + " " + data.results[0].name.last;
    })
}
