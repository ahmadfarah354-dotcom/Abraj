/* القائمة والأسعار — من القائمة المطبوعة لمطعم أبراج العبدلي
   الأسعار بالدينار الأردني. sides: عدد الخيار باللبن والصلصة الحارة المرافقة. */
window.MENU_DATA = [
  {
    id: "chicken",
    name: { ar: "دجاج مع أرز", en: "Chicken with Rice" },
    image: "assets/chicken-yellow.jpg",
    items: [
      { id: "c1",  name: { ar: "وجبة ربع دجاجة فخد مع أرز", en: "Quarter Chicken (Thigh) with Rice" }, price: 1.75 },
      { id: "c2",  name: { ar: "وجبة ربع دجاجة فخد مع أرز", en: "Quarter Chicken (Thigh) Meal with Rice" }, price: 2.25, sides: 1 },
      { id: "c3",  name: { ar: "وجبة ربع دجاجة صدر مع أرز", en: "Quarter Chicken (Breast) Meal with Rice" }, price: 2.50, sides: 1 },
      { id: "c4",  name: { ar: "وجبة نصف دجاجة مع أرز", en: "Half Chicken Meal with Rice" }, price: 3.75, sides: 1 },
      { id: "c5",  name: { ar: "سدر نصف دجاجة مع أرز", en: "Half Chicken Tray with Rice" }, price: 6.00, sides: 2 },
      { id: "c6",  name: { ar: "سدر 3 قطع دجاج مع أرز", en: "3-Piece Chicken Tray with Rice" }, price: 7.00, sides: 2 },
      { id: "c7",  name: { ar: "سدر دجاجة مع أرز", en: "Whole Chicken Tray with Rice" }, price: 8.00, sides: 2 },
      { id: "c8",  name: { ar: "سدر دجاجة ونصف مع أرز", en: "1.5 Chickens Tray with Rice" }, price: 11.75, sides: 3 },
      { id: "c9",  name: { ar: "سدر دجاجتين مع أرز", en: "2 Chickens Tray with Rice" }, price: 15.00, sides: 4 },
      { id: "c10", name: { ar: "سدر دجاجتين ونصف مع أرز", en: "2.5 Chickens Tray with Rice" }, price: 18.00, sides: 5 },
      { id: "c11", name: { ar: "سدر 3 دجاجات مع أرز", en: "3 Chickens Tray with Rice" }, price: 21.00, sides: 6 }
    ]
  },
  {
    id: "meat",
    name: { ar: "لحم مع أرز", en: "Meat with Rice" },
    image: "assets/lamb.jpg",
    items: [
      { id: "m1", name: { ar: "وجبة لحم مع أرز", en: "Meat Meal with Rice" }, price: 5.00, sides: 1 },
      { id: "m2", name: { ar: "نصف كيلو لحم", en: "Half Kilo Meat" }, price: 10.00, sides: 2 },
      { id: "m3", name: { ar: "سدر كيلو لحم مع أرز", en: "1 Kilo Meat Tray with Rice" }, price: 14.00, sides: 2 },
      { id: "m4", name: { ar: "سدر كيلو ونصف لحم", en: "1.5 Kilo Meat Tray" }, price: 21.00, sides: 3 },
      { id: "m5", name: { ar: "سدر 2 كيلو لحم مع أرز", en: "2 Kilo Meat Tray with Rice" }, price: 28.00, sides: 4 },
      { id: "m6", name: { ar: "سدر 3 كيلو لحم مع أرز", en: "3 Kilo Meat Tray with Rice" }, price: 35.00, sides: 6 },
      { id: "m7", name: { ar: "قطعة لحم زيادة", en: "Extra Piece of Meat" }, price: 3.50 }
    ]
  },
  {
    id: "extras",
    name: { ar: "الإضافات", en: "Extras" },
    image: "assets/lamb-shank.jpg",
    items: [
      { id: "e1", name: { ar: "خبز", en: "Bread" }, price: 0.05 },
      { id: "e2", name: { ar: "لبن", en: "Yogurt" }, price: 0.25 },
      { id: "e3", name: { ar: "صلصة حارة", en: "Hot Sauce" }, price: 0.25 },
      { id: "e4", name: { ar: "خيار باللبن", en: "Cucumber with Yogurt" }, price: 0.50 },
      { id: "e5", name: { ar: "شوربة فاصولياء", en: "Bean Soup" }, price: 0.50 },
      { id: "e6", name: { ar: "صحن أرز", en: "Plate of Rice" }, price: 1.25 }
    ]
  },
  {
    id: "drinks",
    name: { ar: "المشروبات", en: "Drinks" },
    image: "assets/chicken-tray.jpg",
    items: [
      { id: "d1", name: { ar: "مشروب غازي ٢٥٠ مل", en: "Soft Drink 250 ml" }, price: 0.30 },
      { id: "d2", name: { ar: "مشروب غازي ٢ لتر", en: "Soft Drink 2 L" }, price: 1.00 },
      { id: "d3", name: { ar: "شنينة", en: "Shneeneh (Laban Drink)" }, price: 0.45 }
    ]
  }
];
