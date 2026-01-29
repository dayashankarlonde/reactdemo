import { useState } from "react";

function Controlform1() {

    const [name, setname]=useState("")
    const [email, setemail]=useState("")
    const [city, setcity]=useState("")
    const [mobno, setmobno]=useState("")

    
  const usersave=(e)=>{
    e.preventDefault()
    console.log("Save user")


    //json object
    let obj={
        ename :name,
        email :email,
        city :city,
        mobno :mobno,
    }
    console.log(obj)
  }
    return ( 
        <>
        <h2>Control Form</h2>

        <form onSubmit={usersave}>
      <table border={1}>
        <tr>
          <th>Name</th>
          <td><input type='text' onChange={(e)=>{setname(e.target.value)}}></input></td>
        </tr>


        <tr>
          <th>Email</th>
          <td><input type='eamil' onChange={(e)=>{setemail(e.target.value)}}></input></td>
        </tr>


        <tr>
          <th>City</th>
          <td><select onChange={(e)=>{setcity(e.target.value)}}>
            <option>Select City</option>
            <option>Pune</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <optio>Kalkata</optio>
            </select></td>
        </tr>


        <tr>
          <th>Mobno</th>
          <tr><input type='tel' onChange={(e)=>{setmobno(e.target.value)}}></input></tr>
        </tr>

        <tr>
          <td><input type='reset'></input></td>
          <td><input type='submit'></input></td>
        </tr>





      </table>
    </form>
        </>
     );
}

export default Controlform1;