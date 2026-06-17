/* ===== IRONPULSE — Script with Gym Machines & Shoes (Local Images) ===== */

const baseProducts = [
    {
        id: 1,
        name: "Premium Whey Isolate 5 lbs",
        category: "Supplement",
        brand: "NutriMax",
        goal: "muscle",
        price: 185000,
        rating: 4.9,
        reviews: 256,
        stock: 42,
        badge: "Best seller",
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80",
        specs: ["Protein: 27g per serving", "Carbs: 2g", "Flavor: Chocolate", "Servings: 67"],
        review: "Clean taste, mixes quickly, and works well for post-workout recovery."
    },
    {
        id: 2,
        name: "Adjustable Dumbbells 24kg Pair",
        category: "Equipment",
        brand: "IronFit",
        goal: "strength",
        price: 350000,
        rating: 4.8,
        reviews: 128,
        stock: 18,
        badge: "Hot",
        image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=900&q=80",
        specs: ["Weight range: 2.5-24kg", "Grip: knurled steel", "Use: home gym", "Warranty: 1 year"],
        review: "Compact for apartments and stable enough for heavy strength sessions."
    },
    {
        id: 3,
        name: "Olympic Barbell 20kg",
        category: "Equipment",
        brand: "ForgeLab",
        goal: "strength",
        price: 280000,
        rating: 5,
        reviews: 192,
        stock: 11,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=80",
        specs: ["Weight: 20kg", "Sleeve: 50mm Olympic", "Load capacity: 680kg", "Finish: black zinc"],
        review: "Great spin, strong sleeves, and reliable for squats, presses, and deadlifts."
    },
    {
        id: 4,
        name: "Pre-Workout High Focus",
        category: "Supplement",
        brand: "PeakFuel",
        goal: "conditioning",
        price: 95000,
        rating: 4.7,
        reviews: 64,
        stock: 36,
        badge: "New",
        image: "https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=900&q=80",
        specs: ["Caffeine: 180mg", "Beta-alanine: 2g", "Flavor: mango", "Servings: 30"],
        review: "Strong focus without a heavy crash. Best for evening training only if caffeine is fine for you."
    },
    {
        id: 5,
        name: "Men Compression Training T-Shirt",
        category: "Outfit",
        brand: "PulseWear",
        goal: "male",
        price: 25000,
        rating: 4.4,
        reviews: 87,
        stock: 80,
        badge: "Lightweight",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
        specs: ["Gender: Male", "Sizes: S to XXL", "Fabric: 88% polyester", "Fit: compression"],
        review: "Breathable fabric and accurate sizing for regular gym sessions."
    },
    {
        id: 6,
        name: "Recovery Amino EAA",
        category: "Supplement",
        brand: "NutriMax",
        goal: "recovery",
        price: 72000,
        rating: 4.6,
        reviews: 73,
        stock: 54,
        badge: "Recovery",
        image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
        specs: ["EAAs: 8g", "Sugar: 0g", "Flavor: lychee", "Servings: 40"],
        review: "Easy to drink during workouts and useful for long training days."
    }
];

const maleOutfitProducts = Array.from({ length: 20 }, (_, index) => {
    const number = index + 1;
    return {
        id: 100 + number,
        name: `Men Training Outfit ${number}`,
        category: "Outfit",
        brand: "MS Collection",
        goal: "male",
        price: 38000 + (index % 5) * 3000,
        rating: 4.4 + (index % 5) * 0.1,
        reviews: 42 + index * 3,
        stock: 20 + index,
        badge: "Male",
        image: `MS/MS/MS${number}.jpg`,
        specs: ["Gender: Male", "Sizes: M to XXL", "Fabric: gym stretch", "Use: workout outfit"],
        review: "Comfortable fit for training, lifting, and daily activewear."
    };
});

const femaleOutfitProducts = Array.from({ length: 30 }, (_, index) => {
    const number = index + 1;
    return {
        id: 200 + number,
        name: `Women Training Outfit ${number}`,
        category: "Outfit",
        brand: "FS Collection",
        goal: "female",
        price: 36000 + (index % 6) * 3000,
        rating: 4.5 + (index % 4) * 0.1,
        reviews: 50 + index * 2,
        stock: 18 + index,
        badge: "Female",
        image: `FS/FS/FS${number}.jpg`,
        specs: ["Gender: Female", "Sizes: XS to XL", "Fabric: breathable stretch", "Use: workout outfit"],
        review: "Flexible, breathable, and polished for gym sessions."
    };
});

const dumbbellWeights = [3.25, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 35, 37.5, 40];

const dumbbellProducts = dumbbellWeights.map((weight, index) => ({
    id: 500 + index,
    name: `Rubber Hex Dumbbell ${weight}kg`,
    category: "Dumbbell",
    brand: "IronFit",
    goal: "strength",
    weightKg: weight,
    price: Math.round((22000 + weight * 6500) / 1000) * 1000,
    rating: 4.5 + (index % 5) * 0.1,
    reviews: 38 + index * 4,
    stock: 12 + (index % 6) * 3,
    badge: `${weight}kg`,
    image: `dumbble/D-${weight}.jpg`,
    specs: [`Weight: ${weight}kg`, "Type: rubber hex dumbbell", "Grip: textured chrome handle", "Use: strength training"],
    review: "Durable rubber heads, stable grip, and easy weight selection for progressive training."
}));

const shoeProducts = [
    { id: 301, name: "Cross Trainer Gym Shoe", brand: "IronStep", goal: "training", price: 89000, rating: 4.7, reviews: 91, stock: 26, badge: "Training", image: "Shoes/S1.jpg", specs: ["Sizes: 39 to 45", "Use: gym training", "Sole: stable rubber", "Upper: breathable mesh"], review: "Stable enough for lifting and light enough for conditioning." },
    { id: 302, name: "Running Cardio Shoe", brand: "IronStep", goal: "running", price: 105000, rating: 4.6, reviews: 78, stock: 22, badge: "Cardio", image: "Shoes/S2.jpg", specs: ["Sizes: 38 to 44", "Use: running", "Cushion: high rebound", "Upper: knit mesh"], review: "Good cushioning for treadmill and outdoor cardio days." },
    { id: 303, name: "Powerlifting Flat Shoe", brand: "IronStep", goal: "strength", price: 95000, rating: 4.8, reviews: 65, stock: 18, badge: "Strength", image: "Shoes/S3.jpg", specs: ["Sizes: 39 to 44", "Use: powerlifting", "Sole: flat & firm", "Strap: velcro lock"], review: "Flat sole provides strong base for squats and deadlifts." },
    { id: 304, name: "Lightweight Training Shoe", brand: "IronStep", goal: "conditioning", price: 82000, rating: 4.5, reviews: 72, stock: 30, badge: "Light", image: "Shoes/S4.jpg", specs: ["Sizes: 37 to 45", "Use: all-round training", "Weight: 220g", "Upper: flyknit"], review: "Versatile shoe for gym classes, HIIT, and circuit training." },
    { id: 305, name: "Premium Sport Sneaker", brand: "IronStep", goal: "training", price: 115000, rating: 4.7, reviews: 88, stock: 20, badge: "Premium", image: "Shoes/S5.jpg", specs: ["Sizes: 38 to 44", "Use: sport & lifestyle", "Cushion: foam midsole", "Design: modern"], review: "Stylish enough for street wear, supportive enough for training." },
    { id: 306, name: "Athlete Running Shoe", brand: "IronStep", goal: "running", price: 98000, rating: 4.6, reviews: 64, stock: 24, badge: "Speed", image: "Shoes/S6.jpg", specs: ["Sizes: 38 to 45", "Use: running", "Sole: responsive foam", "Drop: 8mm"], review: "Great bounce and airflow for distance runs." },
    { id: 307, name: "Elite CrossFit Shoe", brand: "IronStep", goal: "conditioning", price: 125000, rating: 4.9, reviews: 102, stock: 15, badge: "Elite", image: "Shoes/S7.jpg", specs: ["Sizes: 39 to 44", "Use: CrossFit", "Sole: rope-grip", "Support: lateral lock"], review: "Handles rope climbs, box jumps, and heavy lifts with ease." },
    { id: 308, name: "Daily Gym Trainer", brand: "IronStep", goal: "training", price: 76000, rating: 4.4, reviews: 55, stock: 35, badge: "Daily", image: "Shoes/S8.jpg", specs: ["Sizes: 38 to 45", "Use: daily gym", "Sole: flexible rubber", "Breathability: high"], review: "Comfortable everyday gym shoe at a great price point." },
    { id: 309, name: "Trail Hybrid Shoe", brand: "IronStep", goal: "conditioning", price: 108000, rating: 4.7, reviews: 47, stock: 19, badge: "Hybrid", image: "Shoes/S9.jpg", specs: ["Sizes: 39 to 44", "Use: trail & gym", "Sole: multi-terrain", "Waterproof: splash guard"], review: "Perfect for outdoor bootcamp and cross-terrain workouts." },
    { id: 310, name: "Competition Lifting Shoe", brand: "IronStep", goal: "strength", price: 135000, rating: 4.8, reviews: 82, stock: 12, badge: "Pro", image: "Shoes/S10.jpg", specs: ["Sizes: 38 to 44", "Use: Olympic lifting", "Heel: raised 0.75in", "Strap: double lock"], review: "Proper heel height for deep squats and Olympic lifts." },
    { id: 311, name: "Cushion Walk Sport Shoe", brand: "IronStep", goal: "recovery", price: 72000, rating: 4.5, reviews: 60, stock: 28, badge: "Comfort", image: "Shoes/S11.jpg", specs: ["Sizes: 37 to 45", "Use: recovery & walking", "Cushion: memory foam", "Weight: 200g"], review: "Ultra comfortable for rest days and light activity." },
    { id: 312, name: "High-Top Training Boot", brand: "IronStep", goal: "training", price: 118000, rating: 4.6, reviews: 44, stock: 16, badge: "Support", image: "Shoes/S12.jpg", specs: ["Sizes: 39 to 44", "Use: ankle support training", "Height: high-top", "Material: synthetic leather"], review: "Extra ankle support for heavy lifting and stability work." }
].map(p => ({ ...p, category: "Shoe" }));

