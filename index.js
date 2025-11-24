let myLeads=[]
const inputEl=document.getElementById("input-el")
const inputBtn =document.getElementById("input-btn")
const ulEL=document.getElementById("unorder_list")
const deleteBtn=document.getElementById("delete-btn")
const tabBtn=document.getElementById("tab-btn")
const LeadsFromLocalStorage=JSON.parse(localStorage.getItem("myLeads"));//be carful to use the string "myLeads"(key) not the array


if (LeadsFromLocalStorage){
    myLeads=LeadsFromLocalStorage
    render(myLeads)
}


tabBtn.addEventListener("click",function(){
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {//chrome will look for the active tabs in the active window 
        myLeads.push(tabs[0].url);
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
         render(myLeads);
      })
})

function render(leads){
    let listItems="";
    for(let i=0; i<leads.length; i++){
        listItems += `
         <li>
            <a href= '${leads[i]}' target='_blank'>${leads[i]}</a>
         </li>`
    //const li= document.createElement("li");
    //li.textContent=myLeads[i];
    //ulEL.append(li);
    }
    ulEL.innerHTML = listItems; // read the  code as an HTML 
}

deleteBtn.addEventListener("dblclick",function(){
    localStorage.clear();
    myLeads=[];
    render(myLeads);
})
inputBtn.addEventListener("click",function(){
    myLeads.push(inputEl.value);// get the user input and add to the array
    inputEl.value="";// clear the input field
    localStorage.setItem("myLeads",JSON.stringify(myLeads))// stringify the array and save it to local storage
    render(myLeads);
})






