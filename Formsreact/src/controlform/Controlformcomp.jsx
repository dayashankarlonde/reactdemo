import { useState } from "react";

function Controlformcomp1() {

    const[name,setname]=useState("")
    const[email,setemail]=useState("")
    const[mobno,setmobno]=useState("")
    const[city,setcity]=useState("")


    // const updatename=()=>{
    //     setname(e.target.value)
    


    const saveuser=(e) =>{
        e.preventDefault()
        console.log("save user")
        // console.log(name)
        // console.log(email)
        // console.log(mobno)
        // console.log(city)


        let obj={
            //modelfiledname:setname(e.target.value)
            ename:name,
            email : email,
            mobile_no: mobno,
            city :city
        }
        console.log(obj)

    }
    return (  
        <>
        <h2>Controle Comp1</h2>

        <form onSubmit={saveuser}>
            <table border={1}>
                <tr>
                    <th>Name</th>
                    <td><input type="text" onChange={(e)=>{
                    setname(e.target.value)}}></input></td>
                </tr>

                <tr>
                    <th>email</th>
                    <td><input type="email" onChange={(e)=>{
                    setemail(e.target.value)}}></input></td>
                </tr>

                <tr>
                    <th>Mobile No</th>
                    <td><input type="tel" onChange={(e)=>{
                    setmobno(e.target.value)}}></input></td>
                </tr>

                <tr>
                    <th>City</th>
                    <td><select onChange={(e)=>{
                    setcity(e.target.value)}}>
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
        </form>
        <br></br>


        {/* name : {name}<br></br>
        email :{email}<br></br>
        mobno :{mobno}<br></br>
        city :{city}<br></br>
        <br></br><br></br><br></br><br></br><br></br><br></br><br></br> */}
       
            </>
    );
}

export default Controlformcomp1;

    // save data in json form
    // control                                                 uncontrol
    // react                                                   DOM
    // useState                                                useRef
    // event : Onchange()                                      refernce: ref
    // e.target.value                                          ref_name.current.value
//    event: onsubmit()                                        event : Onsubmit()  
// stop refresh : e.preventDefault()                           stop refresh : e.preventDefault()   
// easy validation(used efficiently)                           less flexible(rarely)