/* ===== SUPPLEMENT PRODUCTS (20 local images from Protein/ folder) ===== */
const supplementProducts = [
    /* --- Whey Proteins --- */
    { id: 701, name: "3 WHEY Sabor Chocolate Negro", brand: "3WHEY", goal: "muscle", price: 85000, rating: 4.7, reviews: 112, stock: 38, badge: "Whey", supplementType: "Whey", specs: ["Type: 3-Whey Blend", "Flavor: Chocolate Negro", "Protein: 24g per serving", "Use: post-workout recovery"] },
    { id: 702, name: "360 PRO WHEY Chocolate Silk", brand: "360 Nutrition", goal: "muscle", price: 92000, rating: 4.8, reviews: 95, stock: 42, badge: "Whey", supplementType: "Whey", specs: ["Type: Pro Whey", "Flavor: Chocolate Silk", "Protein: 25g per serving", "Use: muscle building"] },
    { id: 703, name: "BEST WHEY Banana Crem", brand: "Best Whey", goal: "muscle", price: 78000, rating: 4.6, reviews: 88, stock: 50, badge: "Whey", supplementType: "Whey", specs: ["Type: Whey Protein", "Flavor: Banana Crem", "Protein: 23g per serving", "Use: daily protein"] },
    { id: 704, name: "BEST WHEY Chocolate Brownie", brand: "Best Whey", goal: "muscle", price: 78000, rating: 4.7, reviews: 104, stock: 45, badge: "Whey", supplementType: "Whey", specs: ["Type: Whey Protein", "Flavor: Chocolate Brownie", "Protein: 23g per serving", "Use: daily protein"] },
    { id: 705, name: "BEST WHEY Original", brand: "Best Whey", goal: "muscle", price: 75000, rating: 4.5, reviews: 76, stock: 55, badge: "Whey", supplementType: "Whey", specs: ["Type: Whey Protein", "Flavor: Original", "Protein: 23g per serving", "Use: daily protein"] },
    { id: 706, name: "BEST WHEY Strawberry Milkshake", brand: "Best Whey", goal: "muscle", price: 78000, rating: 4.6, reviews: 82, stock: 48, badge: "Whey", supplementType: "Whey", specs: ["Type: Whey Protein", "Flavor: Strawberry Milkshake", "Protein: 23g per serving", "Use: daily protein"] },
    { id: 707, name: "GOLD WHEY Isolate", brand: "Gold Whey", goal: "muscle", price: 115000, rating: 4.9, reviews: 145, stock: 30, badge: "Isolate", supplementType: "Whey", specs: ["Type: Whey Isolate", "Protein: 27g per serving", "Carbs: 1g", "Use: lean muscle"] },
    { id: 708, name: "WHEY Gold Standard 5 lbs", brand: "Gold Standard", goal: "muscle", price: 125000, rating: 4.8, reviews: 168, stock: 35, badge: "Premium", supplementType: "Whey", specs: ["Type: Whey Protein", "Weight: 5 lbs", "Protein: 24g per serving", "Use: muscle recovery"] },
    { id: 709, name: "WHEY Gold Standard Small", brand: "Gold Standard", goal: "muscle", price: 72000, rating: 4.7, reviews: 98, stock: 40, badge: "Travel", supplementType: "Whey", specs: ["Type: Whey Protein", "Weight: 1 lb", "Protein: 24g per serving", "Use: on-the-go protein"] },
    { id: 710, name: "WHEY Coffee", brand: "Whey Coffee", goal: "muscle", price: 82000, rating: 4.6, reviews: 72, stock: 44, badge: "Coffee", supplementType: "Whey", specs: ["Type: Whey Protein", "Flavor: Coffee", "Caffeine: natural", "Use: pre-workout protein"] },
    { id: 711, name: "WHEY PROTEIN PREMIUM", brand: "Premium Whey", goal: "muscle", price: 95000, rating: 4.7, reviews: 88, stock: 36, badge: "Premium", supplementType: "Whey", specs: ["Type: Premium Whey", "Protein: 25g per serving", "Enzymes: added", "Use: advanced recovery"] },
    /* --- Creatines --- */
    { id: 712, name: "CREATINE Monohydrate Fruit Fusion", brand: "Muscleblaze", goal: "strength", price: 45000, rating: 4.6, reviews: 92, stock: 60, badge: "Creatine", supplementType: "Creatine", specs: ["Type: Monohydrate", "Flavor: Fruit Fusion", "Serving: 5g", "Use: strength & power"] },
    { id: 713, name: "CREATINE Monohydrate Muscleblaze", brand: "Muscleblaze", goal: "strength", price: 42000, rating: 4.7, reviews: 108, stock: 65, badge: "Creatine", supplementType: "Creatine", specs: ["Type: Monohydrate", "Flavor: Unflavored", "Serving: 5g", "Use: muscle recovery"] },
    { id: 714, name: "CREATINE Monohydrate 500g", brand: "Muscleblaze", goal: "strength", price: 38000, rating: 4.6, reviews: 84, stock: 70, badge: "Creatine", supplementType: "Creatine", specs: ["Type: Monohydrate", "Weight: 500g", "Serving: 5g", "Use: strength training"] },
    { id: 715, name: "CREATINE Muscletech Fruit Punch", brand: "Muscletech", goal: "strength", price: 55000, rating: 4.8, reviews: 122, stock: 48, badge: "Muscletech", supplementType: "Creatine", specs: ["Type: Muscletech", "Flavor: Fruit Punch", "Serving: 5g", "Use: explosive power"] },
    { id: 716, name: "CREATINE Muscletech Milk Chocolate", brand: "Muscletech", goal: "strength", price: 56000, rating: 4.7, reviews: 95, stock: 44, badge: "Muscletech", supplementType: "Creatine", specs: ["Type: Muscletech", "Flavor: Milk Chocolate", "Serving: 5g", "Use: strength & taste"] },
    { id: 717, name: "CREATINE Muscletech Triple Chocolate", brand: "Muscletech", goal: "strength", price: 58000, rating: 4.8, reviews: 110, stock: 40, badge: "Muscletech", supplementType: "Creatine", specs: ["Type: Muscletech", "Flavor: Triple Chocolate Brownie", "Serving: 5g", "Use: premium creatine"] },
    { id: 718, name: "CREATINE Muscletech Vanila Cream", brand: "Muscletech", goal: "strength", price: 54000, rating: 4.6, reviews: 78, stock: 46, badge: "Muscletech", supplementType: "Creatine", specs: ["Type: Muscletech", "Flavor: Vanila Cream", "Serving: 5g", "Use: smooth creatine"] },
    { id: 719, name: "CREATINE Powder 300g", brand: "Muscleblaze", goal: "strength", price: 35000, rating: 4.5, reviews: 66, stock: 75, badge: "Creatine", supplementType: "Creatine", specs: ["Type: Monohydrate Powder", "Weight: 300g", "Serving: 5g", "Use: budget creatine"] },
    /* --- Mass Gainer --- */
    { id: 720, name: "SERIOUS MASS 5 lbs", brand: "Serious Mass", goal: "muscle", price: 98000, rating: 4.7, reviews: 134, stock: 28, badge: "Mass Gainer", supplementType: "Mass Gainer", specs: ["Type: Mass Gainer", "Weight: 5 lbs", "Calories: 1250 per serving", "Protein: 50g per serving", "Use: weight & mass gain"] }
].map(p => ({ ...p, category: "Supplement", image: `Protein/${p.name.replace(/:/g, '').replace(/\s+/g, ' ').trim()}.jpg` }));

// Fix image paths for supplement products (use actual filenames)
const supplementImageMap = {
    701: "Protein/3 WHEY Sabor Chocolate Negro.jpg",
    702: "Protein/360 PRO WHEY Chocolate Silk.jpg",
    703: "Protein/BEST WHEY Banana Crem.jpg",
    704: "Protein/BEST WHEY Chocolate Brownie.jpg",
    705: "Protein/BEST WHEY Original.jpg",
    706: "Protein/BEST WHEY Strawberry Milkshake.jpg",
    707: "Protein/GOLD WHEY Isolate.jpg",
    708: "Protein/WHEY (Gold Standard).jpg",
    709: "Protein/WHEY (Gold Standard Small).jpg",
    710: "Protein/WHEY Coffee.jpg",
    711: "Protein/WHEY PROTEIN PREMIUM.jpg",
    712: "Protein/CREATINE  (Monohydrate) Fruit Fusion.jpg",
    713: "Protein/CREATINE  (Monohydrate) Muscleblaze.jpg",
    714: "Protein/CREATINE  (Monohydrate).jpg",
    715: "Protein/CREATINE  (Muscletech) Fruit Punch.jpg",
    716: "Protein/CREATINE  (Muscletech) Milk Chocolate.jpg",
    717: "Protein/CREATINE  (Muscletech) Triple Chocolate Brownie.jpg",
    718: "Protein/CREATINE  (Muscletech) Vanila Cream.jpg",
    719: "Protein/CREATINE  (Powder).jpg",
    720: "Protein/SERIOUS MASS.jpg"
};
supplementProducts.forEach(p => { p.image = supplementImageMap[p.id]; });

const accessoryNames = [
    "Premium Gym Gloves", "Wrist Support Straps", "Weight Lifting Belt", "Knee Sleeves Pair",
    "Ankle Straps Set", "Pull-Up Assist Band", "Foam Roller Premium", "Jump Rope Speed",
    "Gym Towel Pack", "Water Bottle 1L", "Gym Bag Medium", "Lifting Chalk Block",
    "Elbow Compression Sleeve", "Headband Sweatband", "Phone Armband", "Gym Pad Floor Mat",
    "Neck Harness", "Weightlifting Hook", "Ab Roller Wheel", "Dipping Belt Chain",
    "Resistance Loop Set", "Push-Up Stand", "Speed Agility Ladder", "Grip Trainer Tool",
    "Massage Ball Set", "Yoga Strap", "Posture Corrector", "Hand Grip Strengthener",
    "Waist Trimmer Belt", "Shaker Bottle Pro"
];

const accessoryGoals = ["training", "strength", "strength", "strength", "strength", "conditioning", "recovery", "conditioning", "training", "training", "training", "strength", "training", "training", "training", "training", "strength", "strength", "conditioning", "strength", "conditioning", "training", "conditioning", "strength", "recovery", "training", "training", "strength", "training", "training"];

const accessoryPrices = [25000, 18000, 45000, 35000, 22000, 16000, 30000, 12000, 15000, 12000, 55000, 8000, 20000, 9000, 15000, 28000, 32000, 28000, 18000, 35000, 20000, 22000, 25000, 12000, 16000, 14000, 18000, 10000, 15000, 18000];

const accessoryBadges = ["Gloves", "Wrist", "Belt", "Knee", "Straps", "Band", "Recovery", "Cardio", "Towel", "Bottle", "Bag", "Chalk", "Sleeve", "Headband", "Armband", "Mat", "Neck", "Hooks", "Core", "Dipping", "Bands", "Push", "Agility", "Grip", "Massage", "Stretch", "Posture", "Hand", "Waist", "Shaker"];

