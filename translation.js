import OpenAI from 'openai';
const apiKey = import.meta.env.VITE_OPENAI_API_KEY

const openAI = new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true
})

let userPreferences = JSON.parse(sessionStorage.getItem("userPreferences"))
let translatedText

let messages = [
    {
        role: "system",
        content: `your sole purpose is to translate each word the user sends from english to ${userPreferences.chosenLanguage} UNLESS text is not translatable in which case you will respond with the following "Sorry, your text cannot be translated" in english`
    },
    {
        role: "user",
        content: `${userPreferences.textToTranslate} 
       
        `
    }
 ]

const res = await openAI.chat.completions.create({
    model: "gpt-4",
    messages: messages
})
translatedText = res.choices[0].message.content
document.getElementById("original-text").innerHTML=userPreferences.textToTranslate
document.getElementById("your-translation").innerHTML=translatedText
