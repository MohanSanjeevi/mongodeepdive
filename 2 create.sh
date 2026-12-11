1. create :
   db.inventory.insertOne({  item: 'canvas',qty: 100, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } });
   db.inventory.insertOne({  item: 'canvas',qty: 10, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } });
   db.inventory.insertOne({  item: 'canvas',qty: 300, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } });
   db.inventory.insertOne({  item: 'canvas5',qty: 300, tags: ['Red'], size: { h: 28, w: 35.5, uom: 'cm' } });
db.inventory.insertMany([
{  item: 'canvas1',qty: 100, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } },
{  item: 'canvas2',qty: 10, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } },
   {  item: 'canvas3',qty: 300, tags: ['cotton'], size: { h: 28, w: 35.5, uom: 'cm' } }
]);