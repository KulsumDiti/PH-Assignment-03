/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write my code here:
var getLand = area / 2;
console.log(getLand);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write my code here:
if (money >= 25000) {
  console.log("Laptop");
} else if (money >= 10000) {
  console.log("Cycle");
} else {
  console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write my code here:
for (var day = 1; day <= lastDay; day++) {
  if (day % 3 === 0) {
    console.log(day + " - medicine");
  } else {
    console.log(day + " - rest");
  }
}

/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write my code here:

var hashStart = fileName.includes("#") && fileName.indexOf("#") === 0;
var isPdf =
  fileName.includes(".pdf") && fileName.indexOf(".pdf") === fileName.length - 4;
var isDocx =
  fileName.includes(".docx") &&
  fileName.indexOf(".docx") === fileName.length - 5;

if (hashStart || isPdf || isDocx) {
  console.log("Store");
} else {
  console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };

//write my code here:
var email =
  student.name.toLowerCase() +
  student.roll +
  "." +
  student.department.toLowerCase() +
  "@ph.ac.bd";
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write my code here:
for (var i = 1; i <= experience; i++) {
  startingSalary += startingSalary * 0.05;
}
var currentSalary = parseFloat(startingSalary.toFixed(2));
console.log(currentSalary);
