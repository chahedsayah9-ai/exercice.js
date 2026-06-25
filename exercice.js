// 1. Create a basic object
const developer = {
  name: "Oumayma",
  age: 14,
};

// 2. Add new properties after creation
developer.role = "Front-end Developer"; // Using dot notation
developer["favoriteLanguage"] = "JavaScript"; // Using bracket notation

console.log(developer);
/* Output:
{
  name: "Oumayma",
  age: 14,
  role: "Front-end Developer",
  favoriteLanguage: "JavaScript"
}
*/
