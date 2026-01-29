const landData = {
    "Alluvial": {
        name: "Alluvial Soil",
        image: "images/Alluvail-Soil.jpg",
        description: "Alluvial soil is the most fertile and productive soil. It is formed by the deposition of silt by rivers. This soil is found in river valleys and plains and is ideal for agriculture.",
        crops: {
            "MONSOON": [
                { name: "Rice", image: "images/rice(paddy).webp", details: "Rice is a staple crop. Requires water-logged conditions during growing season. Harvest in 120-150 days." },
                { name: "Jowar", image: "images/Jowar (Sorghum).jpg", details: "Jowar is drought-resistant. Suitable for dry areas. Harvest in 110-130 days. Used for both food and fodder." },
                { name: "Cotton", image: "images/Cotton crop.jpg", details: "Cotton requires warm climate. High water requirement. Harvest in 160-180 days. Major cash crop." },
                { name: "Groundnut", image: "images/Groundnut.jpg", details: "Groundnut requires a warm climate, moderate rainfall, takes about 120-150 days to harvest, and is an important oilseed cash crop." },
                { name: "Tomato", image: "images/tomato crops.jpg", details: "Tomato requires a warm climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." }, 
                { name: "Okra", image: "images/Okra crops.jpg", details: "Okra requires a warm climate, moderate rainfall, takes about 45-60 days to harvest, and is an important vegetable crop." },
                { name: "Eggplant", image: "images/Brinjal (Eggplant).jpg", details: "Eggplant requires a warm climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop" },
                { name: "Banana", image: "images/banana crops.jpg", details: "Banana requires a warm and humid climate, high water supply, takes about 12-18 months to harvest, and is an important fruit crop." },
                { name: "Mango", image: "images/Mango crops.jpg", details: "Mango requires a warm tropical climate, moderate rainfall, takes about 3-5 years to bear fruit, and is an important fruit crop." },
                { name: "Guava", image: "images/Guava crops.jpg", details: "Guava requires a warm tropical climate, moderate water supply, takes about 2-3 years to bear fruit, and is an important fruit crop." },
                { name: "Papaya", image: "images/Papaya crops.png", details: "Papaya requires a warm tropical climate, moderate rainfall, takes about 9-12 months to harvest, and is an important fruit crop." },
                { name: "Jute", image: "images/Jute crops.jpg", details: "Jute is used for making bags. Requires humid climate and water. Harvest in 120-150 days." }
            ],
            "WINTER": [
                { name: "Wheat", image: "images/wheat.jpg", details: "Wheat is a major cereal crop. Requires cool climate. Harvest in 120-150 days. Primary winter crop." },
                { name: "Gram", image: "images/Gram (Chana).jpg", details: "Gram is rich in protein. Drought-tolerant. Harvest in 100-130 days. Important pulse crop." },
                { name: "Lentil", image: "images/Lentil.jpg", details: "Lentil is a nutritious pulse. Moderate water requirement. Harvest in 100-110 days." },
                { name: "Barley", image: "images/Barley.jpg", details: "Barley requires a cool climate, low to moderate rainfall, takes about 90-120 days to harvest, and is an important cereal crop." },
                { name: "Sunflower", image: "images/sunflower.jpg", details: "Sunflower requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important oilseed crop." },
                { name: "Tobacco", image: "images/Tobacco crops.jpg", details: "Tobacco requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important commercial crop." },
                { name: "Cauliflower", image: "images/cauliflower crops.jpg", details: "Cauliflower requires a cool climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Onion", image: "images/Onion.jpg", details: "Onion requires a cool to moderate climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Potato", image: "images/Potato crops.jpg", details: "Potato requires a cool climate, moderate rainfall, takes about 90-120 days to harvest, and is an important tuber crop." },
                { name: "Cabbage", image: "images/Cabbage crops.jpg", details: "Cabbage requires a cool climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Banana", image: "images/banana crops.jpg", details: "Banana requires a warm and humid climate, high water supply, takes about 12-18 months to harvest, and is an important fruit crop." },
                { name: "Papaya", image: "images/Papaya crops.png", details: "Papaya requires a warm tropical climate, moderate rainfall, takes about 9-12 months to harvest, and is an important fruit crop." },
                { name: "Mustard", image: "images/Mustard.jpeg", details: "Mustard is an oilseed crop. Used for oil extraction. Harvest in 90-120 days." }
            ],
            "SUMMER": [
                { name: "Watermelon", image: "images/Watermelon.jpg", details: "Watermelon is a summer fruit. High water requirement. Harvest in 80-100 days. Refreshing crop." },
                { name: "Maize", image: "images/Corn.jpg", details: "Corn (maize) requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important cereal crop." },
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong (green gram) requires a warm climate, low to moderate rainfall, takes about 60-70 days to harvest, and is an important pulse crop." },
                { name: "Eggplant", image: "images/Brinjal (Eggplant).jpg", details: "Eggplant requires a warm climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop" },
                { name: "Okra", image: "images/Okra crops.jpg", details: "Okra requires a warm climate, moderate rainfall, takes about 45-60 days to harvest, and is an important vegetable crop." },
                { name: "Tomato", image: "images/tomato crops.jpg", details: "Tomato requires a warm climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Muskmelon", image: "images/musk.jpeg", details: "Muskmelon grows in summer. Requires well-drained soil. Harvest in 80-90 days." }
            ]
        }
    },
    "Black": {
        name: "Black Soil",
        image: "images/Black-Soil.jpg",
        description: "Black soil (Regur) is formed from volcanic rocks. Rich in iron, magnesium, and lime. Ideal for cotton, sugarcane, and other crops. Found in the Deccan Plateau.",
        crops: {
            "MONSOON": [
                { name: "Rice", image: "images/rice(paddy).webp", details: "Rice is a staple crop. Requires water-logged conditions during growing season. Harvest in 120-150 days." },
                { name: "Bajra", image: "images/bajra(pearl millets).jpg", details: "Bajra (Pearl millet) is drought-resistant. Adapted to sandy soil. Harvest in 70-90 days." },
                { name: "Cotton", image: "images/Cotton crop.jpg", details: "Cotton is the main crop of black soil regions. Requires good drainage. Harvest in 160-180 days." },
                { name: "Jowar", image: "images/Jowar (Sorghum).jpg", details: "Jowar is drought-tolerant. Suitable for black soil. Harvest in 110-130 days." },
                { name: "Pigeon Pea", image: "images/Pigeon pea (Arhar).jpg", details: "Pigeon pea is a hardy crop. Deep rooting. Harvest in 270-300 days. Nutrient-rich pulse." },
                { name: "Groundnut", image: "images/Groundnut.jpg", details: "Groundnut requires a warm climate, moderate rainfall, takes about 120-150 days to harvest, and is an important oilseed cash crop." },
                { name: "Sunflower", image: "images/sunflower.jpg", details: "Sunflower requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important oilseed crop." },
                { name: "Urad", image: "images/Urad (Black gram).jpg", details: "Urad (black gram) requires a warm climate, low to moderate rainfall, takes about 70–90 days to harvest, and is an important pulse crop." },
                { name: "Soybean", image: "images/Soybean.jpg", details: "Soybean is a modern crop. High protein. Harvest in 95-120 days." },
                { name: "Cotton", image: "images/Cotton crop.jpg", details: "Cotton requires warm climate. High water requirement. Harvest in 160-180 days. Major cash crop." },
                { name: "Onion", image: "images/Onion.jpg", details: "Onion requires a cool to moderate climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Chilli", image: "images/chilli.jpg", details: "Chilli requires a warm climate, moderate rainfall, takes about 90–120 days to harvest, and is an important spice crop." },
                { name: "Banana", image: "images/banana crops.jpg", details: "Banana requires a warm and humid climate, high water supply, takes about 12-18 months to harvest, and is an important fruit crop." },
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong is a pulse crop. Nitrogen-fixing. Harvest in 60-70 days. Good for rotation." }
            ],
            "WINTER": [
                { name: "Banana", image: "images/banana crops.jpg", details: "Banana requires a warm and humid climate, high water supply, takes about 12-18 months to harvest, and is an important fruit crop." },
                { name: "Cauliflower", image: "images/cauliflower crops.jpg", details: "Cauliflower requires a cool climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Cabbage", image: "images/Cabbage crops.jpg", details: "Cabbage requires a cool climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Tobacco", image: "images/Tobacco crops.jpg", details: "Tobacco requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important commercial crop." },
                { name: "Sunflower", image: "images/sunflower.jpg", details: "Sunflower requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important oilseed crop." },
                { name: "Wheat", image: "images/wheat.jpg", details: "Wheat is a major cereal crop. Requires cool climate. Harvest in 120-150 days. Primary winter crop." },
                { name: "Gram", image: "images/Gram (Chana).jpg", details: "Gram thrives in black soil. Drought-tolerant. Harvest in 100-130 days." },
                { name: "Lentil", image: "images/Lentil.jpg", details: "Lentil grows well in black soil. Harvest in 100-110 days." },
                { name: "Sugarcane", image: "images/Sugarcane crops.jpg", details: "Sugarcane is a perennial crop. Requires heavy rainfall. Harvest in 12-18 months." }
            ],
            "SUMMER": [
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong is a pulse crop. Nitrogen-fixing. Harvest in 60-70 days. Good for rotation." },
                { name: "Sugarcane", image: "images/Sugarcane crops.jpg", details: "Sugarcane is a perennial crop. Requires heavy rainfall. Harvest in 12-18 months." },
                { name: "Banana", image: "images/banana crops.jpg", details: "Banana requires a warm and humid climate, high water supply, takes about 12-18 months to harvest, and is an important fruit crop." },
                { name: "Eggplant", image: "images/Brinjal (Eggplant).jpg", details: "Eggplant requires a warm climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop" },
                { name: "Tomato", image: "images/tomato crops.jpg", details: "Tomato requires a warm climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Pigeon Pea", image: "images/Pigeon pea (Arhar).jpg", details: "Pigeon pea is a hardy crop. Deep rooting. Harvest in 270-300 days. Nutrient-rich pulse." },
                { name: "Ragi", image: "images/Ragi (Finger millet).jpg", details: "Ragi is drought-resistant. Grows in black soil. Harvest in 90-120 days. Nutritious cereal." }
            ]
        }
    },
    "Red": {
        name: "Red Soil",
        image: "images/Red-Soil.jpg",
        description: "Red soil is formed from weathering of granite and metamorphic rocks. Contains iron oxide. Found in tropical regions. Moderately fertile with good drainage.",
        crops: {
            "MONSOON": [
                { name: "Pomegranate", image: "images/Pomegranate.jpg", details: "Pomegranate grows well in red soil regions. Harvested in about 5–7 months after flowering." },
                { name: "Okra", image: "images/Okra crops.jpg", details: "Okra requires a warm climate, moderate rainfall, takes about 45-60 days to harvest, and is an important vegetable crop." },
                { name: "Chilli", image: "images/chilli.jpg", details: "Chilli requires a warm climate, moderate rainfall, takes about 90–120 days to harvest, and is an important spice crop." },
                { name: "Urad", image: "images/Urad (Black gram).jpg", details: "Urad (black gram) requires a warm climate, low to moderate rainfall, takes about 70–90 days to harvest, and is an important pulse crop." },
                { name: "Cotton", image: "images/Cotton crop.jpg", details: "Cotton requires warm climate. High water requirement. Harvest in 160-180 days. Major cash crop." },
                { name: "Maize", image: "images/Corn.jpg", details: "Corn (maize) requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important cereal crop." },
                { name: "Jowar", image: "images/Jowar (Sorghum).jpg", details: "Jowar is drought-tolerant. Suitable for Red soil. Harvest in 110-130 days." }, 
                { name: "Ragi", image: "images/Ragi (Finger millet).jpg", details: "Ragi is drought-resistant. Grows in Red soil. Harvest in 90-120 days. Nutritious cereal." },
                { name: "Rice(irrigated)", image: "images/irrigated rice.jpg", details: "Irrigated rice requires a warm climate, high water supply, takes about 120-150 days to harvest, and is an important staple food crop." },
                { name: "Sugarcane", image: "images/Sugarcane crops.jpg", details: "Sugarcane grows well in red soil. Requires heavy water. Harvest in 12-18 months." },
                { name: "Groundnut", image: "images/Groundnut.jpg", details: "Groundnut is suited to red soil. Good drought tolerance. Harvest in 100-150 days." },
                { name: "Sesame", image: "images/Sesame (Til).jpg", details: "Sesame is drought-tolerant. Oil-rich seeds. Harvest in 80-100 days." },
                { name: "Sunflower", image: "images/Sunflower.jpg", details: "Sunflower grows in red soil. Used for oil and seeds. Harvest in 90-120 days." },
                { name: "Tobacco", image: "images/Tobacco crops.jpg", details: "Tobacco grows in red soil regions. Specific climate needs. Harvest in 90-120 days." },
                { name: "Sweet Potato", image: "images/Sweet potato.webp", details: "Sweet potato grows well in red soil regions. Needs a warm climate. Harvested in about 90–120 days." }
            ],
            "WINTER": [
                { name: "Eggplant", image: "images/Brinjal (Eggplant).jpg", details: "Eggplant requires a warm climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop" },
                { name: "Onion", image: "images/Onion.jpg", details: "Onion requires a cool to moderate climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Potato", image: "images/Potato crops.jpg", details: "Potato requires a cool climate, moderate rainfall, takes about 90-120 days to harvest, and is an important tuber crop." },
                { name: "Sunflower", image: "images/Sunflower.jpg", details: "Sunflower grows in red soil. Used for oil and seeds. Harvest in 90-120 days." },
                { name: "Lentil", image: "images/Lentil.jpg", details: "Lentil grows well in red soil regions. Harvest in 100-110 days." },
                { name: "Groundnut", image: "images/Groundnut.jpg", details: "Groundnut in winter. Good oil content. Harvest in 100-150 days." },
                { name: "Soybean", image: "images/Soybean.jpg", details: "Soybean is a modern crop. High protein. Harvest in 95-120 days." }
            ],
            "SUMMER": [
                { name: "Tomato", image: "images/tomato crops.jpg", details: "Tomato requires a warm climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Okra", image: "images/Okra crops.jpg", details: "Okra requires a warm climate, moderate rainfall, takes about 45-60 days to harvest, and is an important vegetable crop." },
                { name: "Eggplant", image: "images/Brinjal (Eggplant).jpg", details: "Eggplant requires a warm climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop" },
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong is a pulse crop. Nitrogen-fixing. Harvest in 60-70 days. Good for rotation." },
                { name: "Sesame", image: "images/Sesame (Til).jpg", details: "Sesame is drought-tolerant. Oil-rich seeds. Harvest in 80-100 days." },
                { name: "Sunflower", image: "images/Sunflower.jpg", details: "Sunflower grows in red soil. Used for oil and seeds. Harvest in 90-120 days." }
            ]
        }
    },
    "Lateral": {
        name: "Laterite Soil",
        image: "images/Lateral-Soil.webp",
        description: "Laterite soil is formed in hot and wet tropical climates. Poor in nutrients but suitable for specific crops. Contains iron and aluminum compounds. Found in coastal and Western Ghats regions.",
        crops: {
            "MONSOON": [
                { name: "Pepper", image: "images/Pepper crop.png", details: "Pepper grows well in laterite soil regions. It needs a warm and humid climate. Harvest starts after 3–4 years." },
                { name: "Cashew Nut", image: "images/Cashew nut.jpg", details: "Cashew nut trees thrive in laterite. Perennial crop. Harvest in 5-6 years. Coastal areas." },
                { name: "Coffee", image: "images/Coffee crop.jpg", details: "Coffee grows well in laterite soil regions. It is a shade-loving crop. Harvest starts after 3–4 years in high-rainfall areas." },
                { name: "Rubber", image: "images/Rubber crop.png", details: "Rubber tree plantation. Long-term crop. Requires warm, humid climate. Tapping starts in 6-7 years." },
                { name: "Coconut", image: "images/Coconut tree.jpg", details: "Coconut requires laterite soil. Perennial tree crop. High water needs. Harvest year-round." }
            ],
            "WINTER": [
                { name: "Coconut", image: "images/Coconut tree.jpg", details: "Coconut cultivation. Long-term investment. Low chemical needs." },
                { name: "Mango", image: "images/Mango crops.jpg", details: "Mango trees thrive in laterite soil. Perennial crop. High market value. Harvest in summer months." },
                {name: "Banana", image: "images/Banana crops.jpg", details: "Banana grows well in laterite soil. Quick-maturing fruit crop. Requires good water supply." }
            ],
            "SUMMER": [
                { name: "Tapioca", image: "images/Tapioca crops.jpg", details: "Tapioca grows well in laterite soil regions. It needs a warm climate with moderate moisture. Harvested in about 8-10 months." },
                { name: "Cashew Nut", image: "images/Cashew nut.jpg", details: "Cashew nut trees thrive in laterite. Perennial crop. Harvest in 5-6 years. Coastal areas." },
                {name: "Guava", image: "images/Guava crops.jpg", details: "Guava grows in laterite soil. Hardy fruit tree. Harvest in 2-3 years. Nutritious fruit." }
            ]
        }
    },
    "Desert": {
        name: "Desert Soil",
        image: "images/Sand-Soil.jpg",
        description: "Desert soil (Sandy soil) is found in arid regions. Low water retention. Low organic matter content. Suitable for drought-tolerant crops. Found in Rajasthan and similar regions.",
        crops: {
            "MONSOON": [
                { name: "Sesame", image: "images/Sesame (Til).jpg", details: "Sesame is drought-tolerant. Oil-rich seeds. Harvest in 80-100 days." },
                { name: "Urad", image: "images/Urad (Black gram).jpg", details: "Urad (black gram) requires a warm climate, low to moderate rainfall, takes about 70-90 days to harvest, and is an important pulse crop." },
                { name: "Ragi", image: "images/Ragi (Finger millet).jpg", details: "Ragi is drought-resistant. Grows in desert soil. Harvest in 90-120 days. Nutritious cereal." },
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong is a pulse crop. Drought-tolerant and suitable for desert soil. Harvested in about 60-70 days and improves soil fertility through nitrogen fixation." },
                { name: "Jowar", image: "images/Jowar (Sorghum).jpg", details: "Jowar is drought-tolerant. Suitable for desert soil. Harvested in about 110-130 days." }, 
                { name: "Bajra", image: "images/bajra(pearl millets).jpg", details: "Bajra (Pearl millet) is drought-resistant. Adapted to sandy soil. Harvest in 70-90 days." },
                { name: "Guar", image: "images/Guar (Cluster bean).jpg", details: "Guar bean in desert regions. Drought-tolerant. Harvest in 60-80 days." },
                { name: "Groundnut", image: "images/Groundnut.jpg", details: "Groundnut in sandy soil. Good tolerance to dry conditions. Harvest in 100-150 days." }
            ],
            "WINTER": [
                { name: "Berseem", image: "images/Berseem crop.jpg", details: "Berseem is a fodder crop. Grows well in fertile alluvial soils. Harvested in about 60-70 days and used as green fodder." },
                { name: "Isabgol", image: "images/Isabgol (Psyllium) crops.jpeg", details: "Isabgol is a medicinal crop. Grows well in dry and sandy (desert) soils. Harvested in about 110-130 days." },
                { name: "Mustard", image: "images/Mustard.jpeg", details: "Mustard tolerates sandy soil. Low water requirement. Harvest in 90-120 days." }
            ],
            "SUMMER": [
                { name: "Moong", image: "images/Moong (Green gram).jpg", details: "Moong is a pulse crop. Grows well in dry and sandy soils. Harvested in about 60-70 days and helps improve soil fertility." },
                { name: "Date Palm", image: "images/Date palm.jpg", details: "Date palm in desert regions. Perennial crop. High market value. Harvest after 5-6 years." },
                { name: "Cactus", image: "images/Cactus.jpg", details: "Cactus grows in arid conditions. Used for fruit and fodder. Extremely drought-tolerant." }
            ]
        }
    },
    "Mountain": {
        name: "Mountain Soil",
        image: "images/mountain-Soil.jpg",
        description: "Mountain soil is found in hilly and mountainous regions. Acidic in nature. Subject to soil erosion. Suitable for plantation crops and special vegetables. Found in Himalayas and Western Ghats.",
        crops: {
            "MONSOON": [
                { name: "Soybean", image: "images/Soybean.jpg", details: "Soybean is a modern crop. High protein. Harvest in 95-120 days." },
                { name: "Maize", image: "images/Corn.jpg", details: "Corn (maize) requires a warm climate, moderate rainfall, takes about 90-120 days to harvest, and is an important cereal crop." },
                { name: "Tea", image: "images/teaCrop.jpg", details: "Tea grows on mountain slopes. Acidic soil preferred. Harvest starts in 3-4 years. Continuous harvesting." },
                { name: "Coffee", image: "images/Coffee crop.jpg", details: "Coffee in mountain regions. Shade-loving crop. Harvest starts in 3-4 years. High altitude areas." },
                { name: "Cardamom", image: "images/caradomom.jpeg", details: "Cardamom in mountain areas. Perennial crop. Requires shade. Valuable spice crop." }
            ],
            "WINTER": [
                { name: "Carrot", image: "images/Carrot crops.jpg", details: "Carrot requires a cool climate, moderate water supply, takes about 70-100 days to harvest, and is an important root vegetable crop." },
                { name: "Lentil", image: "images/Lentil.jpg", details: "Lentil grows well in mountain soil regions. Harvested in about 100-110 days." },
                { name: "Cauliflower", image: "images/cauliflower crops.jpg", details: "Cauliflower requires a cool climate, moderate water supply, takes about 60-90 days to harvest, and is an important vegetable crop." },
                { name: "Cabbage", image: "images/Cabbage crops.jpg", details: "Cabbage requires a cool climate, moderate water supply, takes about 90-120 days to harvest, and is an important vegetable crop." },
                { name: "Apple", image: "images/apple.jpeg", details: "Apple orchards in hilly areas. Temperate climate. Harvest in 150-200 days. High altitude regions." },
                { name: "Grapes", image: "images/Grapes.jpg", details: "Grapes on mountain slopes. Terraced cultivation. Harvest in 120-180 days." },
                { name: "Orange", image: "images/Orange.jpg", details: "Orange trees in hilly areas. Cool climate preferred. Harvest in 150-200 days." }
            ],
            "SUMMER": [
                { name: "Barley", image: "images/Barley.jpg", details: "Barley requires a cool climate, low to moderate rainfall, takes about 90-120 days to harvest, and is an important cereal crop." },
                { name: "Apple", image: "images/apple.jpeg", details: "Apple grows well in mountain soil regions. It needs a cool climate. Harvest starts after 4-5 years." },
                { name: "Raspberry", image: "images/raspberry.jpeg", details: "Raspberry grows in cool mountain areas. Perennial shrub. Harvest in summer months." },
                { name: "Strawberry", image: "images/strawberry.jpg", details: "Strawberry cultivation in mountains. Cool climate needed. Harvest in spring-summer." }
            ]
        }
    },
    "Peaty": {
        name: "Peaty & Marshy Soil",
        image: "images/peaty-Soil.jpg",
        description: "Peaty soil (organic soil) is formed from accumulated plant matter. High organic content. Water-logged nature. Found in wetlands and delta regions. Requires drainage for agriculture.",
        crops: {
            "MONSOON": [
                { name: "Rice", image: "images/rice(paddy).webp", details: "Rice in delta regions. Water-logged conditions ideal. Harvest in 120-150 days." },
                { name: "Guar(cluster beans)", image: "images/Guar (Cluster bean).jpg", details: "Guar (cluster beans) requires a warm climate, low to moderate water supply, takes about 90-120 days to harvest, and is an important legume crop." },
                { name: "Jute", image: "images/Jute crops.jpg", details: "Jute in marshy areas. Requires humid conditions. Harvest in 120-150 days." }
            ],
            "WINTER": [
                { name: "Potato", image: "images/Potato crops.jpg", details: "Potato requires a cool climate, moderate rainfall, takes about 90-120 days to harvest, and is an important tuber crop." },
                { name: "Rice", image: "images/rice(paddy).webp", details: "Rice in delta regions. Water-logged conditions ideal. Harvest in 120-150 days." },
                { name: "Tapioca", image: "images/Tapioca crops.jpg", details: "Tapioca in marshy soils. Water tolerance. Harvest in 10-12 months." },
                { name: "Carrot", image: "images/Carrot crops.jpg", details: "Carrot requires a cool climate, moderate water supply, takes about 70-100 days to harvest, and is an important root vegetable crop." },
                { name: "Sugarcane", image: "images/Sugarcane crops.jpg", details: "Sugarcane in peaty soil. High water requirement. Harvest in 12-18 months." }
            ],
            "SUMMER": [
                { name: "Guar(cluster beans)", image: "images/Guar (Cluster bean).jpg", details: "Guar(cluster beans) requires a warm climate, low to moderate water supply, takes about 90-120 days to harvest, and is an important legume crop." },
                { name: "Sugarcane", image: "images/Sugarcane crops.jpg", details: "Sugarcane in peaty soil. High water requirement. Harvest in 12-18 months." },
                { name: "Pineapple", image: "images/Pineapple.webp", details: "Pineapple in well-drained peaty soil. Acidic preference. Harvest in 18-24 months." },
                { name: "Papaya", image: "images/Papaya crops.png", details: "Papaya in tropical marshy areas. Quick growth. Harvest in 9-12 months." }
            ]
        }
    }
};

