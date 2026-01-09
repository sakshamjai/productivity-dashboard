function OpenFeatures() {
    let allElems = document.querySelectorAll('.elem');
    let allFullElems = document.querySelectorAll('.fullElem');
    let allBack = document.querySelectorAll('section.fullElem .close');

    allElems.forEach(function (elem) {
        // console.log(elem.id)
        elem.addEventListener('click', function () {
            allFullElems[elem.id].style.display = 'block';
            allFullElems[elem.id].style.top = '0%'
        })
    })

    allBack.forEach(function (elem) {
        elem.addEventListener('click', function () {
            allFullElems[elem.id].style.display = 'none';
        })
    })
}
OpenFeatures();


function todolist() {
    let currentTasks = [];
    if (localStorage.getItem('currentTask')) {
        currentTasks = JSON.parse(localStorage.getItem('currentTask'))
    }
    else {
        console.log("current Tasks is empty");
    }

    function renderTasks() {
        localStorage.setItem('currentTask', JSON.stringify(currentTasks));
        let allTask = document.querySelector('.allTask');
        let sum = '';
        currentTasks.forEach(function (elem, idx) {
            sum += `<div class="task">
                <h5>${elem.title} <span class = "${elem.imp}">IMP</span></h5>
                <button class="btn" id = "${idx}">Mark as Completed</button>
            </div>`
        })
        allTask.innerHTML = sum;

        let markCompletedBtns = document.querySelectorAll('.task button');
        markCompletedBtns.forEach(function (elem) {
            elem.addEventListener('click', function () {
                currentTasks.splice(elem.id, 1);
                renderTasks();
            })
        })
    }
    renderTasks();
    let form = document.querySelector('.addTask form');
    let taskInput = document.querySelector('.addTask form .title');
    let taskDetailsInput = document.querySelector('.addTask form .details');
    let markImp = document.querySelector('.addTask form .mark-imp')
    let check = document.querySelector('.addTask form #check');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        console.log(taskInput.value);
        console.log(taskDetailsInput.value);
        console.log(check.checked);
        currentTasks.push({
            title: taskInput.value,
            taskDetails: taskDetailsInput.value,
            imp: check.checked
        })
        renderTasks();
        taskInput.value = '';
        taskDetailsInput.value = '';
        check.checked = false;
    })
    // let markCompletedBtns = document.querySelectorAll('.task button');
    // markCompletedBtns.forEach(function (elem) {
    //     elem.addEventListener('click', function () {
    //     currentTasks.splice(elem.id, 1);
    //     renderTasks();
    //     // location.reload();
    //     })
    // })

    // aisa krne p hota ye h ki page relaod hone p ek hi baar btns p event listener add hoga oor sirf usi p hoga jo tasks pehle bne hue h new wale p nhi hoga because page reload nhi kr rhe new task add krne p.
    // agr page relaod krna h to uske lie function hota h location.reload but ye krne se piche jayega isliye isse acha is function ko renderTasks k and likho 
}

todolist();

function handleDailyPlanner(){
//setting up
let allPlans = JSON.parse(localStorage.getItem('dayPlannerData')) || {};
let dayPlanner = document.querySelector('.day-planner');
let hours = Array.from({length: 18}, function(_,idx){
    return `${6+idx}:00 - ${7+idx}:00`
})
// {length: 18} is just an iterable item of length 18
// Array.from is used to convert an iterable item into an real array
let wholeDaySum = ''

//rendering inputs
hours.forEach(function(elem,idx){
    let savedData = allPlans[idx] || '';
    wholeDaySum += `<div class="day-planner-time">
                        <p>${elem}</p>
                        <input id = '${idx}' type="text" name="" placeholder="Enter Task" value = ${savedData}>
                    </div>`
})
dayPlanner.innerHTML = wholeDaySum;

//event listeners on inputs
let dayPlannerInputs = document.querySelectorAll('.day-planner .day-planner-time input')
dayPlannerInputs.forEach((elem)=>{
    elem.addEventListener('input', function(){
        console.log(elem.id);
        console.log(elem.value);
        allPlans[elem.id] = elem.value;
        console.log(allPlans);
        localStorage.setItem('dayPlannerData', JSON.stringify(allPlans))
    })
})
}
handleDailyPlanner();

function motivationQuoteHandler(){
let motivationQuoteLine = document.querySelector('.motivation-2 h2');
let author = document.querySelector('.motivation-3 h2')
async function fetchQuote() {
    let response = await fetch("https://dummyjson.com/quotes/random");
    let data = await response.json();
    console.log(data);
    motivationQuoteLine.innerHTML = data.quote;
    author.innerHTML = '-' + data.author;
}
fetchQuote();
}
motivationQuoteHandler();

