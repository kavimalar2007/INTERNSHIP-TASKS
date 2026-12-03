// import { useState, useEffect } from "react";

// function CallApi() {
//     const [post, setPost] = useState(null);

//     useEffect(() => {
//         function fetchData() {
//             fetch("https://jsonplaceholder.typicode.com/posts", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     title: "My First Post",
//                     body: "This is my API data",
//                     userId: 1,
//                 }),
//             })
//                 .then((response) => response.json())
//                 .then((data) => {
//                     setPost(data);
//                 })
//                 .catch((error) => {
//                     console.log(error);
//                 });
//         }

//         fetchData();
//     }, []);

//     return (
//         // <div>
//         //     <h1>POST API Data</h1>

//         //     {post && (
//         //         <div>
//         //             <p>Date: {new Date().toLocaleDateString()}</p>
//         //             <p>Title: {post.title}</p>
//         //             <p>Data: {post.id}</p>
//         //             <p>Body: {post.body}</p>
//         //         </div>
//         //     )}
//         // </div>
//     );
// }

// export default CallApi;