const cropDescriptions = {
    // MONSOON Crops
    "Rice": "Rice is the staple food grain of India. It requires a water-logged environment during the growing season. Planted during monsoon and harvested in winter. High in carbohydrates.",
    "Jowar": "Jowar (Sorghum) is a drought-resistant cereal crop. Used for food, fodder, and industrial purposes. Grows well in dry regions with minimal water.",
    "Cotton": "Cotton is a major cash crop. Fiber is used for textiles. Requires warm climate and good soil drainage. Labor-intensive crop.",
    "Jute": "Jute fiber is used for making bags and rope. Also called the 'Golden Fiber'. Requires humidity and moderate rainfall. Major cash crop in Eastern India.",
    "Bajra": "Bajra (Pearl Millet) is highly drought-resistant. Grows in poor, sandy soils. Quick-maturing crop. Important food grain and fodder.",
    "Groundnut": "Groundnut (Peanut) is an oilseed crop. Protein-rich. Requires well-drained soil. Can be grown in various seasons.",
    "Tobacco": "Tobacco is a cash crop. Requires specific climate and soil conditions. Labor-intensive cultivation and processing.",
    "Sugarcane": "Sugarcane is a perennial crop used for sugar and jaggery production. Long growing season. High water requirement. Major agricultural product.",
    "Moong": "Moong (Green gram) is a nutritious pulse. Nitrogen-fixing crop improving soil fertility. Quick-maturing.",
    "Rubber": "Rubber is extracted from Rubber trees. Perennial plantation crop. High commercial value. Long gestation period.",
    "Soybean": "Soybean is a high-protein crop. Modern cash crop gaining popularity. Used for oil and livestock feed.",
    "Sesame": "Sesame (Til) is an oilseed crop. Oil is nutritious. Drought-tolerant. Requires minimal irrigation.",
    "Eggplant":"Eggplant (Brinjal) is a vegetable. Rich in nutrients. Grows in a warm season.",
    "Rice(irrigated)" : "Rice (irrigated) is a cereal crop. Rich in carbohydrates. Grows in a warm season with plenty of water.",
    // WINTER Crops
    "Wheat": "Wheat is the main cereal crop. Staple food grain. Requires cool season. Major crop of North India.",
    "Gram": "Gram (Chickpea) is the most important pulse crop. Protein-rich. Nitrogen-fixer improving soil. Drought-tolerant.",
    "Lentil": "Lentil is a nutritious pulse. Used in various cuisines. Good crop for soil improvement. Moderate water needs.",
    "Mustard": "Mustard is an oilseed crop. Oil is used for cooking and other purposes. Drought-tolerant. Grows quickly.",
    "Pigeon Pea": "Pigeon pea (Arhar) is a long-duration pulse crop. Used in daily cooking. Nitrogen-fixing. Drought-tolerant.",
    "Ragi": "Ragi (Finger millet) is a nutritious cereal. Drought-resistant. Grows in poor soils. Traditional food crop.",
    "Linseed": "Linseed is an oilseed crop. Oil is nutritious and medicinal. Requires cool season. Industrial uses.",
    "Barley":"Barley is a cereal crop. Rich in carbohydrates. Grows in a cool season.",
    
    // SUMMER Crops
    "Muskmelon":"Musk melon is a fruit crop. Rich in vitamins. Grows in a warm season.",
    "Maize":"Maize (Corn) is a cereal crop. Rich in carbohydrates. Grows in a warm season.",
    "Watermelon": "Watermelon is a summer fruit. High water content. Quick-growing crop. Popular refreshing fruit.",
    "Papaya": "Papaya is a tropical fruit. Quick-maturing crop. Rich in vitamins and enzymes. Good market value.",
    "Pineapple": "Pineapple is a tropical fruit. Perennial crop. Takes time to establish but yields well. Exotic fruit.",
    "Date Palm": "Date palm is a desert plant. Perennial tree crop. Highly nutritious fruits. Long lifespan.",
    "Tapioca": "Tapioca is extracted from Cassava roots. Staple food in some regions. Tolerates waterlogged conditions.",
    "Guar(cluster beans)": "Guar (Cluster beans) is used for guar gum production. Industrial crop. Drought-tolerant.",
    "Cashew Nut": "Cashew nuts are valuable tree nuts. Long gestation period. Grows in laterite soil. High market value.",
    "Tea": "Tea is a beverage crop. Perennial plantation crop. Requires specific climate and acidic soil. Major export crop.",
    "Coffee": "Coffee is a premium beverage crop. Shade-loving tree. Long gestation period. High-value crop.",
    "Apple": "Apple is a temperate fruit. Requires cool climate and hill stations. Long-term orchard crop.",
    "Grapes": "Grapes are a premium fruit crop. Used for table and wine production. Terraced cultivation in hilly areas.",
    "Coconut": "Coconut is a versatile perennial tree. Provides food, oil, and fiber. Grows in tropical regions.",
    "Mango": "Mango is the king of fruits. Perennial tree crop. High market value. Grows in tropical regions.",
    "Banana": "Banana is a quick-maturing fruit. High yield per unit area. Commercial crop. Popular fruit.",
    "Guava": "Guava is a hardy fruit tree. Grows in poor soils. Nutritious fruit. Low maintenance crop.",
    "Orange": "Orange is a citrus fruit. Tree crop requiring cool season. Used for juice and fresh consumption.",
    "Pomegranate": "Pomegranate is a valued fruit. High antioxidant content. Grows in dry regions. Export potential.",
    "Litchi": "Litchi is a premium fruit. Perennial tree crop. Requires specific climate. High market value.",
    "Jackfruit": "Jackfruit is a large tropical fruit. Tree crop with multiple uses. Multipurpose tree.",
    "Chilli": "Chilli is an important spice crop. High commercial value. Used in various forms.",
    "Onion": "Onion is a bulb crop. Widely used in cooking. Stores well. Major crop in several states.",
    "Potato": "Potato is a root crop. High yields per unit area. Versatile food crop. Used in various cuisines.",
    "Tomato": "Tomato is a versatile vegetable. High demand. Multiple uses. Quick-maturing crop.",
    "Brinjal": "Brinjal (Eggplant) is a vegetable crop. Grown in warm season. Nutrient-rich.",
    "Carrot": "Carrot is a root vegetable. Winter crop. High vitamin A content. Good storage life.",
    "Cabbage": "Cabbage is a leafy vegetable. Winter crop. Good storage life. High nutritive value.",
    "Cauliflower": "Cauliflower is a winter vegetable. High vitamin C content. Good market value.",
    "Okra": "Okra (Lady finger) is a vegetable. High in nutrients. Grows in warm season.",
    "Pepper": "Black pepper is a spice. Perennial vine crop. High market value. Premium spice.",
    "Isabgol": "Isabgol (Psyllium) is a medicinal plant. Seeds used in pharmaceutical industry. Industrial crop.",
    "Cactus": "Cactus grows in desert regions. Used for fruit and fodder. Extremely drought-tolerant.",
    "Berseem": "Berseem is a fodder crop. Used for livestock feeding. Quick-maturing.",
    "Moth Bean": "Moth bean is a pulse crop. Drought-tolerant. Used in various cuisines.",
    "Urad": "Urad (Black gram) is an important pulse. High protein content. Nitrogen-fixer.",
    "Sunflower": "Sunflower is an oilseed crop. Used for oil and seeds. Moderate water requirement."  
};

