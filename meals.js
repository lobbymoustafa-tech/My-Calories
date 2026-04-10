const G = {
  orange: ['#E8734A', '#C0392B'],
  brown: ['#8B7355', '#5C4033'],
  cream: ['#DEB887', '#C4A35A'],
  red: ['#E74C3C', '#C0392B'],
  gold: ['#F39C12', '#D68910'],
  green: ['#27AE60', '#1E8449'],
  purple: ['#884EA0', '#6C3483'],
  rice: ['#E8734A', '#C0392B'],
  lamb: ['#F1C40F', '#D4AC0D'],
  teal: ['#16A085', '#117A65'],
  wood: ['#784212', '#5D3010'],
  darkred: ['#C0392B', '#922B21'],
  maroon: ['#8B0000', '#6B0000'],
  wheat: ['#5D7A3E', '#4A6130'],
  spice: ['#A04000', '#784212'],
  sky: ['#1A5276', '#154360'],
  pink: ['#F1948A', '#E74C3C'],
  olive: ['#6E2F1A', '#5C241E'],
  mint: ['#28B463', '#1E8449'],
  blue: ['#AED6F1', '#7FB3D3'],
  grape: ['#7D3C98', '#6C3483'],
  tan: ['#F5CBA7', '#E59866'],
  sand: ['#FAD7A0', '#F0B27A'],
};

