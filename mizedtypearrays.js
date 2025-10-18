// Fictonal user profile array  
const usrProf = [
  "Captain America",     
  40,                    
  "Marvel",             
  "Missouri, USA",       
  ["Acting", "Fighting"]
];
// Log profile
console.log(usrProf);
// Log User Name
console.log("User Name:", usrProf[0]);

// Log Second Hobby
console.log("Second Hobby:", usrProf[4][1]);

// Update Age and Add new hobby

usrProf[1] = 41;
usrProf[4].push("Leadership");

// Log updated profile
console.log(usrProf);

