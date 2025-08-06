// let input = document.querySelector(".input");
// let search_btn = document.querySelector(".search_btn");
// let str = "";
// let keysvalue = "";
// let sanitize ="";

// async function generate_option(query) {
//     try {

//         let api = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${query}&limit=5&namespace=0&format=json&origin=*`);
//         if (api.ok) {
//             let api_result = await api.json();
//             console.log(api_result);
//             display_suggestions(api_result[1]);
//         } else {
//             console.error("API Error:", await api.text());
//         }
//     } catch (error) {
//         console.log("Fetching error:", error);
//     }
// }

// function display_suggestions(suggestions) {

//     const suggestionBox = document.querySelector(".suggestions");
//     suggestionBox.innerHTML = ""; // Clear previous suggestions
//     suggestions.forEach(suggestion => {
//         let suggestionItem = document.createElement("li");
//         suggestionItem.textContent = suggestion;
//         suggestionBox.appendChild(suggestionItem);
//         suggestionItem.addEventListener('click',()=>
//     {
//         input.value=suggestion;
//         suggestionBox.innerHTML=" ";  
//     })
//     });
// }


// input.addEventListener('keydown', (target) => {
//     keysvalue += target.key;

//     // if(target.key === "Backspace"){
//     //  keysvalue.remove(target)
//     // }
//     str.replace(/Enter|Shift|Tab|Ctrl|Alt|Backspace/g, "").trim();
//   if (target.key === "Enter") {
    
//         input.value = ""; 
//     }
//     else
//     {
//         str.replace(/Enter|Shift|Tab|Ctrl|Alt|Backspace/g, "").trim();
//         console.log("Sanitized input:", keysvalue);
//         generate_option(str);
//     }
// });





















let input = document.querySelector(".input");
let search_btn = document.querySelector(".search_btn");
let keysvalue = ""; // Stores the sanitized input

async function generate_option(query) {
    try {
        let api = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${query}&limit=5&namespace=0&format=json&origin=*`);
        if (api.ok) {
            let api_result = await api.json();
            console.log(api_result);
            display_suggestions(api_result[1]);
        } else {
            console.error("API Error:", await api.text());
        }
    } catch (error) {
        console.log("Fetching error:", error);
    }
}

function display_suggestions(suggestions) {
    const suggestionBox = document.querySelector(".suggestions");
    suggestionBox.innerHTML = ""; // Clear previous suggestions
    suggestions.forEach(suggestion => {
        let suggestionItem = document.createElement("li");
        suggestionItem.textContent = suggestion;
        suggestionBox.appendChild(suggestionItem);
        suggestionItem.addEventListener('click', () => {
            input.value = suggestion;
            suggestionBox.innerHTML = "";  // Clear the suggestion box after selection
        });
    });
}

input.addEventListener('input', (target) => {
    keysvalue = input.value.trim(); // Update keysvalue with the current input value

    // Sanitize input: remove any unwanted characters (optional)
    let sanitizedInput = keysvalue.replace(/[^a-zA-Z0-9\s]/g, "");

    // If the sanitized input is not empty, generate options
    if (sanitizedInput.length > 0) {
        generate_option(sanitizedInput);
    } else {
        // Clear the suggestions if input is empty
        document.querySelector(".suggestions").innerHTML = "";
    }
});

input.addEventListener('keydown', (target) => {
    if (target.key === "Enter") {
        input.value = "";  // Clear the input on Enter
        document.querySelector(".suggestions").innerHTML = "";  // Clear suggestions
    }
});
