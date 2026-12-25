const venues = {
 airport: ['Da Nang International Airport', 'Da Nang International Airport Terminal 2', 'airport'],
 rolls: ['Donald Trung', '10928673274450084095', 'roll', ['Pork and herb rice-paper rolls','Roast pork rolls','Bò né · sizzling beef','Bò bắp · beef shank']],
 villa: ['Villa Soleil Hoi An', 'Villa Soleil Hoi An Vietnam', 'villa'],
 tailor: ['Peace Cloth', 'Peace Cloth Shop Hoi An Vietnam', 'tailor'],
 japan: ['Japanese Covered Bridge', 'Japanese Covered Bridge Hoi An Vietnam','japan'],
 walk: ['Japanese Covered Bridge', 'Japanese Covered Bridge Hoi An Vietnam','lanterns'],
 anhoi: ['An Hội Bridge', 'An Hoi Bridge Hoi An Vietnam','river'],
 cho: ['Chợ Quê Riverside','18389145935135755746','cho',['Spring rolls','Fish dishes','Beef dishes']],
 banh: ['Bánh Mì Phượng','15137967760032164311','banh',['Bánh mì thập cẩm · mixed fillings','BBQ pork bánh mì','Fresh coconut']],
 town:['Hoi An Old Town','Hoi An Ancient Town Vietnam','street'],
 lunch:['Lunch',null,'town'],
 spa:['Five Senses','Five Senses Spa Hoi An Vietnam','spa'],
 metta:['Metta','Metta Spa Hoi An Vietnam','spa'],
 boat:['Lantern boat ride','Hoi An lantern boat ride Bach Dang Hoi An Vietnam','boat'],
 glory:['Morning Glory Original','14036831278781836377','rest',['White rose dumplings','Fried crab wontons','Hoi An chicken rice','Crispy whole red snapper','Morning glory with garlic']],
 matcha:['Magicha.Zenbar','6311674940630298269','matcha',['Matcha with ice cream','House teas']],
 egg:['Uncle Huan Coffee','18259357196050068','egg',['Egg coffee','Salted coffee','Banana cake']],
 faifo:['Faifo Coffee','15998905684421947663','coffee',['Faifo Special Coffee','Coconut coffee','Egg coffee','Vietnamese coffee with milk']],
 hmarket:['Chợ Hội An','Hoi An Central Market Vietnam','hmarket'],
 ponte:['Ponte Boutique Da Nang','Ponte Boutique Villa Da Nang Vietnam','ponte'],
 con:['Cồn Market','Cho Con Market Da Nang Vietnam','con'],
 kem:['Kem Bơ Cô Thư','10781674139268864710','kem',['Kem bơ · avocado cream with coconut crisps','Chè bơ sữa sầu riêng · avocado and durian','Coconut ice cream']],
 market:['Hàn Market','Han Market Da Nang Vietnam','market'],
 tien:['Bánh Mì Cô Tiên','9748714914855549089','tien',['Grilled chicken bánh mì','Egg bánh mì','Mango smoothie']],
 moc:['Mộc Quán Seafood','2059427300039139311','moc',['Fresh seafood from the tanks','Fried seafood spring rolls','Clam or seafood porridge','Grouper hotpot','Nem lụi · lemongrass pork skewers']],
 ga:['Chân Gà Chờ','12410693491733807323','ga',['Charcoal-grilled chicken feet','Grilled chicken wings']],
 bridge:['Dragon Bridge','Dragon Bridge Da Nang Vietnam','bridge'],
 xeo:['Bánh Xèo Bà Dưỡng','16504230407304081311','pancake',['Bánh xèo · crispy pancakes in rice paper','Nem lụi · pork skewers','Bò nướng lá lốt · beef in betel leaf','Minced pork and peanut dipping sauce']],
 flight:['AirAsia AK641','Da Nang International Airport Terminal 2','plane']
}
const slides = [
 {name:'Da Nang & Hoi An',label:'26–29 Dec 2026',photo:'cover',where:'Thu Bồn River, Hoi An'},
 {name:'First night in Hoi An',day:1,date:'Sat, 26 Dec',photo:'japan',where:'Japanese Covered Bridge, Hoi An', rows:[
 ['3:15 PM','airport','Land in Da Nang','AirAsia AK640 from Kuala Lumpur'],
 ['4:00 PM','rolls','Late lunch at Donald Trung','Pork rolls · 352 Hải Phòng'],
 ['5:00 PM','villa','Check in at Villa Soleil','Freshen up at 5:15 PM','Cash only','Check-in opens at 2 PM. Rest before walking to the tailor.'],
 ['6:00 PM','tailor','First fitting at Peace Cloth','Place orders and allow time for fittings.','','Walk over from the villa. No dinner planned so everyone can finish their fitting.'],
 ['8:45 PM','walk','Lantern walk','Japanese Covered Bridge and An Hội Bridge','','Cross the bridges on the walk back to the villa.','anhoi'],
 ['9:15 PM','cho','Chợ Quê Riverside','Supper on the way back','Optional']
 ]},
 {name:'A day in Hoi An',day:2,date:'Sun, 27 Dec',photo:'street',where:'Old Town, Hoi An',rows:[
 ['7:30 AM','banh','Bánh Mì Phượng','Go early to beat the breakfast queue.'],
 ['8:30 AM','town','Explore the Old Town','Walk, shop and stop for coffee.'],
 ['12:30 PM','lunch','Lunch','Choose a spot as we go.','Open'],
 ['3:00 PM','spa','Afternoon massage','Choose Five Senses or Metta.','Book ahead','Pick a spa and reserve a time for the group.','metta'],
 ['6:15 PM','boat','Lantern boat ride','Thu Bồn River · weather permitting'],
 ['7:30 PM','glory','Morning Glory Original','Chicken rice and white rose dumplings','Booked']
 ]},
 {name:'Between fittings',day:2,date:'Sun, 27 Dec',photo:'coffee',where:'Faifo Coffee, Hoi An',flex:true,rows:[
 ['8 AM – 9 PM','tailor','Peace Cloth','Return when the tailor calls.'],
 ['9 AM – 8 PM','matcha','Magicha.Zenbar','Matcha with ice cream · 1 km from the tailor'],
 ['7 AM – 11 PM','egg','Uncle Huan Coffee','Egg coffee and banana cake'],
 ['7:30 AM – 9:30 PM','faifo','Faifo Coffee','Rooftop views and coconut coffee'],
 ['Hours vary','hmarket','Hoi An Market','Browse the food and shopping stalls.']
 ]},
 {name:'Back to Da Nang',day:3,date:'Mon, 28 Dec',photo:'ponte',where:'Ponte Boutique, Da Nang',part:'Morning & early afternoon',rows:[
 ['7:30 AM','banh','Bánh Mì Phượng','Breakfast in Hoi An'],
 ['10:30 AM','tailor','Final fitting at Peace Cloth','Collect all orders before checkout.'],
 ['12:00 PM','villa','Check out of Villa Soleil','Leave for Da Nang by noon.'],
 ['1:00 PM','ponte','Ponte Boutique Da Nang','Drop bags before the markets.'],
 ['1:30 PM','con','Cồn Market','Browse the local stalls.'],
 ['2:30 PM','kem','Kem Bơ Cô Thư','Avocado cream next to the market']
 ]},
 {name:'Da Nang after dark',day:3,date:'Mon, 28 Dec',photo:'bridge',where:'Dragon Bridge, Da Nang',part:'Afternoon & evening',rows:[
 ['3:15 PM','market','Hàn Market','Indoor shopping · bargain with vendors'],
 ['4:15 PM','tien','Bánh Mì Cô Tiên','Charcoal-toasted bánh mì','Cash only'],
 ['6:30 PM','moc','Mộc Quán Seafood','Pick fresh seafood from the tanks.','Book ahead'],
 ['8:30 PM','ga','Chân Gà Chờ','Grilled chicken feet or wings','Optional'],
 ['9:00 PM','bridge','Dragon Bridge','Evening walk along the Hàn River']
 ]},
 {name:'Flying home',day:4,date:'Tue, 29 Dec',photo:'coast',where:'My Khe Beach, Da Nang',rows:[
 ['9:30 AM','xeo','Bánh Xèo Bà Dưỡng','Crispy pancakes for brunch','Cash only'],
 ['11:30 AM','ponte','Check out of Ponte Boutique','Checkout deadline is noon.'],
 ['2:00 PM','airport','Da Nang International Airport','Arrive 2 hours 45 minutes before takeoff.'],
 ['4:45 PM','flight','Fly to Kuala Lumpur','AirAsia AK641 · Da Nang to Kuala Lumpur']
 ]}
]