const accessoryImageExt = [".webp", ".webp", ".jpg", ".webp", ".jpg", ".jpg", ".jpg", ".jpg", ".webp", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg", ".jpg"];

const accessoryProducts = Array.from({ length: 30 }, (_, i) => {
    const num = i + 1;
    const price = accessoryPrices[i];
    return {
        id: 401 + i,
        name: accessoryNames[i],
        category: "Accessory",
        brand: "IronPulse Fit",
        goal: accessoryGoals[i],
        price: price,
        rating: +(4.3 + (i % 7) * 0.1).toFixed(1),
        reviews: 30 + i * 4,
        stock: 20 + (i % 10) * 4,
        badge: accessoryBadges[i],
        image: `Accessories/A${num}${accessoryImageExt[i]}`,
        specs: ["Material: premium build", "Use: gym & training", "Durable: long-lasting", "Fit: one size"],
        review: `Reliable ${accessoryNames[i].toLowerCase()} for daily training sessions and gym workouts.`
    };
});

/* ===== GYM MACHINE PRODUCTS (26 machines with local images) ===== */
const gymMachineData = [
    { name: "Abdominal Crunch Machine", file: "Abdominal Crunch.jpg", goal: "muscle", price: 420000, rating: 4.6, reviews: 52, stock: 5, specs: ["Target: abs", "Type: plate-loaded", "Adjustable: seat height", "Use: core isolation"] },
    { name: "Airdyne Exercise Bike", file: "Airdyne Bike.jpg", goal: "conditioning", price: 380000, rating: 4.7, reviews: 78, stock: 8, specs: ["Type: fan resistance", "Display: LCD monitor", "Use: cardio & HIIT", "Drive: dual-action arms"] },
    { name: "Assisted Pull-Up Machine", file: "Assisted Pull-Up.jpg", goal: "muscle", price: 450000, rating: 4.8, reviews: 64, stock: 4, specs: ["Type: counterbalance", "Use: pull-ups & dips", "Adjustable: weight stack", "Grip: multi-position"] },
    { name: "Bicep Curl Station", file: "Bicep Curl.jpg", goal: "muscle", price: 320000, rating: 4.5, reviews: 46, stock: 6, specs: ["Target: biceps", "Type: selectorized", "Pad: adjustable arm", "Use: isolation curl"] },
    { name: "Cable Crossover Machine", file: "Cable Crossover.jpg", goal: "muscle", price: 680000, rating: 4.9, reviews: 112, stock: 3, specs: ["Type: dual pulley", "Stack: 2 x 90kg", "Use: full body cables", "Frame: commercial grade"] },
    { name: "Standing Calf Raise", file: "Calf Raise.jpg", goal: "muscle", price: 290000, rating: 4.5, reviews: 38, stock: 7, specs: ["Target: calves", "Type: standing plate", "Padding: shoulder pads", "Use: calf isolation"] },
    { name: "Captain's Chair VKR", file: "Captain's Chair.jpg", goal: "muscle", price: 260000, rating: 4.6, reviews: 55, stock: 6, specs: ["Target: abs & obliques", "Type: bodyweight", "Use: leg raise & dip", "Frame: heavy-duty steel"] },
    { name: "Seated Chest Press", file: "Chest Press.jpg", goal: "muscle", price: 410000, rating: 4.7, reviews: 72, stock: 5, specs: ["Target: chest", "Type: converging press", "Stack: 120kg", "Use: chest isolation"] },
    { name: "Elliptical Cross-Trainer", file: "Elliptical Cross-Trainer.jpg", goal: "conditioning", price: 520000, rating: 4.8, reviews: 95, stock: 6, specs: ["Type: elliptical", "Resistance: 20 levels", "Display: digital console", "Use: low-impact cardio"] },
    { name: "Glute Drive Machine", file: "Glute Drive.jpg", goal: "muscle", price: 380000, rating: 4.7, reviews: 68, stock: 4, specs: ["Target: glutes", "Type: hip thrust station", "Pad: thick comfort", "Use: glute isolation"] },
    { name: "Hack Squat Machine", file: "Hack Squat.jpg", goal: "strength", price: 480000, rating: 4.8, reviews: 84, stock: 4, specs: ["Target: quads & glutes", "Type: angled sled", "Capacity: 400kg", "Use: heavy leg training"] },
    { name: "Hip Abductor/Adductor", file: "Hip Abductor.jpg", goal: "muscle", price: 340000, rating: 4.5, reviews: 42, stock: 5, specs: ["Target: inner/outer thigh", "Type: dual function", "Stack: 80kg", "Use: hip isolation"] },
    { name: "Lat Pulldown Station", file: "Lat Pulldown.jpg", goal: "muscle", price: 390000, rating: 4.8, reviews: 98, stock: 6, specs: ["Target: lats & back", "Type: selectorized", "Stack: 100kg", "Grip: wide/narrow bar"] },
    { name: "Lying Leg Curl Machine", file: "Leg Curl.jpg", goal: "muscle", price: 360000, rating: 4.6, reviews: 58, stock: 5, specs: ["Target: hamstrings", "Type: prone curl", "Stack: 80kg", "Pad: ankle roller"] },
    { name: "Seated Leg Extension", file: "Leg Extension.jpg", goal: "muscle", price: 350000, rating: 4.6, reviews: 62, stock: 5, specs: ["Target: quadriceps", "Type: selectorized", "Stack: 90kg", "Use: quad isolation"] },
    { name: "Leg Press Machine", file: "Leg Press.jpg", goal: "strength", price: 550000, rating: 4.9, reviews: 108, stock: 4, specs: ["Target: legs & glutes", "Type: 45-degree sled", "Capacity: 500kg", "Safety: adjustable stops"] },
    { name: "Lying Leg Press Compact", file: "Lying Leg Press.jpg", goal: "strength", price: 490000, rating: 4.7, reviews: 56, stock: 3, specs: ["Target: legs", "Type: horizontal press", "Capacity: 350kg", "Use: compact leg training"] },
    { name: "Pec Fly Machine", file: "Pec Fly.jpg", goal: "muscle", price: 400000, rating: 4.7, reviews: 76, stock: 5, specs: ["Target: chest", "Type: butterfly motion", "Stack: 90kg", "Use: pec isolation"] },
    { name: "Rowing Machine", file: "Rowing.jpg", goal: "conditioning", price: 360000, rating: 4.8, reviews: 88, stock: 7, specs: ["Type: air/magnetic", "Display: performance monitor", "Use: full body cardio", "Resistance: variable"] },
    { name: "Seated Cable Row Station", file: "Seated Cable Row.jpg", goal: "muscle", price: 370000, rating: 4.7, reviews: 72, stock: 5, specs: ["Target: back & biceps", "Type: low pulley row", "Stack: 100kg", "Grip: V-bar included"] },
    { name: "Shoulder Press Machine", file: "Shoulder Press.jpg", goal: "muscle", price: 410000, rating: 4.6, reviews: 54, stock: 5, specs: ["Target: deltoids", "Type: converging press", "Stack: 100kg", "Use: shoulder isolation"] },
    { name: "Smith Machine", file: "Smith.jpg", goal: "strength", price: 720000, rating: 4.9, reviews: 124, stock: 3, specs: ["Type: guided barbell", "Rail: smooth linear", "Safety: multiple catch points", "Use: squat, press, row"] },
    { name: "Indoor Spin Bike", file: "Spin Bike.jpg", goal: "conditioning", price: 340000, rating: 4.7, reviews: 82, stock: 8, specs: ["Type: belt drive", "Resistance: friction pad", "Display: basic monitor", "Use: indoor cycling"] },
    { name: "Stair Climber Machine", file: "Stair Climber.jpg", goal: "conditioning", price: 480000, rating: 4.6, reviews: 58, stock: 4, specs: ["Type: revolving staircase", "Levels: 20 resistance", "Display: LED console", "Use: leg cardio"] },
    { name: "Commercial Treadmill", file: "Treadmill.jpg", goal: "conditioning", price: 620000, rating: 4.8, reviews: 136, stock: 5, specs: ["Speed: up to 20km/h", "Incline: 0-15%", "Belt: 150cm wide", "Motor: 3.5 HP"] },
    { name: "Triceps Pushdown Station", file: "Triceps Pushdown Station.jpg", goal: "muscle", price: 310000, rating: 4.5, reviews: 44, stock: 6, specs: ["Target: triceps", "Type: cable station", "Stack: 80kg", "Grip: rope & bar"] }
];

const gymMachineProducts = gymMachineData.map((machine, index) => ({
    id: 600 + index,
    name: machine.name,
    category: "Gym Machine",
    brand: "IronPulse Pro",
    goal: machine.goal,
    price: machine.price,
    rating: machine.rating,
    reviews: machine.reviews,
    stock: machine.stock,
    badge: machine.goal === "conditioning" ? "Cardio" : machine.goal === "strength" ? "Heavy" : "Isolation",
    image: `Gym machines/${machine.file}`,
    specs: machine.specs,
    review: `Commercial-grade ${machine.name.toLowerCase()} built for gyms and serious home setups.`
}));

const fallbackProducts = [...baseProducts, ...maleOutfitProducts, ...femaleOutfitProducts, ...dumbbellProducts, ...shoeProducts, ...supplementProducts, ...accessoryProducts, ...gymMachineProducts];

let products = [...fallbackProducts];

const THEME_KEY = "ironpulseTheme";
const ORDER_HISTORY_KEY = "ironpulseOrders";
const LOYALTY_KEY = "ironpulseLoyalty";
const BOOKING_KEY = "ironpulseBookings";
const ACTIVE_COUPON_KEY = "ironpulseActiveCoupon";
const API_BASE_URL = localStorage.getItem("ironpulseApiBase") || "http://localhost:4000/api";
const AUTH_TOKEN_KEY = "ironpulseToken";
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) document.documentElement.dataset.theme = savedTheme;

const state = {
    category: "all",
    search: "",
    goal: "all",
    dumbbellWeight: "all",
    supplementType: "all",
    maxPrice: 750000,
    sort: "popular",
    cart: JSON.parse(localStorage.getItem("ironpulseCart") || "[]"),
    wishlist: JSON.parse(localStorage.getItem("ironpulseWishlist") || "[]"),
    orders: JSON.parse(localStorage.getItem(ORDER_HISTORY_KEY) || "[]"),
    loyalty: JSON.parse(localStorage.getItem(LOYALTY_KEY) || '{"points":0,"workouts":[],"coupons":[]}'),
    bookings: JSON.parse(localStorage.getItem(BOOKING_KEY) || "[]"),
    activeCoupon: localStorage.getItem(ACTIVE_COUPON_KEY) || ""
};

const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const productSearch = document.getElementById("productSearch");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const goalFilter = document.getElementById("goalFilter");
const dumbbellWeightFilters = document.getElementById("dumbbellWeightFilters");
const supplementTypeFilters = document.getElementById("supplementTypeFilters");
const sortProducts = document.getElementById("sortProducts");
const filterToggle = document.getElementById("filterToggle");
const filterDrawer = document.getElementById("filterDrawer");
const filterDrawerClose = document.getElementById("filterDrawerClose");
const drawerOverlay = document.getElementById("drawerOverlay");
const shopLayoutNew = document.querySelector(".shop-layout-new");
const filterActiveDot = document.getElementById("filterActiveDot");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartTotalMirror = document.getElementById("cartTotalMirror");
const cartGrandTotal = document.getElementById("cartGrandTotal");
const cartSummaryItems = document.getElementById("cartSummaryItems");
const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");
const wishlistList = document.getElementById("wishlistList");
const deliveryAddress = document.getElementById("deliveryAddress");
const deliveryMapFrame = document.getElementById("deliveryMapFrame");
const openGoogleMap = document.getElementById("openGoogleMap");
const useCurrentLocation = document.getElementById("useCurrentLocation");
const mapStatus = document.getElementById("mapStatus");
const mapPinBadge = document.getElementById("mapPinBadge");
const productDialog = document.getElementById("productDialog");
const dialogContent = document.getElementById("dialogContent");
let floatingCart;
let floatingCartPanel;
let floatingCartList;
let floatingCartTotal;
let floatingCartCount;
let fitbot;
let fitbotPanel;
let fitbotMessages;
let fitbotInput;
let fitbotSession = { mode: "idle", advisor: {}, workout: {}, booking: {} };

const formatMMK = value => `${value.toLocaleString("en-US")} MMK`;
const formatDate = value => value ? new Date(value).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "";
const persistLocalCart = () => localStorage.setItem("ironpulseCart", JSON.stringify(state.cart));
const persistLocalWishlist = () => localStorage.setItem("ironpulseWishlist", JSON.stringify(state.wishlist));
const persistLocalOrders = () => localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(state.orders));
const persistLocalLoyalty = () => localStorage.setItem(LOYALTY_KEY, JSON.stringify(state.loyalty));
const persistLocalBookings = () => localStorage.setItem(BOOKING_KEY, JSON.stringify(state.bookings));
const persistActiveCoupon = () => {
    if (state.activeCoupon) {
        localStorage.setItem(ACTIVE_COUPON_KEY, state.activeCoupon);
    } else {
        localStorage.removeItem(ACTIVE_COUPON_KEY);
    }
};

