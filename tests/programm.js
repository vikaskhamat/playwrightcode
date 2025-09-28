var a = 123783563;
var temp = a;
let count = 0;
console.log("temp = "+temp);

while (temp != 0) {
    let rem = temp % 10;
    console.log("Reminder = : "+rem);
    if (rem === 3) {
        count++;
    }
    temp = parseInt(temp / 10);
console.log("in while loop temp = "+temp); 

}
console.log(" =======" + count)
