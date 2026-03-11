import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";

function App(){

const [students,setStudents]=useState([])
const [name,setName]=useState("")
const [email,setEmail]=useState("")
const [age,setAge]=useState("")
const [editId,setEditId]=useState(null)
const [loading,setLoading]=useState(true)

useEffect(()=>{

setTimeout(()=>{

setStudents([
{id:1,name:"John",email:"john@gmail.com",age:21},
{id:2,name:"Anita",email:"anita@gmail.com",age:22}
])

setLoading(false)

},1500)

},[])

const validate=()=>{

if(!name || !email || !age){
alert("All fields required")
return false
}

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/

if(!emailRegex.test(email)){
alert("Invalid Email")
return false
}

return true
}

const handleSubmit=(e)=>{

e.preventDefault()

if(!validate()) return

if(editId){

const updated=students.map((s)=>
s.id===editId ? {...s,name,email,age}:s
)

setStudents(updated)
setEditId(null)

}else{

const newStudent={
id:Date.now(),
name,
email,
age
}

setStudents([...students,newStudent])

}

setName("")
setEmail("")
setAge("")

}

const editStudent=(student)=>{

setName(student.name)
setEmail(student.email)
setAge(student.age)
setEditId(student.id)

}

const deleteStudent=(id)=>{

if(window.confirm("Are you sure?")){
setStudents(students.filter((s)=>s.id!==id))
}

}

const exportExcel=()=>{

const ws=XLSX.utils.json_to_sheet(students)
const wb=XLSX.utils.book_new()

XLSX.utils.book_append_sheet(wb,ws,"Students")

XLSX.writeFile(wb,"students.xlsx")

}

if(loading){
return <h2>Loading Students...</h2>
}

return(

<div style={{width:"700px",margin:"auto"}}>

<h2>Students Table</h2>

<form onSubmit={handleSubmit}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<button>
{editId ? "Update":"Add"}
</button>

</form>

<button onClick={exportExcel}>
Download Excel
</button>

<table border="1" width="100%" style={{marginTop:"20px"}}>

<thead>

<tr>
<th>Name</th>
<th>Email</th>
<th>Age</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{students.map((s)=>(

<tr key={s.id}>

<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.age}</td>

<td>

<button onClick={()=>editStudent(s)}>
Edit
</button>

<button onClick={()=>deleteStudent(s.id)}>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}



export default App;
