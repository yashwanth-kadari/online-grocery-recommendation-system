const fs = require('fs');
const path = require('path');

// 1. Recreate the products array directly here so we can update it safely
const products = [
  // Bakery
  { name: 'Whole Wheat Bread', search: 'Whole wheat bread', description: 'Freshly baked whole wheat bread loaf.', category: 'Bakery', price: 40, countInStock: 20, popularity: 50 },
  { name: 'White Bread', search: 'White bread', description: 'Soft sliced white bread.', category: 'Bakery', price: 35, countInStock: 15, popularity: 45 },
  { name: 'Burger Buns (4 Pack)', search: 'Hamburger bun', description: 'Soft burger buns.', category: 'Bakery', price: 30, countInStock: 25, popularity: 60 },
  { name: 'Chocolate Muffins (6 Pack)', search: 'Muffin', description: 'Rich chocolate muffins.', category: 'Bakery', price: 120, countInStock: 10, popularity: 80 },
  { name: 'Croissants (2 Pack)', search: 'Croissant', description: 'Butter croissants.', category: 'Bakery', price: 80, countInStock: 12, popularity: 75 },
  
  // Pantry
  { name: 'Peanut Butter', search: 'Peanut butter', description: 'Creamy peanut butter, great with bread.', category: 'Pantry', price: 150, countInStock: 15, popularity: 45 },
  { name: 'Strawberry Jam', search: 'Strawberry jam', description: 'Sweet strawberry preserve.', category: 'Pantry', price: 120, countInStock: 10, popularity: 30 },
  { name: 'Sunflower Oil (1L)', search: 'Sunflower oil', description: 'Healthy cooking oil.', category: 'Pantry', price: 160, countInStock: 40, popularity: 75 },
  { name: 'Olive Oil (500ml)', search: 'Olive oil', description: 'Extra virgin olive oil.', category: 'Pantry', price: 450, countInStock: 15, popularity: 65 },
  { name: 'Tomato Ketchup', search: 'Tomato Ketchup', description: 'Classic tomato ketchup.', category: 'Pantry', price: 110, countInStock: 30, popularity: 85 },
  { name: 'Mayonnaise (250g)', search: 'Mayonnaise', description: 'Creamy eggless mayonnaise.', category: 'Pantry', price: 85, countInStock: 25, popularity: 70 },
  { name: 'Himalayan Pink Salt', search: 'Himalayan salt', description: 'Natural pink salt.', category: 'Pantry', price: 65, countInStock: 50, popularity: 55 },
  { name: 'Turmeric Powder (200g)', search: 'Turmeric', description: 'Organic turmeric powder.', category: 'Pantry', price: 75, countInStock: 35, popularity: 90 },
  { name: 'Red Chilli Powder (200g)', search: 'Chili powder', description: 'Spicy red chilli powder.', category: 'Pantry', price: 80, countInStock: 40, popularity: 88 },
  { name: 'Garam Masala (100g)', search: 'Garam masala', description: 'Aromatic spice blend.', category: 'Pantry', price: 95, countInStock: 25, popularity: 92 },

  // Grains
  { name: 'Basmati Rice (1kg)', search: 'Basmati', description: 'Premium long-grain basmati rice.', category: 'Grains', price: 150, countInStock: 30, popularity: 80 },
  { name: 'Yellow Dal (Moong Dal 1kg)', search: 'Mung bean', description: 'Nutritious yellow lentils.', category: 'Grains', price: 125, countInStock: 25, popularity: 60 },
  { name: 'Toor Dal (1kg)', search: 'Pigeon pea', description: 'Split pigeon peas.', category: 'Grains', price: 140, countInStock: 35, popularity: 85 },
  { name: 'Chana Dal (1kg)', search: 'Chickpea', description: 'Split chickpeas.', category: 'Grains', price: 110, countInStock: 20, popularity: 75 },
  { name: 'Wheat Flour (Atta 5kg)', search: 'Wheat flour', description: 'Whole wheat flour.', category: 'Grains', price: 210, countInStock: 50, popularity: 98 },
  { name: 'Pasta (Penne 500g)', search: 'Penne', description: 'Durum wheat pasta.', category: 'Grains', price: 75, countInStock: 40, popularity: 82 },
  { name: 'Oats (1kg)', search: 'Rolled oats', description: 'Rolled oats for healthy breakfast.', category: 'Grains', price: 160, countInStock: 30, popularity: 78 },

  // Dairy
  { name: 'Organic Milk (1L)', search: 'Milk', description: 'Fresh organic whole milk.', category: 'Dairy', price: 65, countInStock: 15, popularity: 90 },
  { name: 'Free Range Eggs (12)', search: 'Egg (food)', description: 'Dozen free range brown eggs.', category: 'Dairy', price: 85, countInStock: 20, popularity: 85 },
  { name: 'Butter (500g)', search: 'Butter', description: 'Salted butter 500g.', category: 'Dairy', price: 240, countInStock: 18, popularity: 88 },
  { name: 'Cheese Slices', search: 'Processed cheese', description: 'Processed cheese slices.', category: 'Dairy', price: 130, countInStock: 25, popularity: 82 },
  { name: 'Yogurt (Curd 400g)', search: 'Curd', description: 'Fresh set curd.', category: 'Dairy', price: 45, countInStock: 30, popularity: 95 },
  { name: 'Paneer (200g)', search: 'Paneer', description: 'Fresh cottage cheese.', category: 'Dairy', price: 85, countInStock: 22, popularity: 92 },

  // Beverages
  { name: 'Orange Juice (1L)', search: 'Orange juice', description: '100% pure orange juice.', category: 'Beverages', price: 110, countInStock: 15, popularity: 70 },
  { name: 'Apple Juice (1L)', search: 'Apple juice', description: 'Clear apple juice.', category: 'Beverages', price: 100, countInStock: 12, popularity: 65 },
  { name: 'Green Tea Bags (25)', search: 'Green tea', description: 'Antioxidant rich green tea.', category: 'Beverages', price: 135, countInStock: 40, popularity: 85 },
  { name: 'Instant Coffee (50g)', search: 'Instant coffee', description: 'Classic instant coffee powder.', category: 'Beverages', price: 145, countInStock: 25, popularity: 90 },
  { name: 'Black Tea (250g)', search: 'Black tea', description: 'Strong black tea leaves.', category: 'Beverages', price: 120, countInStock: 35, popularity: 92 },
  { name: 'Mineral Water (1L)', search: 'Bottled water', description: 'Packaged drinking water.', category: 'Beverages', price: 20, countInStock: 100, popularity: 60 },

  // Snacks
  { name: 'Potato Chips', search: 'Potato chip', description: 'Classic salted potato chips.', category: 'Snacks', price: 20, countInStock: 50, popularity: 88 },
  { name: 'Chocolate Bar', search: 'Chocolate bar', description: 'Milk chocolate bar.', category: 'Snacks', price: 40, countInStock: 60, popularity: 95 },
  { name: 'Roasted Almonds (200g)', search: 'Almond', description: 'Premium roasted almonds.', category: 'Snacks', price: 250, countInStock: 20, popularity: 75 },
  { name: 'Cashews (200g)', search: 'Cashew', description: 'Whole cashew nuts.', category: 'Snacks', price: 220, countInStock: 25, popularity: 78 },
  { name: 'Digestive Biscuits', search: 'Digestive biscuit', description: 'Healthy digestive cookies.', category: 'Snacks', price: 45, countInStock: 45, popularity: 82 },
  { name: 'Popcorn', search: 'Popcorn', description: 'Butter flavored microwave popcorn.', category: 'Snacks', price: 65, countInStock: 30, popularity: 70 },
  
  // Produce - Vegetables
  { name: 'Onions (1kg)', search: 'Red onion', description: 'Red onions.', category: 'Produce', price: 45, countInStock: 50, popularity: 99 },
  { name: 'Potatoes (1kg)', search: 'Potato', description: 'Fresh potatoes.', category: 'Produce', price: 35, countInStock: 60, popularity: 98 },
  { name: 'Tomatoes (1kg)', search: 'Tomato', description: 'Red juicy tomatoes.', category: 'Produce', price: 55, countInStock: 40, popularity: 96 },
  { name: 'Green Chilli (200g)', search: 'Chili pepper', description: 'Spicy fresh green chillies.', category: 'Produce', price: 20, countInStock: 30, popularity: 90 },
  { name: 'Fresh Lemons (4 pcs)', search: 'Lemon', description: 'Freshly picked yellow lemons.', category: 'Produce', price: 20, countInStock: 60, popularity: 90 },
  { name: 'Mint Leaves (Bunch)', search: 'Mint', description: 'Fresh green mint bunch.', category: 'Produce', price: 15, countInStock: 30, popularity: 75 },
  { name: 'Coriander Leaves (Bunch)', search: 'Coriander', description: 'Fresh green coriander.', category: 'Produce', price: 15, countInStock: 35, popularity: 80 },

  // Produce - Fruits
  { name: 'Fresh Apples (1kg)', search: 'Apple', description: 'Crisp red apples.', category: 'Fruits', price: 180, countInStock: 20, popularity: 85 },
  { name: 'Bananas (1 Dozen)', search: 'Banana', description: 'Fresh ripe bananas.', category: 'Fruits', price: 60, countInStock: 25, popularity: 95 },
  { name: 'Sweet Oranges (1kg)', search: 'Orange (fruit)', description: 'Juicy navel oranges.', category: 'Fruits', price: 120, countInStock: 35, popularity: 88 },
  { name: 'Seedless Grapes (500g)', search: 'Grape', description: 'Sweet green seedless grapes.', category: 'Fruits', price: 90, countInStock: 40, popularity: 92 },
  { name: 'Alphonso Mangoes (1kg)', search: 'Alphonso (mango)', description: 'King of mangoes, rich and sweet.', category: 'Fruits', price: 450, countInStock: 15, popularity: 99 },
  { name: 'Strawberries (Pack)', search: 'Strawberry', description: 'Fresh farm strawberries.', category: 'Fruits', price: 150, countInStock: 12, popularity: 85 },
  { name: 'Fresh Blueberries (Pack)', search: 'Blueberry', description: 'Antioxidant-rich blueberries.', category: 'Fruits', price: 250, countInStock: 10, popularity: 80 },
  { name: 'Pineapple (1 pc)', search: 'Pineapple', description: 'Sweet tropical pineapple.', category: 'Fruits', price: 80, countInStock: 20, popularity: 75 },
  { name: 'Pomegranate (1kg)', search: 'Pomegranate', description: 'Ruby red pomegranates.', category: 'Fruits', price: 160, countInStock: 25, popularity: 85 },
  { name: 'Guava (1kg)', search: 'Guava', description: 'Fresh green guavas.', category: 'Fruits', price: 70, countInStock: 30, popularity: 70 },
  { name: 'Papaya (1 pc)', search: 'Papaya', description: 'Ripe sweet papaya.', category: 'Fruits', price: 65, countInStock: 18, popularity: 78 },
  { name: 'Watermelon (1 pc)', search: 'Watermelon', description: 'Refreshing summer watermelon.', category: 'Fruits', price: 90, countInStock: 20, popularity: 82 },
  { name: 'Kiwi (Pack of 3)', search: 'Kiwifruit', description: 'Zesty green kiwis.', category: 'Fruits', price: 110, countInStock: 22, popularity: 80 },
  { name: 'Dragon Fruit (1 pc)', search: 'Pitaya', description: 'Exotic pink dragon fruit.', category: 'Fruits', price: 130, countInStock: 15, popularity: 75 },
  { name: 'Avocado (1 pc)', search: 'Avocado', description: 'Creamy Hass avocado.', category: 'Fruits', price: 140, countInStock: 10, popularity: 88 },

  // Personal Care & Household
  { name: 'Toothpaste (100g)', search: 'Toothpaste', description: 'Fluoride toothpaste.', category: 'Personal Care', price: 95, countInStock: 40, popularity: 80 },
  { name: 'Bath Soap (4 Pack)', search: 'Soap', description: 'Moisturizing bath soap.', category: 'Personal Care', price: 150, countInStock: 35, popularity: 85 },
  { name: 'Shampoo (200ml)', search: 'Shampoo', description: 'Anti-dandruff shampoo.', category: 'Personal Care', price: 180, countInStock: 25, popularity: 75 },
  { name: 'Laundry Detergent (1kg)', search: 'Laundry detergent', description: 'Machine wash detergent powder.', category: 'Household', price: 220, countInStock: 30, popularity: 88 },
  { name: 'Dish Wash Gel (500ml)', search: 'Dishwashing liquid', description: 'Lemon fresh dish wash.', category: 'Household', price: 90, countInStock: 45, popularity: 84 },
  { name: 'Matchbox (10 Pack)', search: 'Match', description: 'Safety matchboxes.', category: 'Household', price: 15, countInStock: 60, popularity: 50 },

  // Cost-Effective Essentials
  { name: 'Parle-G Glucose Biscuits', search: 'Parle-G', description: 'Classic glucose biscuits.', category: 'Snacks', price: 10, countInStock: 100, popularity: 99 },
  { name: 'Maggi 2-Minute Noodles', search: 'Maggi', description: 'Instant masala noodles.', category: 'Snacks', price: 14, countInStock: 150, popularity: 98 },
  { name: 'Table Salt (1kg)', search: 'Salt', description: 'Iodized table salt.', category: 'Pantry', price: 20, countInStock: 80, popularity: 95 },
  { name: 'Baking Soda (100g)', search: 'Sodium bicarbonate', description: 'Pure baking soda for cooking.', category: 'Pantry', price: 25, countInStock: 40, popularity: 60 },
  { name: 'Coriander Powder (100g)', search: 'Coriander', description: 'Fine coriander powder.', category: 'Pantry', price: 30, countInStock: 50, popularity: 85 },
  { name: 'Cumin Seeds / Jeera (50g)', search: 'Cumin', description: 'Aromatic cumin seeds.', category: 'Pantry', price: 40, countInStock: 50, popularity: 88 },
  { name: 'Mustard Seeds (50g)', search: 'Mustard seed', description: 'Black mustard seeds.', category: 'Pantry', price: 25, countInStock: 45, popularity: 85 },
  { name: 'Jaggery / Gur (500g)', search: 'Jaggery', description: 'Natural unrefined cane sugar.', category: 'Pantry', price: 45, countInStock: 40, popularity: 80 },
  { name: 'Poha / Beaten Rice (500g)', search: 'Flattened rice', description: 'Thick beaten rice for breakfast.', category: 'Grains', price: 45, countInStock: 55, popularity: 90 },
  { name: 'Soya Chunks (200g)', search: 'Textured vegetable protein', description: 'High protein soya chunks.', category: 'Pantry', price: 45, countInStock: 50, popularity: 85 },
  { name: 'Turmeric Powder (50g)', search: 'Turmeric', description: 'Small everyday turmeric pouch.', category: 'Pantry', price: 15, countInStock: 70, popularity: 92 },
];

