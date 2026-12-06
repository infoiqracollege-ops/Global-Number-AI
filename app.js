const $ = id => document.getElementById(id);
let numbers = JSON.parse(localStorage.getItem("gnai_numbers") || "[]");
function render(){
  $("numberCount").textContent = numbers.length;
  $("numberList").innerHTML = numbers.length ? "" : '<div class="empty">No numbers added yet.</div>';
  numbers.forEach((n,i)=>{
    const card=document.createElement("div"); card.className="number-card";
    const info=document.createElement("div");
    const title=document.createElement("b"); title.textContent=n.phone;
    const sub=document.createElement("small"); sub.textContent=n.country+" · Added to personal list · SMS not connected";
    info.append(title,sub);
    const del=document.createElement("button"); del.className="remove"; del.textContent="Remove";
    del.addEventListener("click",()=>{numbers.splice(i,1);save();});
    card.append(info,del); $("numberList").append(card);
  });
}
function save(){localStorage.setItem("gnai_numbers",JSON.stringify(numbers));render();}
$("addNumber").addEventListener("click",()=>{
  const phone=$("phone").value.trim();
  if(!phone || !/^[+0-9().\\s-]{6,25}$/.test(phone)){alert("Please enter a valid phone number assigned to you.");return;}
  if(numbers.some(n=>n.phone===phone)){alert("This number is already in your list.");return;}
  numbers.push({country:$("country").selectedOptions[0].textContent,phone});
  $("phone").value="";save();
});
render();