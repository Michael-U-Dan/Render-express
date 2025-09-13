const fetchNotes = async () => {
  try {
    const response = await axios.get("http://127.0.0.1:4300");

    console.log("✅ Notes received from server:", response.data);

    const notesList = response.data;

    const notesListTag = document.getElementById("view-notes-list");
    notesListTag.innerHTML = "";

    notesList.forEach(note => {
      console.log("🔍 Rendering note:", note); // Important debug

      const tag = `
        <li class="view-notes-block">
          <div>${note.notes}</div>
          <div class="view-notes-author">Author: ${note.author}</div>
        </li>
      `;

      notesListTag.innerHTML += tag;
    });

  } catch (error) {
    console.error("❌ Failed to fetch notes:", error);
    alert("Failed to load notes.");
  }
};

fetchNotes();













// const fetchNotes = async () => {
//   try {
//     const response = await axios({
//       url: "http://127.0.0.1:4300",
//       method: "GET",
//     });

//     const notesList = response.data;

//     const notesListTag = document.getElementById("view-notes-list");
//     console.log(notesListTag);

//     if (!notesListTag) {
//       console.error("Element with ID 'view-notes-list' not found.");
//       return;
//     }

//     // Clear existing content
//     notesListTag.innerHTML = "";

//     for (let i = 0; i < notesList.length; i++) {
//       const note = notesList[i];

//       const tag = `
//         <li class="view-notes-block">
//           <div>${note.notes}</div>
//           <div class="view-notes-author">${note.author}</div>
//         </li>
//       `;

//       notesListTag.innerHTML += tag;
//     }
//   } catch (error) {
//     console.error("Error fetching notes:", error);
//     alert("Failed to load notes. Please check your server.");
//   }
// };

// fetchNotes();






// const fetchNotes =async () => {
//     const response = await axios ({
//         url: "http://127.0.0.1:4300",
//         method: "GET"
//     });
// const notes = response.data;




//     const notesListTag = document.getElementById("view-notes-list");
//     console.log(notesListTag);
//     // Clear any existing content
//     notesListTag.innerHTML = "";

//     for (let i = 0; i < notesList.length; i++) {
//         const note = notesList[i];

//         const tag = `
//             <li class="view-notes-block">
//            <div>${notesList[i].notes}</div>
//                 <div class="view-notes-author"> ${notesList[i].author}</div>
//             </li>
                  
//         `;

//  notesListTag.innerHTML +=tag;
        
//     }
// };

// fetchNotes();






// I initially fetched the notes through the codes below
// const fetchNotes = () => {
//     const notesList = [
//         {
//             notes: "This is new notes! Hi everyone. Let's keep learning.",
//             author: "MC Dan"
//         },
//         {
//             notes: `A Man for All Seasons," a play written
//             by Robert Bolt, retells the historic events surrounding 
//             Sir Thomas More, the Chancellor of England who remained silent regarding Henry VIII's divorce. 
//             Because More would not take an oath that would have essentially
//             endorsed the king's separation from the church in Rome, the Chancellor was imprisoned,
//             tried, and eventually executed.`,
//             author: "MC Dan"
//         },
//     ];

//     const notesListTag = document.getElementById("view-notes-list");
//     console.log(notesListTag);
//     // Clear any existing content
//     notesListTag.innerHTML = "";

//     for (let i = 0; i < notesList.length; i++) {
//         const note = notesList[i];

//         const tag = `
//             <li class="view-notes-block">
//            <div>${notesList[i].notes}</div>
//                 <div class="view-notes-author"> ${notesList[i].author}</div>
//             </li>
                  
//         `;

//  notesListTag.innerHTML +=tag;
        
//     }
// };

// fetchNotes();