const BASE_MEALS = [
  // ─────────────── BREAKFAST (22) ───────────────
  { name: "Manakish Za'atar", nameAr: "مناقيش زعتر", description: "Lebanese flatbread topped with za'atar herb mix and olive oil, baked in a stone oven.", category: "Breakfast", tags: ["Quick", "Traditional", "Cheap"], calories: 280, isPopular: true, emoji: "🫓", gradient: G.orange },
  { name: "Manakish Jibneh", nameAr: "مناقيش جبنة", description: "Soft flatbread loaded with melted white cheese, crispy edges and a gooey interior.", category: "Breakfast", tags: ["Quick", "Cheap"], calories: 320, isPopular: true, emoji: "🧀", gradient: G.cream },
  { name: "Foul Medames", nameAr: "فول مدمس", description: "Slow-cooked fava beans seasoned with lemon juice, garlic, cumin, and olive oil.", category: "Breakfast", tags: ["Healthy", "Cheap", "Vegetarian"], calories: 210, isPopular: true, emoji: "🫘", gradient: G.brown },
  { name: "Labneh Platter", nameAr: "لبنة", description: "Strained yogurt cheese drizzled with olive oil, za'atar, olives and fresh tomatoes.", category: "Breakfast", tags: ["Healthy", "Traditional", "Vegetarian"], calories: 180, isPopular: false, emoji: "🥛", gradient: G.cream },
  { name: "Shakshuka", nameAr: "شكشوكة", description: "Eggs poached in a spiced tomato and pepper sauce with garlic, cumin and paprika.", category: "Breakfast", tags: ["Quick", "Healthy"], calories: 260, isPopular: true, emoji: "🍳", gradient: G.red },
  { name: "Kaak Simsim", nameAr: "كعك سمسم", description: "Crunchy sesame-coated ring biscuits, perfect with tea or dipped in olive oil.", category: "Breakfast", tags: ["Quick", "Traditional", "Cheap"], calories: 230, isPopular: false, emoji: "🍪", gradient: G.gold },
  { name: "Msabbaha", nameAr: "مسبحة", description: "Whole warm chickpeas in a light tahini and lemon sauce, topped with olive oil and parsley.", category: "Breakfast", tags: ["Healthy", "Vegetarian", "Traditional"], calories: 250, isPopular: false, emoji: "🫘", gradient: G.tan },
  { name: "Bayd bil Awarma", nameAr: "بيض بالقاورمة", description: "Eggs scrambled with cured lamb confit. A rich, protein-packed Levantine breakfast.", category: "Breakfast", tags: ["Traditional", "High Protein"], calories: 390, isPopular: false, emoji: "🥚", gradient: G.purple },
  { name: "Harees", nameAr: "هريس", description: "Slow-cooked wheat and lamb porridge, seasoned with ghee and cinnamon. A Gulf classic.", category: "Breakfast", tags: ["Traditional", "High Protein"], calories: 430, isPopular: true, emoji: "🍲", gradient: G.sand },
  { name: "Fatteh Breakfast", nameAr: "فتة فطور", description: "Crispy pita chips layered with hummus, yogurt, chickpeas and pine nuts. Hearty and satisfying.", category: "Breakfast", tags: ["Traditional"], calories: 380, isPopular: false, emoji: "🥣", gradient: G.tan },
  { name: "Fool Akhdar", nameAr: "فول أخضر", description: "Fresh green fava beans lightly sautéed with olive oil, garlic and lemon juice.", category: "Breakfast", tags: ["Healthy", "Vegetarian", "Cheap"], calories: 165, isPopular: false, emoji: "🌿", gradient: G.green },
  { name: "Za'atar Bread", nameAr: "خبز الزعتر", description: "Soft warm bread rubbed with a fragrant mix of thyme, sumac and sesame seeds.", category: "Breakfast", tags: ["Quick", "Cheap", "Vegetarian"], calories: 240, isPopular: false, emoji: "🍞", gradient: G.olive },
  { name: "Scrambled Eggs Sumac", nameAr: "بيض مع سماق", description: "Fluffy scrambled eggs seasoned with sumac, olive oil, and fresh mint. Light and flavorful.", category: "Breakfast", tags: ["Quick", "High Protein"], calories: 200, isPopular: false, emoji: "🍳", gradient: G.gold },
  { name: "Tahini Toast", nameAr: "توست بالطحينة", description: "Thick toasted bread spread with pure sesame tahini, drizzled with dark carob molasses.", category: "Breakfast", tags: ["Quick", "Cheap"], calories: 310, isPopular: false, emoji: "🍯", gradient: G.wood },
  { name: "Khubz with Olive Oil", nameAr: "خبز بزيت", description: "Fresh Arabic flatbread dipped in premium extra virgin olive oil with a pinch of salt.", category: "Breakfast", tags: ["Quick", "Cheap", "Vegan"], calories: 190, isPopular: false, emoji: "🫒", gradient: G.olive },
  { name: "Kibbeh Breakfast", nameAr: "كبة الفطور", description: "Pan-fried kibbeh discs with a crisp bulgur shell and spiced lamb filling. Morning indulgence.", category: "Breakfast", tags: ["Traditional", "High Protein"], calories: 420, isPopular: false, emoji: "🥙", gradient: G.darkred },
  { name: "Hummus with Eggs", nameAr: "حمص مع بيض", description: "Creamy hummus topped with a fried egg, paprika and olive oil. A perfect protein boost.", category: "Breakfast", tags: ["Healthy", "High Protein", "Quick"], calories: 300, isPopular: false, emoji: "🤍", gradient: G.tan },
  { name: "Samneh wa Asel", nameAr: "سمنة وعسل", description: "Warm fresh bread served with creamy clarified butter and wild mountain honey. Simple luxury.", category: "Breakfast", tags: ["Traditional", "Quick"], calories: 340, isPopular: false, emoji: "🍯", gradient: G.gold },
  { name: "Falafel Pita", nameAr: "فلافل في خبز", description: "Crispy falafel balls stuffed in warm pita with tahini, pickles and fresh vegetables.", category: "Breakfast", tags: ["Vegetarian", "Cheap", "Quick"], calories: 310, isPopular: true, emoji: "🥙", gradient: G.green },
  { name: "Arabic Omelette", nameAr: "عجة عربية", description: "Fluffy omelette stuffed with onions, parsley, tomatoes and a hint of cumin.", category: "Breakfast", tags: ["Quick", "High Protein"], calories: 220, isPopular: false, emoji: "🍳", gradient: G.gold },
  { name: "Date Porridge", nameAr: "عصيدة التمر", description: "Warm semolina porridge cooked with dates, saffron and ghee. A traditional Gulf morning treat.", category: "Breakfast", tags: ["Traditional", "Cheap"], calories: 360, isPopular: false, emoji: "🌴", gradient: G.spice },
  { name: "Cheese & Tomato Manakish", nameAr: "مناقيش جبنة وبندورة", description: "Flatbread topped with a mixture of white cheese and fresh diced tomatoes. Refreshingly simple.", category: "Breakfast", tags: ["Quick", "Cheap"], calories: 290, isPopular: false, emoji: "🍅", gradient: G.red },

  // ─────────────── MAIN DISHES (28) ───────────────
  { name: "Kabsa", nameAr: "كبسة", description: "Saudi Arabia's national dish — fragrant rice cooked with whole spices and chicken or lamb, topped with caramelized onions and raisins.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 620, isPopular: true, emoji: "🍚", gradient: G.rice },
  { name: "Mansaf", nameAr: "منسف", description: "Jordan's iconic dish of slow-cooked lamb in fermented dried yogurt (jameed) sauce, served over rice and flatbread.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 750, isPopular: true, emoji: "🫕", gradient: G.lamb },
  { name: "Maqluba", nameAr: "مقلوبة", description: "An upside-down layered dish of fried vegetables, chicken and fragrant rice — a true showstopper when flipped at the table.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 580, isPopular: true, emoji: "🍛", gradient: G.teal },
  { name: "Mandi", nameAr: "مندي", description: "Yemeni-origin slow-cooked meat and rice infused with smoke and aromatic spices in a tandoor pit.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 680, isPopular: true, emoji: "🍖", gradient: G.wood },
  { name: "Machboos", nameAr: "مجبوس", description: "Gulf-style spiced rice dish cooked with chicken or lamb, dried limes (loomi), rose water and tomatoes.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 640, isPopular: true, emoji: "🍚", gradient: G.spice },
  { name: "Musakhan", nameAr: "مسخن", description: "Palestinian sumac chicken served on flatbread with generous caramelized onions and olive oil.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 550, isPopular: true, emoji: "🍗", gradient: G.maroon },
  { name: "Freekeh with Chicken", nameAr: "فريكة بالدجاج", description: "Smoked green wheat cooked with tender chicken and warming spices like cinnamon and cumin.", category: "Main Dishes", tags: ["Healthy", "Traditional", "High Protein"], calories: 490, isPopular: false, emoji: "🌾", gradient: G.wheat },
  { name: "Ouzi", nameAr: "أوزي", description: "Slow-cooked whole lamb or chicken stuffed with spiced rice and nuts — a Levantine celebration dish.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 820, isPopular: false, emoji: "🫕", gradient: G.spice },
  { name: "Jareesh", nameAr: "جريش", description: "Crushed wheat cooked down with fermented milk (laban) and fried onions into a savory porridge.", category: "Main Dishes", tags: ["Traditional", "Cheap"], calories: 410, isPopular: false, emoji: "🍲", gradient: G.cream },
  { name: "Samak Sayyadieh", nameAr: "سمك صيادية", description: "Lebanese fisherman-style caramelized onion rice topped with whole fried fish and toasted pine nuts.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 560, isPopular: false, emoji: "🐟", gradient: G.sky },
  { name: "Chicken Kapsa", nameAr: "كبسة دجاج", description: "Whole roasted chicken on fragrant long grain rice with a symphony of Arabian spices.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 590, isPopular: true, emoji: "🍗", gradient: G.rice },
  { name: "Lamb Stew (Lahm Bil Khal)", nameAr: "لحم بالخل", description: "Tender lamb slow-cooked in a tangy tomato-vinegar broth with root vegetables and spices.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 520, isPopular: false, emoji: "🫕", gradient: G.darkred },
  { name: "Shish Barak", nameAr: "شيش برك", description: "Delicate meat dumplings cooked in a tangy yogurt-based sauce, garnished with pine nuts.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 480, isPopular: false, emoji: "🥟", gradient: G.purple },
  { name: "Daoud Basha", nameAr: "داود باشا", description: "Meatballs simmered in a rich tamarind and pomegranate molasses sauce with toasted pine nuts.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 510, isPopular: false, emoji: "🍲", gradient: G.darkred },
  { name: "Harira Soup", nameAr: "حريرة", description: "Moroccan thick tomato and lentil soup loaded with lamb, chickpeas, herbs and vermicelli.", category: "Main Dishes", tags: ["Traditional", "Healthy"], calories: 320, isPopular: false, emoji: "🍜", gradient: G.red },
  { name: "Makloubeh", nameAr: "مكلوبة", description: "Palestinian layered lamb, cauliflower and eggplant rice dish, flipped upside-down to reveal its layers.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 600, isPopular: true, emoji: "🍛", gradient: G.teal },
  { name: "Lahm bil Ajin", nameAr: "لحم بعجين", description: "Thin crispy flatbread topped with a savory minced lamb and tomato mixture. Also called Sfeeha.", category: "Main Dishes", tags: ["Traditional", "Quick"], calories: 380, isPopular: false, emoji: "🍕", gradient: G.darkred },
  { name: "Yalanji Mahshi", nameAr: "يلنجي", description: "Grape leaves and assorted vegetables stuffed with herbed rice, tomato and lemon. A vegan delight.", category: "Main Dishes", tags: ["Vegetarian", "Traditional", "Healthy"], calories: 340, isPopular: false, emoji: "🌿", gradient: G.green },
  { name: "Egyptian Fattah", nameAr: "فتة مصرية", description: "Egyptian festive dish of rice, bread and slow-cooked lamb in rich tomato broth.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 720, isPopular: false, emoji: "🥣", gradient: G.sand },
  { name: "Mloukhiyeh", nameAr: "ملوخية", description: "Silky jute leaf stew with chicken or rabbit, served over rice. A beloved Egyptian and Levantine classic.", category: "Main Dishes", tags: ["Traditional", "Healthy"], calories: 380, isPopular: false, emoji: "🍵", gradient: G.green },
  { name: "Qozi Mutton", nameAr: "قوزي خروف", description: "Iraqi-style whole roasted lamb on saffron rice with nuts and raisins. A grand celebration centerpiece.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 900, isPopular: false, emoji: "🐑", gradient: G.spice },
  { name: "Chicken Majboos", nameAr: "مجبوس دجاج", description: "Bahrini spiced chicken and rice cooked with tomatoes, saffron, and dried rose water.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 610, isPopular: false, emoji: "🍗", gradient: G.gold },
  { name: "Stuffed Lamb Shoulder", nameAr: "كتف خروف محشي", description: "Whole lamb shoulder stuffed with spiced rice and roasted slowly until fall-off-the-bone tender.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 870, isPopular: false, emoji: "🍖", gradient: G.maroon },
  { name: "Riz bi Haleeb (Savory)", nameAr: "رز بحليب مالح", description: "Savory milk rice cooked with chicken broth and finished with a cinnamon crust.", category: "Main Dishes", tags: ["Traditional", "Cheap"], calories: 420, isPopular: false, emoji: "🍚", gradient: G.cream },
  { name: "Thareed", nameAr: "ثريد", description: "Emirati layered bread and lamb stew with vegetables — praised by the Prophet ﷺ as the best of foods.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 580, isPopular: false, emoji: "🫕", gradient: G.wood },
  { name: "Lamb Kofta Platter", nameAr: "كفتة خروف", description: "Spiced ground lamb pressed onto flat skewers, grilled and served with rice, tahini and salad.", category: "Main Dishes", tags: ["Traditional", "High Protein"], calories: 560, isPopular: true, emoji: "🥩", gradient: G.darkred },
  { name: "Chicken Musakhan Roll", nameAr: "رولات مسخن", description: "Sumac chicken and caramelized onions rolled in flatbread and grilled until crispy.", category: "Main Dishes", tags: ["Traditional", "Quick"], calories: 430, isPopular: false, emoji: "🌯", gradient: G.maroon },
  { name: "Lentil Rice (Mujaddara Ruzz)", nameAr: "مجدرة رز", description: "Black lentils cooked with long-grain rice and topped with crispy fried onions. Deeply comforting.", category: "Main Dishes", tags: ["Vegetarian", "Vegan", "Cheap", "Healthy"], calories: 390, isPopular: false, emoji: "🍚", gradient: G.wood },

  // ─────────────── GRILLED (20) ───────────────
  { name: "Shish Tawook", nameAr: "شيش طاووق", description: "Juicy cubed chicken marinated in yogurt, lemon and seven spices, grilled on skewers.", category: "Grilled", tags: ["Healthy", "Quick", "High Protein"], calories: 380, isPopular: true, emoji: "🍢", gradient: G.gold },
  { name: "Kebab Halabi", nameAr: "كباب حلبي", description: "Aleppo-style ground lamb kebab with pine nuts, tomato paste and a hint of cinnamon.", category: "Grilled", tags: ["High Protein", "Traditional"], calories: 420, isPopular: true, emoji: "🥙", gradient: G.darkred },
  { name: "Samak Mashwi", nameAr: "سمك مشوي", description: "Whole fish marinated in a vivid chermoula of herbs, garlic and spices then grilled over flame.", category: "Grilled", tags: ["Healthy", "Traditional", "High Protein"], calories: 310, isPopular: false, emoji: "🐟", gradient: G.sky },
  { name: "Tikka Chicken", nameAr: "تيكة دجاج", description: "Cubed chicken marinated in spices and yogurt, skewered and grilled to smoky perfection.", category: "Grilled", tags: ["High Protein", "Quick"], calories: 350, isPopular: false, emoji: "🍖", gradient: G.spice },
  { name: "Mixed Grill Platter", nameAr: "مشاوي مشكلة", description: "An impressive spread of kebab, shish tawook, kofta and lamb chops over a bed of parsley.", category: "Grilled", tags: ["High Protein"], calories: 780, isPopular: true, emoji: "🔥", gradient: G.olive },
  { name: "Whole Grilled Chicken", nameAr: "دجاج مشوي كامل", description: "Whole chicken rubbed with a vibrant spice paste of paprika, turmeric and garlic, slow-grilled.", category: "Grilled", tags: ["Healthy", "High Protein"], calories: 500, isPopular: false, emoji: "🍗", gradient: G.gold },
  { name: "Lamb Chops Mashwi", nameAr: "ضلوع خروف مشوية", description: "Tender lamb chops marinated in garlic and herbs then grilled over charcoal to a perfect blush.", category: "Grilled", tags: ["High Protein", "Traditional"], calories: 560, isPopular: false, emoji: "🍖", gradient: G.maroon },
  { name: "Kafta Meshwi", nameAr: "كفتة مشوية", description: "Hand-rolled minced meat logs with parsley and onion, chargrilled and served with tahini.", category: "Grilled", tags: ["High Protein", "Quick"], calories: 430, isPopular: false, emoji: "🥩", gradient: G.darkred },
  { name: "Sujuk Meshwi", nameAr: "سجق مشوي", description: "Spiced beef sausage sliced and grilled until caramelized. Rich, aromatic and deeply satisfying.", category: "Grilled", tags: ["Traditional", "Quick"], calories: 460, isPopular: false, emoji: "🌭", gradient: G.darkred },
  { name: "Makanek Meshwi", nameAr: "معانق مشوية", description: "Tiny Lebanese spiced lamb sausages grilled quickly until juicy. A mezze table star.", category: "Grilled", tags: ["Traditional", "Quick"], calories: 370, isPopular: false, emoji: "🌭", gradient: G.red },
  { name: "Shrimp Mashwi", nameAr: "روبيان مشوي", description: "Jumbo shrimp marinated in garlic, lemon and butter, grilled until pink and succulent.", category: "Grilled", tags: ["Healthy", "High Protein", "Quick"], calories: 290, isPopular: false, emoji: "🦐", gradient: G.pink },
  { name: "Grilled Hammour", nameAr: "هامور مشوي", description: "Gulf prized grouper fish grilled whole with a fragrant spice and herb paste. Delicate and flaky.", category: "Grilled", tags: ["Healthy", "High Protein", "Traditional"], calories: 340, isPopular: false, emoji: "🐠", gradient: G.sky },
  { name: "Hamam Meshwi", nameAr: "حمام مشوي", description: "Grilled squab pigeon seasoned with cumin and black pepper. An Egyptian and Levantine delicacy.", category: "Grilled", tags: ["Traditional", "High Protein"], calories: 380, isPopular: false, emoji: "🕊️", gradient: G.wheat },
  { name: "Grilled Vegetables", nameAr: "خضار مشوية", description: "Seasonal vegetables — zucchini, peppers, eggplant and tomatoes — char-grilled with olive oil.", category: "Grilled", tags: ["Healthy", "Vegan", "Cheap"], calories: 140, isPopular: false, emoji: "🌶️", gradient: G.green },
  { name: "Kafta with Tahini", nameAr: "كفتة بالطحينة", description: "Baked kafta patties in a creamy tahini and lemon sauce, served with pita. A comforting classic.", category: "Grilled", tags: ["Traditional", "High Protein"], calories: 500, isPopular: false, emoji: "🥩", gradient: G.tan },
  { name: "Djej ma Toom", nameAr: "دجاج مع ثوم", description: "Grilled chicken pieces drenched in a thick and punchy Lebanese garlic cream (toum).", category: "Grilled", tags: ["High Protein", "Quick"], calories: 430, isPopular: true, emoji: "🍗", gradient: G.gold },
  { name: "Salmon Meshwi", nameAr: "سلمون مشوي", description: "Fresh salmon fillet grilled with dill, lemon and olive oil. Light, healthy and elegant.", category: "Grilled", tags: ["Healthy", "High Protein", "Quick"], calories: 320, isPopular: false, emoji: "🐟", gradient: G.pink },
  { name: "Corn on the Coal", nameAr: "ذرة على الفحم", description: "Whole corn cob grilled directly on charcoal, then rubbed with butter, salt and cumin.", category: "Grilled", tags: ["Cheap", "Vegan", "Quick"], calories: 140, isPopular: false, emoji: "🌽", gradient: G.gold },
  { name: "Lamb Ribs", nameAr: "ضلوع خروف", description: "Slow-cooked lamb ribs marinated in a complex spice rub, finished on the grill until glazed.", category: "Grilled", tags: ["High Protein", "Traditional"], calories: 690, isPopular: false, emoji: "🍖", gradient: G.maroon },
  { name: "Chicken Tikka Plate", nameAr: "تيكة دجاج طبق", description: "A plated serving of charred tikka chicken with rice, salad, garlic sauce and pickled vegetables.", category: "Grilled", tags: ["High Protein", "Traditional"], calories: 580, isPopular: false, emoji: "🍱", gradient: G.spice },

  // ─────────────── STREET FOOD (20) ───────────────
  { name: "Chicken Shawarma", nameAr: "شاورمة دجاج", description: "Thinly sliced marinated chicken wrapped in flatbread with garlic sauce, pickles and fries.", category: "Street Food", tags: ["Quick", "Cheap"], calories: 480, isPopular: true, emoji: "🌯", gradient: G.rice },
  { name: "Meat Shawarma", nameAr: "شاورمة لحم", description: "Thinly sliced beef and lamb off the spit, wrapped with tahini, pickles and fresh herbs.", category: "Street Food", tags: ["Quick", "Cheap", "High Protein"], calories: 520, isPopular: true, emoji: "🌯", gradient: G.darkred },
  { name: "Falafel Wrap", nameAr: "فلافل ورق", description: "Crispy deep-fried chickpea patties wrapped in pita with tahini, vegetables and pickles.", category: "Street Food", tags: ["Vegetarian", "Cheap", "Quick"], calories: 360, isPopular: true, emoji: "🫓", gradient: G.green },
  { name: "Arayes", nameAr: "عرايس", description: "Pita bread stuffed with spiced minced meat and grilled until the bread is crispy and golden.", category: "Street Food", tags: ["Quick", "Cheap", "High Protein"], calories: 430, isPopular: false, emoji: "🥙", gradient: G.gold },
  { name: "Ka'ak Beirut", nameAr: "كعك بيروت", description: "Soft sesame ring bread sold by street vendors, typically stuffed with cheese or za'atar.", category: "Street Food", tags: ["Cheap", "Traditional", "Quick"], calories: 280, isPopular: false, emoji: "🫓", gradient: G.tan },
  { name: "Samboosa", nameAr: "سمبوسة", description: "Crispy triangular pastries stuffed with spiced meat, cheese or vegetables. Gulf street classic.", category: "Street Food", tags: ["Quick", "Cheap"], calories: 310, isPopular: true, emoji: "🥟", gradient: G.sand },
  { name: "Liver Sandwich", nameAr: "ساندويش كبدة", description: "Pan-fried spiced chicken liver stuffed in a bun with peppers, onions and tahini sauce.", category: "Street Food", tags: ["Cheap", "Quick", "High Protein"], calories: 380, isPopular: false, emoji: "🥪", gradient: G.maroon },
  { name: "Fatayer Spanikh", nameAr: "فطاير سبانخ", description: "Triangular baked pastries filled with seasoned spinach, onion, sumac and lemon juice.", category: "Street Food", tags: ["Vegetarian", "Cheap"], calories: 260, isPopular: false, emoji: "🥬", gradient: G.green },
  { name: "Sfeeha Baalbakiyeh", nameAr: "صفيحة بعلبكية", description: "Open-face Baalbek-style meat pastry with minced lamb, onion and pomegranate molasses.", category: "Street Food", tags: ["Traditional", "Quick"], calories: 340, isPopular: false, emoji: "🍕", gradient: G.darkred },
  { name: "Batata Harra", nameAr: "بطاطا حارة", description: "Spicy Lebanese fried potato cubes with red peppers, garlic, cilantro and a squeeze of lemon.", category: "Street Food", tags: ["Vegetarian", "Cheap", "Quick", "Healthy"], calories: 280, isPopular: true, emoji: "🥔", gradient: G.red },
  { name: "Kabab Sandwich", nameAr: "ساندويش كباب", description: "Charcoal-grilled minced meat kebab sliced into warm pita with onions, parsley and sumac.", category: "Street Food", tags: ["Quick", "Cheap", "High Protein"], calories: 420, isPopular: true, emoji: "🥙", gradient: G.darkred },
  { name: "Manoushi", nameAr: "مناقيش مشكلة", description: "Assorted open-face manakish with cheese, meat and za'atar fillings, fresh from the stone oven.", category: "Street Food", tags: ["Traditional", "Cheap", "Quick"], calories: 350, isPopular: false, emoji: "🫓", gradient: G.orange },
  { name: "Fatayer Jibneh", nameAr: "فطاير جبنة", description: "Boat-shaped baked pastries generously filled with salty white cheese and fresh mint.", category: "Street Food", tags: ["Vegetarian", "Cheap", "Quick"], calories: 300, isPopular: false, emoji: "🧀", gradient: G.cream },
  { name: "Knafeh Sandwich", nameAr: "ساندويش كنافة", description: "Dubai's viral street sandwich — crispy knafeh with stretchy Akkawi cheese in sesame bread.", category: "Street Food", tags: ["Sweet", "Quick"], calories: 450, isPopular: true, emoji: "🧆", gradient: G.gold },
  { name: "Foul Sandwich", nameAr: "ساندويش فول", description: "Seasoned fava bean mash spread in fresh bread with tomato, parsley and a drizzle of olive oil.", category: "Street Food", tags: ["Vegetarian", "Cheap", "Quick"], calories: 270, isPopular: false, emoji: "🥙", gradient: G.brown },
  { name: "Roasted Nuts Cone", nameAr: "مكسرات مشوية", description: "Warm cone of freshly roasted almonds, cashews and pistachios from the corner street vendor.", category: "Street Food", tags: ["Cheap", "Healthy", "Quick"], calories: 200, isPopular: false, emoji: "🥜", gradient: G.tan },
  { name: "Musakhan Sandwich", nameAr: "ساندويش مسخن", description: "Sumac chicken and caramelized onion filling in warm flatbread. A Palestinian street staple.", category: "Street Food", tags: ["Traditional", "Quick", "High Protein"], calories: 460, isPopular: false, emoji: "🌯", gradient: G.maroon },
  { name: "Tamr Bil Jibneh", nameAr: "تمر بالجبنة", description: "Medjool dates stuffed with creamy cheese — a bite-sized sweet-savory Gulf street snack.", category: "Street Food", tags: ["Traditional", "Quick", "Cheap"], calories: 120, isPopular: false, emoji: "🌴", gradient: G.wood },
  { name: "Luqaimat Street", nameAr: "لقيمات", description: "Golden fried dough balls drizzled with date syrup and sesame seeds. Dubai's beloved street dessert.", category: "Street Food", tags: ["Quick", "Sweet", "Cheap"], calories: 360, isPopular: true, emoji: "🍡", gradient: G.gold },
  { name: "Msemen", nameAr: "مسمن", description: "Moroccan pan-fried layered flatbread, flaky and buttery, served with honey and argan oil.", category: "Street Food", tags: ["Traditional", "Cheap", "Quick"], calories: 320, isPopular: false, emoji: "🫓", gradient: G.sand },

  // ─────────────── VEGETARIAN (20) ───────────────
  { name: "Classic Hummus", nameAr: "حمص كلاسيكي", description: "Silky smooth chickpea dip with tahini, lemon and garlic, topped with olive oil and paprika.", category: "Vegetarian", tags: ["Healthy", "Vegan", "Cheap"], calories: 170, isPopular: true, emoji: "🫙", gradient: G.tan },
  { name: "Warak Enab", nameAr: "ورق عنب", description: "Delicate grape leaves stuffed with seasoned rice, herbs and pomegranate, cooked in lemon broth.", category: "Vegetarian", tags: ["Traditional", "Vegetarian", "Healthy"], calories: 240, isPopular: false, emoji: "🌿", gradient: G.green },
  { name: "Fattoush", nameAr: "فتوش", description: "Vibrant Levantine salad with crispy pita croutons, radishes, cucumber and a tangy sumac dressing.", category: "Vegetarian", tags: ["Healthy", "Vegan", "Quick", "Cheap"], calories: 180, isPopular: true, emoji: "🥗", gradient: G.mint },
  { name: "Tabbouleh", nameAr: "تبولة", description: "Abundantly herby parsley salad with fine bulgur, tomato, mint, lemon and olive oil.", category: "Vegetarian", tags: ["Healthy", "Vegan", "Quick"], calories: 150, isPopular: true, emoji: "🌿", gradient: G.mint },
  { name: "Mujaddara", nameAr: "مجدرة", description: "Lentils cooked with caramelized onions and rice or bulgur. Humble, hearty and deeply satisfying.", category: "Vegetarian", tags: ["Healthy", "Cheap", "Vegan"], calories: 310, isPopular: false, emoji: "🍲", gradient: G.wood },
  { name: "Fatteh Chickpeas", nameAr: "فتة حمص", description: "Layers of crispy pita, chickpeas, garlicky yogurt and tahini, garnished with pine nuts.", category: "Vegetarian", tags: ["Healthy", "Traditional"], calories: 380, isPopular: false, emoji: "🥣", gradient: G.blue },
  { name: "Baba Ghanoush", nameAr: "بابا غنوج", description: "Smoky roasted eggplant blended with tahini, garlic and lemon. The crown jewel of Arabian meze.", category: "Vegetarian", tags: ["Vegan", "Healthy"], calories: 130, isPopular: true, emoji: "🍆", gradient: G.purple },
  { name: "Lentil Soup", nameAr: "شوربة عدس", description: "Velvety red lentil soup with cumin, turmeric and lemon. Warming, filling and deeply nourishing.", category: "Vegetarian", tags: ["Healthy", "Cheap", "Vegan"], calories: 200, isPopular: true, emoji: "🍵", gradient: G.spice },
  { name: "Spinach Fatayer", nameAr: "فطاير السبانخ", description: "Baked triangular dough parcels filled with wilted spinach, onions, sumac and citrus.", category: "Vegetarian", tags: ["Vegetarian", "Cheap", "Traditional"], calories: 255, isPopular: false, emoji: "🥬", gradient: G.green },
  { name: "Chickpea Stew", nameAr: "يخنة حمص", description: "Hearty chickpeas braised in tomato, garlic and aromatic spice broth. A protein-rich comfort bowl.", category: "Vegetarian", tags: ["Healthy", "Vegan", "Cheap"], calories: 270, isPopular: false, emoji: "🍲", gradient: G.red },
  { name: "Falafel Bowl", nameAr: "بول فلافل", description: "A nourishing bowl of falafel over hummus with cucumber, tomato, pickles and tahini dressing.", category: "Vegetarian", tags: ["Vegetarian", "Healthy"], calories: 420, isPopular: false, emoji: "🥗", gradient: G.green },
  { name: "Stuffed Peppers", nameAr: "فليفلة محشية", description: "Colorful peppers filled with herbed rice, tomato and fragrant spices, slow-baked until tender.", category: "Vegetarian", tags: ["Vegetarian", "Healthy", "Traditional"], calories: 290, isPopular: false, emoji: "🌶️", gradient: G.red },
  { name: "Vegetarian Kibbeh", nameAr: "كبة نباتية", description: "Bulgur wheat shells filled with sautéed onion, pine nuts and aromatic spices. Baked golden.", category: "Vegetarian", tags: ["Vegetarian", "Traditional"], calories: 340, isPopular: false, emoji: "🥙", gradient: G.tan },
  { name: "Potato Kibbeh", nameAr: "كبة البطاطا", description: "Crispy mashed potato patties stuffed with caramelized onion and sumac. Vegan and delicious.", category: "Vegetarian", tags: ["Vegan", "Cheap", "Traditional"], calories: 310, isPopular: false, emoji: "🥔", gradient: G.sand },
  { name: "Vine Leaves Stuffed", nameAr: "يبرق", description: "Tender grape leaves rolled around herbed rice with tomato, parsley and lemon juice.", category: "Vegetarian", tags: ["Vegan", "Healthy", "Traditional"], calories: 220, isPopular: false, emoji: "🌿", gradient: G.mint },
  { name: "Moussaka Vegetarian", nameAr: "مسقعة نباتية", description: "Layers of fried eggplant, chickpeas and spiced tomato sauce baked until bubbling.", category: "Vegetarian", tags: ["Vegetarian", "Healthy", "Traditional"], calories: 280, isPopular: false, emoji: "🍆", gradient: G.purple },
  { name: "Pumpkin Soup", nameAr: "شوربة قرع العسل", description: "Roasted butternut pumpkin blended with warming spices and coconut milk. Silky smooth.", category: "Vegetarian", tags: ["Healthy", "Vegan"], calories: 165, isPopular: false, emoji: "🎃", gradient: G.orange },
  { name: "Freekeh Soup", nameAr: "شوربة فريكة", description: "A thick and warming smoked wheat soup with vegetables and seven spices.", category: "Vegetarian", tags: ["Healthy", "Vegetarian"], calories: 210, isPopular: false, emoji: "🌾", gradient: G.wheat },
  { name: "Lentil Salad", nameAr: "سلطة العدس", description: "Warm green lentils tossed with caramelized onion, cumin, lemon and fresh herbs.", category: "Vegetarian", tags: ["Healthy", "Vegan", "Cheap"], calories: 190, isPopular: false, emoji: "🥗", gradient: G.green },
  { name: "Mloukhiyeh Vegetarian", nameAr: "ملوخية نباتية", description: "Rich jute leaf soup cooked in vegetable broth with fried garlic and coriander. Served with rice.", category: "Vegetarian", tags: ["Vegan", "Healthy", "Traditional"], calories: 175, isPopular: false, emoji: "🍵", gradient: G.mint },

  // ─────────────── DESSERTS (16) ───────────────
  { name: "Kunafa Nabulsiyeh", nameAr: "كنافة نابلسية", description: "Shredded wheat pastry with melted Nablus white cheese, soaked in orange blossom syrup.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 480, isPopular: true, emoji: "🍮", gradient: G.gold },
  { name: "Baklava Pistachio", nameAr: "بقلاوة فستق", description: "Layers of ultra-thin filo pastry filled with crushed pistachios and drenched in rose water syrup.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 420, isPopular: true, emoji: "🍯", gradient: G.green },
  { name: "Basbousa", nameAr: "بسبوسة", description: "Dense semolina cake soaked in rose water syrup, topped with whole almonds. Incredibly moist.", category: "Desserts", tags: ["Traditional", "Sweet", "Cheap"], calories: 350, isPopular: false, emoji: "🎂", gradient: G.sand },
  { name: "Luqaimat Dessert", nameAr: "لقيمات", description: "Golden fried dough balls drizzled with date syrup and sesame. Dubai's iconic sweet street treat.", category: "Desserts", tags: ["Quick", "Sweet", "Cheap"], calories: 370, isPopular: true, emoji: "🍡", gradient: G.gold },
  { name: "Muhallabia", nameAr: "مهلبية", description: "Silky rose water and orange blossom milk pudding topped with crushed pistachios. Delicate.", category: "Desserts", tags: ["Traditional", "Sweet", "Quick"], calories: 210, isPopular: false, emoji: "🍮", gradient: G.pink },
  { name: "Um Ali", nameAr: "أم علي", description: "Egypt's beloved warm bread pudding with puff pastry, whole milk, cream and toasted nuts.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 510, isPopular: true, emoji: "🥣", gradient: G.sand },
  { name: "Zalabia", nameAr: "زلابية", description: "Lacy deep-fried funnel cake soaked in honey syrup. Crispy outside, airy and chewy inside.", category: "Desserts", tags: ["Sweet", "Cheap", "Traditional"], calories: 390, isPopular: false, emoji: "🍩", gradient: G.gold },
  { name: "Qatayef bi Jibneh", nameAr: "قطايف بالجبنة", description: "Folded pancakes filled with sweet cheese, fried until golden, drizzled with syrup. Ramadan icon.", category: "Desserts", tags: ["Traditional", "Seasonal", "Sweet"], calories: 340, isPopular: true, emoji: "🥞", gradient: G.orange },
  { name: "Maamoul", nameAr: "معمول", description: "Semolina shortbread cookies filled with dates, walnuts or pistachios. A Eid staple.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 180, isPopular: false, emoji: "🍪", gradient: G.wood },
  { name: "Awwameh", nameAr: "عوامة", description: "Lebanese fried dough puffs in sugar syrup — pillowy, golden and utterly addictive.", category: "Desserts", tags: ["Sweet", "Cheap", "Traditional"], calories: 350, isPopular: false, emoji: "🟡", gradient: G.gold },
  { name: "Harissa Dessert", nameAr: "هريسة حلويات", description: "Semolina and coconut cake soaked in sugar syrup and topped with whole almonds.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 330, isPopular: false, emoji: "🎂", gradient: G.cream },
  { name: "Rice Pudding", nameAr: "رز بالحليب", description: "Creamy rice pudding slowly cooked with milk, sugar, rose water and mastic. Topped with cinnamon.", category: "Desserts", tags: ["Traditional", "Sweet", "Cheap"], calories: 240, isPopular: false, emoji: "🍮", gradient: G.blue },
  { name: "Kunafa bil Ashta", nameAr: "كنافة بالأشطة", description: "Crispy kunafa pastry stuffed with a cloud of fresh clotted cream, drizzled with fragrant syrup.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 510, isPopular: false, emoji: "🍮", gradient: G.gold },
  { name: "Baklava Walnut", nameAr: "بقلاوة جوز", description: "Classic diamond-cut filo pastry layered with crushed walnuts and spices, bathed in honey syrup.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 400, isPopular: false, emoji: "🍯", gradient: G.spice },
  { name: "Dates with Cream", nameAr: "تمر بالقشدة", description: "Plump Medjool dates filled with whipped cream cheese and topped with crushed pistachios.", category: "Desserts", tags: ["Traditional", "Quick", "Sweet"], calories: 160, isPopular: false, emoji: "🌴", gradient: G.wood },
  { name: "Assidat al Boubar", nameAr: "عصيدة البوبار", description: "Emirati pumpkin pudding with rose water, cardamom and saffron. Warm and fragrant.", category: "Desserts", tags: ["Traditional", "Sweet"], calories: 270, isPopular: false, emoji: "🎃", gradient: G.orange },

  // ─────────────── DRINKS (14) ───────────────
  { name: "Arabic Coffee", nameAr: "قهوة عربية", description: "Lightly roasted coffee with cardamom and saffron, served in small handle-less cups with dates.", category: "Drinks", tags: ["Traditional", "Quick"], calories: 15, isPopular: true, emoji: "☕", gradient: G.wood },
  { name: "Ayran", nameAr: "عيران", description: "Chilled salted yogurt drink, lightly frothy. Cooling and refreshing especially in summer.", category: "Drinks", tags: ["Healthy", "Cheap", "Quick"], calories: 80, isPopular: false, emoji: "🥛", gradient: G.blue },
  { name: "Jallab", nameAr: "جلاب", description: "Sweet grape and rose water drink with floating pine nuts and raisins. A Lebanese specialty.", category: "Drinks", tags: ["Traditional", "Sweet"], calories: 160, isPopular: false, emoji: "🍇", gradient: G.grape },
  { name: "Tamarind Juice", nameAr: "عصير تمر هندي", description: "Tangy tamarind soaked and sweetened with sugar, strained and served chilled. Deeply refreshing.", category: "Drinks", tags: ["Traditional", "Cheap"], calories: 120, isPopular: false, emoji: "🥤", gradient: G.wood },
  { name: "Mint Lemonade", nameAr: "ليموناضة بالنعناع", description: "Blended fresh lemon with spearmint and ice into a vivid green slushie. A Levantine staple.", category: "Drinks", tags: ["Healthy", "Cheap", "Quick"], calories: 110, isPopular: true, emoji: "🍋", gradient: G.mint },
  { name: "Qahwa Saudi", nameAr: "قهوة سعودية", description: "Gulf-style amber coffee steeped with cardamom, cloves and saffron. Served with Medjool dates.", category: "Drinks", tags: ["Traditional", "Quick"], calories: 20, isPopular: false, emoji: "☕", gradient: G.olive },
  { name: "Sahlab", nameAr: "سحلب", description: "Thick warm orchid-flour milk drink topped with coconut, cinnamon and chopped pistachios.", category: "Drinks", tags: ["Traditional", "Sweet"], calories: 220, isPopular: false, emoji: "🫖", gradient: G.pink },
  { name: "Laban Up", nameAr: "لبن أب", description: "Cold buttermilk drink with a hint of salt and dried mint. Light and gut-friendly.", category: "Drinks", tags: ["Healthy", "Cheap", "Quick"], calories: 70, isPopular: false, emoji: "🥛", gradient: G.blue },
  { name: "Rose Lemonade", nameAr: "ليمون بماء الورد", description: "Fresh lemon juice blended with rose water syrup, served over crushed ice. Floral and refreshing.", category: "Drinks", tags: ["Sweet", "Quick"], calories: 130, isPopular: false, emoji: "🌹", gradient: G.pink },
  { name: "Karak Tea", nameAr: "شاي كرك", description: "Gulf-style condensed milk tea with cardamom and saffron, brewed strong and served hot.", category: "Drinks", tags: ["Traditional", "Quick", "Cheap"], calories: 140, isPopular: true, emoji: "🫖", gradient: G.spice },
  { name: "Pomegranate Juice", nameAr: "عصير رمان", description: "Cold-pressed pomegranate juice, deep ruby red, tart and antioxidant-rich. No added sugar.", category: "Drinks", tags: ["Healthy", "Quick"], calories: 100, isPopular: false, emoji: "🍹", gradient: G.darkred },
  { name: "Iced Hibiscus", nameAr: "كركديه مثلج", description: "Chilled hibiscus flower infusion sweetened with a touch of cane sugar. Vibrant and floral.", category: "Drinks", tags: ["Healthy", "Cheap"], calories: 50, isPopular: false, emoji: "🌺", gradient: G.pink },
  { name: "Date Smoothie", nameAr: "سموثي التمر", description: "Blended Medjool dates with banana, milk and cinnamon. Naturally sweet and filling.", category: "Drinks", tags: ["Healthy", "Quick", "Traditional"], calories: 290, isPopular: false, emoji: "🥤", gradient: G.wood },
  { name: "Sobia", nameAr: "سوبيا", description: "Saudi fermented rice and coconut drink sweetened with sugar and flavored with rose water.", category: "Drinks", tags: ["Traditional", "Cheap"], calories: 150, isPopular: false, emoji: "🥛", gradient: G.cream },
];

// Regional/style variant generator
const MAIN_VARIANTS = [
  { ext: ' - Saudi Style',   descAdd: ' Seasoned the Saudi way with black lime, cardamom and rose water essence.',     calAdj: 20,  tags: ['Traditional'] },
  { ext: ' - Lebanese Style', descAdd: ' Made with a Lebanese touch — fresh herbs, sumac, lemon and premium olive oil.', calAdj: -20, tags: ['Traditional'] },
  { ext: ' - Egyptian Style', descAdd: ' The Egyptian way — bold spices, generous portions and a hearty serving of rice.', calAdj: 10,  tags: ['Traditional'] },
  { ext: ' - Gulf Style',     descAdd: ' Gulf-style with dried loomi limes, saffron and a fragrant basmati base.',        calAdj: 30,  tags: ['Traditional'] },
  { ext: ' - Yemeni Style',   descAdd: ' Slow-cooked the Yemeni way with hillbeh fenugreek paste and smoked drippings.',  calAdj: 15,  tags: ['Traditional'] },
];

const DESSERT_VARIANTS = [
  { ext: ' with Ice Cream', descAdd: ' Served warm alongside a scoop of rich vanilla bean ice cream.', calAdj: 140 },
  { ext: ' with Cream',     descAdd: ' Crowned with a generous dollop of whipped ashta (clotted cream).',    calAdj: 90  },
];

const DRINK_VARIANTS = [
  { ext: ' (Iced)',   descAdd: ' Chilled over crushed ice for a cool, refreshing experience.',   calAdj: 10  },
  { ext: ' (Hot)',    descAdd: ' Served steaming hot in a traditional ceramic cup.',              calAdj: 0   },
];

const meals = [];
let uid = 1;

BASE_MEALS.forEach(meal => {
  meals.push({ ...meal, id: uid++ });

  if (['Breakfast', 'Main Dishes', 'Grilled', 'Street Food', 'Vegetarian'].includes(meal.category)) {
    MAIN_VARIANTS.forEach(v => {
      meals.push({
        ...meal,
        id: uid++,
        name: meal.name + v.ext,
        description: meal.description + v.descAdd,
        calories: Math.max(80, meal.calories + v.calAdj),
        tags: [...new Set([...meal.tags, ...v.tags])],
        isPopular: false,
      });
    });
  } else if (meal.category === 'Desserts') {
    DESSERT_VARIANTS.forEach(v => {
      meals.push({
        ...meal,
        id: uid++,
        name: meal.name + v.ext,
        description: meal.description + v.descAdd,
        calories: meal.calories + v.calAdj,
        isPopular: false,
      });
    });
  } else if (meal.category === 'Drinks') {
    DRINK_VARIANTS.forEach(v => {
      meals.push({
        ...meal,
        id: uid++,
        name: meal.name + v.ext,
        description: meal.description + v.descAdd,
        calories: Math.max(5, meal.calories + v.calAdj),
        isPopular: false,
      });
    });
  }
});

export { meals };

export const categories = [
  { name: 'All',          nameAr: 'الكل',          emoji: '🍽️' },
  { name: 'Breakfast',    nameAr: 'الإفطار',        emoji: '🌅' },
  { name: 'Main Dishes',  nameAr: 'أطباق رئيسية',   emoji: '🍛' },
  { name: 'Grilled',      nameAr: 'مشاوي',          emoji: '🔥' },
  { name: 'Street Food',  nameAr: 'أكل الشارع',     emoji: '🛵' },
  { name: 'Vegetarian',   nameAr: 'نباتي',          emoji: '🥗' },
  { name: 'Desserts',     nameAr: 'حلويات',         emoji: '🍮' },
  { name: 'Drinks',       nameAr: 'مشروبات',        emoji: '☕' },
];

export const quickFilters = ['Quick', 'Healthy', 'Cheap', 'Traditional', 'Vegan', 'High Protein', 'Low Cal'];
