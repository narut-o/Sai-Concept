(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/sai-concept-node/data/categories.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const categories = [
    {
        id: "cheese",
        name: "Cheese",
        keys: [
            "blockCheese",
            "goCheese",
            "amul"
        ]
    },
    {
        id: "chicken",
        name: "Chicken & Meat",
        keys: [
            "breadedChicken",
            "indian",
            "coldCuts"
        ]
    },
    {
        id: "fries",
        name: "Fries & Snacks",
        keys: [
            "frenchFries",
            "pattySnacks",
            "frozen"
        ]
    },
    {
        id: "condiments",
        name: "Condiments",
        keys: [
            "mayonnaise",
            "spreads",
            "dressings"
        ]
    },
    {
        id: "sauces",
        name: "Sauces",
        keys: [
            "tomatoSauce",
            "sauce",
            "italian"
        ]
    },
    {
        id: "tinned",
        name: "Tinned & Dry",
        keys: [
            "tinnedItem",
            "pizzaTopping",
            "dryItem"
        ]
    },
    {
        id: "dairy",
        name: "Dairy & Dessert",
        keys: [
            "whippingCream",
            "creams",
            "truffleFillings"
        ]
    },
    {
        id: "beverages",
        name: "Beverages & Toppings",
        keys: [
            "syrups",
            "frappeMixes",
            "topping"
        ]
    }
];
const __TURBOPACK__default__export__ = categories;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/sections/Hero.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/image.js [app-client] (ecmascript)");
"use client";
;
;
function Hero({ scrollY }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "hero",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-bg"
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-grid",
                style: {
                    transform: `perspective(500px) rotateX(60deg) translateY(${scrollY * 0.4}px)`
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero-content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        src: "/logo.png",
                        alt: "Sai Concept",
                        width: 420,
                        height: 200,
                        priority: true,
                        className: "hero-logo"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "tagline",
                        children: "Your Partner in Procurement"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "subtitle",
                        children: "A Wholesome Distribution"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scroll-indicator",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "SCROLL"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "scroll-line"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
                lineNumber: 29,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/sai-concept-node/sections/Hero.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = Hero;
var _c;
__turbopack_context__.k.register(_c, "Hero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/components/Navigation.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/data/categories.js [app-client] (ecmascript)");
"use client";
;
;
function Navigation({ activeCategory, setActiveCategory }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "nav",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "nav-inner",
            children: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: `nav-item ${activeCategory === cat.id ? "active" : ""}`,
                    onClick: ()=>{
                        setActiveCategory(cat.id);
                        document.getElementById(cat.id)?.scrollIntoView({
                            behavior: "smooth"
                        });
                    },
                    children: cat.name
                }, cat.id, false, {
                    fileName: "[project]/Desktop/sai-concept-node/components/Navigation.jsx",
                    lineNumber: 9,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/Desktop/sai-concept-node/components/Navigation.jsx",
            lineNumber: 7,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/sai-concept-node/components/Navigation.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
_c = Navigation;
var _c;
__turbopack_context__.k.register(_c, "Navigation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/data/productData.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const productData = {
    /* ===================== CHEESE ===================== */ blockCheese: {
        title: "Block Cheese",
        image: "/images/block-cheese.jpg",
        items: [
            {
                name: "Processed Cheese",
                size: "1 KG"
            },
            {
                name: "Mozzarella",
                size: "1 KG"
            },
            {
                name: "Colby",
                size: "2 KG"
            },
            {
                name: "Gouda",
                size: "2 KG"
            },
            {
                name: "Monterey Jack",
                size: "2 KG"
            },
            {
                name: "Pizza Cheese",
                size: "1 KG"
            }
        ]
    },
    goCheese: {
        title: "Go Cheese",
        image: "/images/go-cheese.jpg",
        items: [
            {
                name: "Mozzarella Blend",
                size: "2 KG"
            },
            {
                name: "Mozzarella Diced",
                size: "2 KG"
            },
            {
                name: "Mozzarella Shredded",
                size: "2 KG"
            },
            {
                name: "Cheddar Orange",
                size: "2 KG"
            },
            {
                name: "Cheddar",
                size: "2 KG"
            },
            {
                name: "Filler Cheese",
                size: "500 GM"
            },
            {
                name: "Slice",
                size: "750 GM"
            }
        ]
    },
    amul: {
        title: "Amul",
        image: "/images/amul.jpg",
        items: [
            {
                name: "Mozzarella Diced",
                size: "1 KG"
            },
            {
                name: "Mozzarella Blend",
                size: "1 KG"
            },
            {
                name: "Paneer High Protein",
                size: "1 KG"
            },
            {
                name: "Slice",
                size: "750 GM"
            },
            {
                name: "Fresh Cream",
                size: "1 LTR"
            },
            {
                name: "Taaza Milk & Gold",
                size: "1 LTR"
            },
            {
                name: "IP Butter",
                size: "500 GM"
            }
        ]
    },
    /* ===================== CHICKEN & MEAT ===================== */ breadedChicken: {
        title: "Breaded Chicken",
        image: "/images/breaded-chicken.jpg",
        items: [
            {
                name: "Nuggets",
                size: "1 KG"
            },
            {
                name: "Popcorn",
                size: "1 KG"
            },
            {
                name: "Garlic Finger",
                size: "1 KG"
            },
            {
                name: "Chicken Cheese Balls",
                size: "1 KG"
            },
            {
                name: "Burger Patty",
                size: "1 KG"
            },
            {
                name: "Wings",
                size: "1 KG"
            },
            {
                name: "Strips",
                size: "1 KG"
            }
        ]
    },
    indian: {
        title: "Indian",
        image: "/images/indian.jpg",
        items: [
            {
                name: "Seekh Kebab",
                size: "1 KG"
            },
            {
                name: "Hariyali Seekh Kebab",
                size: "1 KG"
            },
            {
                name: "Malai Seekh Kebab",
                size: "1 KG"
            },
            {
                name: "Achari Seekh Kebab",
                size: "1 KG"
            },
            {
                name: "Hot & Spicy Kebab",
                size: "1 KG"
            }
        ]
    },
    coldCuts: {
        title: "Cold Cuts",
        image: "/images/cold-cuts.jpg",
        items: [
            {
                name: "Salami",
                size: "1 KG"
            },
            {
                name: "Breakfast Sausages",
                size: "1 KG"
            },
            {
                name: "Cocktail Sausages",
                size: "1 KG"
            },
            {
                name: "Smoked Chicken",
                size: "1 KG"
            },
            {
                name: "Ham",
                size: "1 KG"
            }
        ]
    },
    /* ===================== FRIES & SNACKS ===================== */ frenchFries: {
        title: "French Fries",
        image: "/images/french-fries.jpg",
        items: [
            {
                name: "Regular Fries 9MM",
                size: "2.5 KG"
            },
            {
                name: "Regular Fries 6MM",
                size: "2.5 KG"
            },
            {
                name: "Favorita Fries 6MM",
                size: "2.5 KG"
            },
            {
                name: "Favorita Fries 9MM",
                size: "2.5 KG"
            },
            {
                name: "Masala Fries",
                size: "1.5 KG"
            },
            {
                name: "Crinkle Fries",
                size: "2.5 KG"
            }
        ]
    },
    pattySnacks: {
        title: "Patty / Snacks",
        image: "/images/patty-snacks.jpg",
        items: [
            {
                name: "Burger Patty Popular",
                size: "1.2 KG / 20 PCS"
            },
            {
                name: "Herb Chilly Potato",
                size: "1.5 KG / 27 PCS"
            },
            {
                name: "Hash Brown",
                size: "1.5 KG / 44 PCS"
            },
            {
                name: "Aalo Tikki",
                size: "1.5 KG / 37 PCS"
            },
            {
                name: "Paneer Patty",
                size: "1.05 KG / 14 PCS"
            },
            {
                name: "Savoury Wedges",
                size: "2.5 KG"
            }
        ]
    },
    frozen: {
        title: "Frozen",
        image: "/images/frozen.jpg",
        items: [
            {
                name: "Green Peas",
                size: "1 KG / 5 KG"
            },
            {
                name: "Sweet Corn",
                size: "500 GM / 1 KG"
            },
            {
                name: "Spring Roll Sheet (8×8 / 12×12)",
                size: "20 Sheets"
            },
            {
                name: "Soya Chaap",
                size: "500 GM"
            }
        ]
    },
    /* ===================== CONDIMENTS ===================== */ mayonnaise: {
        title: "Mayonnaise (Eggless)",
        image: "/images/mayo.jpg",
        items: [
            {
                name: "Mayo Chef's Choice",
                size: "1 KG"
            },
            {
                name: "Mayo Professional",
                size: "1 KG"
            },
            {
                name: "Classic Mayo",
                size: "1 KG"
            },
            {
                name: "Peri Peri Mayo",
                size: "1 KG"
            },
            {
                name: "Tandoori Mayo",
                size: "1 KG"
            },
            {
                name: "Mint Mayo",
                size: "1 KG"
            }
        ]
    },
    spreads: {
        title: "Spreads",
        image: "/images/spreads.jpg",
        items: [
            {
                name: "Chipotle",
                size: "1 KG"
            },
            {
                name: "Cheese Blend & Dip",
                size: "1 KG"
            },
            {
                name: "Gouda Flavour Dressing",
                size: "1 KG"
            },
            {
                name: "Chilli Cheese Blend",
                size: "1 KG"
            },
            {
                name: "American Mustard",
                size: "1 KG"
            }
        ]
    },
    dressings: {
        title: "Dressings",
        image: "/images/dressings.jpg",
        items: [
            {
                name: "Cheese & Jalapeno",
                size: "1 KG"
            },
            {
                name: "Harissa",
                size: "1 KG"
            },
            {
                name: "Thousand Island",
                size: "1 KG"
            },
            {
                name: "White Cheese",
                size: "1 KG"
            },
            {
                name: "Cheese Dressing (Chef’s Choice)",
                size: "1 KG"
            }
        ]
    },
    /* ===================== SAUCES ===================== */ tomatoSauce: {
        title: "Tomato Sauce",
        image: "/images/tomato-sauce.jpg",
        items: [
            {
                name: "Sachet",
                size: "8 GM"
            },
            {
                name: "Sachet Tasty Pixel",
                size: "8 GM"
            },
            {
                name: "Ketchup Chef's Choice",
                size: "1 KG"
            },
            {
                name: "Ketchup Professional",
                size: "1 KG"
            },
            {
                name: "Snack Dressing (CC)",
                size: "1 KG"
            },
            {
                name: "Green Chilli Sauce",
                size: "1 KG"
            }
        ]
    },
    sauce: {
        title: "Sauce",
        image: "/images/sauce.jpg",
        items: [
            {
                name: "BBQ Sauce",
                size: "1 KG"
            },
            {
                name: "Chilli Garlic",
                size: "1 KG"
            },
            {
                name: "Salsa",
                size: "1 KG"
            },
            {
                name: "Schezwan",
                size: "1 KG"
            },
            {
                name: "Peri Peri",
                size: "1 KG"
            },
            {
                name: "Sriracha",
                size: "1 KG"
            }
        ]
    },
    italian: {
        title: "Italian",
        image: "/images/italian.jpg",
        items: [
            {
                name: "Pizza & Pasta Sauce",
                size: "1 KG"
            },
            {
                name: "Pizza Topping",
                size: "1 KG"
            },
            {
                name: "White Cheese Dressing",
                size: "1 KG"
            },
            {
                name: "Cheese Blend & Dip",
                size: "1 KG"
            },
            {
                name: "Tomato Puree",
                size: "1 KG"
            }
        ]
    },
    /* ===================== TINNED & DRY ===================== */ tinnedItem: {
        title: "Tinned Item",
        image: "/images/tinned.jpg",
        items: [
            {
                name: "Baked Beans",
                size: "450 GM"
            },
            {
                name: "Pineapple Slice",
                size: "840 GM"
            },
            {
                name: "Fruit Cocktail",
                size: "840 GM"
            },
            {
                name: "Red Cherry",
                size: "820 GM"
            },
            {
                name: "Sweet Corn",
                size: "450 GM"
            },
            {
                name: "Mango Pulp",
                size: "850 GM"
            }
        ]
    },
    pizzaTopping: {
        title: "Pizza Topping",
        image: "/images/pizza-topping.jpg",
        items: [
            {
                name: "Button Mushroom",
                size: "800 GM / 3 KG"
            },
            {
                name: "Slice Mushroom",
                size: "800 GM / 3 KG"
            },
            {
                name: "Baby Corn",
                size: "800 GM"
            },
            {
                name: "Jalapeno Slice",
                size: "670 GM / 3 KG"
            },
            {
                name: "Red Paprika",
                size: "680 GM / 3 KG"
            },
            {
                name: "Black Olives",
                size: "500 GM / 2.8 KG"
            }
        ]
    },
    dryItem: {
        title: "Dry Item",
        image: "/images/dry-item.jpg",
        items: [
            {
                name: "Baking Powder",
                size: "400 GM / 1 KG"
            },
            {
                name: "Bread Crumbs",
                size: "1 KG"
            },
            {
                name: "Custard Powder",
                size: "100 GM / 500 GM"
            },
            {
                name: "Cocoa Powder",
                size: "50 GM"
            },
            {
                name: "Corn Flour",
                size: "1 KG"
            },
            {
                name: "Dry Yeast",
                size: "500 GM"
            },
            {
                name: "Karonda",
                size: "1 KG"
            }
        ]
    },
    /* ===================== DESSERT & BEVERAGE ===================== */ whippingCream: {
        title: "Whipping Cream",
        image: "/images/whipping-cream.jpg",
        items: [
            {
                name: "Star Whip",
                size: "1 KG"
            },
            {
                name: "Sun Whip",
                size: "1 KG"
            },
            {
                name: "Excel Whip",
                size: "1 KG"
            },
            {
                name: "Silver Whip",
                size: "1 KG"
            },
            {
                name: "Gold Whip",
                size: "1 KG"
            },
            {
                name: "Niagarafarms",
                size: "1 KG"
            },
            {
                name: "Niagara Gold",
                size: "1 KG"
            }
        ]
    },
    creams: {
        title: "Creams",
        image: "/images/creams.jpg",
        items: [
            {
                name: "Double Dream",
                size: "1 KG"
            },
            {
                name: "Hot Kitchen",
                size: "1 KG"
            },
            {
                name: "All in One (Non Dairy)",
                size: "1 KG"
            },
            {
                name: "Creamery (Dairy)",
                size: "1 KG"
            },
            {
                name: "Wilber Farms",
                size: "1 KG"
            }
        ]
    },
    truffleFillings: {
        title: "Truffle & Fillings",
        image: "/images/truffle.jpg",
        items: [
            {
                name: "Premium Truffle",
                size: "2.5 KG"
            },
            {
                name: "Truffle Base",
                size: "2 KG"
            },
            {
                name: "Nufil Dark Cherry",
                size: "1 KG"
            },
            {
                name: "Nufil Blueberry",
                size: "1 KG"
            }
        ]
    },
    syrups: {
        title: "Syrups",
        image: "/images/syrups.jpg",
        items: [
            {
                name: "Mint Mojito",
                size: "750 ML"
            },
            {
                name: "Blue Curacao",
                size: "750 ML"
            },
            {
                name: "Green Apple",
                size: "750 ML"
            },
            {
                name: "Ice Tea",
                size: "750 ML"
            },
            {
                name: "Triple Sec",
                size: "750 ML"
            },
            {
                name: "Pina Colada",
                size: "750 ML"
            }
        ]
    },
    frappeMixes: {
        title: "Frappe Mixes",
        image: "/images/frappe.jpg",
        items: [
            {
                name: "Chocolate",
                size: "1 KG"
            },
            {
                name: "Coffee",
                size: "1 KG"
            },
            {
                name: "Vanilla",
                size: "1 KG"
            },
            {
                name: "Neutral",
                size: "1 KG"
            }
        ]
    },
    topping: {
        title: "Topping",
        image: "/images/topping.jpg",
        items: [
            {
                name: "Butterscotch",
                size: "1.3 KG"
            },
            {
                name: "Chocolate",
                size: "1.3 KG"
            },
            {
                name: "Caramel",
                size: "1.3 KG"
            },
            {
                name: "Chocolate Hazelnut",
                size: "1 KG"
            },
            {
                name: "Sugar Syrup",
                size: "1 KG"
            }
        ]
    }
};
const __TURBOPACK__default__export__ = productData;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/components/ProductCard.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/data/categories.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function ProductCard({ category }) {
    _s();
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // 🔒 HARD GUARD (prevents crashes forever)
    if (!category) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "product-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "product-image-container",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: category.image,
                    alt: category.title,
                    className: `product-image ${loaded ? "loaded" : ""}`,
                    onLoad: ()=>setLoaded(true)
                }, void 0, false, {
                    fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                lineNumber: 12,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "product-title",
                children: category.title
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "product-list",
                children: category.items?.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "product-item",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "item-name",
                                children: item.name
                            }, void 0, false, {
                                fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "item-size",
                                children: item.size
                            }, void 0, false, {
                                fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/sai-concept-node/components/ProductCard.jsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_s(ProductCard, "5HkI/FtSFoHY/ZszUPbNWJy51d0=");
_c = ProductCard;
var _c;
__turbopack_context__.k.register(_c, "ProductCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/components/CategorySection.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CategorySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$productData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/data/productData.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$ProductCard$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/components/ProductCard.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function CategorySection({ category, index }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CategorySection.useEffect": ()=>{
            const observer = new IntersectionObserver({
                "CategorySection.useEffect": ([entry])=>entry.isIntersecting && setVisible(true)
            }["CategorySection.useEffect"], {
                threshold: 0.1
            });
            if (ref.current) observer.observe(ref.current);
            return ({
                "CategorySection.useEffect": ()=>observer.disconnect()
            })["CategorySection.useEffect"];
        }
    }["CategorySection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: ref,
        className: `category-section ${visible ? "visible" : ""}`,
        style: {
            "--delay": `${index * 0.1}s`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "section-header",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "section-number",
                        children: [
                            "0",
                            index + 1
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "section-title",
                        children: category.name
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "section-line"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "products-grid",
                children: category.keys.map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$ProductCard$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        category: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$productData$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"][key]
                    }, key, false, {
                        fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/sai-concept-node/components/CategorySection.jsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_s(CategorySection, "F7BtIAxVh3vOWU1Jr24RYsj9CHc=");
_c = CategorySection;
var _c;
__turbopack_context__.k.register(_c, "CategorySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/sections/Footer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "footer",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "footer-content",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "footer-logo",
                    children: "SAI CONCEPT"
                }, void 0, false, {
                    fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                    lineNumber: 5,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "footer-tagline",
                    children: "A Wholesome Distribution"
                }, void 0, false, {
                    fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                    lineNumber: 6,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "contact-info",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "contact-item",
                            children: "☎ 9334183119"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                            lineNumber: 8,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "contact-item",
                            children: "◎ Lalpur, Ranchi - 834001"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                            lineNumber: 9,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                    lineNumber: 7,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "copyright",
                    children: "© 2025 SAI CONCEPT. ALL RIGHTS RESERVED."
                }, void 0, false, {
                    fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
            lineNumber: 4,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/sai-concept-node/sections/Footer.jsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/sai-concept-node/app/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/data/categories.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$sections$2f$Hero$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/sections/Hero.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$Navigation$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/components/Navigation.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$CategorySection$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/components/CategorySection.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$sections$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/sai-concept-node/sections/Footer.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function Page() {
    _s();
    const [activeCategory, setActiveCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("cheese");
    const [scrollY, setScrollY] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Page.useEffect": ()=>{
            const onScroll = {
                "Page.useEffect.onScroll": ()=>{
                    setScrollY(window.scrollY);
                    for (const cat of __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]){
                        const el = document.getElementById(cat.id);
                        if (!el) continue;
                        const r = el.getBoundingClientRect();
                        if (r.top <= 200 && r.bottom >= 200) {
                            setActiveCategory(cat.id);
                            break;
                        }
                    }
                }
            }["Page.useEffect.onScroll"];
            window.addEventListener("scroll", onScroll);
            return ({
                "Page.useEffect": ()=>window.removeEventListener("scroll", onScroll)
            })["Page.useEffect"];
        }
    }["Page.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$sections$2f$Hero$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                scrollY: scrollY
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$Navigation$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                activeCategory: activeCategory,
                setActiveCategory: setActiveCategory
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "main",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$data$2f$categories$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((cat, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: cat.id,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$components$2f$CategorySection$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            category: cat,
                            index: i
                        }, void 0, false, {
                            fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                            lineNumber: 38,
                            columnNumber: 13
                        }, this)
                    }, cat.id, false, {
                        fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$sai$2d$concept$2d$node$2f$sections$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/sai-concept-node/app/page.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(Page, "tmcyW5td7MIwKGnPCz3os8k5Yjs=");
_c = Page;
var _c;
__turbopack_context__.k.register(_c, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_sai-concept-node_d1c271a1._.js.map