
let myMap = new Map();  // this one way to declearemap array

let person = new Map([  
    ["name","sakshi"],
    ["age",23],
    ["city","Amravati"]
]);

myMap.set("name","maheshmati");  

console.log(person);
console.log(myMap);

let name1 = person.get("name");
console.log(name1);
console.log(person.get("age"));

console.log(person.size);

console.log(person.has("city"));
person.set("name","Gaytri");
person.set("uid",1234)
console.log(person);
person.delete("uid");
console.log(person);

person.clear();  // cleare all data in arraye of person
console.log(person);


