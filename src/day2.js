
// ==========================================
// WEEK 5 DAY 2 - OBJECTS & OBJECT METHODS
// PART 1: SINGLE OBJECT
// ==========================================

// Create a student profile object
const profile = {
  name: "Flavia Ndahiro",
  age: 0, // Temporary value; we will update it below
  city: "Kigali",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Computer Networking",
  ],
  social: {
    github: "https://github.com/FlaviaNdahiro",
    linkedin: "https://www.linkedin.com/in/flavia-ndahiro-967257384",
  },

  // Method using this
  introduce() {
    return `Hello, my name is ${this.name}. I am ${this.age} years old and I live in ${this.city}.`;
  },
};

// Add a phone property
profile.phone = "Not provided";

// Update age
profile.age = 24;

// Delete linkedin
delete profile.social.linkedin;

// Print introduction
console.log("STUDENT INTRODUCTION");
console.log(profile.introduce());

// Print every key and value
console.log("\nPROFILE ENTRIES");

Object.entries(profile).forEach(([key, value]) => {
  console.log(`${key}:`, value);
});

// Read a property using a variable key
console.log("\nREAD PROPERTY USING VARIABLE");

const field = "city";
console.log(profile[field]);




// ==========================================
// PART 2: ARRAY OF OBJECTS
// ==========================================

console.log("\n================================");
console.log("PART 2: STUDENT RECORDS");
console.log("================================");

// Student cohort
const cohort = [
  {
    id: 1,
    name: "Aline",
    scores: { html: 90, css: 85, js: 70 },
    city: "Kigali",
  },
  {
    id: 2,
    name: "Eric",
    scores: { html: 70, css: 60, js: 88 },
    city: "Huye",
  },
  {
    id: 3,
    name: "Grace",
    scores: { html: 95, css: 92, js: 94 },
    city: "Kigali",
  },
  {
    id: 4,
    name: "Jean",
    scores: { html: 55, css: 65, js: 50 },
    city: "Musanze",
  },
];

// Calculate a student's average score
function getAverage(student) {
  const scores = Object.values(student.scores);

  const total = scores.reduce((sum, score) => sum + score, 0);

  return Number((total / scores.length).toFixed(2));
}

// Test getAverage()
console.log("\nSTUDENT AVERAGES");

cohort.forEach((student) => {
  console.log(`${student.name}: ${getAverage(student)}`);
});



// Create a new array with each student's average
const studentsWithAverages = cohort.map((student) => {
  return {
    ...student,
    average: getAverage(student),
  };
});

// Display students with their averages
console.log("\nSTUDENTS WITH AVERAGES");

console.log(studentsWithAverages);

// Confirm the original cohort was not changed
console.log("\nORIGINAL COHORT");

console.log(cohort);


// Find the student with the highest average
const topStudent = studentsWithAverages.reduce((top, student) => {
  return student.average > top.average ? student : top;
});

// Display the top student
console.log("\nTOP STUDENT");

console.log(topStudent);


// Group students by city
const studentsByCity = cohort.reduce((groups, student) => {
  if (!groups[student.city]) {
    groups[student.city] = [];
  }

  groups[student.city].push(student.name);

  return groups;
}, {});

// Display students grouped by city
console.log("\nSTUDENTS GROUPED BY CITY");

console.log(studentsByCity);

// Create an ID-to-name lookup object
const studentLookup = Object.fromEntries(
  cohort.map((student) => [student.id, student.name])
);

// Display the lookup object
console.log("\nSTUDENT ID LOOKUP");

console.log(studentLookup);



// ==========================================
// PART 3: OBJECT REFERENCES
// ==========================================

console.log("\n================================");
console.log("PART 3: OBJECT REFERENCES");
console.log("================================");

// Demonstrate the reference problem
const referenceCopy = cohort[0];

referenceCopy.city = "Huye";

console.log("\nREFERENCE COPY");
console.log(referenceCopy);

console.log("\nORIGINAL STUDENT AFTER REFERENCE CHANGE");
console.log(cohort[0]);

// Fix the reference problem using spread syntax
const shallowCopy = { ...cohort[1] };

// Change the copied student's city
shallowCopy.city = "Kigali";

console.log("\nSHALLOW COPY");
console.log(shallowCopy);

console.log("\nORIGINAL STUDENT AFTER SHALLOW COPY");
console.log(cohort[1]);

// Demonstrate that nested objects are still shared
shallowCopy.scores.html = 100;

console.log("\nSHALLOW COPY SCORES");
console.log(shallowCopy.scores);

console.log("\nORIGINAL SCORES AFTER NESTED CHANGE");
console.log(cohort[1].scores);

// Create a deep copy using structuredClone()
const deepCopy = structuredClone(cohort[2]);

