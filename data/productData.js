const productData = {
  /* ===================== CHEESE ===================== */
  blockCheese: {
    title: "Block Cheese",
    image: "/images/block-cheese.jpg",
    items: [
      { name: "Processed Cheese", size: "1 KG" },
      { name: "Mozzarella", size: "1 KG" },
      { name: "Colby", size: "2 KG" },
      { name: "Gouda", size: "2 KG" },
      { name: "Monterey Jack", size: "2 KG" },
      { name: "Pizza Cheese", size: "1 KG" },
    ],
  },

  goCheese: {
    title: "Go Cheese",
    image: "/images/go-cheese.jpg",
    items: [
      { name: "Mozzarella Blend", size: "2 KG" },
      { name: "Mozzarella Diced", size: "2 KG" },
      { name: "Mozzarella Shredded", size: "2 KG" },
      { name: "Cheddar Orange", size: "2 KG" },
      { name: "Cheddar", size: "2 KG" },
      { name: "Filler Cheese", size: "500 GM" },
      { name: "Slice", size: "750 GM" },
    ],
  },

  amul: {
    title: "Amul",
    image: "/images/amul.jpg",
    items: [
      { name: "Mozzarella Diced", size: "1 KG" },
      { name: "Mozzarella Blend", size: "1 KG" },
      { name: "Paneer High Protein", size: "1 KG" },
      { name: "Slice", size: "750 GM" },
      { name: "Fresh Cream", size: "1 LTR" },
      { name: "Taaza Milk & Gold", size: "1 LTR" },
      { name: "IP Butter", size: "500 GM" },
    ],
  },

  /* ===================== CHICKEN & MEAT ===================== */
  breadedChicken: {
    title: "Breaded Chicken",
    image: "/images/breaded-chicken.jpg",
    items: [
      { name: "Nuggets", size: "1 KG" },
      { name: "Popcorn", size: "1 KG" },
      { name: "Garlic Finger", size: "1 KG" },
      { name: "Chicken Cheese Balls", size: "1 KG" },
      { name: "Burger Patty", size: "1 KG" },
      { name: "Wings", size: "1 KG" },
      { name: "Strips", size: "1 KG" },
    ],
  },

  indian: {
    title: "Indian",
    image: "/images/indian.jpg",
    items: [
      { name: "Seekh Kebab", size: "1 KG" },
      { name: "Hariyali Seekh Kebab", size: "1 KG" },
      { name: "Malai Seekh Kebab", size: "1 KG" },
      { name: "Achari Seekh Kebab", size: "1 KG" },
      { name: "Hot & Spicy Kebab", size: "1 KG" },
    ],
  },

  coldCuts: {
    title: "Cold Cuts",
    image: "/images/cold-cuts.jpg",
    items: [
      { name: "Salami", size: "1 KG" },
      { name: "Breakfast Sausages", size: "1 KG" },
      { name: "Cocktail Sausages", size: "1 KG" },
      { name: "Smoked Chicken", size: "1 KG" },
      { name: "Ham", size: "1 KG" },
    ],
  },

  /* ===================== FRIES & SNACKS ===================== */
  frenchFries: {
    title: "French Fries",
    image: "/images/french-fries.jpg",
    items: [
      { name: "Regular Fries 9MM", size: "2.5 KG" },
      { name: "Regular Fries 6MM", size: "2.5 KG" },
      { name: "Favorita Fries 6MM", size: "2.5 KG" },
      { name: "Favorita Fries 9MM", size: "2.5 KG" },
      { name: "Masala Fries", size: "1.5 KG" },
      { name: "Crinkle Fries", size: "2.5 KG" },
    ],
  },

  pattySnacks: {
    title: "Patty / Snacks",
    image: "/images/patty-snacks.jpg",
    items: [
      { name: "Burger Patty Popular", size: "1.2 KG / 20 PCS" },
      { name: "Herb Chilly Potato", size: "1.5 KG / 27 PCS" },
      { name: "Hash Brown", size: "1.5 KG / 44 PCS" },
      { name: "Aalo Tikki", size: "1.5 KG / 37 PCS" },
      { name: "Paneer Patty", size: "1.05 KG / 14 PCS" },
      { name: "Savoury Wedges", size: "2.5 KG" },
    ],
  },

  frozen: {
    title: "Frozen",
    image: "/images/frozen.jpg",
    items: [
      { name: "Green Peas", size: "1 KG / 5 KG" },
      { name: "Sweet Corn", size: "500 GM / 1 KG" },
      { name: "Spring Roll Sheet (8×8 / 12×12)", size: "20 Sheets" },
      { name: "Soya Chaap", size: "500 GM" },
    ],
  },

  /* ===================== CONDIMENTS ===================== */
  mayonnaise: {
    title: "Mayonnaise (Eggless)",
    image: "/images/mayo.jpg",
    items: [
      { name: "Mayo Chef's Choice", size: "1 KG" },
      { name: "Mayo Professional", size: "1 KG" },
      { name: "Classic Mayo", size: "1 KG" },
      { name: "Peri Peri Mayo", size: "1 KG" },
      { name: "Tandoori Mayo", size: "1 KG" },
      { name: "Mint Mayo", size: "1 KG" },
    ],
  },

  spreads: {
    title: "Spreads",
    image: "/images/spreads.jpg",
    items: [
      { name: "Chipotle", size: "1 KG" },
      { name: "Cheese Blend & Dip", size: "1 KG" },
      { name: "Gouda Flavour Dressing", size: "1 KG" },
      { name: "Chilli Cheese Blend", size: "1 KG" },
      { name: "American Mustard", size: "1 KG" },
    ],
  },

  dressings: {
    title: "Dressings",
    image: "/images/dressings.jpg",
    items: [
      { name: "Cheese & Jalapeno", size: "1 KG" },
      { name: "Harissa", size: "1 KG" },
      { name: "Thousand Island", size: "1 KG" },
      { name: "White Cheese", size: "1 KG" },
      { name: "Cheese Dressing (Chef’s Choice)", size: "1 KG" },
    ],
  },

  /* ===================== SAUCES ===================== */
  tomatoSauce: {
    title: "Tomato Sauce",
    image: "/images/tomato-sauce.jpg",
    items: [
      { name: "Sachet", size: "8 GM" },
      { name: "Sachet Tasty Pixel", size: "8 GM" },
      { name: "Ketchup Chef's Choice", size: "1 KG" },
      { name: "Ketchup Professional", size: "1 KG" },
      { name: "Snack Dressing (CC)", size: "1 KG" },
      { name: "Green Chilli Sauce", size: "1 KG" },
    ],
  },

  sauce: {
    title: "Sauce",
    image: "/images/sauce.jpg",
    items: [
      { name: "BBQ Sauce", size: "1 KG" },
      { name: "Chilli Garlic", size: "1 KG" },
      { name: "Salsa", size: "1 KG" },
      { name: "Schezwan", size: "1 KG" },
      { name: "Peri Peri", size: "1 KG" },
      { name: "Sriracha", size: "1 KG" },
    ],
  },

  italian: {
    title: "Italian",
    image: "/images/italian.jpg",
    items: [
      { name: "Pizza & Pasta Sauce", size: "1 KG" },
      { name: "Pizza Topping", size: "1 KG" },
      { name: "White Cheese Dressing", size: "1 KG" },
      { name: "Cheese Blend & Dip", size: "1 KG" },
      { name: "Tomato Puree", size: "1 KG" },
    ],
  },

  /* ===================== TINNED & DRY ===================== */
  tinnedItem: {
    title: "Tinned Item",
    image: "/images/tinned.jpg",
    items: [
      { name: "Baked Beans", size: "450 GM" },
      { name: "Pineapple Slice", size: "840 GM" },
      { name: "Fruit Cocktail", size: "840 GM" },
      { name: "Red Cherry", size: "820 GM" },
      { name: "Sweet Corn", size: "450 GM" },
      { name: "Mango Pulp", size: "850 GM" },
    ],
  },

  pizzaTopping: {
    title: "Pizza Topping",
    image: "/images/pizza-topping.jpg",
    items: [
      { name: "Button Mushroom", size: "800 GM / 3 KG" },
      { name: "Slice Mushroom", size: "800 GM / 3 KG" },
      { name: "Baby Corn", size: "800 GM" },
      { name: "Jalapeno Slice", size: "670 GM / 3 KG" },
      { name: "Red Paprika", size: "680 GM / 3 KG" },
      { name: "Black Olives", size: "500 GM / 2.8 KG" },
    ],
  },

  dryItem: {
    title: "Dry Item",
    image: "/images/dry-item.jpg",
    items: [
      { name: "Baking Powder", size: "400 GM / 1 KG" },
      { name: "Bread Crumbs", size: "1 KG" },
      { name: "Custard Powder", size: "100 GM / 500 GM" },
      { name: "Cocoa Powder", size: "50 GM" },
      { name: "Corn Flour", size: "1 KG" },
      { name: "Dry Yeast", size: "500 GM" },
      { name: "Karonda", size: "1 KG" },
    ],
  },

  /* ===================== DESSERT & BEVERAGE ===================== */
  whippingCream: {
    title: "Whipping Cream",
    image: "/images/whipping-cream.jpg",
    items: [
      { name: "Star Whip", size: "1 KG" },
      { name: "Sun Whip", size: "1 KG" },
      { name: "Excel Whip", size: "1 KG" },
      { name: "Silver Whip", size: "1 KG" },
      { name: "Gold Whip", size: "1 KG" },
      { name: "Niagarafarms", size: "1 KG" },
      { name: "Niagara Gold", size: "1 KG" },
    ],
  },

  creams: {
    title: "Creams",
    image: "/images/creams.jpg",
    items: [
      { name: "Double Dream", size: "1 KG" },
      { name: "Hot Kitchen", size: "1 KG" },
      { name: "All in One (Non Dairy)", size: "1 KG" },
      { name: "Creamery (Dairy)", size: "1 KG" },
      { name: "Wilber Farms", size: "1 KG" },
    ],
  },

  truffleFillings: {
    title: "Truffle & Fillings",
    image: "/images/truffle.jpg",
    items: [
      { name: "Premium Truffle", size: "2.5 KG" },
      { name: "Truffle Base", size: "2 KG" },
      { name: "Nufil Dark Cherry", size: "1 KG" },
      { name: "Nufil Blueberry", size: "1 KG" },
    ],
  },

  syrups: {
    title: "Syrups",
    image: "/images/syrups.jpg",
    items: [
      { name: "Mint Mojito", size: "750 ML" },
      { name: "Blue Curacao", size: "750 ML" },
      { name: "Green Apple", size: "750 ML" },
      { name: "Ice Tea", size: "750 ML" },
      { name: "Triple Sec", size: "750 ML" },
      { name: "Pina Colada", size: "750 ML" },
    ],
  },

  frappeMixes: {
    title: "Frappe Mixes",
    image: "/images/frappe.jpg",
    items: [
      { name: "Chocolate", size: "1 KG" },
      { name: "Coffee", size: "1 KG" },
      { name: "Vanilla", size: "1 KG" },
      { name: "Neutral", size: "1 KG" },
    ],
  },

  topping: {
    title: "Topping",
    image: "/images/topping.jpg",
    items: [
      { name: "Butterscotch", size: "1.3 KG" },
      { name: "Chocolate", size: "1.3 KG" },
      { name: "Caramel", size: "1.3 KG" },
      { name: "Chocolate Hazelnut", size: "1 KG" },
      { name: "Sugar Syrup", size: "1 KG" },
    ],
  },
};

export default productData;