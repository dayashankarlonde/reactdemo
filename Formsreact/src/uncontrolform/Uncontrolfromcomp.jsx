import { useRef, useState } from "react";

function Uncontrolformcomp() {

    const nameref=useRef()
    const emailref=useRef()
    const mobnoref=useRef()
    const cityref=useRef()


    const saveuser=(e)=>{
        e.preventDefault()
        console.log("save user")
        // console.log(nameref.current.value)
        // console.log(emailref.current.value)
        // console.log(mobnoref.current.value)
        // console.log(cityref.current.value)

        const obj1={
        ename: nameref.current.value,
        email :emailref.current.value,
        mob_no:mobnoref.current.value,
        city:cityref.current.value
        }  
        console.log(obj1)
    }



    return ( 
        <>
        <h2>Uncontrol Form</h2>
        <form onSubmit={saveuser}>
            <table border={1}>
                <tr>
                    <th>Name</th>
                    <td><input type="text" ref={nameref}></input></td>
                </tr>

                <tr>
                    <th>email</th>
                    <td><input type="email" ref={emailref} ></input></td>
                </tr>

                <tr>
                    <th>Mobile No</th>
                    <td><input type="tel" ref={mobnoref}></input></td>
                </tr>

                <tr>
                    <th>City</th>
                    <td><select ref={cityref}>
                        <option>Select City</option>
                        <option>Amravati</option>
                        <option>Pune</option>
                        <option>Paratwada</option>
                        <option>Mumbai</option>
                        </select></td>
                </tr>

                <tr>
                    <th><input type="reset"></input></th>
                    <th><input type="submit" value="register"></input></th>
                </tr>
            </table>
        </form></>
     );
}

export default Uncontrolformcomp;

    // save data in json form
    // control                                                 uncontrol
    // react                                                   DOM
    // useState                                                useRef
    // event : Onchange()                                      refernce: ref
    // e.target.value                                          ref_name.current.value
//    event: onsubmit()                                        event : Onsubmit()  
// stop refresh : e.preventDefault()                           stop refresh : e.preventDefault()
// easy validation(used efficiently)                           less flexible(rarely)