async function backendRequest(path, options = {}) {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
        body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Backend request failed");
    return data;
}

const hasBackendSession = () => Boolean(localStorage.getItem(AUTH_TOKEN_KEY));
const getApiProductId = id => {
    const product = products.find(entry => String(entry.id) === String(id));
    return product?.backendId || null;
};
const readProductId = value => {
    const raw = String(value || "");
    return raw.startsWith("db-") ? raw : Number(raw);
};

function normalizeBackendProduct(product) {
    const specs = Array.isArray(product.specs) ? product.specs : [];
    return {
        id: `db-${product.id}`,
        backendId: product.id,
        sku: product.sku || `db-${product.id}`,
        name: product.name || "Product",
        category: product.category || "Equipment",
        brand: product.brand || "IRONPULSE",
        goal: product.goal || "strength",
        price: Number(product.price || 0),
        stock: Number(product.stock || 0),
        image: product.image || "Accessories/Gym bag.webp",
        badge: product.badge || "Backend",
        rating: Number(product.rating || 4.7),
        reviews: Number(product.reviews || product.review_count || 0),
        specs,
        review: product.review || product.description || specs.join(". ") || "Backend catalog product."
    };
}

function mergeProducts(localProducts, backendProducts) {
    const merged = [...localProducts];
    backendProducts.map(normalizeBackendProduct).forEach(product => {
        const existingIndex = merged.findIndex(entry =>
            (product.sku && entry.sku && String(entry.sku).toLowerCase() === String(product.sku).toLowerCase()) ||
            String(entry.id) === String(product.id)
        );
        if (existingIndex >= 0) {
            merged[existingIndex] = { ...merged[existingIndex], ...product };
        } else {
            merged.unshift(product);
        }
    });
    return merged;
}

async function loadBackendProducts() {
    try {
        const data = await backendRequest("/products");
        products = mergeProducts(fallbackProducts, data.products || []);
    } catch (_error) {
        products = [...fallbackProducts];
    }
}

async function loadBackendCart() {
    if (!hasBackendSession()) return;
    try {
        const data = await backendRequest("/cart");
        const backendCart = (data.cart || [])
            .map(item => {
                const product = products.find(entry => Number(entry.backendId) === Number(item.id));
                return product ? { id: product.id, qty: Number(item.qty || item.quantity || 1) } : null;
            })
            .filter(Boolean);
        if (backendCart.length) {
            state.cart = backendCart;
            persistLocalCart();
        }
    } catch (_error) {
        // Keep local cart when the API is unavailable.
    }
}

async function loadBackendWishlist() {
    if (!hasBackendSession()) return;
    try {
        const data = await backendRequest("/wishlist");
        const backendWishlist = (data.wishlist || [])
            .map(item => products.find(entry => Number(entry.backendId) === Number(item.id))?.id)
            .filter(Boolean);
        if (backendWishlist.length) {
            state.wishlist = backendWishlist;
            persistLocalWishlist();
        }
    } catch (_error) {
        // Keep local wishlist when the API is unavailable.
    }
}

async function syncBackendCartItem(id, quantity) {
    const productId = getApiProductId(id);
    if (!hasBackendSession() || !productId) return;
    if (quantity <= 0) {
        await backendRequest(`/cart/${productId}`, { method: "DELETE" });
        return;
    }
    await backendRequest(`/cart/${productId}`, {
        method: "PATCH",
        body: { quantity }
    });
}

async function addBackendCartItem(id) {
    const productId = getApiProductId(id);
    if (!hasBackendSession() || !productId) return;
    await backendRequest("/cart", {
        method: "POST",
        body: { productId, quantity: 1 }
    });
}

async function clearBackendCart() {
    if (!hasBackendSession()) return;
    await backendRequest("/cart", { method: "DELETE" });
}

async function syncBackendWishlistItem(id, wished) {
    const productId = getApiProductId(id);
    if (!hasBackendSession() || !productId) return;
    await backendRequest(`/wishlist${wished ? "" : `/${productId}`}`, {
        method: wished ? "POST" : "DELETE",
        body: wished ? { productId } : undefined
    });
}

const couponRules = [
    { code: "FIT5", points: 500, discount: 0.05, label: "5% off" },
    { code: "FIT10", points: 1000, discount: 0.10, label: "10% off" },
    { code: "FIT20", points: 2000, discount: 0.20, label: "20% off" }
];

const trainers = [
    { id: "pt-aung", name: "Aung Min", specialty: "muscle gain", focus: ["muscle", "strength", "gain"] },
    { id: "pt-may", name: "May Thiri", specialty: "weight loss", focus: ["loss", "weight", "conditioning", "cardio"] },
    { id: "pt-zaw", name: "Zaw Hein", specialty: "mobility and recovery", focus: ["recovery", "mobility", "health"] }
];

state.loyalty.points = Number(state.loyalty.points || 0);
state.loyalty.workouts = Array.isArray(state.loyalty.workouts) ? state.loyalty.workouts : [];
state.loyalty.coupons = Array.isArray(state.loyalty.coupons) ? state.loyalty.coupons : [];
state.bookings = Array.isArray(state.bookings) ? state.bookings : [];

function injectThemeToggle() {
    const navActions = document.querySelector(".nav-actions");
    if (!navActions || document.getElementById("themeToggle")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "icon-button";
    button.id = "themeToggle";
    button.addEventListener("click", toggleTheme);
    navActions.insertBefore(button, navActions.querySelector("#menuToggle"));
    updateThemeButton();
}

function injectAccountButton() {
    const navActions = document.querySelector(".nav-actions");
    if (!navActions || document.getElementById("accountButton")) return;

    let user = null;
    try {
        user = JSON.parse(localStorage.getItem("ironpulseUser") || "null");
    } catch (_error) {
        user = null;
    }
    const link = document.createElement("a");
    link.className = "icon-button";
    link.id = "accountButton";
    link.href = user?.role === "admin" ? "admin.html" : (user ? "profile.html" : "auth.html");
    link.setAttribute("aria-label", user ? "Account profile" : "Login or register");
    link.innerHTML = `<i class="fa-regular fa-user"></i>`;
    navActions.insertBefore(link, navActions.querySelector("#menuToggle"));
}

function updateThemeButton() {
    const button = document.getElementById("themeToggle");
    if (!button) return;
    const isLight = document.documentElement.dataset.theme === "light";
    button.innerHTML = isLight ? `<i class="fa-solid fa-moon"></i>` : `<i class="fa-solid fa-sun"></i>`;
    button.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    updateThemeButton();
}

function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
}

function renderHistory(orders) {
    const historyList = document.getElementById("historyList");
    if (!historyList) return;

    if (!orders.length) {
        historyList.innerHTML = `<p class="empty-state">No local orders yet.</p>`;
        return;
    }

    historyList.innerHTML = orders.map(order => `
        <div class="history-item">
            <div>
                <strong>${order.orderNumber}</strong>
                <p>${formatDate(order.createdAt)} · ${order.delivery}</p>
            </div>
            <b>${formatMMK(order.total)}</b>
            <p>${order.items.map(item => `${item.productName} x${item.quantity}`).join(", ")}</p>
        </div>
    `).join("");
}

function openHistoryDialog() {
    let dialog = document.getElementById("historyDialog");
    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "historyDialog";
        dialog.className = "auth-dialog";
        dialog.innerHTML = `
            <button class="icon-button dialog-close" id="closeHistoryDialog" type="button" aria-label="Close history dialog"><i class="fa-solid fa-xmark"></i></button>
            <div class="auth-dialog-content">
                <p class="eyebrow">History</p>
                <h2>Order history</h2>
                <div class="cart-list" id="historyDialogList"></div>
            </div>
        `;
        document.body.appendChild(dialog);
        document.getElementById("closeHistoryDialog").addEventListener("click", () => dialog.close());
    }

    dialog.showModal();
    const list = document.getElementById("historyDialogList");
    list.innerHTML = state.orders.length
        ? state.orders.map(order => `
            <div class="history-item">
                <div>
                    <strong>${order.orderNumber}</strong>
                    <p>${formatDate(order.createdAt)} · ${order.delivery}</p>
                </div>
                <b>${formatMMK(order.total)}</b>
                <p>${order.items.map(item => `${item.productName} x${item.quantity}`).join(", ")}</p>
            </div>
        `).join("")
        : `<p class="empty-state">No local orders yet.</p>`;
}

async function loadStaticStore() {
    injectThemeToggle();
    injectAccountButton();
    createFloatingCart();
    createFitBot();
    ensureCheckoutRewardsPanel();
    products = [...fallbackProducts];
    await loadBackendProducts();
    await Promise.all([loadBackendCart(), loadBackendWishlist()]);
    renderProducts();
    renderCart();
    renderWishlist();
    renderHistory(state.orders);
    initScrollReveal();
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function getCartItemCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
    return state.cart.reduce((sum, item) => {
        const product = products.find(entry => String(entry.id) === String(item.id));
        return product ? sum + product.price * item.qty : sum;
    }, 0);
}

function getCouponRule(code = state.activeCoupon) {
    return couponRules.find(rule => rule.code.toLowerCase() === String(code).trim().toLowerCase());
}

function getCouponDiscountAmount() {
    const rule = getCouponRule();
    if (!rule || !state.loyalty.coupons.includes(rule.code)) return 0;
    return Math.round(getCartSubtotal() * rule.discount);
}

function getCartTotal() {
    return Math.max(0, getCartSubtotal() - getCouponDiscountAmount());
}

function ensureCouponUnlocked(rule) {
    if (!rule || state.loyalty.coupons.includes(rule.code)) return false;
    state.loyalty.coupons.push(rule.code);
    persistLocalLoyalty();
    return true;
}

function getBestUnlockedCoupon(points = state.loyalty.points) {
    return [...couponRules].reverse().find(rule => points >= rule.points);
}

function recordWorkout(minutes, calories, type = "Workout") {
    const safeMinutes = Math.max(0, Number(minutes) || 0);
    const safeCalories = Math.max(0, Number(calories) || 0);
    const pointsEarned = Math.round(safeMinutes * 2 + safeCalories / 10);
    const workout = {
        id: `WO-${Date.now().toString().slice(-6)}`,
        type,
        minutes: safeMinutes,
        calories: safeCalories,
        points: pointsEarned,
        createdAt: new Date().toISOString()
    };

    state.loyalty.points += pointsEarned;
    state.loyalty.workouts.unshift(workout);
    state.loyalty.workouts = state.loyalty.workouts.slice(0, 20);

    const unlockedRule = getBestUnlockedCoupon();
    const newlyUnlocked = ensureCouponUnlocked(unlockedRule);
    persistLocalLoyalty();
    renderCheckoutRewardsPanel();

    return { workout, pointsEarned, unlockedRule, newlyUnlocked };
}

function applyCoupon(code) {
    const rule = getCouponRule(code);
    if (!rule) {
        showToast("Coupon not found");
        return false;
    }
    if (!state.loyalty.coupons.includes(rule.code)) {
        showToast(`Earn ${rule.points} points to unlock ${rule.code}`);
        return false;
    }

    state.activeCoupon = rule.code;
    persistActiveCoupon();
    renderCart();
    showToast(`${rule.code} applied`);
    return true;
}

