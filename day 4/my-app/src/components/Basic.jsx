// import { useEffect, useState } from "react";
// function Basic() {
//     const [data, setData] = useState(null);
//     useEffect(() => {
//         async function getApp() {
//             try {
//                 const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//                 const data = await response.json();
//                 console.log(data);
//                 setData(data);
//             } catch (error) {
//                 console.error("Failed to load data:", error);
//             }
//         }
//         getApp();
//     }, [data])
//     return (
//         <>
//             <h1>HI</h1>
//             {data && <p>
//                 {data.title}
//                 {data.id}
//             </p>
//             }
//         </>
//     )
// }
// export default Basic;


import { useState } from "react";

function Basic() {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [mail, setMail] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        alert(`Name: ${name}\nAge: ${age}\nMail: ${mail}`);
    }

    return (
        <div style={{
            width: "350px",
            margin: "50px auto",
            padding: "25px",
            border: "1px solid gray",
            borderRadius: "10px"
        }}>

            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{ width: "100%", padding: "8px", margin: "10px 0" }}
                />

                <label>Age:</label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    style={{ width: "100%", padding: "8px", margin: "10px 0" }}
                />

                <label>Email:</label>
                <input
                    type="email"
                    value={mail}
                    onChange={(e) => setMail(e.target.value)}
                    required
                    style={{ width: "100%", padding: "8px", margin: "10px 0" }}
                />

                <button type="submit" style={{
                    width: "100%",
                    padding: "10px",
                    backgroundColor: "blue",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}>
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Basic;