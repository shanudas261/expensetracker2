document.addEventListener('DOMContentLoaded',function(){
    const form=document.getElementById('loginform')
    const ul=document.getElementsByTagName('ul')[0]
    
    form.addEventListener('submit',function(event){
        event.preventDefault()
        //take inputs
        const expense=event.target.expense.value
        const description=event.target.description.value
        const category=event.target.category.value
        

        console.log(expense,description,category)

        //get all expenses form local storage
        let expenses=JSON.parse(localStorage.getItem('expenses'))||[]

        //save it in the local storage
        const details={
            expense:expense,
            description:description,
            category:category
        }
        
        // add existing insputs and localstorage inputs
        expenses.push(details)

        localStorage.setItem('expenses',JSON.stringify(expenses))

        //add it to the ui
        
        const li=document.createElement('li')
        li.innerHTML=`<span class="expense-text">${expense}-${description}-${category} </span><button>Delete</button> <button>Edit</button>`
        ul.appendChild(li)

        //reset the form
        form.reset()
})
    

    ul.addEventListener('click',function(event){
        if(event.target.textContent=='Delete'){

            //li to be deleted
            const li=event.target.parentElement
            
            //take the text
            const text=li.querySelector('.expense-text').textContent.trim()

            //delete from the ui
            li.remove()

            //remove from local storage
            let expenses=JSON.parse(localStorage.getItem('expenses'))||[]

            expenses=expenses.filter(item=>{
                return `${item.expense}-${item.description}-${item.category}`!==text
            })

            localStorage.setItem('expenses',JSON.stringify(expenses))


        }
        if(event.target.textContent=='Edit'){
            const li=event.target.parentElement
            //take the li text to be edited
            const text=li.querySelector('.expense-text').textContent.trim()
            
            //take the ech input to be edited
            const parts=text.split('-')
            const expense=parts[0]
            const description=parts[1]
            const category=parts[2]

            //fill the inputs on the form fiel
            form.expense.value=expense
            form.description.value=description
            form.category.value=category

            //remove the li from the ui
            li.remove()
            
            //remove from the local storage
            let expenses=JSON.parse(localStorage.getItem('expenses'))||[]

            expenses=expenses.filter(each=>{
                return `${each.expense}-${each.description}-${each.category}`!==text
            })
            localStorage.setItem('expenses',JSON.stringify(expenses))


        }
    })
})