// Change the copied student's city and nested score
deepCopy.city = "Huye";
deepCopy.scores.html = 100;

console.log("\nDEEP COPY");
console.log(deepCopy);

console.log("\nORIGINAL STUDENT AFTER DEEP COPY");
console.log(cohort[2]);


// Update a student's score without mutating the original
function updateScore(student, subject, value) {
  return {
    ...student,
    scores: {
      ...student.scores,
      [subject]: value,
    },
  };
}

// Update Aline's JavaScript score
const updatedStudent = updateScore(cohort[0], "js", 95);

console.log("\nUPDATED STUDENT");
console.log(updatedStudent);

console.log("\nORIGINAL STUDENT");
console.log(cohort[0]);





// ==========================================
// EXTRA: OBJECT METHODS AND PROPERTY CHECKS
// ==========================================

console.log("\n================================");
console.log("OBJECT METHODS");
console.log("================================");

// Get all property names
console.log("\nOBJECT KEYS");
console.log(Object.keys(profile));

// Get all property values
console.log("\nOBJECT VALUES");
console.log(Object.values(profile));

// Check whether properties exist
console.log("\nPROPERTY CHECKS");
console.log("Has name:", Object.hasOwn(profile, "name"));
console.log("Has email:", Object.hasOwn(profile, "email"));

// Create an object with a computed property name
const propertyName = "course";

const studentDetails = {
  name: "Flavia Ndahiro",
  [propertyName]: "Computer Networking",
};

console.log("\nCOMPUTED PROPERTY");
console.log(studentDetails);


// ==========================================
// JSON SERIALIZATION AND OBJECT FREEZE
// ==========================================

console.log("\n================================");
console.log("JSON AND OBJECT FREEZE");
console.log("================================");

// Convert an object into a JSON string
const profileJSON = JSON.stringify(profile);

console.log("\nJSON STRING");
console.log(profileJSON);

// Convert the JSON string back into an object
const restoredProfile = JSON.parse(profileJSON);

console.log("\nRESTORED PROFILE");
console.log(restoredProfile);

// Freeze an object to prevent changes
const frozenStudent = Object.freeze({
  name: "Grace",
  city: "Kigali",
});

// Attempt to change a frozen property
frozenStudent.city = "Huye";

console.log("\nFROZEN STUDENT");
console.log(frozenStudent);

console.log(
  "Is student frozen:",
  Object.isFrozen(frozenStudent)
);





// ==========================================
// JAVASCRIPT CLASSES
// ==========================================

console.log("\n================================");
console.log("JAVASCRIPT CLASSES");
console.log("================================");

class Student {
  constructor(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
  }

  introduce() {
    return `My name is ${this.name}. I am ${this.age} years old and I study ${this.course}.`;
  }
}

// Create student objects from the class
const student1 = new Student(
  "Flavia Ndahiro",
  24,
  "Computer Networking"
);

const student2 = new Student(
  "Grace",
  22,
  "Software Development"
);

// Display student information
console.log("\nSTUDENT 1");
console.log(student1);
console.log(student1.introduce());

console.log("\nSTUDENT 2");
console.log(student2);
console.log(student2.introduce());




// ==========================================
// GETTERS AND SETTERS
// ==========================================

console.log("\n================================");
console.log("GETTERS AND SETTERS");
console.log("================================");

class Course {
  constructor(name, duration) {
    this.name = name;
    this._duration = duration;
  }

  // Getter
  get duration() {
    return `${this._duration} months`;
  }

  // Setter
  set duration(value) {
    if (value > 0) {
      this._duration = value;
    } else {
      console.log("Duration must be greater than zero.");
    }
  }
}

const webCourse = new Course("Frontend Development", 4);

console.log("\nORIGINAL DURATION");
console.log(webCourse.duration);

// Update duration using the setter
webCourse.duration = 6;

console.log("\nUPDATED DURATION");
console.log(webCourse.duration);

// Test invalid duration
webCourse.duration = -2;

console.log("\nDURATION AFTER INVALID UPDATE");
console.log(webCourse.duration);


// ==========================================
// VERIFY IMMUTABLE UPDATES
// ==========================================

console.log("\n================================");
console.log("IMMUTABLE UPDATE VERIFICATION");
console.log("================================");

const originalStudent = cohort[3];

const newStudent = updateScore(originalStudent, "js", 85);

console.log("\nORIGINAL STUDENT JAVASCRIPT SCORE");
console.log(originalStudent.scores.js);

console.log("\nUPDATED STUDENT JAVASCRIPT SCORE");
console.log(newStudent.scores.js);

console.log("\nIS THE STUDENT OBJECT THE SAME?");
console.log(originalStudent === newStudent);

console.log("\nIS THE SCORES OBJECT THE SAME?");
console.log(originalStudent.scores === newStudent.scores);