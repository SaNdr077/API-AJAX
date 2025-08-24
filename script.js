const inpu = document.getElementById('inpu')
const add = document.getElementById('add')
const update = document.getElementById('update')
const ulTodo = document.getElementById('ulTodo')
let textTodo = ''

inpu.addEventListener('input', function(e){
textTodo = e.target.value
})

function getTodo(id, title, completed){
    let li = document.createElement('li')
    li.textContent = title
    ulTodo.appendChild(li)
    if(completed == true){
        li.style.color ='green'
    }else{li.style.color ='red'}
    
    
}

const getInfo = () =>{
 let http = new XMLHttpRequest()


 http.onreadystatechange = function(){
    if(this.readyState == 4){
        if(this.status == 200){
            let response = JSON.parse(http.response)
            response.map((Element) =>{
                getTodo(Element.id, Element.title, Element.completed)
            })
            
        }
    }
 }
 http.open('GET', 'https://jsonplaceholder.typicode.com/todos')
 http.send()
}




 function getTodoInfoBackend(){
    let http = new XMLHttpRequest()
    http.open('POST', 'https://jsonplaceholder.typicode.com/todos')
    
      let obj = {
        "userId": 1,
        "id": 222,
        "title": textTodo,
        "completed": true
      }
    let response = JSON.stringify(obj)
    http.send(response)
    
    
    

    http.onreadystatechange = function(){
        if(this.readyState == 4){
            if(this.status == 201){
                let response = JSON.parse(http.response)
                    getTodo(response.id, textTodo, response.completed)
            }
        }
     }
  
    
  
 }

add.addEventListener('click', function(){
    textTodo = inpu.value
    
    getTodoInfoBackend()
    inpu.value = ''
})
getInfo()









// https://jsonplaceholder.typicode.com/todos