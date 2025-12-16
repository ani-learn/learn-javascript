let today = new Date();
console.log(`Hello learner! ${today}`);

let count=0;
const displayCounter=document.getElementById("displayCounter");
const incrementBtn=document.getElementById("increment");
const resetBtn = document.getElementById("reset");

incrementBtn.addEventListener("click", ()=>
{
count++;
displayCounter.textContent = count;
})
resetBtn.addEventListener("click", () => {
    count=0;
displayCounter.textContent = count;
})



