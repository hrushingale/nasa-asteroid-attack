/*
  This is your site JavaScript code - you can add interactivity!
*/

// Print a message in the browser's dev tools console each time the page loads
// Use your menus or right-click / control-click and choose "Inspect" > "Console"
console.log("Hello 🌎");

/* 
Make the "Click me!" button move when the visitor clicks it:
- First add the button to the page by following the steps in the TODO 🚧
*/
const btn = document.querySelector("button"); // Get the button from the page
if (btn) { // Detect clicks on the button
  btn.onclick = function () {
    // The 'dipped' class in style.css changes the appearance on click
    btn.classList.toggle("dipped");
  };
}


function injectHTML(list) {
  console.log('fired injectHTML');
  const target = document.querySelector('#data');
  target.innerHTML = '';
  list.forEach((item) => {
    const str = `<li>${item.name} </li>`;
    target.innerHTML += str;
  });
}
function getRandomIntInclusive(min, max) {
  const min2 = Math.ceil(min);
  const max2 = Math.floor(max);
  return Math.floor(Math.random() * (max2 - min2 + 1) + min2);
}

function processRestaurants(list) {
  /* This method does not guarantee uniqueness, but it is about as simple to follow as is possible */
  if(!list) {
    console.log("Missing list")
    return
  }
  console.log('fired restaurants list');
  const range = [...Array(15).keys()];
  const newArray = range.map((m) => {
    const index = getRandomIntInclusive(0, list.length);
    return list[index];
  });
  return newArray;
}

function showDataInConsole(data){
  // console.clear();
  console.log("Weapons array list:");
  console.log(data);
  console.log("Weapons table:");
  console.table(data);  
}


function showChart(labels,data){
  
    const context = document.querySelector('#data');
    new Chart(context, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Fire Rate',
        data: data,
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
  

}



async function mainEvent(){

   

  
  const apiUrl='https://valorant-api.com/v1/weapons';
  const results=await fetch(apiUrl);
  const arrayFromJson=await results.json();
  let agents=arrayFromJson;
  let filterAgents=[];
  let weapons=[];
  let fireRate=[];
  for(let agent of agents.data){
    weapons.push(agent.displayName);
    fireRate.push(agent.weaponStats?.fireRate);
     filterAgents.push({name:agent.displayName, rateFire:agent.weaponStats?.fireRate});
  }
  // console.log(weapons);
  // console.log(fireRate);
  
  showDataInConsole(filterAgents);
  showChart(weapons,fireRate);
  
  
  
  
    
}

mainEvent();





// ----- GLITCH STARTER PROJECT HELPER CODE -----

// Open file when the link in the preview is clicked
let goto = (file, line) => {
  window.parent.postMessage(
    { type: "glitch/go-to-line", payload: { filePath: file, line: line } }, "*"
  );
};
// Get the file opening button from its class name
const filer = document.querySelectorAll(".fileopener");
filer.forEach((f) => {
  f.onclick = () => { goto(f.dataset.file, f.dataset.line); };
});
