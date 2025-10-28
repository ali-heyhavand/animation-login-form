const container = document.querySelector(".container")
const bntRegister = document.querySelector(".register-btn")
const btnLogin = document.querySelector(".login-btn")

bntRegister.addEventListener('click' , () => {
    container.classList.add('active')
})
btnLogin.addEventListener('click' , () => {
    container.classList.remove('active')
})

