
//only store unique emails it doesn't allow any duplicate value ..it is used to check that user is already exit or not
export let userSet=new Set();
//map is used to store the user data into key value form..{ id :793, name:mdn}
export let userMap=new Map();
//this is the generator function that is used to give the value one by one
export function* idGenerator(){

let count=1;
//condition is always true ..means that loop continously work it doesn't stop
while(true){
//yield keyword pause the fun and returns one id at a time
yield "U"+String(count++).padStart(3,"0");
//next unique user ID by adding 'U' before a three-digit number, return that ID, and pause the generator until the next request.
}
}

let generator=idGenerator();
//it first gets input values from html.then it validates empty fields and checks dupliate emails.if everthing is correct,it geerate an id and store the user data in set and map
export function addUser(){

let email=document.getElementById("email").value.trim();

let name=document.getElementById("name").value.trim();

if(email==""||name==""){

alert("Fill all fields");

return;

}

if(userSet.has(email)){

alert("User already exists");

return;

}

let id=generator.next().value;

userSet.add(email);

userMap.set(email,{
id:id,
name:name,
email:email,
entries:[]
});



displayUsers();

}

export function updateUserData(){
//This function finds an existing user using email and adds new entries like score and level into the user's entries array.
let email=document.getElementById("updateEmail").value.trim();

let score=document.getElementById("score").value;

let level=document.getElementById("level").value.trim();

if(!userSet.has(email)){    
//update
alert("User does not exist");

return;

}

let user=userMap.get(email);

user.entries.push({
score:score,
level:level
});

alert("Data Updated");

displayUsers();

}

export function searchUser(){
//This function searches users by ID. It loops through the Map and compares the entered ID with stored IDs. If it matches, it displays the user details.
let id=document.getElementById("searchId").value.trim();

let output=document.getElementById("output");

let found=false;

let html="";

for(let [email,user] of userMap){

if(user.id===id){

found=true;

html+="<h3>User Found</h3>";

html+="ID : "+user.id+"<br>";

html+="Name : "+user.name+"<br>";

html+="Email : "+user.email+"<br>";

html+="Entries:<br>";

user.entries.forEach(function(entry,index){

html+="Entry "+(index+1)+" : Score = "+entry.score+" , Level = "+entry.level+"<br>";

});

}

}

if(!found){

html="<h3>User Not Found</h3>";

}

output.innerHTML=html;

}
//This function deletes the user from both Set and Map using email
export function removeUser(){

let email=document.getElementById("removeEmail").value.trim();

if(!userSet.has(email)){

alert("User Not Found");

return;

}

userSet.delete(email);

userMap.delete(email);

alert("User Removed");

displayUsers();

}
//This function clears all stored data and restarts the ID generator
export function resetSystem(){

userSet.clear();

userMap.clear();

generator=idGenerator();

alert("System Reset");

displayUsers();

}
//This function displays all users by converting JavaScript data into HTML and inserting it into the output div using innerHTML
export function displayUsers(){

let output=document.getElementById("output");

let html="<h2>Current Users</h2>";

if(userMap.size===0){

html+="No Users Available";

output.innerHTML=html;

return;

}

for(let [email,user] of userMap){

html+="<hr>";

html+="<b>ID :</b> "+user.id+"<br>";

html+="<b>Name :</b> "+user.name+"<br>";

html+="<b>Email :</b> "+user.email+"<br>";

html+="<b>Entries :</b><br>";

if(user.entries.length===0){

html+="No Entries<br>";

}

else{

user.entries.forEach(function(entry,index){

html+="Entry "+(index+1)+" → Score : "+entry.score+" | Level : "+entry.level+"<br>";

});

}

}

output.innerHTML=html;

}

