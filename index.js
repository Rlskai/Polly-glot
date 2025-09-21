
const form = document.getElementById("language-form")
const translateBtn = document.getElementById("translate-btn")
const formData = new FormData(form)
document.getElementById('text-to-translate').value = null

let textToTranslate
let chosenLanguage


translateBtn.addEventListener("click", ()=>{
    
        textToTranslate = document.getElementById("text-to-translate").value
        const formData = new FormData(form)
        chosenLanguage = formData.get('language')
        sessionStorage.setItem("userPreferences", JSON.stringify({
            textToTranslate,
            chosenLanguage
        }))
    

})

