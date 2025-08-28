import express from 'express';
const app=express();
const port=3000;

app.use(express.json());


const items=[{ id: 1, name: 'Item 1', description: 'Description of Item 1' }];
//Routes

//get all items
app.get('/items', (req,res)=>{
   res.json({items});
});

// get item by id
app.get('/item/:id',(req,res)=>{
   const id=parseInt(req.params.id,10);
   const item=items.find(i=>i.id===id);
   if(item){
    res.json({item});
   }
   else {
    res.status(404).json({message: 'Item not found'});
   }
});

// add new item
app.post('/items', (req, res) => {
    const { name, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ message: 'Name and description are required' });
    }
    const newItem = {
      id: items.length + 1,
      name,
      description
    };
    items.push(newItem);
    res.status(201).json({ message: 'Item added', x: newItem });
    console.log(req.body);
  });
  
// update item by id
app.put('/item/:id',(req,res)=>{
   const id=parseInt(req.params.id);
   const {name,description}=req.body;
   const item =items.find(i=>i.id===id);
   if(item){
    item.name=name||item.name;
    item.description=description||item.description;
    res.json({message:'item updated',item});
   }
   else {
    res.status(404).json({message:'Item not found'});
   }
});


//delete item by id
app.delete('/item/:id',(req,res)=>{
   const id=parseInt(req.params.id);
   const index=items.findIndex(i=>i.id===id);
   if(index!==-1){
    items.splice(index,1);
    res.json({message:'item deleted'});
   }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });

  