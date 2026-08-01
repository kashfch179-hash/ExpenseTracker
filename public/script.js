// Define API Route URL
const API = '/api/expenses';
//select html element
const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');

// Fetch and Display All Expenses

async function getExpense(){
     // Send GET request to server
    const res = await fetch(API);
    const data = await res.json();

    // Reset the list to avoid duplication
    expenseList.innerHTML='';

    // if array is empty
    if(data.length===0){
        expenseList.innerHTML='<li>No Expenses yet!</li>';
        return;
    }
    //Make <li> dynamic tag for every expense
    data.forEach(expense=>{
      const li = document.createElement('li');
      li.innerHTML = `
      <div>
      <strong>${expense.title}</strong>-$${expense.amount};
      <small>(${expense.category})</small>
      </div>
      <div class = "action">
      <button class="btn-edit" onclick = "editExpense(${expense.id},'${expense.title}',${expense.amount},'${expense.category}')">Edit</button>
      <button class = "btn-delete" onclick = "deleteExpense(${expense.id})">Delete</button>
      </div>
        `;
        expenseList.appendChild(li);

    });
}
 getExpense();
// Add New Expense (POST)
expenseForm.addEventListener('submit',async(e)=>{
        e.preventDefault();
        //Take input values
        const title = document.getElementById('title').value; 
        const amount = document.getElementById('amount').value;   
        const category = document.getElementById('category').value;
        
        //Send the post request to backend
        await fetch(API,{
            method:'POST',
            headers:{
                'Content-Type': 'application/json'
            },
        body:JSON.stringify({title,amount,category})

        });
        //Clear the form and refresh list
     expenseForm.reset();
     getExpense();

});

//Delete Expense
async function deleteExpense(id) {
    if(confirm('Are u sure u want to delete this?')){
        await fetch(`${API}/${id}`,{
             method:'DELETE'
        });
        getExpense(); 
    }
}

//Update Expense (PUT)
async function editExpense(id,oldtitle,oldamount,oldcategory) {
    const newTitle = prompt('Edit Title:',oldtitle);
    const newAmount = prompt('Edit Amount:',oldamount);
    const newCategory = prompt('Edit Category:',oldcategory);

    //check if user cancel
    if(newTitle && newAmount){
        await fetch(`${API}/${id}`,{
            method:'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
        body:JSON.stringify({title:newTitle,amount:newAmount,category:newCategory})

        
    });
    getExpense(); // Update List
}
}
