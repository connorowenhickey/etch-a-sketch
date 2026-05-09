const container = document.querySelector('.container')

const number = document.querySelector('#number')

number.addEventListener('click', () => {
    let userNumber = prompt('How many boxes do you want? Pick between 2 to 100.')
    while (userNumber > 100 || userNumber < 2) {
        alert('Number is invalid. It must be between 2 to 100.')
        userNumber = prompt('How many boxes do you want? Pick between 2 to 100.')
    }

    while (container.firstChild) {
        container.removeChild(container.firstChild)
    }
    
    for (let i=0; i<userNumber; i++) {
        for (let j=0; j<userNumber; j++) {
            const div = document.createElement('div')
            div.className = 'box'
            div.style.width = (960/userNumber)+'px';
            div.style.height= (960/userNumber)+'px';
            container.appendChild(div)


            div.addEventListener('mouseenter', () => {
                div.style.backgroundColor = 'black'
            })
            div.addEventListener('mouseleave', () => {
                div.style.backgroundColor = 'cyan'
            })
        }
    }
})
