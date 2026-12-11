1. db.inventory.find();

2. db.inventory.find({qty:90});
3. db.inventory.find({tags: {$in: ['C', 'Red'] } });
4. db.inventory.find({$or:[{tags:'Red'}, {qty: {$lt:80} }]});
5. db.inventory.findAny({$or:[{tags:'Red'}, {qty: {$lt:80} }]});
6. db.inventory.find().limit(1);
7. db.inventory.find().skip(1);
8. db.inventory.find().sort({qty:-1})

