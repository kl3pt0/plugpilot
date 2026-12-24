// Edit products here. "url" is where an approved affiliate link goes later.
// Specs were read from the makers' pages on the "checked" date.
const CHECKED = "2026-12-24";
const PRODUCTS = {
  "e1-pro": {name:"Reolink E1 Pro", use:"Indoor camera", power:"Wall outlet",
    specs:["5MP video, pans and tilts","2.4 and 5 GHz Wi-Fi","Records to a microSD card up to 512GB (not included)"],
    catch:"Indoor use only, and it stops working if the power goes out.", url:"https://reolink.com/us/product/e1-pro/"},
  "e1-outdoor-pro": {name:"Reolink E1 Outdoor Pro", use:"Outdoor camera", power:"Wall outlet",
    specs:["4K (8MP) video","Dual-band Wi-Fi 6","IP65 weather rating","Records to a microSD card up to 512GB"],
    catch:"Needs an outlet within cable reach and good Wi-Fi at that spot.", url:"https://reolink.com/us/product/e1-outdoor-pro/"},
  "rlc-810a": {name:"Reolink RLC-810A", use:"Outdoor camera", power:"Network cable (PoE)",
    specs:["4K (8MP) video","One cable for power and data","IP67 weather rating","Records to a microSD card up to 512GB (not included) or a recorder"],
    catch:"No Wi-Fi. You need to run a network cable and have a PoE switch or recorder.", url:"https://reolink.com/us/product/rlc-810a/"},
  "argus-4-pro": {name:"Reolink Argus 4 Pro with solar panel", use:"Outdoor camera", power:"Battery and solar",
    specs:["180° view, 5120x1440","Dual-band Wi-Fi 6","IP66 weather rating","Records to a microSD card up to 512GB (not included)"],
    catch:"Battery life depends on settings, activity and temperature, and the panel needs sun.", url:"https://reolink.com/us/product/argus-4-pro/"},
  "doorbell-poe": {name:"Reolink Video Doorbell PoE", use:"Doorbell", power:"Network cable (PoE)",
    specs:["5MP video","One cable for power and data","Can record 24/7","Saves to a microSD card up to 256GB (not included) or a recorder"],
    catch:"You need a network cable at the door and a PoE switch or recorder.", url:"https://reolink.com/product/reolink-video-doorbell-poe/"},
  "doorbell-wifi": {name:"Reolink Video Doorbell WiFi", use:"Doorbell", power:"Wired power",
    specs:["5MP video","Dual-band Wi-Fi","Saves to a microSD card up to 256GB, a recorder or Home Hub"],
    catch:"Not battery powered. Your doorbell wiring must supply 12-24V AC or 24V DC.", url:"https://reolink.com/product/reolink-video-doorbell-wifi/"},
  "doorbell-battery": {name:"Reolink Battery Video Doorbell (2nd Gen)", use:"Doorbell", power:"Battery or wired",
    specs:["2K (4MP) video","Records to a microSD card up to 512GB","Maker claims up to 300 days per charge at 5 minutes of recording a day"],
    catch:"Expect to recharge it. Real battery life depends on use and settings.", url:"https://reolink.com/us/product/reolink-video-doorbell-2nd-gen/"},
  "deco-1": {name:"TP-Link Deco BE23 (1-pack)", use:"Home Wi-Fi", power:"Wall outlet",
    specs:["Wi-Fi 7","Maker claims up to 2,500 sq ft"],
    catch:"Thick walls and extra floors cut coverage. You can add a unit later.", url:"https://shop.tp-link.com/products/deco-be23-1-pack"},
  "deco-2": {name:"TP-Link Deco BE23 (2-pack)", use:"Home Wi-Fi", power:"Wall outlets",
    specs:["Wi-Fi 7 mesh","Maker claims up to 4,500 sq ft"],
    catch:"The second unit still needs a good signal from the first.", url:"https://shop.tp-link.com/products/deco-be23-2-pack"},
  "deco-3": {name:"TP-Link Deco BE23 (3-pack)", use:"Home Wi-Fi", power:"Wall outlets",
    specs:["Wi-Fi 7 mesh","Maker claims up to 6,500 sq ft"],
    catch:"Costs more than most small homes need.", url:"https://shop.tp-link.com/products/deco-be23-3-pack"}
};
// Each question has choices. "next" asks another question; "pick" gives a result.
const QUESTIONS = {
  start:{text:"What do you need?",choices:[
    {label:"A security camera",next:"where"},{label:"A video doorbell",next:"door"},{label:"Better home Wi-Fi",next:"size"}]},
  where:{text:"Where will the camera go?",choices:[
    {label:"Inside",pick:"e1-pro",why:"it's made for indoor use and plugs into a normal outlet"},{label:"Outside",next:"power"}]},
  power:{text:"What can you get to that spot?",choices:[
    {label:"A network cable",pick:"rlc-810a",why:"a wired connection doesn't depend on Wi-Fi or batteries"},
    {label:"A power outlet",pick:"e1-outdoor-pro",why:"it only needs an outlet and Wi-Fi"},
    {label:"Neither one",pick:"argus-4-pro",why:"it runs on a battery with solar charging, so there's no wiring"}]},
  door:{text:"What's at your front door now?",choices:[
    {label:"A network cable",pick:"doorbell-poe",why:"one cable handles both power and data"},
    {label:"Working doorbell wires",pick:"doorbell-wifi",why:"it uses wired power, so there's no battery to charge"},
    {label:"No wires, or not sure",pick:"doorbell-battery",why:"it can run on its battery, so you don't need wiring"}]},
  size:{text:"How big is your home?",choices:[
    {label:"Under 1,500 sq ft",pick:"deco-1",why:"one unit is often enough for a smaller home"},
    {label:"1,500 to 3,000 sq ft",pick:"deco-2",why:"two units help reach far rooms, and it leaves room below the maker's claimed limit"},
    {label:"Over 3,000 sq ft",pick:"deco-3",why:"three units spread the signal across a larger home"}]}
};
