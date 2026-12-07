
// ==========================================
// WEEK 5 DAY 2 - OBJECTS & OBJECT METHODS
// ADVANCED FRONTEND WEB DEVELOPMENT
// ==========================================

// ==========================================
// PART 1: SINGLE STUDENT OBJECT
// ==========================================

// Create a student profile object
const profile = {
  name: "Flavia Ndahiro",
  age: 0,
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

// Delete LinkedIn property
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
// PART 2: ARRAYS OF OBJECTS - STUDENT RECORDS
// ==========================================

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

// Calculate student average
function getAverage(student) {
  const scores = Object.values(student.scores);

  const total = scores.reduce((sum, score) => sum + score, 0);

  return Number((total / scores.length).toFixed(2));
}

// Add average to every student without changing originals
const studentsWithAverages = cohort.map((student) => ({
  ...student,
  average: getAverage(student),
}));

console.log("\nSTUDENT AVERAGES");
console.log(studentsWithAverages);

// Find the student with the highest average
const topStudent = studentsWithAverages.reduce((top, student) =>
  student.average > top.average ? student : top
);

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

console.log("\nSTUDENTS GROUPED BY CITY");
console.log(studentsByCity);

// Create student lookup using Object.fromEntries()
const studentLookup = Object.fromEntries(
  cohort.map((student) => [student.id, student.name])
);

console.log("\nSTUDENT LOOKUP");
console.log(studentLookup);

// ==========================================
// PART 3: OBJECT COPYING AND IMMUTABILITY
// ==========================================

// Reference copy
const referenceCopy = cohort[0];

referenceCopy.city = "Huye";

console.log("\nREFERENCE COPYING");
console.log("Original Aline city:", cohort[0].city);
console.log("Reference copy city:", referenceCopy.city);

// Shallow copy
const shallowCopy = { ...cohort[1] };

shallowCopy.city = "Kigali";

console.log("\nSHALLOW COPYING");
console.log("Original Eric city:", cohort[1].city);
console.log("Shallow copy city:", shallowCopy.city);

// Nested objects are still shared in a shallow copy
shallowCopy.scores.html = 100;

console.log("Original Eric HTML score:", cohort[1].scores.html);

// Deep copy
const deepCopy = structuredClone(cohort[2]);

deepCopy.city = "Huye";
deepCopy.scores.html = 100;

console.log("\nDEEP COPYING");
console.log("Original Grace:", cohort[2]);
console.log("Deep copy of Grace:", deepCopy);

// Immutable score update with validation
function updateScore(student, subject, value) {
  // Check whether the requested subject exists
  if (!Object.hasOwn(student.scores, subject)) {
    throw new Error(`Invalid subject: ${subject}`);
  }

  // Check that the score is a number between 0 and 100
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < 0 ||
    value > 100
  ) {
    throw new Error("Score must be a number between 0 and 100.");
  }

  // Return a new student object without changing the original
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

console.log("\nIMMUTABLE UPDATE");
console.log("Original Aline:", cohort[0]);
console.log("Updated Aline:", updatedStudent);

// Verify that the original score remains unchanged
console.log("Original JS score:", cohort[0].scores.js);
console.log("Updated JS score:", updatedStudent.scores.js);

// Verify student and scores objects have different references
console.log(
  "Different student objects:",
  cohort[0] !== updatedStudent
);

console.log(
  "Different scores objects:",
  cohort[0].scores !== updatedStudent.scores
);

// Verify immutability using Jean's record
const updatedJean = updateScore(cohort[3], "js", 85);

console.log("\nIMMUTABILITY VERIFICATION");
console.log("Original Jean JS score:", cohort[3].scores.js);
console.log("Updated Jean JS score:", updatedJean.scores.js);
console.log("Different student references:", cohort[3] !== updatedJean);
console.log(
  "Different scores references:",
  cohort[3].scores !== updatedJean.scores
);

// Test invalid score and subject
console.log("\nVALIDATION TESTS");

const originalAlineScore = cohort[0].scores.js;

const invalidTests = [
  { subject: "js", value: 120 },
  { subject: "js", value: -5 },
  { subject: "js", value: "ninety" },
  { subject: "python", value: 80 },
];

invalidTests.forEach((test, index) => {
  try {
    updateScore(cohort[0], test.subject, test.value);
    console.log(`Test ${index + 1}: Unexpected success`);
  } catch (error) {
    console.log(`Test ${index + 1}: ${error.message}`);
  }
});

console.log(
  "Original Aline score unchanged:",
  cohort[0].scores.js === originalAlineScore
);

try {
  updateScore(cohort[0], "js", 120);
} catch (error) {
  console.log("Invalid score test:", error.message);
}

try {
  updateScore(cohort[0], "python", 80);
} catch (error) {
  console.log("Invalid subject test:", error.message);
}

// ==========================================
// PART 4: ADDITIONAL OBJECT METHODS
// ==========================================

console.log("\nOBJECT KEYS");
console.log(Object.keys(profile));

console.log("\nOBJECT VALUES");
console.log(Object.values(profile));

console.log("\nCHECKING OBJECT PROPERTIES");
console.log("Has name:", Object.hasOwn(profile, "name"));
console.log("Has email:", Object.hasOwn(profile, "email"));

// Computed property names
const propertyName = "course";

const studentDetails = {
  name: "Flavia Ndahiro",
  [propertyName]: "Computer Networking",
};

console.log("\nCOMPUTED PROPERTY");
console.log(studentDetails);

// ==========================================
// PART 5: JSON AND OBJECT FREEZING
// ==========================================

// Convert object to JSON
const profileJSON = JSON.stringify(profile);

console.log("\nJSON STRING");
console.log(profileJSON);

// Convert JSON back to an object
const restoredProfile = JSON.parse(profileJSON);

console.log("\nRESTORED PROFILE");
console.log(restoredProfile);

// Freeze an object
const frozenStudent = Object.freeze({
  name: "Grace",
  city: "Kigali",
});

frozenStudent.city = "Huye";

console.log("\nOBJECT FREEZING");
console.log("Frozen student:", frozenStudent);
console.log("Is object frozen:", Object.isFrozen(frozenStudent));

// ==========================================
// PART 6: STUDENT CLASS AND CONSTRUCTOR
// ==========================================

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

console.log("\nSTUDENT CLASS");
console.log(student1);
console.log(student1.introduce());
console.log(student2);
console.log(student2.introduce());

// ==========================================
// PART 7: GETTERS AND SETTERS
// ==========================================

class Course {
  constructor(name, duration) {
    this.name = name;
    this._duration = duration;
  }

  get duration() {
    return `${this._duration} months`;
  }

  set duration(value) {
    if (value > 0) {
      this._duration = value;
    } else {
      console.log("Duration must be greater than zero.");
    }
  }
}

const webCourse = new Course("Frontend Development", 4);

console.log("\nCOURSE GETTER AND SETTER");
console.log("Original duration:", webCourse.duration);

webCourse.duration = 6;

console.log("Updated duration:", webCourse.duration);

webCourse.duration = -2;

console.log("Duration after invalid update:", webCourse.duration);

// ==========================================
// END OF WEEK 5 DAY 2 ASSIGNMENT
// ==========================================
