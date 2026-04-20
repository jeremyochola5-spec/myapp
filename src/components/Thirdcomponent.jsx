import { useState } from "react";

const Thirdcomponent = () => {
    // declare state variables
    const [number, setNumber] = useState(20)
    const [marks, setMarks] = useState(83)
    const [school, setSchool] = useState("Modcom")
    const [name, setName] = useState("Jere")
    const [city, setCity] = useState("Kigali")
    const [lab, setLab] = useState("Higgs")

    // create function to update number
    const updatenumber = () => {
        setNumber(number * 5)
    }
    // function to update marks
    const updatemarks = () => {
        setMarks(marks + 4)
    }
    // function to update school
    const updateschool = () => {
        setSchool("Nairobi University")
    }

    // function to update name 
    const updatename = () => {
        setName("Kvaratskelia")
    }
    // function to update city 
    const updatecity = () => {
        setCity("Paris")
    }
    // function to update lab 
    const updatelab=()=>{
        setLab("Kifaru")
    }

    return (
        <div>
            <h1>Understanding React Hooks</h1>
            <h2>The current value is :{number}</h2>
            <button onClick={updatenumber}>  Update the number</button>
            <h2>The current marks is:{marks}</h2>
            <button onClick={updatemarks}> Update your marks</button>
            <h2>The current school is :{school}</h2>
            <button onClick={updateschool}>Update the school</button>
            <h2>The current name:{name}</h2>
            <button on onClick={updatename}>Update the name</button>
            <h2>The current city:{city}</h2>
            <button on onClick={updatecity}>Update the city</button>
            <h2>The current lab is : {lab}</h2>
            <button onClick={updatelab}>Update the Lab</button>
            
        </div>
    )
}
export default Thirdcomponent
