// 1 задание 
let users = [
    {id: 1, name: 'Alex', lastname: 'Wilyam', age: 20},
    {id: 2, name: 'Steven', lastname: 'King', age: 34} 
]
//  function addUser(name,lastname, age){
//      users.push 
//      ({ id: users.length + 1,
//          name: name,
//           lastname: lastname,
//            age:age})

//    console.log(users);
//     return users
//  }
// addUser("said","merzhoev","17") 

 function updateUser(id, name , lastname , age){
  console.log(users.find((item)=> item == "Alex"));
  let addUser1 = users.find((item,index,array)=>{
    console.log(index);
    console.log(array);

    return item == "Олег"
  })
  console.log();
  
  



console.log(fruit);
}
//  function deleteUser(id){
//    let  users.splice([{name,lastname,age}])

//  }