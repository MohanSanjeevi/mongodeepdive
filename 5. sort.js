db.inventory.insertMany([
    {  item: 'pen',qty: 100, tags: ['school'], size: { h: 28, w: 35.5, uom: 'cm' } },
    {  item: 'book',qty: 10, tags: ['school'], size: { h: 28, w: 35.5, uom: 'cm' } },
    {  item: 'phone',qty: 300, tags: ['personal'], size: { h: 28, w: 35.5, uom: 'cm' } }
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

