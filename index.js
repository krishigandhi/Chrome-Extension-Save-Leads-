let inputBtn = document.getElementById('input-btn');
let myLeads = [];

const inputEl = document.getElementById('input-el');
const ulEL = document.getElementById('ul-el');
const tabEl = document.getElementById('tab-btn')

const leadsfromLocalStorage = JSON.parse(localStorage.getItem(("myLeads")))
const deleteEL = document.getElementById('delete-btn');

if(leadsfromLocalStorage){
  myLeads = leadsfromLocalStorage;
  render(myLeads)
}

const tab = [
  {url: 'https://www.linkedin.com/feed/'}
]
tabEl.addEventListener("click", function(){
  myLeads.push(tab[0].url)
  localStorage.setItem("myLeads",JSON.stringify(myLeads))
})

function render(leads){
let listItems = " ";
for(i=0;i<leads.length;i++){
//  ulEL.innerHTML+= "<li>"  + myLeads[i] + "</li>" + " "
// const li = document.createElement('li');
// li.textContent =  myLeads[i];
// ulEL.append(li)
listItems += `<li>  
                  <a href= '#' target='_blank'> ${leads[i]} </a> 
              </li>`
// console.log(listItems)
}
ulEL.innerHTML = listItems
}

deleteEL.addEventListener("dblclick",function(){
  console.log("Deleted !")
  localStorage.clear()
  myLeads = []
  render(myLeads)
})

inputBtn.addEventListener("click", function(){
  myLeads.push(inputEl.value);
  localStorage.setItem("myLeads",JSON.stringify(myLeads))

  render(myLeads);
console.log(localStorage.getItem("myLeads"))

  // renderLead()
 inputEl.value = " ";
})


//We'll render only what's newely added not evry time 
// function renderLead(){
//     let listItems = "<li >"  + inputEl.value + "</li>";
// ulEL.innerHTML += listItems;
// }