function clearCoupon() {
    state.activeCoupon = "";
    persistActiveCoupon();
    renderCart();
    showToast("Coupon removed");
}

function getCoordinateQuery(query) {
    const match = String(query || "").trim().match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) return null;
    return `${Number(match[1]).toFixed(6)},${Number(match[2]).toFixed(6)}`;
}

function getGoogleMapUrls(query) {
    const coordinateQuery = getCoordinateQuery(query);
    const mapQuery = coordinateQuery ? `loc:${coordinateQuery}` : (query || "Yangon, Myanmar");
    const safeQuery = encodeURIComponent(mapQuery);
    return {
        embed: `https://www.google.com/maps?q=${safeQuery}${coordinateQuery ? "&z=17" : ""}&output=embed`,
        open: `https://www.google.com/maps/search/?api=1&query=${safeQuery}`
    };
}

function updateDeliveryMap(query, statusText = "Map preview updated.", showPoint = false) {
    if (!deliveryMapFrame || !openGoogleMap) return;
    const trimmedQuery = String(query || "").trim() || "Yangon, Myanmar";
    const urls = getGoogleMapUrls(trimmedQuery);
    deliveryMapFrame.src = urls.embed;
    openGoogleMap.href = urls.open;
    if (mapStatus) mapStatus.textContent = statusText;
    if (mapPinBadge) mapPinBadge.hidden = !(showPoint || getCoordinateQuery(trimmedQuery));
}

function debounce(callback, delay = 450) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => callback(...args), delay);
    };
}

function ensureCheckoutRewardsPanel() {
    const summary = document.querySelector(".checkout-summary");
    if (!summary || document.getElementById("checkoutRewardsPanel")) return;

    const panel = document.createElement("div");
    panel.className = "checkout-rewards-panel";
    panel.id = "checkoutRewardsPanel";
    panel.innerHTML = `
        <div class="reward-header">
            <div>
                <p class="eyebrow">Workout Rewards</p>
                <h3>Use loyalty discount</h3>
            </div>
            <strong id="loyaltyPointTotal">0 pts</strong>
        </div>
        <div class="coupon-row">
            <input id="couponInput" type="text" placeholder="Coupon code">
            <button class="mini-button" type="button" data-apply-coupon>Apply</button>
        </div>
        <div class="coupon-chips" id="couponChips"></div>
        <div class="checkout-total-box compact" id="discountBox"></div>
        <button class="button ghost full" type="button" data-fitbot-open="workout">Ask FitBot for rewards</button>
    `;

    const editCartLink = summary.querySelector('a[href="cart.html"]');
    summary.insertBefore(panel, editCartLink || null);
}

function renderCheckoutRewardsPanel() {
    const panel = document.getElementById("checkoutRewardsPanel");
    if (!panel) return;
    couponRules.forEach(rule => {
        if (state.loyalty.points >= rule.points) ensureCouponUnlocked(rule);
    });

    const pointTotal = document.getElementById("loyaltyPointTotal");
    const chips = document.getElementById("couponChips");
    const discountBox = document.getElementById("discountBox");
    const couponInput = document.getElementById("couponInput");
    const discount = getCouponDiscountAmount();
    const nextRule = couponRules.find(rule => !state.loyalty.coupons.includes(rule.code));

    if (pointTotal) pointTotal.textContent = `${state.loyalty.points.toLocaleString("en-US")} pts`;
    if (couponInput && state.activeCoupon) couponInput.value = state.activeCoupon;

    if (chips) {
        chips.innerHTML = state.loyalty.coupons.length
            ? state.loyalty.coupons.map(code => {
                const active = code === state.activeCoupon ? " active" : "";
                return `<button type="button" class="coupon-chip${active}" data-coupon-code="${code}">${code}</button>`;
            }).join("")
            : `<span>${nextRule ? `${Math.max(0, nextRule.points - state.loyalty.points)} pts until ${nextRule.code}` : "Record a workout to unlock coupons."}</span>`;
    }

    if (discountBox) {
        discountBox.innerHTML = `
            <div class="total-row">
                <span>Reward discount</span>
                <strong>${discount ? `-${formatMMK(discount)}` : "0 MMK"}</strong>
            </div>
            ${state.activeCoupon ? `<button class="text-action danger-text" type="button" data-clear-coupon>Remove ${state.activeCoupon}</button>` : ""}
        `;
    }
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function createFitBot() {
    if (fitbot) return;

    fitbot = document.createElement("aside");
    fitbot.className = "fitbot";
    fitbot.innerHTML = `
        <button class="fitbot-launcher" id="fitbotLauncher" type="button" aria-label="Open FitBot assistant">
            <i class="fa-solid fa-robot"></i>
            <span>FitBot</span>
        </button>
        <section class="fitbot-panel" id="fitbotPanel" aria-label="FitBot assistant">
            <div class="fitbot-header">
                <div>
                    <p class="eyebrow">AI Assistant</p>
                    <h3>FitBot</h3>
                </div>
                <button class="basket-close" id="fitbotClose" type="button" aria-label="Close FitBot">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="fitbot-actions" aria-label="FitBot actions">
                <button type="button" data-fitbot-action="advisor"><i class="fa-solid fa-wand-magic-sparkles"></i> Advisor</button>
                <button type="button" data-fitbot-action="workout"><i class="fa-solid fa-person-running"></i> Earn</button>
                <button type="button" data-fitbot-action="booking"><i class="fa-solid fa-calendar-check"></i> PT</button>
                <button type="button" data-fitbot-action="crowd"><i class="fa-solid fa-signal"></i> Crowd</button>
            </div>
            <div class="fitbot-messages" id="fitbotMessages"></div>
            <form class="fitbot-input" id="fitbotForm">
                <input id="fitbotInput" type="text" autocomplete="off" placeholder="Ask FitBot...">
                <button type="submit" aria-label="Send message"><i class="fa-solid fa-paper-plane"></i></button>
            </form>
        </section>
    `;

    document.body.appendChild(fitbot);
    fitbotPanel = document.getElementById("fitbotPanel");
    fitbotMessages = document.getElementById("fitbotMessages");
    fitbotInput = document.getElementById("fitbotInput");

    document.getElementById("fitbotLauncher").addEventListener("click", openFitBot);
    document.getElementById("fitbotClose").addEventListener("click", closeFitBot);
    document.getElementById("fitbotForm").addEventListener("submit", event => {
        event.preventDefault();
        submitFitBotMessage();
    });
    fitbot.querySelectorAll("[data-fitbot-action]").forEach(button => {
        button.addEventListener("click", () => runFitBotAction(button.dataset.fitbotAction));
    });

    addFitBotMessage("bot", `
        <strong>Hello, I am FitBot.</strong>
        <span>I can recommend products, calculate workout rewards, book a PT demo slot, or check gym crowd status.</span>
    `);
}

function openFitBot() {
    if (!fitbot) createFitBot();
    fitbot.classList.add("open");
    if (fitbotInput) setTimeout(() => fitbotInput.focus(), 120);
}

function closeFitBot() {
    if (fitbot) fitbot.classList.remove("open");
}

function addFitBotMessage(role, html) {
    if (!fitbotMessages) return;
    const message = document.createElement("div");
    message.className = `fitbot-message ${role}`;
    message.innerHTML = html;
    fitbotMessages.appendChild(message);
    fitbotMessages.scrollTop = fitbotMessages.scrollHeight;
}

function submitFitBotMessage() {
    if (!fitbotInput) return;
    const text = fitbotInput.value.trim();
    if (!text) return;

    fitbotInput.value = "";
    addFitBotMessage("user", escapeHTML(text));
    processFitBotText(text);
}

function runFitBotAction(action) {
    openFitBot();
    if (action === "advisor") {
        fitbotSession = { mode: "advisor_goal", advisor: {}, workout: {}, booking: {} };
        addFitBotMessage("bot", "What is your main goal? Example: muscle gain, weight loss, strength, or recovery.");
    }
    if (action === "workout") {
        fitbotSession = { mode: "workout_minutes", advisor: {}, workout: {}, booking: {} };
        addFitBotMessage("bot", "Log your workout. How many minutes did you train today?");
    }
    if (action === "booking") {
        fitbotSession = { mode: "booking_goal", advisor: {}, workout: {}, booking: {} };
        addFitBotMessage("bot", "What do you want help with from a Personal Trainer? Example: muscle gain, weight loss, recovery.");
    }
    if (action === "crowd") {
        const crowd = getCrowdStatus();
        addFitBotMessage("bot", `
            <strong>Live crowd estimate: ${crowd.level}</strong>
            <span>${crowd.percent}% capacity right now. ${crowd.advice}</span>
        `);
    }
}

function processFitBotText(text) {
    const lower = text.toLowerCase();

    if (lower.includes("coupon") || lower.includes("point") || lower.includes("reward")) {
        addFitBotMessage("bot", getRewardSummaryHTML());
        return;
    }
    if (lower.includes("crowd") || lower.includes("busy")) {
        runFitBotAction("crowd");
        return;
    }

    const workoutIntent = lower.includes("workout") || lower.includes("exercise") || lower.includes("train") || lower.includes("log");
    const advisorIntent = lower.includes("protein") || lower.includes("gear") || lower.includes("supplement") || lower.includes("recommend") || lower.includes("advice");
    const bookingIntent = lower.includes("book") || lower.includes("trainer") || lower.includes("pt");

    if (fitbotSession.mode.startsWith("advisor")) {
        processAdvisorFlow(text);
        return;
    }
    if (fitbotSession.mode.startsWith("workout")) {
        processWorkoutFlow(text);
        return;
    }
    if (fitbotSession.mode.startsWith("booking")) {
        processBookingFlow(text);
        return;
    }

    if (advisorIntent && processQuickAdvisorText(text)) return;
    if (workoutIntent && processQuickWorkoutText(text)) return;
    if (bookingIntent && processQuickBookingText(text)) return;

    if (advisorIntent) {
        runFitBotAction("advisor");
        return;
    }
    if (workoutIntent) {
        runFitBotAction("workout");
        return;
    }
    if (bookingIntent) {
        runFitBotAction("booking");
        return;
    }

    addFitBotMessage("bot", "I can help with product advice, workout rewards, PT booking, and crowd status. Choose a quick action above.");
}

function processQuickAdvisorText(text) {
    const numbers = extractNumbers(text);
    const budget = extractBudget(text) || numbers.find(number => number >= 10000);
    const weightKg = extractUnitNumber(text, "kg") || numbers.find(number => number >= 35 && number <= 180);
    const heightCm = extractUnitNumber(text, "cm") || numbers.find(number => number >= 120 && number <= 230);

    if (!budget || !weightKg || !heightCm) return false;

    const profile = {
        goal: extractGoalText(text),
        weightKg,
        heightCm,
        budget
    };
    const recommendations = recommendProductsForProfile(profile);
    addFitBotMessage("bot", renderRecommendationHTML(profile, recommendations));
    fitbotSession.mode = "idle";
    return true;
}

function processQuickWorkoutText(text) {
    const minutes = extractUnitNumber(text, "min") || extractUnitNumber(text, "minute");
    const calories = extractUnitNumber(text, "cal") || extractUnitNumber(text, "calorie");
    if (!minutes || !calories) return false;

    const result = recordWorkout(minutes, calories);
    const couponText = result.unlockedRule
        ? `${result.newlyUnlocked ? "Unlocked" : "Available"} coupon: ${result.unlockedRule.code} (${result.unlockedRule.label}).`
        : "Keep going to unlock FIT5 at 500 points.";
    addFitBotMessage("bot", `
        <strong>Workout saved.</strong>
        <span>You earned ${result.pointsEarned} points. Total: ${state.loyalty.points.toLocaleString("en-US")} pts.</span>
        <span>${couponText}</span>
    `);
    fitbotSession.mode = "idle";
    return true;
}

function processQuickBookingText(text) {
    const date = String(text).match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0];
    const time = String(text).match(/\b([01]?\d|2[0-3]):[0-5]\d\b/)?.[0];
    if (!date || !time) return false;

    const booking = createTrainerBooking({
        goal: extractGoalText(text),
        date,
        time
    });
    addFitBotMessage("bot", `
        <strong>PT booking saved.</strong>
        <span>${booking.trainerName} (${booking.specialty}) on ${booking.date} at ${booking.time}.</span>
        <span>Booking ID: ${booking.id}</span>
    `);
    fitbotSession.mode = "idle";
    return true;
}

