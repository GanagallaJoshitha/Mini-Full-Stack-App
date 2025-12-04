import {url} from '../JS/metadata.js';
const  nameInput = document.getElementById("name");
const addbtn = document.getElementById("addbtn");
const list = document.getElementById("list");

//Creation
addbtn.onclick=function(){
    const name = nameInput.value;
    fetch(`${url}.json`,{method:"POST",
        body:JSON.stringify({name})
    })
        .then(()=>{nameInput.value="";
        loadData();
    });
};

function loadData(){
    fetch(`${url}.json`) 
    .then(res=>res.json())
    .then(data=>{
        list.innerHTML="";
        for(let key in data){
            list.innerHTML+=`<li>${data[key].name}</li>`; 
        };
    })
}
loadData();