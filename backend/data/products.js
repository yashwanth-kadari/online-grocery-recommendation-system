const products = [
  {
    "name": "Whole Wheat Bread",
    "description": "Freshly baked whole wheat bread loaf.",
    "category": "Bakery",
    "price": 40,
    "countInStock": 20,
    "popularity": 50,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Vegan_no-knead_whole_wheat_bread_loaf%2C_September_2010.jpg/500px-Vegan_no-knead_whole_wheat_bread_loaf%2C_September_2010.jpg"
  },
  {
    "name": "White Bread",
    "description": "Soft sliced white bread.",
    "category": "Bakery",
    "price": 35,
    "countInStock": 15,
    "popularity": 45,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Wei%C3%9Fbrot-1.jpg/500px-Wei%C3%9Fbrot-1.jpg"
  },
  {
    "name": "Burger Buns (4 Pack)",
    "description": "Soft burger buns.",
    "category": "Bakery",
    "price": 30,
    "countInStock": 25,
    "popularity": 60,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/500px-RedDot_Burger.jpg"
  },
  {
    "name": "Chocolate Muffins (6 Pack)",
    "description": "Rich chocolate muffins.",
    "category": "Bakery",
    "price": 120,
    "countInStock": 10,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/02116jfMuffins_in_Philippinesfvf_02.jpg/500px-02116jfMuffins_in_Philippinesfvf_02.jpg"
  },
  {
    "name": "Croissants (2 Pack)",
    "description": "Butter croissants.",
    "category": "Bakery",
    "price": 80,
    "countInStock": 12,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Croissant-Petr_Kratochvil.jpg/500px-Croissant-Petr_Kratochvil.jpg"
  },
  {
    "name": "Peanut Butter",
    "description": "Creamy peanut butter, great with bread.",
    "category": "Pantry",
    "price": 150,
    "countInStock": 15,
    "popularity": 45,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/2020-03-24_20_57_22_An_open_jar_of_Skippy_Creamy_Peanut_Butter_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg/500px-2020-03-24_20_57_22_An_open_jar_of_Skippy_Creamy_Peanut_Butter_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg"
  },
  {
    "name": "Strawberry Jam",
    "description": "Sweet strawberry preserve.",
    "category": "Pantry",
    "price": 120,
    "countInStock": 10,
    "popularity": 30,
    "image": "https://placehold.co/500x500/f8fafc/0f172a?text=Strawberry%20Jam"
  },
  {
    "name": "Sunflower Oil (1L)",
    "description": "Healthy cooking oil.",
    "category": "Pantry",
    "price": 160,
    "countInStock": 40,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Sunflower_oil_and_sunflower.jpg/500px-Sunflower_oil_and_sunflower.jpg"
  },
  {
    "name": "Olive Oil (500ml)",
    "description": "Extra virgin olive oil.",
    "category": "Pantry",
    "price": 450,
    "countInStock": 15,
    "popularity": 65,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Oliven_V1.jpg/500px-Oliven_V1.jpg"
  },
  {
    "name": "Tomato Ketchup",
    "description": "Classic tomato ketchup.",
    "category": "Pantry",
    "price": 110,
    "countInStock": 30,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ketchup_20160918_181342_%28cropped%29.jpg/500px-Ketchup_20160918_181342_%28cropped%29.jpg"
  },
  {
    "name": "Mayonnaise (250g)",
    "description": "Creamy eggless mayonnaise.",
    "category": "Pantry",
    "price": 85,
    "countInStock": 25,
    "popularity": 70,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Mayonnaise_%281%29.jpg/500px-Mayonnaise_%281%29.jpg"
  },
  {
    "name": "Himalayan Pink Salt",
    "description": "Natural pink salt.",
    "category": "Pantry",
    "price": 65,
    "countInStock": 50,
    "popularity": 55,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Himalayan_salt_%28coarse%29.jpg/500px-Himalayan_salt_%28coarse%29.jpg"
  },
  {
    "name": "Turmeric Powder (200g)",
    "description": "Organic turmeric powder.",
    "category": "Pantry",
    "price": 75,
    "countInStock": 35,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Turmeric_inflorescence.jpg/500px-Turmeric_inflorescence.jpg"
  },
  {
    "name": "Red Chilli Powder (200g)",
    "description": "Spicy red chilli powder.",
    "category": "Pantry",
    "price": 80,
    "countInStock": 40,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/BolivianChilePowder2.JPG/500px-BolivianChilePowder2.JPG"
  },
  {
    "name": "Garam Masala (100g)",
    "description": "Aromatic spice blend.",
    "category": "Pantry",
    "price": 95,
    "countInStock": 25,
    "popularity": 92,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Garammasalaphoto.jpg/500px-Garammasalaphoto.jpg"
  },
  {
    "name": "Basmati Rice (1kg)",
    "description": "Premium long-grain basmati rice.",
    "category": "Grains",
    "price": 150,
    "countInStock": 30,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Khyma_and_Basmati_rice.jpg/500px-Khyma_and_Basmati_rice.jpg"
  },
  {
    "name": "Yellow Dal (Moong Dal 1kg)",
    "description": "Nutritious yellow lentils.",
    "category": "Grains",
    "price": 125,
    "countInStock": 25,
    "popularity": 60,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Mung_beans_%28Vigna_radiata%29.jpg/500px-Mung_beans_%28Vigna_radiata%29.jpg"
  },
  {
    "name": "Toor Dal (1kg)",
    "description": "Split pigeon peas.",
    "category": "Grains",
    "price": 140,
    "countInStock": 35,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Cajanus_cajan_Blanco1.167-cropped.jpg/500px-Cajanus_cajan_Blanco1.167-cropped.jpg"
  },
  {
    "name": "Chana Dal (1kg)",
    "description": "Split chickpeas.",
    "category": "Grains",
    "price": 110,
    "countInStock": 20,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Chickpea_BNC.jpg/500px-Chickpea_BNC.jpg"
  },
  {
    "name": "Wheat Flour (Atta 5kg)",
    "description": "Whole wheat flour.",
    "category": "Grains",
    "price": 210,
    "countInStock": 50,
    "popularity": 98,
    "image": "https://placehold.co/500x500/f8fafc/0f172a?text=Wheat%20Flour%20(Atta%205kg)"
  },
  {
    "name": "Pasta (Penne 500g)",
    "description": "Durum wheat pasta.",
    "category": "Grains",
    "price": 75,
    "countInStock": 40,
    "popularity": 82,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Pennelisce_closeup.png/500px-Pennelisce_closeup.png"
  },
  {
    "name": "Oats (1kg)",
    "description": "Rolled oats for healthy breakfast.",
    "category": "Grains",
    "price": 160,
    "countInStock": 30,
    "popularity": 78,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Rolled_oats.jpg/500px-Rolled_oats.jpg"
  },
  {
    "name": "Organic Milk (1L)",
    "description": "Fresh organic whole milk.",
    "category": "Dairy",
    "price": 65,
    "countInStock": 15,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Glass_of_Milk_%2833657535532%29.jpg/500px-Glass_of_Milk_%2833657535532%29.jpg"
  },
  {
    "name": "Free Range Eggs (12)",
    "description": "Dozen free range brown eggs.",
    "category": "Dairy",
    "price": 85,
    "countInStock": 20,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Huevo_frito.jpg/500px-Huevo_frito.jpg"
  },
  {
    "name": "Butter (500g)",
    "description": "Salted butter 500g.",
    "category": "Dairy",
    "price": 240,
    "countInStock": 18,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/%C5%A0v%C3%A9dsk%C3%BD_kol%C3%A1%C4%8D_naruby_904_%28cropped%29.JPG/500px-%C5%A0v%C3%A9dsk%C3%BD_kol%C3%A1%C4%8D_naruby_904_%28cropped%29.JPG"
  },
  {
    "name": "Cheese Slices",
    "description": "Processed cheese slices.",
    "category": "Dairy",
    "price": 130,
    "countInStock": 25,
    "popularity": 82,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Eru_goudkuipje_sambal.jpg/500px-Eru_goudkuipje_sambal.jpg"
  },
  {
    "name": "Yogurt (Curd 400g)",
    "description": "Fresh set curd.",
    "category": "Dairy",
    "price": 45,
    "countInStock": 30,
    "popularity": 95,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Curd_Setting.jpg/500px-Curd_Setting.jpg"
  },
  {
    "name": "Paneer (200g)",
    "description": "Fresh cottage cheese.",
    "category": "Dairy",
    "price": 85,
    "countInStock": 22,
    "popularity": 92,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Panir_Paneer_Indian_cheese_fresh.jpg/500px-Panir_Paneer_Indian_cheese_fresh.jpg"
  },
  {
    "name": "Orange Juice (1L)",
    "description": "100% pure orange juice.",
    "category": "Beverages",
    "price": 110,
    "countInStock": 15,
    "popularity": 70,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Orangejuice.jpg/500px-Orangejuice.jpg"
  },
  {
    "name": "Apple Juice (1L)",
    "description": "Clear apple juice.",
    "category": "Beverages",
    "price": 100,
    "countInStock": 12,
    "popularity": 65,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Apfelsaft_im_Glas.jpg/500px-Apfelsaft_im_Glas.jpg"
  },
  {
    "name": "Green Tea Bags (25)",
    "description": "Antioxidant rich green tea.",
    "category": "Beverages",
    "price": 135,
    "countInStock": 40,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Green_tea_3_appearances.jpg/500px-Green_tea_3_appearances.jpg"
  },
  {
    "name": "Instant Coffee (50g)",
    "description": "Classic instant coffee powder.",
    "category": "Beverages",
    "price": 145,
    "countInStock": 25,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Instant_coffee.jpg/500px-Instant_coffee.jpg"
  },
  {
    "name": "Black Tea (250g)",
    "description": "Strong black tea leaves.",
    "category": "Beverages",
    "price": 120,
    "countInStock": 35,
    "popularity": 92,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Cup_of_black_tea.JPG/500px-Cup_of_black_tea.JPG"
  },
  {
    "name": "Mineral Water (1L)",
    "description": "Packaged drinking water.",
    "category": "Beverages",
    "price": 20,
    "countInStock": 100,
    "popularity": 60,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/02/Stilles_Mineralwasser.jpg"
  },
  {
    "name": "Potato Chips",
    "description": "Classic salted potato chips.",
    "category": "Snacks",
    "price": 20,
    "countInStock": 50,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Potato-Chips.jpg/500px-Potato-Chips.jpg"
  },
  {
    "name": "Chocolate Bar",
    "description": "Milk chocolate bar.",
    "category": "Snacks",
    "price": 40,
    "countInStock": 60,
    "popularity": 95,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Green_and_Black%27s_dark_chocolate_bar_2.jpg/500px-Green_and_Black%27s_dark_chocolate_bar_2.jpg"
  },
  {
    "name": "Roasted Almonds (200g)",
    "description": "Premium roasted almonds.",
    "category": "Snacks",
    "price": 250,
    "countInStock": 20,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg/500px-Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg"
  },
  {
    "name": "Cashews (200g)",
    "description": "Whole cashew nuts.",
    "category": "Snacks",
    "price": 220,
    "countInStock": 25,
    "popularity": 78,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Cashew_apples.jpg/500px-Cashew_apples.jpg"
  },
  {
    "name": "Digestive Biscuits",
    "description": "Healthy digestive cookies.",
    "category": "Snacks",
    "price": 45,
    "countInStock": 45,
    "popularity": 82,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Digestive_biscuits.jpg/500px-Digestive_biscuits.jpg"
  },
  {
    "name": "Popcorn",
    "description": "Butter flavored microwave popcorn.",
    "category": "Snacks",
    "price": 65,
    "countInStock": 30,
    "popularity": 70,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Popcorn_-_Studio_-_2011.jpg/500px-Popcorn_-_Studio_-_2011.jpg"
  },
  {
    "name": "Onions (1kg)",
    "description": "Red onions.",
    "category": "Produce",
    "price": 45,
    "countInStock": 50,
    "popularity": 99,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Red_Onion_on_White.JPG/500px-Red_Onion_on_White.JPG"
  },
  {
    "name": "Potatoes (1kg)",
    "description": "Fresh potatoes.",
    "category": "Produce",
    "price": 35,
    "countInStock": 60,
    "popularity": 98,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Patates.jpg/500px-Patates.jpg"
  },
  {
    "name": "Tomatoes (1kg)",
    "description": "Red juicy tomatoes.",
    "category": "Produce",
    "price": 55,
    "countInStock": 40,
    "popularity": 96,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/500px-Tomato_je.jpg"
  },
  {
    "name": "Green Chilli (200g)",
    "description": "Spicy fresh green chillies.",
    "category": "Produce",
    "price": 20,
    "countInStock": 30,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Madame_Jeanette_and_other_chillies.jpg/500px-Madame_Jeanette_and_other_chillies.jpg"
  },
  {
    "name": "Fresh Lemons (4 pcs)",
    "description": "Freshly picked yellow lemons.",
    "category": "Produce",
    "price": 20,
    "countInStock": 60,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/P1030323.JPG/500px-P1030323.JPG"
  },
  {
    "name": "Mint Leaves (Bunch)",
    "description": "Fresh green mint bunch.",
    "category": "Produce",
    "price": 15,
    "countInStock": 30,
    "popularity": 75,
    "image": "https://placehold.co/500x500/f8fafc/0f172a?text=Mint%20Leaves%20(Bunch)"
  },
  {
    "name": "Coriander Leaves (Bunch)",
    "description": "Fresh green coriander.",
    "category": "Produce",
    "price": 15,
    "countInStock": 35,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/13/Coriandrum_sativum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-193.jpg"
  },
  {
    "name": "Fresh Apples (1kg)",
    "description": "Crisp red apples.",
    "category": "Fruits",
    "price": 180,
    "countInStock": 20,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Pink_lady_and_cross_section.jpg/500px-Pink_lady_and_cross_section.jpg"
  },
  {
    "name": "Bananas (1 Dozen)",
    "description": "Fresh ripe bananas.",
    "category": "Fruits",
    "price": 60,
    "countInStock": 25,
    "popularity": 95,
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/de/Bananavarieties.jpg"
  },
  {
    "name": "Sweet Oranges (1kg)",
    "description": "Juicy navel oranges.",
    "category": "Fruits",
    "price": 120,
    "countInStock": 35,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Oranges_-_whole-halved-segment.jpg/500px-Oranges_-_whole-halved-segment.jpg"
  },
  {
    "name": "Seedless Grapes (500g)",
    "description": "Sweet green seedless grapes.",
    "category": "Fruits",
    "price": 90,
    "countInStock": 40,
    "popularity": 92,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Grapes%2C_Rostov-on-Don%2C_Russia.jpg/500px-Grapes%2C_Rostov-on-Don%2C_Russia.jpg"
  },
  {
    "name": "Alphonso Mangoes (1kg)",
    "description": "King of mangoes, rich and sweet.",
    "category": "Fruits",
    "price": 450,
    "countInStock": 15,
    "popularity": 99,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Mangoes_in_Bangalore_%282025%29_19.jpg/500px-Mangoes_in_Bangalore_%282025%29_19.jpg"
  },
  {
    "name": "Strawberries (Pack)",
    "description": "Fresh farm strawberries.",
    "category": "Fruits",
    "price": 150,
    "countInStock": 12,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/500px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg"
  },
  {
    "name": "Fresh Blueberries (Pack)",
    "description": "Antioxidant-rich blueberries.",
    "category": "Fruits",
    "price": 250,
    "countInStock": 10,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Blueberries.jpg/500px-Blueberries.jpg"
  },
  {
    "name": "Pineapple (1 pc)",
    "description": "Sweet tropical pineapple.",
    "category": "Fruits",
    "price": 80,
    "countInStock": 20,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/%E0%B4%95%E0%B5%88%E0%B4%A4%E0%B4%9A%E0%B5%8D%E0%B4%9A%E0%B4%95%E0%B5%8D%E0%B4%95.jpg/500px-%E0%B4%95%E0%B5%88%E0%B4%A4%E0%B4%9A%E0%B5%8D%E0%B4%9A%E0%B4%95%E0%B5%8D%E0%B4%95.jpg"
  },
  {
    "name": "Pomegranate (1kg)",
    "description": "Ruby red pomegranates.",
    "category": "Fruits",
    "price": 160,
    "countInStock": 25,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Pomegranate_Juice_%282019%29.jpg/500px-Pomegranate_Juice_%282019%29.jpg"
  },
  {
    "name": "Guava (1kg)",
    "description": "Fresh green guavas.",
    "category": "Fruits",
    "price": 70,
    "countInStock": 30,
    "popularity": 70,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Guava_pink_fruit.jpg/500px-Guava_pink_fruit.jpg"
  },
  {
    "name": "Papaya (1 pc)",
    "description": "Ripe sweet papaya.",
    "category": "Fruits",
    "price": 65,
    "countInStock": 18,
    "popularity": 78,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Carica_papaya_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-029.jpg/500px-Carica_papaya_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-029.jpg"
  },
  {
    "name": "Watermelon (1 pc)",
    "description": "Refreshing summer watermelon.",
    "category": "Fruits",
    "price": 90,
    "countInStock": 20,
    "popularity": 82,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg/500px-Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg"
  },
  {
    "name": "Kiwi (Pack of 3)",
    "description": "Zesty green kiwis.",
    "category": "Fruits",
    "price": 110,
    "countInStock": 22,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Actinidia_fruits.jpg/500px-Actinidia_fruits.jpg"
  },
  {
    "name": "Dragon Fruit (1 pc)",
    "description": "Exotic pink dragon fruit.",
    "category": "Fruits",
    "price": 130,
    "countInStock": 15,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Pitaya_cross_section_ed2.jpg/500px-Pitaya_cross_section_ed2.jpg"
  },
  {
    "name": "Avocado (1 pc)",
    "description": "Creamy Hass avocado.",
    "category": "Fruits",
    "price": 140,
    "countInStock": 10,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Persea_americana_fruit_2.JPG/500px-Persea_americana_fruit_2.JPG"
  },
  {
    "name": "Toothpaste (100g)",
    "description": "Fluoride toothpaste.",
    "category": "Personal Care",
    "price": 95,
    "countInStock": 40,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Toothpasteonbrush.jpg/500px-Toothpasteonbrush.jpg"
  },
  {
    "name": "Bath Soap (4 Pack)",
    "description": "Moisturizing bath soap.",
    "category": "Personal Care",
    "price": 150,
    "countInStock": 35,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Handmade_soap_cropped_and_simplified.jpg/500px-Handmade_soap_cropped_and_simplified.jpg"
  },
  {
    "name": "Shampoo (200ml)",
    "description": "Anti-dandruff shampoo.",
    "category": "Personal Care",
    "price": 180,
    "countInStock": 25,
    "popularity": 75,
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Hair_wash_with_shampoo.jpg"
  },
  {
    "name": "Laundry Detergent (1kg)",
    "description": "Machine wash detergent powder.",
    "category": "Household",
    "price": 220,
    "countInStock": 30,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Pralni_pra%C5%A1ek.JPG/500px-Pralni_pra%C5%A1ek.JPG"
  },
  {
    "name": "Dish Wash Gel (500ml)",
    "description": "Lemon fresh dish wash.",
    "category": "Household",
    "price": 90,
    "countInStock": 45,
    "popularity": 84,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Afwasmiddel.jpg/500px-Afwasmiddel.jpg"
  },
  {
    "name": "Matchbox (10 Pack)",
    "description": "Safety matchboxes.",
    "category": "Household",
    "price": 15,
    "countInStock": 60,
    "popularity": 50,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Friction_d%27une_allumette.jpg/500px-Friction_d%27une_allumette.jpg"
  },
  {
    "name": "Parle-G Glucose Biscuits",
    "description": "Classic glucose biscuits.",
    "category": "Snacks",
    "price": 10,
    "countInStock": 100,
    "popularity": 99,
    "image": "https://upload.wikimedia.org/wikipedia/commons/0/05/Parle_G_logo.jpg"
  },
  {
    "name": "Maggi 2-Minute Noodles",
    "description": "Instant masala noodles.",
    "category": "Snacks",
    "price": 14,
    "countInStock": 150,
    "popularity": 98,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Maggi_logo.svg/500px-Maggi_logo.svg.png"
  },
  {
    "name": "Table Salt (1kg)",
    "description": "Iodized table salt.",
    "category": "Pantry",
    "price": 20,
    "countInStock": 80,
    "popularity": 95,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Rock_salt_%28halitite%29_%28Billianwala_Salt_Member%2C_Salt_Range_Formation%2C_Ediacaran_to_Lower_Cambrian%3B_Khewra_Salt_Mine%2C_Salt_Range%2C_Pakistan%29_14.jpg/500px-Rock_salt_%28halitite%29_%28Billianwala_Salt_Member%2C_Salt_Range_Formation%2C_Ediacaran_to_Lower_Cambrian%3B_Khewra_Salt_Mine%2C_Salt_Range%2C_Pakistan%29_14.jpg"
  },
  {
    "name": "Baking Soda (100g)",
    "description": "Pure baking soda for cooking.",
    "category": "Pantry",
    "price": 25,
    "countInStock": 40,
    "popularity": 60,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/SodiumBicarbonate.svg/500px-SodiumBicarbonate.svg.png"
  },
  {
    "name": "Coriander Powder (100g)",
    "description": "Fine coriander powder.",
    "category": "Pantry",
    "price": 30,
    "countInStock": 50,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/13/Coriandrum_sativum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-193.jpg"
  },
  {
    "name": "Cumin Seeds / Jeera (50g)",
    "description": "Aromatic cumin seeds.",
    "category": "Pantry",
    "price": 40,
    "countInStock": 50,
    "popularity": 88,
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/58/Cuminum_cyminum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-198.jpg"
  },
  {
    "name": "Mustard Seeds (50g)",
    "description": "Black mustard seeds.",
    "category": "Pantry",
    "price": 25,
    "countInStock": 45,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Mustard.png/500px-Mustard.png"
  },
  {
    "name": "Jaggery / Gur (500g)",
    "description": "Natural unrefined cane sugar.",
    "category": "Pantry",
    "price": 45,
    "countInStock": 40,
    "popularity": 80,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Sa-indian-gud.jpg/500px-Sa-indian-gud.jpg"
  },
  {
    "name": "Poha / Beaten Rice (500g)",
    "description": "Thick beaten rice for breakfast.",
    "category": "Grains",
    "price": 45,
    "countInStock": 55,
    "popularity": 90,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Poha.jpg/500px-Poha.jpg"
  },
  {
    "name": "Soya Chunks (200g)",
    "description": "High protein soya chunks.",
    "category": "Pantry",
    "price": 45,
    "countInStock": 50,
    "popularity": 85,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Textured_vegetable_protein.jpg/500px-Textured_vegetable_protein.jpg"
  },
  {
    "name": "Turmeric Powder (50g)",
    "description": "Small everyday turmeric pouch.",
    "category": "Pantry",
    "price": 15,
    "countInStock": 70,
    "popularity": 92,
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Turmeric_inflorescence.jpg/500px-Turmeric_inflorescence.jpg"
  }
];

module.exports = products;
