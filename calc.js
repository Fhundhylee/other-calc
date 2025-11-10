let button_values = []
let operators = ['C', "+", "-", '*', '/', '%', '=']
let input_display = document.getElementById('inputDisplay');
input_display.innerText = 0;
let output_display = document.getElementById('outputDisplay');
let buttons_parent = document.getElementById('buttons');
let operator_parent = document.getElementById('operator_buttons');

for(let i = 0; i < 10; i++){
    button_values.push(i)
}

const check_first_content = ()=>{
    // const input_display_content = input_display.innerText;
        if(input_display.innerText.length === 1 && input_display.innerText === '0'){
            input_display.innerText = ''
        }
}

const clear = () => {
    input_display.innerText = 0;
    output_display.innerText = ''
}

button_values.map((value, index)=>{
    let button_child = document.createElement('button')
    button_child.className = `button ${index}`
    button_child.innerText = value
    button_child.addEventListener('click', (event)=>{
        event.stopPropagation()
        // console.log(event.target.innerText
        check_first_content()
        input_display.append(event.target.innerText)
    })
    // console.log(button_child)
    buttons_parent.appendChild(button_child)
})

operators.map((value, index)=>{
    let button_child = document.createElement('button')
    button_child.className = `operator ${index}`
    button_child.innerText = value
    if(value === '='){
        button_child.value = value
        button_child.addEventListener('click', (event)=>{
            if(event.target.innerText === '='){
                try{
                    output_display.innerText = eval(input_display.innerText.trim().replace(' ', ''))
                }catch(err){
                    console.log(err)
                    clear()
                }
            }
        })
    }else if(value === 'C'){
        button_child.addEventListener('click', (event)=>{
            event.stopPropagation()
            if(event.target.innerText === 'C'){
                clear()
            }
        })
    }else{
        button_child.addEventListener('click', (event)=>{
            event.stopPropagation()
            check_first_content()
            if(input_display.innerText.length > 0 && input_display.innerText !== '0'){
                input_display.append(` ${event.target.innerText} `)
            }else{
                input_display.innerText = 0
            }
        })
    }
    // console.log(button_child)
    operator_parent.appendChild(button_child)
})

