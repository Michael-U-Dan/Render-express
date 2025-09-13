// const createNotes =()=>{
//     const notesText =document.getElementById("note-text").value;
//      const authorText =document.getElementById("author-text").value;

//      console.log(notesText);
//      console.log (authorText);
// }








// const { default: axios } = require("axios");
// async function createNotes () {
//     const notesText =document.getElementById("note-text").value;
//      const authorText =document.getElementById("author-text").value;

//      const response = await axios({
//          url: "http://127.0.0.1:4300",
//          method:"POST",
//          data:{

//              notes: notesText ,
//              author:authorText,
//          },
//      })

//      console.log(response);
// };


async function createNotes() {
  const notesText = document.getElementById("note-text").value;
  const authorText = document.getElementById("author-text").value;

  try {
    const response = await axios({
      url: "http://127.0.0.1:4300",  
      method: "POST",
      data: {
        notes: notesText,
        author: authorText,
      },
    });
  // ✅ Alert on success
    alert("✅ Note successfully saved!");
    console.log("Note created:", response.data);

  } catch (error) {
    // ❌ Alert on error
    alert("❌ Failed to save the note. Please try again.");
    console.error("Error creating note:", error);
  }
}




    //to get alert
// if (response.data === true){
//     alert("notes successfully saved!")
// }else{
//     alert("Something went wrong")
// }





    //this works fine but i want to get alert.
//     console.log("Note created:", response.data);
//   } catch (error) {
//     console.error("Error creating note:", error);
//   }
// }


