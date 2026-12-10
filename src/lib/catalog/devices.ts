// eSIM-capable phones commonly sold in the UK. Not exhaustive; regional variants can differ
// (e.g. some phones bought in mainland China or Hong Kong have no eSIM). Keep updated.
export const DEVICES: { brand: string; models: string[] }[] = [
  { brand: "Apple iPhone", models: ["iPhone XR", "iPhone XS / XS Max", "iPhone 11 / 11 Pro / 11 Pro Max", "iPhone SE (2020 and 2022)", "iPhone 12 / 12 mini / 12 Pro / 12 Pro Max", "iPhone 13 / 13 mini / 13 Pro / 13 Pro Max", "iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max", "iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max", "iPhone 16 / 16 Plus / 16 Pro / 16 Pro Max / 16e", "iPhone 17 series and iPhone Air"] },
  { brand: "Samsung Galaxy", models: ["Galaxy S20 / S20+ / S20 Ultra", "Galaxy S21 series", "Galaxy S22 series", "Galaxy S23 series (incl. FE)", "Galaxy S24 series (incl. FE)", "Galaxy S25 series", "Galaxy Z Flip and Z Fold (all models)", "Galaxy Note 20 / Note 20 Ultra", "Galaxy A35, A36, A54, A55, A56"] },
  { brand: "Google Pixel", models: ["Pixel 3 / 3 XL (not 3a bought in some regions)", "Pixel 4 / 4a / 4 XL", "Pixel 5 / 5a", "Pixel 6 / 6a / 6 Pro", "Pixel 7 / 7a / 7 Pro", "Pixel 8 / 8a / 8 Pro", "Pixel 9 series", "Pixel 10 series", "Pixel Fold"] },
  { brand: "Other Android", models: ["Motorola Razr (2019 and later), Edge 40 and later", "OnePlus 11, 12, 13", "Xiaomi 12T Pro, 13, 13T, 14, 15 series", "Oppo Find X3 Pro, X5, Find N2 Flip", "Huawei P40, P40 Pro, Mate 40 Pro", "Sony Xperia 1 IV and later, 5 IV and later, 10 IV and later", "Nothing Phone (3a) and later"] },
];
