let students=[];
let editIndex=-1;
document.getElementById('studentForm').addEventListener("submit", function(e){
    e.preventDefault();
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const studentId = document.getElementById('studentId');
    const dob = document.getElementById('dob');
    const gender = document.getElementById('gender');
    const fatherName = document.getElementById('fatherName');
    const motherName = document.getElementById('motherName');
    const address = document.getElementById('address');
    const pincode = document.getElementById('pincode');
    const mobile = document.getElementById('mobile');
    const email = document.getElementById('email');
    const photo = document.getElementById('photo');

    const Student = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        studentId: studentId.value.trim(),
        dob: dob.value,
        gender: gender.value,
        fatherName: fatherName.value.trim(),
        motherName: motherName.value.trim(),
        address: address.value.trim(),
        pincode: pincode.value.trim(),
        mobile: mobile.value.trim(),
        email: email.value.trim(),
        photo: ''
    };

    for (let key in Student){
        if(!Student[key] && key !== 'photo'){
            alert("All fields are required.");
            return;
        }
    }

    const finalize = (studentData) => {
        if (editIndex === -1) {
            students.push(studentData);
        } else {
            students[editIndex] = studentData;
            editIndex = -1;
        }
        document.getElementById('studentForm').reset();
        displayStudents();
        showThankYouModal();
    };

    if (photo.files && photo.files.length > 0) {
        const file = photo.files[0];
        const reader = new FileReader();
        reader.onload = function(evt){
            Student.photo = evt.target.result;
            finalize(Student);
        };
        reader.onerror = function(){
            alert('Failed to read photo file.');
        };
        reader.readAsDataURL(file);
    } else {
        Student.photo = '';
        finalize(Student);
    }
});

function displayStudents(){
    const tbody=document.querySelector("#studentTable tbody");
    tbody.innerHTML="";
    students.forEach((stu, index)=>{
        tbody.innerHTML += `<tr>
            <td>${stu.firstName}</td>
            <td>${stu.lastName}</td>
            <td>${stu.studentId}</td>
            <td>${stu.dob}</td>
            <td>${stu.gender}</td>
            <td>${stu.fatherName}</td>
            <td>${stu.motherName}</td>
            <td>${stu.address}</td>
            <td>${stu.pincode}</td>
            <td>${stu.mobile}</td>
            <td>${stu.email}</td>
            <td>${stu.photo ? `<img src="${stu.photo}" alt="photo" style="width:60px;height:60px;object-fit:cover;border-radius:4px;">` : ''}</td>
            <td> <button onclick="editStudent(${index})">Edit</button>
                 <button onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function editStudent(index){
    const s= students[index];
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const studentId = document.getElementById('studentId');
    const dob = document.getElementById('dob');
    const gender = document.getElementById('gender');
    const fatherName = document.getElementById('fatherName');
    const motherName = document.getElementById('motherName');
    const address = document.getElementById('address');
    const pincode = document.getElementById('pincode');
    const mobile = document.getElementById('mobile');
    const email = document.getElementById('email');
    const photo = document.getElementById('photo');
    firstName.value=s.firstName;
    lastName.value=s.lastName;
    studentId.value=s.studentId;
    dob.value=s.dob;
    gender.value=s.gender;
    fatherName.value=s.fatherName;
    motherName.value=s.motherName;
    address.value=s.address;
    pincode.value=s.pincode;
    mobile.value=s.mobile;
    email.value=s.email;
    editIndex=index;
}

function deleteStudent(index){
    if(confirm("Are you sure you want to delete this student?")){
        students.splice(index,1);
        displayStudents();
    }
}

function showThankYouModal(){
    document.getElementById('thankYouModal').style.display = 'block';
}

function closeThankYouModal(){
    document.getElementById('thankYouModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('thankYouModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}