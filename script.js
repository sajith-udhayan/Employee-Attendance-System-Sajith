
let employees = JSON.parse(localStorage.getItem("employees")) || [];

let edit = -1;

// Get input elements
const idEl = document.getElementById("id");
const nameEl = document.getElementById("name");
const deptEl = document.getElementById("dept");


function save() {
    localStorage.setItem("employees", JSON.stringify(employees));
    render();
}

function saveEmployee() {

    let id = idEl.value.trim();
    let name = nameEl.value.trim();
    let dept = deptEl.value.trim();

    if (!id || !name || !dept) {
        alert("Please fill all fields.");
        return;
    }

    let employee = {
        id: id,
        name: name,
        dept: dept,
        att: "Present"
    };

    if (edit > -1) {

        employee.att = employees[edit].att;
        employees[edit] = employee;
        edit = -1;

    } else {

        if (employees.some(emp => emp.id === id)) {
            alert("Employee ID already exists.");
            return;
        }

        employees.push(employee);
    }

   
    idEl.value = "";
    nameEl.value = "";
    deptEl.value = "";

    save();
}

function ed(index) {

    let employee = employees[index];

    idEl.value = employee.id;
    nameEl.value = employee.name;
    deptEl.value = employee.dept;

    edit = index;
}


function del(index) {

    employees.splice(index, 1);
    save();
}


function att(index, value) {

    employees[index].att = value;
    save();
}
function render() {

    let search = document
        .getElementById("search")
        .value
        .toLowerCase();

    let tbody = document.getElementById("tbody");

    tbody.innerHTML = "";

    employees
        .filter(employee =>
            employee.id.toLowerCase().includes(search) ||
            employee.name.toLowerCase().includes(search)
        )
        .forEach((employee, index) => {

            tbody.innerHTML += `
                <tr>
                    <td>${employee.id}</td>

                    <td>${employee.name}</td>

                    <td>${employee.dept}</td>

                    <td>
                        <select onchange="att(${index}, this.value)">

                            <option value="Present"
                                ${employee.att === "Present" ? "selected" : ""}>
                                Present
                            </option>

                            <option value="Absent"
                                ${employee.att === "Absent" ? "selected" : ""}>
                                Absent
                            </option>

                        </select>
                    </td>

                    <td>
                        <button onclick="ed(${index})">
                            Edit
                        </button>

                        <button onclick="del(${index})">
                            Delete
                        </button>
                    </td>

                </tr>
            `;
        });
}
render();