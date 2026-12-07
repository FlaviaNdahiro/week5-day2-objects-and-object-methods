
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