async function updateImages() {
  console.log('Fetching images from Wikipedia API...');
  
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const query = encodeURIComponent(p.search);
    const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrlimit=1&prop=pageimages&pithumbsize=500&format=json`;
    
    try {
      const resp = await fetch(url);
      const data = await resp.json();
      
      let imgUrl = `https://placehold.co/500x500/f8fafc/0f172a?text=${encodeURIComponent(p.name)}`;
      if (data.query && data.query.pages) {
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pages[pageId].thumbnail && pages[pageId].thumbnail.source) {
          imgUrl = pages[pageId].thumbnail.source;
        }
      }
      p.image = imgUrl;
      console.log(`Matched ${p.name} -> ${imgUrl ? 'SUCCESS' : 'FALLBACK'}`);
    } catch (err) {
      console.log(`Failed for ${p.name}`);
      p.image = `https://placehold.co/500x500/f8fafc/0f172a?text=${encodeURIComponent(p.name)}`;
    }
  }

  const fileContent = `const products = ${JSON.stringify(products, null, 2).replace(/"search": ".*?",\n\s+/g, '')};\n\nmodule.exports = products;\n`;
  fs.writeFileSync(path.join(__dirname, 'backend', 'data', 'products.js'), fileContent);
  console.log('Saved to products.js');
}

updateImages();
