import OpenAI from 'openai';
const apiKey = import.meta.env.VITE_OPENAI_API_KEY

const openAI = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true
})
//get language from form data/session storage



//on country click, update chosen language 
function getLanguage(){
    const s = sessionStorage.getItem("chosenLanguage") 
    return s ? JSON.parse(s) : null
}

function setLanguage(lang){
    sessionStorage.setItem("chosenLanguage", JSON.stringify(lang))
}

function getHistory(){
    try {
        const s = sessionStorage.getItem("chatHistory") 
        return s ? JSON.parse(s) : null
    }catch{
        return null
    }
}

function setHistory(arr){
    sessionStorage.setItem("chatHistory", JSON.stringify(arr))}

// else{
//     const countryRadios = document.querySelectorAll('input[name="choice"]')
//     countryRadios.forEach(radio => {
//     if(radio.checked){
//         selected = radio.value
//     }
// })
// }

// render chat from session


//initialise messages array


// function renderChat(){
//     if(!JSON.parse(sessionStorage.getItem("chatHistory")))
//         {
//             sessionStorage.setItem("chatHistory", JSON.stringify(messages))
//         }else{
//             for(let i=1; i<messages.length; i++){
//                 messages.content
//                 if(messages[i].role === "user"){
//                     document.getElementById("chat-area").innerHTML+=`
//                     <div class="user"> ${messages[i].content}</div>
//                     `
//                 }else{
//                     document.getElementById("chat-area").innerHTML+=`
//                     <div class="system"> ${messages[i].content}</div>
//                     `
//                 }
                
//             }
//         }
// }
// renderChat()
// console.log("bp1",JSON.parse(sessionStorage.getItem("chatHistory")))

//clear user input


function clearInput(){
    document.getElementById("user-input-chat").value=null
 }
 
 
 function scrollToBottomSmooth(containerId) {
    const container = document.getElementById(containerId);
    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });
}



// main code
let messages
let userChat = [{
    role: "system",
    content: "Type anything out and I will reply in your desired language!"
}]
setUserChat(userChat)
let initialPrompt

function renderChat(){
    const area = document.getElementById('chat-area')
    area.innerHTML = ''
    if(userChat){
    for (let i = 0; i < userChat.length; i++) {
        const m = userChat[i]
        area.innerHTML += `
        <div class="${m.role}-message-wrapper">
            <div class="${m.role}">${m.content}</div>
        </div>
        `
      }}
    }
function setUserChat(arr){
    sessionStorage.setItem("userChat", JSON.stringify(arr))
}

function getUserChat(){
    try {
        const s = sessionStorage.getItem("userChat") 
        return s ? JSON.parse(s) : []
    }catch{
        return null
    }
}
userChat = getUserChat()
messages = getHistory() 
 if(!messages){
    messages = [
        {
            role: "system",
            content: `Helpful translation assistant`
        }
        ]
}

renderChat()

//selecting country and changing initial prompt
document.getElementById("chat-country-selection").addEventListener("click", (e) => {
    setLanguage(e.target.id)
    initialPrompt = `please reply me in ${getLanguage()}`
    console.log("selected language set", getLanguage())
})


//on text submit render user text
document.getElementById("send-text").addEventListener("click", async ()=>{
    if(getLanguage() && document.getElementById("user-input-chat").value !== ""){
           //add user input to messages
    console.log("userinput",document.getElementById("user-input-chat").value)
    messages.push({
        role: "user",
        content: document.getElementById("user-input-chat").value + initialPrompt
    })

    userChat.push({
        role: "user",
        content: document.getElementById("user-input-chat").value
    })

    setUserChat(userChat)
    console.log("user input in messages", messages)
    //set new chat history
    setHistory(messages)
    //render new chat history
    renderChat()
  
    scrollToBottomSmooth("chat-area")    
    clearInput()
    //query chatgpt
    const res = await openAI.chat.completions.create({
    model:"gpt-4",
    messages: messages
})
    //set response into history
    messages.push({
        role: "system",
        content: res.choices[0].message.content
    })

    userChat.push({
        role: "system",
        content: res.choices[0].message.content
    })
    setUserChat(userChat)

    console.log("raw data", res)
    console.log("aioutput ", messages)
    setHistory(messages)
    renderChat()
    scrollToBottomSmooth("chat-area")    

}else{
    alert("select a damn country")
}
 
})