const translations = {
    en: { ui: { home: "Home", discoverTitle: "Discover Indian Agricultural Lands", discoverSubtitle: "Select the soil type to explore the crops that grow there", cropsBySeason: "Crops by Season", cropDetails: "Crop Details", cropName: "Crop Name", growingSeason: "Growing Season", landType: "Land Type", description: "Description", cultivationNotes: "Cultivation Notes", noCrops: "No crops available for this season.", footer: "© 2026 Indian Agricultural Guide. All rights reserved." }, seasons: { MONSOON: "Monsoon", WINTER: "Winter", SUMMER: "Summer" }, lands: { Alluvial: { name: "Alluvial Soil", description: "Alluvial soil is the most fertile and productive soil. It is formed by the deposition of silt by rivers. This soil is found in river valleys and plains and is ideal for agriculture." }, Black: { name: "Black Soil", description: "Black soil (Regur) is formed from volcanic rocks. Rich in iron, magnesium, and lime. Ideal for cotton, sugarcane, and other crops. Found in the Deccan Plateau." }, Red: { name: "Red Soil", description: "Red soil is formed from weathering of granite and metamorphic rocks. Contains iron oxide. Found in tropical regions. Moderately fertile with good drainage." }, Lateral: { name: "Laterite Soil", description: "Laterite soil is formed in hot and wet tropical climates. Poor in nutrients but suitable for specific crops. Contains iron and aluminum compounds. Found in coastal and Western Ghats regions." }, Desert: { name: "Desert Soil", description: "Desert soil (Sandy soil) is found in arid regions. Low water retention. Low organic matter content. Suitable for drought-tolerant crops. Found in Rajasthan and similar regions." }, Mountain: { name: "Mountain Soil", description: "Mountain soil is found in hilly and mountainous regions. Acidic in nature. Subject to soil erosion. Suitable for plantation crops and special vegetables. Found in Himalayas and Western Ghats." }, Peaty: { name: "Peaty & Marshy Soil", description: "Peaty soil (organic soil) is formed from accumulated plant matter. High organic content. Water-logged nature. Found in wetlands and delta regions. Requires drainage for agriculture." } } },
    hi: { ui: { home: "होम", discoverTitle: "भारतीय कृषि भूमि का अन्वेषण करें", discoverSubtitle: "उस मिट्टी का प्रकार चुनें जहां उगने वाली फसलों को देखें", cropsBySeason: "मौसम के अनुसार फसलें", cropDetails: "फसल विवरण", cropName: "फसल का नाम", growingSeason: "उगाने का मौसम", landType: "भूमि प्रकार", description: "विवरण", cultivationNotes: "खेती के नोट्स", noCrops: "इस मौसम के लिए कोई फसल उपलब्ध नहीं है।", footer: "© 2026 भारतीय कृषि गाइड। सर्वाधिकार सुरक्षित।" }, seasons: { MONSOON: "मानसून", WINTER: "सर्दी", SUMMER: "गर्मी" }, lands: { Alluvial: { name: "जलोढ़ मिट्टी", description: "जलोढ़ मिट्टी सबसे उपजाऊ और उत्पादक मिट्टी है। यह नदियों द्वारा गाद के जमाव से बनती है। यह मिट्टी नदी घाटियों और मैदानों में पाई जाती है तथा कृषि के लिए आदर्श है।" }, Black: { name: "काली मिट्टी", description: "काली मिट्टी (रेगुर) ज्वालामुखी चट्टानों से बनती है। लोहा, मैग्नीशियम और चूने से भरपूर। कपास, गन्ना और अन्य फसलों के लिए आदर्श। दक्कन के पठार में पाई जाती है।" }, Red: { name: "लाल मिट्टी", description: "लाल मिट्टी ग्रेनाइट और कायापलट चट्टानों के अपक्षय से बनती है। लौह ऑक्साइड युक्त। उष्णकटिबंधीय क्षेत्रों में पाई जाती है। अच्छी जलनिकासी के साथ मध्यम उपजाऊ।" }, Lateral: { name: "लेटराइट मिट्टी", description: "लेटराइट मिट्टी गर्म और गीली उष्णकटिबंधीय जलवायु में बनती है। पोषक तत्वों में कम लेकिन विशिष्ट फसलों के लिए उपयुक्त। लोहा और एल्यूमिनियम यौगिक। तटीय और पश्चिमी घाट क्षेत्रों में पाई जाती है।" }, Desert: { name: "रेगिस्तानी मिट्टी", description: "रेगिस्तानी मिट्टी (रेतीली मिट्टी) शुष्क क्षेत्रों में पाई जाती है। कम जल धारण। कम जैविक पदार्थ। सूखा-सहनशील फसलों के लिए उपयुक्त। राजस्थान और इसी तरह के क्षेत्रों में।" }, Mountain: { name: "पहाड़ी मिट्टी", description: "पहाड़ी मिट्टी पहाड़ी और पर्वतीय क्षेत्रों में पाई जाती है। अम्लीय प्रकृति। मृदा अपरदन के अधीन। बागान फसलों और विशेष सब्जियों के लिए उपयुक्त। हिमालय और पश्चिमी घाट में।" }, Peaty: { name: "पीट और दलदली मिट्टी", description: "पीट मिट्टी (जैविक मिट्टी) जमा पौधों के पदार्थ से बनती है। उच्च जैविक सामग्री। जल-भराव प्रकृति। आर्द्रभूमि और डेल्टा क्षेत्रों में। कृषि के लिए जल निकासी की आवश्यकता।" } } },
    te: { ui: { home: "హోమ్", discoverTitle: "భారతీయ వ్యవసాయ భూములను అన్వేషించండి", discoverSubtitle: "అక్కడ పండే పంటలను అన్వేషించడానికి మట్టి రకాన్ని ఎంచుకోండి", cropsBySeason: "ఋతువు వారీగా పంటలు", cropDetails: "పంట వివరాలు", cropName: "పంట పేరు", growingSeason: "పెరిగే ఋతువు", landType: "భూమి రకం", description: "వివరణ", cultivationNotes: "సాగు గమనికలు", noCrops: "ఈ ఋతువుకు పంటలు అందుబాటులో లేవు.", footer: "© 2026 భారతీయ వ్యవసాయ గైడ్. అన్ని హక్కులూ సంరక్షించబడినవి." }, seasons: { MONSOON: "మాన్సూన్", WINTER: "శీతాకాలం", SUMMER: "వేసవి" }, lands: { Alluvial: { name: "అలూవియల్ మట్టి", description: "అలూవియల్ మట్టి అత్యంత సారవంతమైన మరియు ఉత్పాదకమైన మట్టి. నదుల ద్వారా ఇసుక నిక్షేపణతో ఏర్పడుతుంది. ఈ మట్టి నది లోయలు మరియు మైదానాలలో కనిపిస్తుంది మరియు వ్యవసాయానికి అనువైనది." }, Black: { name: "నల్ల మట్టి", description: "నల్ల మట్టి (రేగూర్) అగ్నిపర్వత శిలల నుండి ఏర్పడుతుంది. ఇనుము, మెగ్నీషియం మరియు సున్నం అధికం. పత్తి, చెరకు మరియు ఇతర పంటలకు అనువైనది. డెక్కన్ పీఠభూమిలో కనిపిస్తుంది." }, Red: { name: "ఎరుపు మట్టి", description: "ఎరుపు మట్టి గ్రానైట్ మరియు మెటామార్ఫిక్ శిలల కుళ్ళిపోవడం నుండి ఏర్పడుతుంది. ఇనుము ఆక్సైడ్ ఉంటుంది. ఉష్ణమండల ప్రాంతాలలో కనిపిస్తుంది. మంచి జలనిక్షేపణతో మధ్యస్థంగా సారవంతమైనది." }, Lateral: { name: "లాటరైట్ మట్టి", description: "లాటరైట్ మట్టి వేడి మరియు తడి ఉష్ణమండల వాతావరణంలో ఏర్పడుతుంది. పోషకాలు తక్కువ కానీ నిర్దిష్ట పంటలకు అనువైనది. ఇనుము మరియు అల్యూమినియం సమ్మేళనాలు. తీర మరియు పశ్చిమ కనుమల ప్రాంతాలలో కనిపిస్తుంది." }, Desert: { name: "ఎడారి మట్టి", description: "ఎడారి మట్టి (ఇసుక మట్టి) శుష్క ప్రాంతాలలో కనిపిస్తుంది. తక్కువ నీటి నిలుపుదల. తక్కువ సేంద్రీయ పదార్థం. కరవు-సహన పంటలకు అనువైనది. రాజస్థాన్ మరియు సమాన ప్రాంతాలలో." }, Mountain: { name: "పర్వత మట్టి", description: "పర్వత మట్టి కొండ మరియు పర్వత ప్రాంతాలలో కనిపిస్తుంది. ఆమ్ల స్వభావం. మట్టి కరువుకు గురి. తోట పంటలు మరియు ప్రత్యేక కూరగాయలకు అనువైనది. హిమాలయాలు మరియు పశ్చిమ కనుమలలో." }, Peaty: { name: "పీట్ మరియు ఝాక్స్ మట్టి", description: "పీట్ మట్టి (సేంద్రీయ మట్టి) కూరుకుపోయిన మొక్కల పదార్థం నుండి ఏర్పడుతుంది. అధిక సేంద్రీయ కంటెంట్. నీటి-నిండిన స్వభావం. చిత్తడి మరియు డెల్టా ప్రాంతాలలో. వ్యవసాయానికి జలనిక్షేపణ అవసరం." } } }
};