function processAdvisorFlow(text) {
    if (fitbotSession.mode === "advisor_goal") {
        fitbotSession.advisor.goal = text;
        fitbotSession.mode = "advisor_weight";
        addFitBotMessage("bot", "Great. What is your weight in kg?");
        return;
    }
    if (fitbotSession.mode === "advisor_weight") {
        fitbotSession.advisor.weightKg = extractNumber(text);
        fitbotSession.mode = "advisor_height";
        addFitBotMessage("bot", "Thanks. What is your height in cm?");
        return;
    }
    if (fitbotSession.mode === "advisor_height") {
        fitbotSession.advisor.heightCm = extractNumber(text);
        fitbotSession.mode = "advisor_budget";
        addFitBotMessage("bot", "Last one: what is your budget in MMK?");
        return;
    }
    if (fitbotSession.mode === "advisor_budget") {
        fitbotSession.advisor.budget = extractNumber(text);
        const recommendations = recommendProductsForProfile(fitbotSession.advisor);
        addFitBotMessage("bot", renderRecommendationHTML(fitbotSession.advisor, recommendations));
        fitbotSession.mode = "idle";
    }
}

function processWorkoutFlow(text) {
    if (fitbotSession.mode === "workout_minutes") {
        fitbotSession.workout.minutes = extractNumber(text);
        fitbotSession.mode = "workout_calories";
        addFitBotMessage("bot", "Nice. How many calories did you burn? If you do not know, enter 0.");
        return;
    }
    if (fitbotSession.mode === "workout_calories") {
        fitbotSession.workout.calories = extractNumber(text);
        const result = recordWorkout(fitbotSession.workout.minutes, fitbotSession.workout.calories);
        const couponText = result.unlockedRule
            ? `${result.newlyUnlocked ? "Unlocked" : "Available"} coupon: ${result.unlockedRule.code} (${result.unlockedRule.label}).`
            : "Keep going to unlock FIT5 at 500 points.";
        addFitBotMessage("bot", `
            <strong>Workout saved.</strong>
            <span>You earned ${result.pointsEarned} points. Total: ${state.loyalty.points.toLocaleString("en-US")} pts.</span>
            <span>${couponText}</span>
        `);
        fitbotSession.mode = "idle";
    }
}

function processBookingFlow(text) {
    if (fitbotSession.mode === "booking_goal") {
        fitbotSession.booking.goal = text;
        fitbotSession.mode = "booking_date";
        addFitBotMessage("bot", "Which date do you prefer? Example: 2026-06-20.");
        return;
    }
    if (fitbotSession.mode === "booking_date") {
        fitbotSession.booking.date = text;
        fitbotSession.mode = "booking_time";
        addFitBotMessage("bot", "What time do you prefer? Example: 18:00.");
        return;
    }
    if (fitbotSession.mode === "booking_time") {
        fitbotSession.booking.time = text;
        const booking = createTrainerBooking(fitbotSession.booking);
        addFitBotMessage("bot", `
            <strong>PT booking saved.</strong>
            <span>${booking.trainerName} (${booking.specialty}) on ${booking.date} at ${booking.time}.</span>
            <span>Booking ID: ${booking.id}</span>
        `);
        fitbotSession.mode = "idle";
    }
}

function extractNumber(text) {
    const match = String(text).replace(/,/g, "").match(/\d+(\.\d+)?/);
    return match ? Number(match[0]) : 0;
}

function extractNumbers(text) {
    return [...String(text).replace(/,/g, "").matchAll(/\d+(\.\d+)?/g)]
        .map(match => Number(match[0]));
}

