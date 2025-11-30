// Input element ko access kar rahe hain (id="element")
const element = document.getElementById("element");  
// ↑ Ye line input box ko pakad rahi hai, taaki user jo likhe use hum read kar saken.

// Button ko access kar rahe hain (id="btn")
const btn = document.getElementById("btn");  
// ↑ Ye Add wale button ko grab kar raha hai, jisse click event lagayenge.

// UL create kar rahe hain jisme list items add honge
const ul = document.createElement("ul"); 
// ↑ Ye ek khaali <ul> banata hai jisme tasks (li) add karenge.

// UL ko .main div ke andar attach kar rahe hain
document.querySelector(".main").appendChild(ul); 
// ↑ Isse UL screen par visible ho jayega, main div ke andar.

// ---------------- FUNCTION START ----------------
function enterElement() {
    // User ke input ki value lena (input ke andar jo likha hai)
    const value = element.value.trim();  
    // ↑ .trim() extra spaces hata deta hai, taaki sirf space wala input add na ho.

    // Agar input blank ho to alert dena
    if (!value) {
        alert("Please enter element first then click on Add"); 
        return;  
    }
    // ↑ Agar value empty hai to function yahi ruk jayega.

    // Naya <li> element create karna (new task)
    const li = document.createElement("li");
    li.textContent = value;  
    // ↑ li ke andar user ka input text rakha hai.

    // Delete button create karna
    const delbtn = document.createElement("delbtn");  
    delbtn.textContent = "remove";  
    // ↑ Ye button har task ko delete karega.

    // Delete button ko li ke andar add karna
    li.appendChild(delbtn);  
    // ↑ Ab li ke andar delete button dikhai dega.

    // Delete button par click event lagana
    delbtn.addEventListener("click", function () {
        li.remove();  
    });
    // ↑ Button dabate hi list item delete ho jayega.

    // li ko ul ke andar add kar dena (task list me dikh jayega)
    ul.appendChild(li);  
    // ↑ Ab new task list ke andar show hoga.

    // Input box ko empty karna
    element.value = "";  
    // ↑ User ke liye input box reset ho jayega.
}

// Button par click event lagana -> isse enterElement() function chalega
btn.addEventListener("click", enterElement);  
// ↑ Jab Add button dabega -> enterElement() run hoga.






















// const element = document.getElementById("element").value;
// const btn = document.getElementById("btn").value;

// const ul = document.createElement(ul);
// document.getElementById("main").appendChild(ul);

// function enterElement(){
//     const value = element.value.trim();
//     if(!value){
//         alert("Please enter element first then click on Add");
//         return;
//     }
//     ul.appendChild(li);

//     const li = document.createElement("li");
//     li.textContent = value;

//     const delbtn = document.createElement("delbtn");
//     delbtn.textContent = delbtn;

//     li.appendChild(delbtn);

//     delbtn.addEventListener("click", function()){
//         li.remove();
//     }
// }