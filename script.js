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



function showDataInConsole(data){
  // console.clear();
  console.log("Weapons array list:");
  console.log(data);
  console.log("Weapons table:");
  console.table(data);  
}


function showChart(labels,data){
  const Chart = window.Chart;

    const context = document.querySelector('#data');
    new Chart(context, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
         backgroundColor: [
          "#f38b4a",
          // "#56d798",
          // "#ff8397",
          // "#6970d5" 
        ],
        label: 'Fire Rate',
        data: data,
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max:20,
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
