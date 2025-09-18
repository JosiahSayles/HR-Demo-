/**
 * @typedef Employee
 * @property {string} name - Name of the employee
 * @property {string} position - Employee's position in the company
 * @property {number} salary - Employee's current salary
 */

/** @type {Employee[]} */
const employeeList = [
  { name: "Employee A", position: "Manager", salary: 50000 },
  { name: "Employee B", position: "Salesperson", salary: 60000 },
];

// global variable that can be updated to stop the loop below
let userIsFinished = false;

while (!userIsFinished) {
  //1. Prompt the user for the new employee data - name, position, salary - as a
  // comma-seperated string.
  const employeeDataInput = prompt(
    "Please enter the Empolyee's name, position and salary",
    "John Wayne, Sales, 60000"
  );
  if (employeeDataInput === null) {
    userIsFinished = true;
    continue;
  }

  //2. Create an object of type Employee from this data
  //a. Split the employeeDataInput string by commas - we assume the first item will be the
  // employee name, the second their position, the third their salary, all seperated by commas
  // so split will give us an array that looks like this ["John Wayne", "Sales", "60000"]
  const employeeDataArray = employeeDataInput.split(",");

  //3. Put the object created in step 2 into our list of Employee's
  // call the funcation below to create the new employee
  const newEmployee = createEmployee(employeeDataArray);
  employeeList.push(newEmployee);
  console.log(employeeList);

  //4. Alert the user that the employee was added successfully
  alert("Employee added Successfully!");
}

/**
 *
 * @param {string []} employeeDataArr - array with name, position and salaryu in that order
 * @return @type Employee
 */
function createEmployee(employeeDataArr) {
  // b. create a variable containing an empty object literal e.g. const newEmployee ={}
  const newEmployee = {};
  // c. set the properties of this object to the corresponding value in the array
  newEmployee.name = employeeDataArr[0].trim();
  newEmployee.position = employeeDataArr[1].trim();
  newEmployee.salary = Number(employeeDataArr[2].trim());
  // We COULD combine steps b and c
  // const newEmployee = {
  //   name: employeeDataArray[0].trim(),
  //   position: employeeDataArray[1].trim(),
  //   salary: Number(employeeDataArray[2].trim()),
  // };
  return newEmployee;
}
