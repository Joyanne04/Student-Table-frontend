const table = document.getElementById("StudentTable");

fetch("http://127.0.0.1:5000/students", {
    method: "GET",
    headers: {
        "Content-Type": "application/json"
    }
})
    .then(response => response.json())
    .then(data => {
        const students = Array.isArray(data) ? data : data.students || [];    // For checking the data format returned by backend.

        students.forEach(student => {


            table.innerHTML += `
                <tr>
                    <td>${student.student_id}</td>
                    <td>${student.name}</td>
                    <td>${student.gender}</td>
                    <td>${student.age}</td>
                    <td>${student.email}</td>
                </tr>`;
        });

        console.log("Success:", data);    // Used to get info. in the browser's console
    })
    .catch(error => {
        console.error("Error:", error);   // For error handling, prints an error message
    });





// const students = ["Anne", "Jack", "Yvone"];
// //json list on html table
// const students = [
//     {
//     "ID":"Anne",
//     "Gender":"Female",
//     "Age":22,
//     "Email":"anne@gmail.com" 
// },
// {
//     "ID":1235,
//     "Name":"Jack",
//     "Gender":"Male",
//     "Age":24,
//     "Email":"jack@gmail.com"    
// },
// {
//     "ID":1236,
//     "Name":"Yvone",
//     "Gender":"Female",
//     "Age":20,
//     "Email":"yvone@gmail.com" 
// }
// ];

// const table = document.getElementById("StudentTable");

// students.forEach(function(student){     // loop through every student in the array one at a time
//     table.innerHTML += `    
//     <tr>
//     <td>${student.ID}</td>
//     <td>${student.Name}</td>
//     <td>${student.Gender}</td>
//     <td>${student.Age}</td>
//     <td>${student.Email}</td>
//     </tr>`;                   // add a row without removing the previous row
// });