function extractUnitNumber(text, unit) {
    const pattern = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*${unit}`, "i");
    const match = String(text).replace(/,/g, "").match(pattern);
    return match ? Number(match[1]) : 0;
}

function extractBudget(text) {
    const budgetMatch = String(text).replace(/,/g, "").match(/(?:budget|under|below|max|maximum)\s*(?:is|of|:)?\s*(\d+(?:\.\d+)?)/i);
    return budgetMatch ? Number(budgetMatch[1]) : 0;
}

function extractGoalText(text) {
    const lower = String(text).toLowerCase();
    if (lower.includes("loss") || lower.includes("fat") || lower.includes("cardio")) return "weight loss";
    if (lower.includes("strength") || lower.includes("power")) return "strength";
    if (lower.includes("recovery") || lower.includes("health")) return "recovery";
    if (lower.includes("muscle") || lower.includes("gain") || lower.includes("mass")) return "muscle gain";
    return "muscle gain";
}

function recommendProductsForProfile(profile) {
    const goal = String(profile.goal || "").toLowerCase();
    const budget = Number(profile.budget) || 100000;
    const target = getGoalTargets(goal);

    return products
        .filter(product => product.stock > 0 && product.price <= budget * 1.15)
        .map(product => {
            const goalScore = target.goals.includes(product.goal) ? 42 : 10;
            const categoryScore = target.categories.includes(product.category) ? 28 : 0;
            const budgetScore = product.price <= budget ? 18 : 8;
            const qualityScore = Math.round(Number(product.rating || 0) * 4);
            const matchScore = goalScore + categoryScore + budgetScore + qualityScore;
            return { ...product, matchScore };
        })
        .sort((a, b) => b.matchScore - a.matchScore || b.reviews - a.reviews)
        .slice(0, 3);
}

function getGoalTargets(goal) {
    if (goal.includes("loss") || goal.includes("fat") || goal.includes("cardio")) {
        return {
            label: "weight loss",
            goals: ["conditioning", "training", "recovery", "running"],
            categories: ["Supplement", "Shoe", "Accessory", "Gym Machine"]
        };
    }
    if (goal.includes("strength") || goal.includes("power")) {
        return {
            label: "strength",
            goals: ["strength", "muscle"],
            categories: ["Dumbbell", "Equipment", "Gym Machine", "Supplement"]
        };
    }
    if (goal.includes("recovery") || goal.includes("health")) {
        return {
            label: "recovery",
            goals: ["recovery", "training"],
            categories: ["Supplement", "Accessory", "Shoe"]
        };
    }
    return {
        label: "muscle gain",
        goals: ["muscle", "strength"],
        categories: ["Supplement", "Dumbbell", "Equipment", "Gym Machine"]
    };
}

function renderRecommendationHTML(profile, recommendations) {
    const bmi = profile.weightKg && profile.heightCm
        ? (profile.weightKg / ((profile.heightCm / 100) ** 2)).toFixed(1)
        : "n/a";

    const cards = recommendations.map(product => `
        <div class="fitbot-product">
            <img src="${product.image}" alt="${escapeHTML(product.name)}">
            <div>
                <strong>${escapeHTML(product.name)}</strong>
                <span>${formatMMK(product.price)} · ${product.matchScore}% match</span>
                <button class="mini-button add" type="button" data-add="${product.id}">Add cart</button>
            </div>
        </div>
    `).join("");

    return `
        <strong>Here are my best picks.</strong>
        <span>Goal: ${escapeHTML(profile.goal)} · BMI estimate: ${bmi} · Budget: ${formatMMK(Number(profile.budget) || 0)}</span>
        <div class="fitbot-products">${cards || "<span>No exact match found. Try a higher budget.</span>"}</div>
    `;
}

function getRewardSummaryHTML() {
    const nextRule = couponRules.find(rule => state.loyalty.points < rule.points);
    const nextText = nextRule
        ? `${Math.max(0, nextRule.points - state.loyalty.points)} pts until ${nextRule.code}`
        : "All reward tiers unlocked";
    const coupons = state.loyalty.coupons.length ? state.loyalty.coupons.join(", ") : "No coupons yet";

    return `
        <strong>Workout-to-Earn status</strong>
        <span>Total points: ${state.loyalty.points.toLocaleString("en-US")} pts.</span>
        <span>Coupons: ${coupons}. ${nextText}.</span>
    `;
}

function createTrainerBooking(details) {
    const trainer = findTrainerForGoal(details.goal);
    let time = details.time || "18:00";
    const taken = state.bookings.some(booking =>
        booking.trainerId === trainer.id &&
        booking.date === details.date &&
        booking.time === time
    );
    if (taken) time = "19:00";

    const booking = {
        id: `PT-${Date.now().toString().slice(-6)}`,
        trainerId: trainer.id,
        trainerName: trainer.name,
        specialty: trainer.specialty,
        goal: details.goal,
        date: details.date,
        time,
        createdAt: new Date().toISOString()
    };
    state.bookings.unshift(booking);
    persistLocalBookings();
    return booking;
}

function findTrainerForGoal(goal) {
    const lowerGoal = String(goal || "").toLowerCase();
    return trainers.find(trainer => trainer.focus.some(keyword => lowerGoal.includes(keyword))) || trainers[0];
}

function getCrowdStatus() {
    const hour = new Date().getHours();
    let percent = 42;
    if ((hour >= 6 && hour <= 8) || (hour >= 17 && hour <= 20)) percent = 82;
    if (hour >= 11 && hour <= 15) percent = 34;
    if (hour >= 21 || hour <= 5) percent = 18;

    if (percent >= 75) {
        return { level: "High", percent, advice: "Book a PT slot or visit after 8:30 PM for easier machine access." };
    }
    if (percent >= 40) {
        return { level: "Medium", percent, advice: "Good time for accessories, cardio, and short strength sessions." };
    }
    return { level: "Low", percent, advice: "Great time to train heavy or test machines before buying." };
}

function getFilteredProducts() {
    const searchTerm = state.search.trim().toLowerCase();
    const filtered = products.filter(product => {
        const matchesCategory = state.category === "all" || product.category === state.category;
        const matchesGoal = state.goal === "all" || product.goal === state.goal;
        const matchesDumbbellWeight = state.dumbbellWeight === "all" ||
            (product.category === "Dumbbell" && product.weightKg === Number(state.dumbbellWeight));
        const matchesSupplementType = state.supplementType === "all" ||
            (product.category === "Supplement" && product.supplementType === state.supplementType);
        const matchesPrice = product.price <= state.maxPrice;
        const matchesSearch = !searchTerm ||
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.specs.some(spec => spec.toLowerCase().includes(searchTerm));

        return matchesCategory && matchesGoal && matchesDumbbellWeight && matchesSupplementType && matchesPrice && matchesSearch;
    });

    return filtered.sort((a, b) => {
        if (state.sort === "low") return a.price - b.price;
        if (state.sort === "high") return b.price - a.price;
        return b.reviews - a.reviews;
    });
}

function renderProducts() {
    if (!productGrid || !resultCount) return;
    const filtered = getFilteredProducts();
    resultCount.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

    productGrid.innerHTML = filtered.map(product => {
        const wished = state.wishlist.some(id => String(id) === String(product.id));
        return `
            <article class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="product-badge">${product.badge}</span>
                    <button class="wish-button" data-wishlist="${product.id}" aria-label="Save ${product.name}">
                        <i class="${wished ? "fa-solid" : "fa-regular"} fa-heart"></i>
                    </button>
                </div>
                <div class="product-body">
                    <div class="product-meta">
                        <span>${product.category}</span>
                        <span>${product.brand}</span>
                    </div>
                    <h3>${product.name}</h3>
                    <div class="rating">${"★".repeat(Math.round(product.rating))} <span>(${product.reviews})</span></div>
                    <div class="price-line">
                        <strong>${formatMMK(product.price)}</strong>
                        <span class="stock">${product.stock} in stock</span>
                    </div>
                    <div class="card-actions">
                        <button class="mini-button" data-detail="${product.id}">Details</button>
                        <button class="mini-button add" data-add="${product.id}">Add cart</button>
                    </div>
                </div>
            </article>
        `;
    }).join("") || `<p class="empty-state">No products match your filters.</p>`;
}

function renderCart() {
    renderFloatingCart();

    document.querySelectorAll("[data-clear-cart]").forEach(button => {
        button.disabled = !state.cart.length;
    });

    if (!cartList || !cartTotal) {
        if (cartCount) cartCount.textContent = getCartItemCount();
        renderCheckoutRewardsPanel();
        return;
    }

    if (!state.cart.length) {
        cartList.innerHTML = `<p class="empty-state">Cart is empty. Add products from the shop.</p>`;
        cartTotal.textContent = "0 MMK";
        if (cartTotalMirror) cartTotalMirror.textContent = "0 MMK";
        if (cartGrandTotal) cartGrandTotal.textContent = "0 MMK";
        if (cartSummaryItems) cartSummaryItems.innerHTML = `<p class="receipt-empty">No items selected.</p>`;
        if (cartCount) cartCount.textContent = "0";
        renderCheckoutRewardsPanel();
        return;
    }

    const totalItems = getCartItemCount();
    const subtotal = getCartSubtotal();
    const total = getCartTotal();

    if (cartCount) cartCount.textContent = totalItems;
    cartTotal.textContent = formatMMK(total);
    if (cartTotalMirror) cartTotalMirror.textContent = formatMMK(subtotal);
    if (cartGrandTotal) cartGrandTotal.textContent = formatMMK(total);
    if (cartSummaryItems) {
        const discount = getCouponDiscountAmount();
        const itemLines = state.cart.map(item => {
            const product = products.find(entry => String(entry.id) === String(item.id));
            if (!product) return "";
            return `
                <div class="receipt-line">
                    <div>
                        <strong>${product.name}</strong>
                        <span>${formatMMK(product.price)} x ${item.qty}</span>
                    </div>
                    <b>${formatMMK(product.price * item.qty)}</b>
                </div>
            `;
        }).join("");
        const discountLine = discount ? `
            <div class="receipt-line discount-line">
                <div>
                    <strong>${state.activeCoupon}</strong>
                    <span>Workout reward coupon</span>
                </div>
                <b>-${formatMMK(discount)}</b>
            </div>
        ` : "";
        cartSummaryItems.innerHTML = itemLines + discountLine;
    }
    cartList.innerHTML = state.cart.map(item => {
        const product = products.find(entry => String(entry.id) === String(item.id));
        if (!product) return "";
        return `
            <div class="cart-row">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <strong>${product.name}</strong>
                    <p>${formatMMK(product.price)}</p>
                    <button class="text-action danger-text" data-remove="${product.id}" type="button">
                        <i class="fa-regular fa-trash-can"></i>
                        Remove
                    </button>
                </div>
                <div class="quantity-controls">
                    <button data-decrease="${product.id}" aria-label="Decrease quantity">-</button>
                    <span>${item.qty}</span>
                    <button data-add="${product.id}" aria-label="Increase quantity">+</button>
                </div>
            </div>
        `;
    }).join("");

    renderCheckoutRewardsPanel();
}

function renderWishlist() {
    if (wishlistCount) wishlistCount.textContent = state.wishlist.length;
    if (!wishlistList) return;

    if (!state.wishlist.length) {
        wishlistList.innerHTML = `<p class="empty-state">No saved products yet.</p>`;
        return;
    }

    wishlistList.innerHTML = state.wishlist.map(id => {
        const product = products.find(entry => String(entry.id) === String(id));
        if (!product) return "";
        return `
            <div class="wishlist-row">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <strong>${product.name}</strong>
                    <p>${formatMMK(product.price)}</p>
                </div>
                <div class="wishlist-actions">
                    <button class="mini-button wishlist-add" data-add="${product.id}" type="button">
                        <i class="fa-solid fa-basket-shopping"></i>
                        Add
                    </button>
                    <button class="text-action danger-text" data-remove-wishlist="${product.id}" type="button">
                        <i class="fa-regular fa-trash-can"></i>
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function animateAddToCart(sourceElement, sourceRect) {
    if (!sourceElement || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const basketButton = document.getElementById("basketButton");
    if (!basketButton) return;

    const startRect = sourceRect || sourceElement.getBoundingClientRect();
    const targetRect = basketButton.getBoundingClientRect();
    const productContainer = sourceElement.closest(".product-card, .cart-row, .wishlist-row, .detail-grid");
    const productImage = productContainer ? productContainer.querySelector("img") : null;
    const flyer = document.createElement("div");
    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    flyer.className = "cart-flyer";
    flyer.style.left = `${startX}px`;
    flyer.style.top = `${startY}px`;

    if (productImage) {
        const image = productImage.cloneNode();
        image.removeAttribute("loading");
        flyer.appendChild(image);
    } else {
        flyer.innerHTML = `<i class="fa-solid fa-basket-shopping"></i>`;
    }

    document.body.appendChild(flyer);
    sourceElement.classList.add("add-confirmed");

    flyer.animate([
        { transform: "translate(-50%, -50%) scale(0.8)", opacity: 0.95 },
        { transform: `translate(-50%, -50%) translate(${endX - startX}px, ${endY - startY - 40}px) scale(1.05)`, opacity: 1, offset: 0.55 },
        { transform: `translate(-50%, -50%) translate(${endX - startX}px, ${endY - startY}px) scale(0.28)`, opacity: 0 }
    ], {
        duration: 1050,
        easing: "cubic-bezier(0.18, 0.82, 0.24, 1)"
    }).onfinish = () => {
        flyer.remove();
        basketButton.classList.add("cart-pop");
        if (floatingCartCount) floatingCartCount.classList.add("cart-count-bump");
        setTimeout(() => {
            basketButton.classList.remove("cart-pop");
            if (floatingCartCount) floatingCartCount.classList.remove("cart-count-bump");
        }, 560);
    };

    setTimeout(() => sourceElement.classList.remove("add-confirmed"), 680);
}

function addToCart(id, sourceElement) {
    const sourceRect = sourceElement ? sourceElement.getBoundingClientRect() : null;
    const existing = state.cart.find(item => String(item.id) === String(id));
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ id, qty: 1 });
    }
    persistLocalCart();

    renderCart();
    if (sourceRect && sourceElement) animateAddToCart(sourceElement, sourceRect);
    showToast("Added to cart");
    addBackendCartItem(id).catch(() => {});
}

function decreaseCart(id) {
    const existing = state.cart.find(item => String(item.id) === String(id));
    if (!existing) return;
    existing.qty -= 1;
    state.cart = state.cart.filter(item => item.qty > 0);
    persistLocalCart();
    renderCart();
    syncBackendCartItem(id, existing.qty).catch(() => {});
}

function removeCartItem(id) {
    state.cart = state.cart.filter(item => String(item.id) !== String(id));
    persistLocalCart();

    renderCart();
    showToast("Removed from cart");
    syncBackendCartItem(id, 0).catch(() => {});
}

function removeWishlistItem(id) {
    state.wishlist = state.wishlist.filter(itemId => String(itemId) !== String(id));
    persistLocalWishlist();

    renderProducts();
    renderWishlist();
    showToast("Removed from wishlist");
    syncBackendWishlistItem(id, false).catch(() => {});
}

function clearCart() {
    if (!state.cart.length) return;
    state.cart = [];
    persistLocalCart();

    renderCart();
    showToast("Cart cleared");
    clearBackendCart().catch(() => {});
}

function toggleWishlist(id) {
    const isWished = state.wishlist.some(itemId => String(itemId) === String(id));
    if (isWished) {
        state.wishlist = state.wishlist.filter(itemId => String(itemId) !== String(id));
    } else {
        state.wishlist.push(id);
    }
    persistLocalWishlist();

    renderProducts();
    renderWishlist();
    syncBackendWishlistItem(id, !isWished).catch(() => {});
}