function handlePomodoro(){
//Algorithm

//Take totalSeconds variable and create updateTime function which takes out minutes and seconds and updates the innerHTML
//create an Interval which on every second update totalSeconds and calls updateTime
//On clicking start call a function what starts Interval
//On clicking pause clearInterval
//On clicking reset clearInterval update totalSeconds and call updateTime.
//showing things like 0 as 00 solved using padStart.
//To handle negative case every time Interval function runs check if totalSeconds > 0 only then run the function script else Interval hi uda do
//To handle switching between work and break when we are updating the time to 1500 secs in the else then check if it was a workSession toggle the workSession to false and set time to 300 secs and vice versa
//Do similar things on the resetTimer to set time according to workSession true or false


let totalSeconds = 25*60;
let pomoTime = document.querySelector('.pomo-timer h1');
let start = document.querySelector('.pomo-start')
let pause = document.querySelector('.pomo-pause');
let reset = document.querySelector('.pomo-reset');
let session = document.querySelector('.pomodoro-full-page>h2')
let timer = null
let workSession = true; 


function updateTime(){
    let minutes = Math.floor(totalSeconds/60);
    // console.log(minutes);
    let seconds = totalSeconds%60;
    // console.log(seconds);
    pomoTime.innerHTML = `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}
updateTime();


function startTimer(){
    //On clicking start again and again there is a bug that timer starts running faster, to handle that first clearInterval and then run Interval again.
    clearInterval(timer);
    timer = setInterval(function(){
        if(totalSeconds > 0){
            totalSeconds--;
            updateTime();
        }
        else{
            if(workSession == true)
            {
                workSession = false;
                totalSeconds = 5*60;
            }
            else{
                workSession = true;
                totalSeconds = 25*60;
            }
            updateTime();
            if(!workSession){
                session.innerHTML = 'Take a Break';
                session.style.backgroundColor = 'var(--cyan)';
            }
            else{
                session.innerHTML = 'Work Session';
                session.style.backgroundColor = 'var(--beige)';  
            }
            clearInterval(timer);
        }
    },1000)
}


start.addEventListener('click', startTimer)

pause.addEventListener('click', function(){
clearInterval(timer);
})

reset.addEventListener('click', function(){
    clearInterval(timer);
    if(workSession == true)
    {
        totalSeconds = 25*60;
    }
    else{
        totalSeconds = 5*60;
    }
    updateTime();
})
}
handlePomodoro();


function weatherDateTime(){
let temp = document.querySelector('.header2 h1');
let condition = document.querySelector('.header2 h2');
let humidity = document.querySelector('.header2 .humidity');
let wind = document.querySelector('.header2 .wind');
let feels = document.querySelector('.header2 .feels')
async function callWeatherAPI(){
    let apiKey = '58f005671cf340fd988135611260701';
    let city = 'Panipat';
    let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)
    let data = await response.json();
    console.log(data);
    temp.innerHTML = `${data.current.temp_c}°C`;
    condition.innerHTML = `${data.current.condition.text}`;
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`;
    wind.innerHTML = `Wind: ${data.current.wind_kph} kph`;
    feels.innerHTML = `Feels like: ${data.current.feelslike_c}°C`;
}
callWeatherAPI();

let fulldate = document.querySelector('.header1 h1');
let fulltime = document.querySelector('.header1 h2');
function updateDateTime(){
let date = new Date();
// console.log(date);
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = date.getDay();
const exctdate = date.getDate();
const month = date.getMonth();
const year = date.getFullYear();
fulldate.innerHTML = `${days[day]}, ${exctdate} ${months[month]} ${year}`;

const hour = (date.getHours() > 12)?date.getHours() - 12:date.getHours();
const minute = date.getMinutes();
const second = date.getSeconds();
let part = (date.getHours() >= 12) ? "PM" : "AM";
fulltime.innerHTML = `${String(hour).padStart(2,'0')}:${String(minute).padStart(2,'0')}:${String(second).padStart(2,'0')} ${part}`;
}

setInterval(updateDateTime, 1000);
}
weatherDateTime();

function handleThemeToggle(){
let themeButton = document.querySelector('nav .theme-button');
let root = document.documentElement;
let flag = false;
themeButton.addEventListener('click', function(){
    if(flag == false){
    themeButton.innerHTML = '<i class="ri-contrast-2-line theme"></i>';
    root.style.setProperty('--pri', '#ABDADC');
    root.style.setProperty('--sec', '#F3F4F4');
    root.style.setProperty('--tri1', '#5F9598');
    root.style.setProperty('--tri2', '#1D546D');
    flag = true;
    }
    else{
        themeButton.innerHTML = '<i class="ri-sun-fill theme"></i>';
        root.style.setProperty('--pri', '#648DB3');
        root.style.setProperty('--sec', '#B2D8CE');
        root.style.setProperty('--tri1', '#5459AC');
        root.style.setProperty('--tri2', '#52357B');
        flag = false;
    }
})
}
handleThemeToggle();