const cropNames = {
    en: { "Rice": "Rice", "Jowar": "Jowar", "Cotton": "Cotton", "Jute": "Jute", "Bajra": "Bajra", "Groundnut": "Groundnut", "Tobacco": "Tobacco", "Sugarcane": "Sugarcane", "Moong": "Moong", "Rubber": "Rubber", "Soybean": "Soybean", "Sesame": "Sesame", "Eggplant": "Eggplant", "Rice(irrigated)": "Rice (irrigated)", "Wheat": "Wheat", "Gram": "Gram", "Lentil": "Lentil", "Mustard": "Mustard", "Pigeon Pea": "Pigeon Pea", "Ragi": "Ragi", "Linseed": "Linseed", "Barley": "Barley", "Muskmelon": "Muskmelon", "Maize": "Maize", "Watermelon": "Watermelon", "Papaya": "Papaya", "Pineapple": "Pineapple", "Date Palm": "Date Palm", "Tapioca": "Tapioca", "Guar": "Guar", "Guar(cluster beans)": "Guar (cluster beans)", "Cashew Nut": "Cashew Nut", "Tea": "Tea", "Coffee": "Coffee", "Apple": "Apple", "Grapes": "Grapes", "Coconut": "Coconut", "Mango": "Mango", "Banana": "Banana", "Guava": "Guava", "Orange": "Orange", "Pomegranate": "Pomegranate", "Litchi": "Litchi", "Jackfruit": "Jackfruit", "Chilli": "Chilli", "Onion": "Onion", "Potato": "Potato", "Tomato": "Tomato", "Brinjal": "Brinjal", "Carrot": "Carrot", "Cabbage": "Cabbage", "Cauliflower": "Cauliflower", "Okra": "Okra", "Pepper": "Pepper", "Isabgol": "Isabgol", "Cactus": "Cactus", "Berseem": "Berseem", "Moth Bean": "Moth Bean", "Urad": "Urad", "Sunflower": "Sunflower", "Sweet Potato": "Sweet Potato", "Raspberry": "Raspberry", "Strawberry": "Strawberry", "Cardamom": "Cardamom" },
    hi: { "Rice": "चावल", "Jowar": "ज्वार", "Cotton": "कपास", "Jute": "जूट", "Bajra": "बाजरा", "Groundnut": "मूंगफली", "Tobacco": "तंबाकू", "Sugarcane": "गन्ना", "Moong": "मूंग", "Rubber": "रबर", "Soybean": "सोयाबीन", "Sesame": "तिल", "Eggplant": "बैंगन", "Rice(irrigated)": "चावल (सिंचित)", "Wheat": "गेहूं", "Gram": "चना", "Lentil": "मसूर", "Mustard": "सरसों", "Pigeon Pea": "अरहर", "Ragi": "रागी", "Linseed": "अलसी", "Barley": "जौ", "Muskmelon": "खरबूजा", "Maize": "मक्का", "Watermelon": "तरबूज", "Papaya": "पपीता", "Pineapple": "अनानास", "Date Palm": "खजूर", "Tapioca": "साबुदाना", "Guar": "ग्वार", "Guar(cluster beans)": "ग्वार फली", "Cashew Nut": "काजू", "Tea": "चाय", "Coffee": "कॉफी", "Apple": "सेब", "Grapes": "अंगूर", "Coconut": "नारियल", "Mango": "आम", "Banana": "केला", "Guava": "अमरूद", "Orange": "संतरा", "Pomegranate": "अनार", "Litchi": "लीची", "Jackfruit": "कटहल", "Chilli": "मिर्च", "Onion": "प्याज", "Potato": "आलू", "Tomato": "टमाटर", "Brinjal": "बैंगन", "Carrot": "गाजर", "Cabbage": "पत्ता गोभी", "Cauliflower": "फूल गोभी", "Okra": "भिंडी", "Pepper": "काली मिर्च", "Isabgol": "इसबगोल", "Cactus": "नागफनी", "Berseem": "बरसीम", "Moth Bean": "मोठ", "Urad": "उड़द", "Sunflower": "सूरजमुखी", "Sweet Potato": "शकरकंद", "Raspberry": "रास्पबेरी", "Strawberry": "स्ट्रॉबेरी", "Cardamom": "इलायची" },
    te: { "Rice": "వరి", "Jowar": "జొన్న", "Cotton": "పత్తి", "Jute": "జూట్", "Bajra": "సజ్జ", "Groundnut": "వేరుశెనగ", "Tobacco": "పొగాకు", "Sugarcane": "చెరకు", "Moong": "పెసరు", "Rubber": "రబ్బరు", "Soybean": "సోయాబీన్", "Sesame": "నువ్వులు", "Eggplant": "వంకాయ", "Rice(irrigated)": "వరి (నీటిపారుదల)", "Wheat": "గోధుమ", "Gram": "శెనగలు", "Lentil": "మెసపర్పప్పు", "Mustard": "ఆవాలు", "Pigeon Pea": "కంది", "Ragi": "రాగి", "Linseed": "అవిసె", "Barley": "బార్లీ", "Muskmelon": "ఖర్బూజా", "Maize": "మొక్కజొన్న", "Watermelon": "పుచ్చకాయ", "Papaya": "బొప్పాయి", "Pineapple": "అనాసపండు", "Date Palm": "ఖర్జూరం", "Tapioca": "కర్రపెండలు", "Guar": "గోరుచిక్కుడు", "Guar(cluster beans)": "గోరుచిక్కుడు", "Cashew Nut": "జీడిపప్పు", "Tea": "టీ", "Coffee": "కాఫీ", "Apple": "ఆపిల్", "Grapes": "ద్రాక్ష", "Coconut": "కొబ్బరి", "Mango": "మామిడి", "Banana": "అరటి", "Guava": "జామపండు", "Orange": "నారింజ", "Pomegranate": "దానిమ్మ", "Litchi": "లిచ్చీ", "Jackfruit": "పనస", "Chilli": "మిరపకాయ", "Onion": "ఉల్లిపాయ", "Potato": "ఉర్లకాయ", "Tomato": "టమాటా", "Brinjal": "వంకాయ", "Carrot": "క్యారట్", "Cabbage": "క్యాబేజీ", "Cauliflower": "కాలీఫ్లవర్", "Okra": "బెండకాయ", "Pepper": "మిరియాలు", "Isabgol": "ఇసబ్గోల్", "Cactus": "నాగఫణి", "Berseem": "బర్సీమ్", "Moth Bean": "టెనకలు", "Urad": "మినుములు", "Sunflower": "పొద్దుతిరుగుడు", "Sweet Potato": "చిలకడుపు", "Raspberry": "రాస్ప్బెర్రీ", "Strawberry": "స్ట్రాబెర్రీ", "Cardamom": "ఏలకులు" }
};
