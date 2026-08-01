const express = require('express');
const app = express();
const PORT = 3000;
  // To read json give middleware 
app.use(express.json());
// for serving frontend file
app.use(express.static('public'));

//In-memory data array
let expenses = [];
let nextId = 1;

//1.GET - Welcome Message
app.get('/',(req,res)=>{
    res.send('Welcome to Expense Tracker API!');
});

//GET /api/expenses - Get All expenses

app.get('/api/expenses',(req,res)=>{
    res.json(expenses);
});

//Get Single expenses by id
app.get('/api/expenses/:id',(req,res)=>{
const id = parseInt(req.params.id);
const expense = expenses.find(e=>e.id===id);
if(!expense){
  return res.status(404).json({
message:'Expense not found'
  });
}
else{
    res.json(expense);
}
});

//2. POST /api/expenses - Create new expense
app.post('/api/expenses',(req,res)=>{
const {title,amount,category}=req.body;
// Validation : check title and amount 
if(!title || !amount){
 return res.status(400).json({message:' Title and message are required!'});
}
//New Object Creation
const newExpense = {
    id: nextId++,
    title,
    amount: parseFloat(amount),
    category
};
//Add in array
expenses.push(newExpense);
//Return response
res.status(201).json(newExpense);
});

//3.PUT /api/expense:id - Update expense
app.put('/api/expenses/:id',(req,res)=>{
const id = parseInt(req.params.id);
const expense = expenses.find(e=>e.id===id);
if(!expense){
    return res.status(404);
}else{
    expense.title = req.body.title || expense.title;
    expense.amount = req.body.amount ?parseFloat(req.body.amount): expense.amount;
    expense.category = req.body.category ||  expense.category;
}
return res.json(expense);
});

//DELETE /api/expenses/:id - Delete Expense
app.delete('/api/expenses/:id',(req,res)=>{
const id = parseInt(req.params.id);
const index = expenses.findIndex(e=>e.id===id);
if(index === -1){
    return res.status(404).json({message:'Expense not found'});
}
    expenses = expenses.filter(e=>e.id!==id);
    res.json({message:'Expense deleted successfully'});

});

//Start server
app.listen(PORT,()=>{
    console.log(`Server running on:${PORT}`);
})







