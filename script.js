// let date = document.getElementById('date')
// let  day = document.getElementById('day')

// let month = document.getElementById('month');
// let year = document.getElementById('year');

// let time = document.getElementById('time');



// let currentDate = new Date();



// let hours = currentDate.getHours();
// let minutes = currentDate.getMinutes();
// let seconds = currentDate.getSeconds();


// time.innerHTML = `${hours} : ${minutes} : ${seconds}`;

// // console.log(currentDate);
// // console.log(currentDate.getDay())
// // console.log(currentDate.getMonth());
// // console.log(currentDate.getFullYear());
// date.innerHTML = currentDate.getDate();






// // First way
// // if(currentDate.getDay() === 0){
// //     day.innerHTML = 'Sunday';
// // }else if(currentDate.getDay() === 1){
// //     day.innerHTML = 'Monday';
// // }else if(currentDate.getDay() === 2){
// //     day.innerHTML = 'Tuesday';
// // }else if(currentDate.getDate() === 3){
// //     day.innerHTML = 'Wednesday';
// // }else if(currentDate.getDay() === 4){
// //     day.innerHTML = 'Thursday';
// // }else if(currentDate.getDate() === 5){
// //     day.innerHTML = 'Friday';
// // }else if(currentDate.getDate() === 6){
// //     day.innerHTML = 'Saturday';
// // }else if(currentDate.getDate() === 7){
// //     day.innerHTML = 'Sunday';
// // }else{
// //     day.innerHTML = 'Error in day';
// // }

// // second way using loop 


// let days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
// for(let i=0;i<days.length;i++){
//     if(currentDate.getDay() === i){
//         day.innerHTML = days[i];
//     }
// }



// let months = ['January','February','March','April','May','June','July','August','September','October','November','December'];


// for(let i=0;i<months.length;i++){
//     if(currentDate.getMonth() === i){
//         month.innerHTML = months[i];
//     }
// }

// year.innerHTML  = currentDate.getFullYear();

const dateEl = document.getElementById('date');
const dayEl = document.getElementById('day');
const monthEl = document.getElementById('month');
const yearEl = document.getElementById('year');
const timeEl = document.getElementById('time');

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function updateCalendar() {
  const now = new Date();

  // Date with leading zero
  dateEl.textContent = String(now.getDate()).padStart(2, '0');

  // Day of week
  dayEl.textContent = days[now.getDay()];

  // Month
  monthEl.textContent = months[now.getMonth()];

  // Year
  yearEl.textContent = now.getFullYear();

  // Time with leading zeros and AM/PM
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // convert 0→12
  timeEl.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
}

// Initial call
updateCalendar();

// Update every second
setInterval(updateCalendar, 1000);