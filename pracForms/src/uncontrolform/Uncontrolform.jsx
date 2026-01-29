import { useRef } from "react";

function Uncontrolform() {



    const nameref=useRef()
    const emailref=useRef()
    const cityref=useRef()
    const mobnoref=useRef()




    const usersave=(e)=>{
        e.preventDefault()
        console.log("save user")

        //json object
        let obj1={
            ename : nameref.current.value,
            email :emailref.current.value,
            city :cityref.current.value,
            mobno :mobnoref.current.value
        }

        console.log(obj1)
    }
    return ( 
        <>
        <h2>Uncontrol Form</h2>

    <form onSubmit={usersave}>
      <table border={1}>
        <tr>
          <th>Name</th>
          <td><input type='text' ref={nameref}></input></td>
        </tr>


        <tr>
          <th>Email</th>
          <td><input type='eamil' ref={emailref}></input></td>
        </tr>


        <tr>
          <th>City</th>
          <td><select ref={cityref}>
            <option>Select City</option>
            <option>Pune</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Kalkata</option>
            </select></td>
        </tr>


        <tr>
          <th>Mobno</th>
          <td><input type='tel' ref={mobnoref}></input></td>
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

export default Uncontrolform;