function openDetail(id) {
    const product = products.find(entry => String(entry.id) === String(id));
    if (!product || !productDialog || !dialogContent) return;
    dialogContent.innerHTML = `
        <div class="dialog-grid">
            <img src="${product.image}" alt="${product.name}">
            <div class="dialog-info">
                <p class="eyebrow">${product.category} / ${product.brand}</p>
                <h2>${product.name}</h2>
                <div class="rating">${"★".repeat(Math.round(product.rating))} <span>${product.rating} from ${product.reviews} reviews</span></div>
                <h3>${formatMMK(product.price)}</h3>
                <div class="dialog-specs">
                    ${product.specs.map(spec => `<span>${spec}</span>`).join("")}
                    <span>Stock: ${product.stock} available</span>
                </div>
                <p>${product.review}</p>
                <button class="button primary full" data-add="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
    productDialog.showModal();
}

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 1600);
}

function createFloatingCart() {
    if (floatingCart) return;

    floatingCart = document.createElement("aside");
    floatingCart.className = "floating-cart";
    floatingCart.innerHTML = `
        <button class="basket-button" id="basketButton" type="button" aria-label="Open shopping basket">
            <i class="fa-solid fa-basket-shopping"></i>
            <span class="badge" id="floatingCartCount">0</span>
        </button>
        <div class="basket-panel" id="basketPanel" aria-label="Shopping basket">
            <div class="panel-title">
                <div>
                    <p class="eyebrow">Basket</p>
                    <h3>Shopping cart</h3>
                </div>
                <button class="basket-close" id="basketClose" type="button" aria-label="Close shopping basket">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
            <div class="cart-list basket-list" id="floatingCartList"></div>
            <div class="basket-total">
                <span>Total</span>
                <strong id="floatingCartTotal">0 MMK</strong>
            </div>
            <button class="button danger full" type="button" data-clear-cart>Remove All Items</button>
            <a class="button primary full" href="checkout.html">Checkout</a>
            <a class="button ghost full" href="cart.html">View Full Cart</a>
        </div>
    `;

    document.body.appendChild(floatingCart);
    floatingCartPanel = document.getElementById("basketPanel");
    floatingCartList = document.getElementById("floatingCartList");
    floatingCartTotal = document.getElementById("floatingCartTotal");
    floatingCartCount = document.getElementById("floatingCartCount");

    document.getElementById("basketButton").addEventListener("click", () => {
        floatingCart.classList.toggle("open");
    });
    document.getElementById("basketClose").addEventListener("click", () => {
        floatingCart.classList.remove("open");
    });
}

function renderFloatingCart() {
    if (!floatingCart) return;
    const itemCount = getCartItemCount();
    const total = getCartTotal();

    floatingCart.classList.toggle("visible", itemCount > 0);
    if (!itemCount) floatingCart.classList.remove("open");
    if (floatingCartCount) floatingCartCount.textContent = itemCount;
    if (floatingCartTotal) floatingCartTotal.textContent = formatMMK(total);
    if (!floatingCartList) return;

    floatingCartList.innerHTML = state.cart.map(item => {
        const product = products.find(entry => String(entry.id) === String(item.id));
        if (!product) return "";
        return `
            <div class="cart-row">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-info">
                    <strong>${product.name}</strong>
                    <p>${formatMMK(product.price)} x ${item.qty}</p>
                    <button class="text-action danger-text" data-remove="${product.id}" type="button">
                        <i class="fa-regular fa-trash-can"></i>
                        Remove
                    </button>
                </div>
                <div class="quantity-controls">
                    <button data-decrease="${product.id}" aria-label="Decrease quantity">-</button>
                    <span>${item.qty}</span>
                    <button data-add="${product.id}" aria-label="Increase quantity">+</button>
                </div>
            </div>
        `;
    }).join("");
}

/* ===== EVENT LISTENERS ===== */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });
}

const openSearch = document.getElementById("openSearch");
if (openSearch) {
    openSearch.addEventListener("click", () => {
        if (productSearch) {
            productSearch.scrollIntoView({ behavior: "smooth", block: "center" });
            setTimeout(() => productSearch.focus(), 450);
        } else {
            window.location.href = "shop.html";
        }
    });
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
        link.classList.add("active");
        if (navMenu) navMenu.classList.remove("open");
    });
});

/* ===== FILTER DRAWER TOGGLE ===== */
function openFilterDrawer() {
    if (shopLayoutNew) shopLayoutNew.classList.add("filters-open");
    if (filterToggle) filterToggle.classList.add("active");
    if (drawerOverlay) drawerOverlay.classList.add("open");
}

function closeFilterDrawer() {
    if (shopLayoutNew) shopLayoutNew.classList.remove("filters-open");
    if (filterToggle) filterToggle.classList.remove("active");
    if (drawerOverlay) drawerOverlay.classList.remove("open");
}

if (filterToggle) {
    filterToggle.addEventListener("click", () => {
        const isOpen = shopLayoutNew && shopLayoutNew.classList.contains("filters-open");
        if (isOpen) {
            closeFilterDrawer();
        } else {
            openFilterDrawer();
        }
    });
}

if (filterDrawerClose) {
    filterDrawerClose.addEventListener("click", closeFilterDrawer);
}

if (drawerOverlay) {
    drawerOverlay.addEventListener("click", closeFilterDrawer);
}

/* Close filter drawer on Escape key */
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shopLayoutNew && shopLayoutNew.classList.contains("filters-open")) {
        closeFilterDrawer();
    }
});

/* Show active dot when any non-default filter is active */
function updateFilterActiveDot() {
    if (!filterActiveDot) return;
    const hasActiveFilter = state.category !== "all" ||
        state.goal !== "all" ||
        state.dumbbellWeight !== "all" ||
        state.supplementType !== "all" ||
        state.maxPrice < 750000 ||
        state.search.trim().length > 0;
    filterActiveDot.style.display = hasActiveFilter ? "block" : "none";
}

/* Patch renderProducts to update dot */
const origRenderProducts = renderProducts;
renderProducts = function() {
    origRenderProducts();
    updateFilterActiveDot();
};

const categoryFilters = document.getElementById("categoryFilters");
if (categoryFilters) {
    categoryFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;
        state.category = button.dataset.category;
        state.dumbbellWeight = "all";
        state.supplementType = "all";
        document.querySelectorAll("[data-category]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        if (dumbbellWeightFilters) {
            const allWeightBtn = dumbbellWeightFilters.querySelector("[data-weight='all']");
            document.querySelectorAll("[data-weight]").forEach(item => item.classList.remove("active"));
            if (allWeightBtn) allWeightBtn.classList.add("active");
        }
        if (supplementTypeFilters) {
            const allSuppBtn = supplementTypeFilters.querySelector("[data-supplement-type='all']");
            document.querySelectorAll("[data-supplement-type]").forEach(item => item.classList.remove("active"));
            if (allSuppBtn) allSuppBtn.classList.add("active");
        }
        renderProducts();
    });
}

if (dumbbellWeightFilters) {
    dumbbellWeightFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-weight]");
        if (!button) return;
        state.dumbbellWeight = button.dataset.weight;
        state.category = "Dumbbell";
        document.querySelectorAll("[data-category]").forEach(item => {
            item.classList.toggle("active", item.dataset.category === "Dumbbell");
        });
        document.querySelectorAll("[data-weight]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        renderProducts();
    });
}

if (supplementTypeFilters) {
    supplementTypeFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-supplement-type]");
        if (!button) return;
        state.supplementType = button.dataset.supplementType;
        state.category = "Supplement";
        document.querySelectorAll("[data-category]").forEach(item => {
            item.classList.toggle("active", item.dataset.category === "Supplement");
        });
        document.querySelectorAll("[data-supplement-type]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        renderProducts();
    });
}

if (productSearch) {
    productSearch.addEventListener("input", event => {
        state.search = event.target.value;
        renderProducts();
    });
}

if (goalFilter) {
    goalFilter.addEventListener("change", event => {
        state.goal = event.target.value;
        renderProducts();
    });
}

if (priceFilter) {
    priceFilter.addEventListener("input", event => {
        state.maxPrice = Number(event.target.value);
        if (priceValue) priceValue.textContent = Number(event.target.value).toLocaleString("en-US");
        renderProducts();
    });
}

if (sortProducts) {
    sortProducts.addEventListener("change", event => {
        state.sort = event.target.value;
        renderProducts();
    });
}

if (deliveryAddress) {
    const updateMapFromAddress = debounce(() => {
        updateDeliveryMap(deliveryAddress.value, "Preview updates from your delivery address.");
    });
    deliveryAddress.addEventListener("input", updateMapFromAddress);
    updateDeliveryMap(deliveryAddress.value, "Preview updates from your delivery address.");
}

if (useCurrentLocation) {
    useCurrentLocation.addEventListener("click", () => {
        if (!navigator.geolocation) {
            if (mapStatus) mapStatus.textContent = "Location is not supported in this browser.";
            showToast("Location not supported");
            return;
        }

        if (mapStatus) mapStatus.textContent = "Requesting your current location...";
        useCurrentLocation.disabled = true;

        navigator.geolocation.getCurrentPosition(position => {
            const coords = `${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`;
            if (deliveryAddress) {
                deliveryAddress.value = coords;
            }
            updateDeliveryMap(coords, "Current location point selected. Open map to confirm the exact pin.", true);
            showToast("Location added");
            useCurrentLocation.disabled = false;
        }, () => {
            if (mapStatus) mapStatus.textContent = "Location permission was blocked. Type your address instead.";
            showToast("Location permission blocked");
            useCurrentLocation.disabled = false;
        }, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 60000
        });
    });
}

document.body.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    const detailButton = event.target.closest("[data-detail]");
    const wishlistButton = event.target.closest("[data-wishlist]");
    const decreaseButton = event.target.closest("[data-decrease]");
    const removeButton = event.target.closest("[data-remove]");
    const removeWishlistButton = event.target.closest("[data-remove-wishlist]");
    const clearButton = event.target.closest("[data-clear-cart]");
    const applyCouponButton = event.target.closest("[data-apply-coupon]");
    const couponButton = event.target.closest("[data-coupon-code]");
    const clearCouponButton = event.target.closest("[data-clear-coupon]");
    const fitbotOpenButton = event.target.closest("[data-fitbot-open]");

    if (addButton) addToCart(readProductId(addButton.dataset.add), addButton);
    if (detailButton) openDetail(readProductId(detailButton.dataset.detail));
    if (wishlistButton) toggleWishlist(readProductId(wishlistButton.dataset.wishlist));
    if (decreaseButton) decreaseCart(readProductId(decreaseButton.dataset.decrease));
    if (removeButton) removeCartItem(readProductId(removeButton.dataset.remove));
    if (removeWishlistButton) removeWishlistItem(readProductId(removeWishlistButton.dataset.removeWishlist));
    if (clearButton) clearCart();
    if (applyCouponButton) applyCoupon(document.getElementById("couponInput")?.value || "");
    if (couponButton) applyCoupon(couponButton.dataset.couponCode);
    if (clearCouponButton) clearCoupon();
    if (fitbotOpenButton) {
        event.preventDefault();
        const action = fitbotOpenButton.dataset.fitbotOpen;
        if (action) {
            runFitBotAction(action);
        } else {
            openFitBot();
        }
    }
});

const closeDialog = document.getElementById("closeDialog");
if (closeDialog && productDialog) {
    closeDialog.addEventListener("click", () => productDialog.close());
}

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", async event => {
        event.preventDefault();
        const message = document.getElementById("checkoutMessage");

        if (!state.cart.length) {
            if (message) message.textContent = "Your cart is empty. Please add products before checkout.";
            return;
        }

        const formData = new FormData(event.currentTarget);
        const orderNumber = `IP-${Date.now().toString().slice(-6)}`;
        const order = {
            id: orderNumber,
            orderNumber,
            customerName: formData.get("name"),
            phone: formData.get("phone"),
            address: formData.get("address"),
            mapQuery: deliveryAddress ? deliveryAddress.value.trim() : formData.get("address"),
            mapUrl: getGoogleMapUrls(deliveryAddress ? deliveryAddress.value.trim() : formData.get("address")).open,
            payment: formData.get("payment"),
            delivery: formData.get("delivery"),
            note: formData.get("note"),
            items: state.cart.map(item => {
                const product = products.find(entry => String(entry.id) === String(item.id));
                return {
                    productId: product?.backendId || null,
                    productName: product ? product.name : "Product",
                    quantity: item.qty,
                    price: product ? product.price : 0
                };
            }),
            subtotal: getCartSubtotal(),
            discount: getCouponDiscountAmount(),
            couponCode: state.activeCoupon || null,
            total: getCartTotal(),
            createdAt: new Date().toISOString()
        };

        let backendOrder = null;
        try {
            backendOrder = await backendRequest("/orders", {
                method: "POST",
                body: order
            });
        } catch (_error) {
            backendOrder = null;
        }

        state.orders.unshift(order);
        persistLocalOrders();
        localStorage.setItem("ironpulseLastOrder", JSON.stringify(order));
        state.cart = [];
        persistLocalCart();
        renderCart();
        renderHistory(state.orders);
        if (message) {
            message.textContent = backendOrder?.order?.orderNumber
                ? `Order ${backendOrder.order.orderNumber} received by backend. We will contact you to confirm payment and delivery.`
                : `Order ${order.id} received locally. Backend API was not available, so this stays in demo history.`;
        }
        event.currentTarget.reset();
        showToast("Order placed");
    });
}

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "index.html" && href === "index.html")) {
        document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    }
});

loadStaticStore();
