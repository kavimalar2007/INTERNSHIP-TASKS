// // // import { useState } from "react";

// // // function Counter() {

// // //     const [attendance, setAttendance] = useState(75);
// // //     const [name, setName] = useState("kavi");
// // //     const [age, setAge] = useState(18);
// // //     const [message, setMessage] = useState("hello world")

// // //     function increment() {
// // //         setAttendance(attendance + 5)
// // //         console.log(attendance);
// // //     }
// // //     function nameChange() {
// // //         setName("kavimalar");
// // //         console.log(name);
// // //     }
// // //     function ageIncrement() {
// // //         setAge(age + 1);
// // //         console.log(age);
// // //     }
// // //     function messageChange() {
// // //         setMessage("hi this is my first react project");
// // //         console.log(message);
// // //     }
// // //     return (
// // //         <>
// // //             <h1>{attendance}</h1>
// // //             <button onClick={increment}>Increment</button>
// // //             <h1>{name}</h1>
// // //             <button onClick={nameChange}>NameChange</button>
// // //             <h1>{age}</h1>
// // //             <button onClick={ageIncrement}>AgeChange</button>
// // //             <h1>{message}</h1>
// // //             <button onClick={messageChange}>MessageChange</button>
// // //         </>
// // //     )
// // // }
// // // export default Counter;

// // import { useState } from "react";
// // function Counter() {
// //     const [name, setName] = useState({
// //         name: "kasthuri",
// //         age: 20,
// //         marks: 90
// //     });

// //     function incrementButton() {
// //         setName((prev) => ({
// //             ...prev,
// //             name: "kas"
// //         }));

// //     }
// //     function ageIncrement() {
// //         setName((prev) => ({
// //             ...prev,
// //             age: 20
// //         }));

// //     }
// //     function marksIncrement() {
// //         setName((prev) => ({
// //             ...prev,
// //             marks: prev.marks + 5
// //         }));

// //     }
// //     function resetbutton() {
// //         setName((prev) => ({
// //             ...prev,
// //             marks: 0
// //         }))
// //     }

// //     return (
// //         <>
// //             <h1>{name.name}</h1>
// //             <h2>{name.age}</h2>
// //             <h2>{name.marks}</h2>

// //             <button onClick={incrementButton}>
// //                 Change Name
// //             </button>
// //             <button onClick={ageIncrement}>
// //                 age
// //             </button>
// //             <button onClick={marksIncrement}>
// //                 marks
// //             </button>
// //             <button onClick={resetbutton}>
// //                 reset
// //             </button>
// //         </>
// //     )
// // }
// // export default Counter;

// import { useEffect, useState } from "react";
// function Counter() {
//     const [attendance, setAttendance] = useState(0)
//     useEffect(() => {
//         console.log("hi from useeffect")
//     }, [attendance])
//     function increment() {
//         setAttendance(attendance + 1)
//     }
//     return (
//         <>
//             <h1>hi</h1>
//             <h1>hi</h1>
//             <h1>attendance:{attendance}</h1>
//             <button onClick={increment}>Increment</button>
//         </>
//     );
// }
// export default Counter;

import { useState, useEffect } from "react";

function Counter() {
    const [attendance, setAttendance] = useState(0);
    useEffect(() => {
        console.log("hi frrom useEffect")
    }, [attendance])
    function increment() {
        setAttendance(attendance + 1);
    }
    return (
        <>
            <h1>hi</h1>
            <h1>hi</h1>
            <button onClick={increment}>Increment</button>
        </>
    );
}
export default Counter;