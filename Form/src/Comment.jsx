// import { useState } from "react" ;
// import "./Comment.css"
// export default function Comment(){

//   let [comments , setComments ] = useState ( [{
//     username:"@absingh" ,
//     remarks:"Great Work!" ,
//     rating:5 
//   }] ) ;

//  let   addNewComment = (comment) => {
//     setComments((currComments) => {
//       [...currComments , comment ]
//     })
//   }

//   return (
//     <>
//     <div>
//       <h3>All Comments</h3>
//       <div className="comment">
//         <span>{comments[0].remarks}</span>
        
//         <span>( rating = {comments[0].rating})</span>
//         <p>- {comments[0].remarks}</p>
//       </div>

//     </div>
//     <hr></hr>
//     <CommentsForm addNewComment={addNewComment} />

//     </>

//   )
// }

import { useState } from "react";
import CommentsForm from "./CommentsForm";
import "./Comment.css";

export default function Comment() {
  let [comments, setComments] = useState([
    {
      username: "@absingh",
      remarks: "Great Work!",
      rating: 5
    }
  ]);

  let addNewComment = (comment) => {
    setComments((currComments) => {
      return [...currComments, comment];   // FIXED
    });
  };

  return (
    <>
      <div>
        <h3>All Comments</h3>

        {comments.map((comment, idx) => (
          <div key={idx} className="comment">
            <span>{comment.username}</span>
            <span> (rating = {comment.rating})</span>
            <p>- {comment.remarks}</p>
          </div>
        ))}
      </div>

      <hr />

      <CommentsForm addNewComment={addNewComment} />
    </>
  );
}
