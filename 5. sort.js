db.inventory.insertMany([
    {  item: 'pen',qty: 100, tags: ['school'], size: { h: 28, w: 35.5, uom: 'cm' } },
    {  item: 'book',qty: 10, tags: ['school'], size: { h: 28, w: 35.5, uom: 'cm' } },
    {  item: 'phone',qty: 300, tags: ['personal'], size: { h: 28, w: 35.5, uom: 'cm' } }
]);


db.student.insertMany([
    {  name: 'John',age: 34, phone: 1231234234, email:"", address: {street: "sardinia", suite:320, zip:3232, state:"tx", city:"RR" } },
    {  name: 'rock',age: 35, phone: 1231412, email:"", address: {street: "juna", suite:43, zip:5543, state:"CA", city:"RR" } },
    {  name: 'mary',age: 12, phone: 5334123, email:"", address: {street: "rockit", suite:564, zip:654, state:"MA", city:"RR" } },
    {  name: 'junie',age: 22, phone: 2102342, email:"", address: {street: "param", suite:6424, zip:64446, state:"IL", city:"RR" } },
]);



db.inventory.find().sort({qty:-1}) // decrement order
db.inventory.find().sort({qty:1}) // increment order

db.inventory.find().limit(1) // limit to single record
db.inventory.find().limit(2) // limit to two records


db.inventory.find().skip(1) // skip 1 record
db.inventory.find().skip(5) // skips 5 records

pageNo:
1 to 8;
no =8;

    db.blogs.find().skip((pageNo-1)*no).limit(no)

db.inventory.find({name:{$exists:true}});
db.inventory.find({name:{$exists:false}});


db.student.find({age:{$mod:[2,1]}}); // Odd
db.student.find({age:{$mod:[2,0]}}); //Even



