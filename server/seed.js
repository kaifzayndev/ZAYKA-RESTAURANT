require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const MenuItem = require('./models/MenuItem');
const Table = require('./models/Table');

const seedData = async () => {
  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }

  await Promise.all([
    MenuItem.deleteMany({}),
    Table.deleteMany({})
  ]);

  await MenuItem.insertMany([
    {
      name: 'Lucknowi Galouti & Za’atar Naan',
      subtitle: 'کبابِ گلوٹی · خبز بالزعتر',
      category: 'Mezze & Kebabs',
      description: 'Melt-in-the-mouth smoked lamb galouti patties infused with rose petals and 32 spices, served on blistered za’atar naan with mint labneh.',
      price: 650,
      dietary: ['Halal'],
      featured: true,
      imageUrl: 'images/kebabs.jpg'
    },
    {
      name: 'Smoked Haleem & Walnut Muhammara',
      subtitle: 'حلیمِ شاہی · محمرة',
      category: 'Mezze & Kebabs',
      description: 'Slow-pounded wheat and spiced lamb haleem topped with crisp caramelized shallots, paired with roasted red pepper and pomegranate muhammara.',
      price: 580,
      dietary: ['Halal'],
      imageUrl: 'images/haleem.jpg'
    },
    {
      name: 'Crispy Falafel & Spiced Chana Chaat',
      subtitle: 'فلافل مقرمش · چنا چاٹ',
      category: 'Mezze & Kebabs',
      description: 'Herb-packed Levantine falafel over tamarind-date glazed chickpeas, pomegranate jewels, and tahini drizzle.',
      price: 420,
      dietary: ['Vegan', 'Halal'],
      imageUrl: 'images/falafel.jpg'
    },
    {
      name: 'Shahi Awadhi Dum Biryani',
      subtitle: 'شاہی بریانی · أرز بالزعفران',
      category: 'Dum Biryani & Mains',
      description: 'Aged basmati rice sealed in clay handi with saffron milk, tender marinated lamb, kewra essence, and roasted cashews; served with burhani raita.',
      price: 950,
      dietary: ['Halal', 'Gluten-Free'],
      featured: true,
      imageUrl: 'images/biryani.jpg'
    },
    {
      name: 'Nizami Lamb Shank Tagine',
      subtitle: 'طاجن لحم · نہاری مغلیہ',
      category: 'Tandoor & Tagine',
      description: 'Braised lamb shank slow-cooked in clay tagine with dried apricots, ras el hanout, black cardamom, and toasted almonds.',
      price: 1250,
      dietary: ['Halal', 'Gluten-Free'],
      featured: true,
      imageUrl: 'images/tagine.jpg'
    },
    {
      name: 'Murgh Malai Tikka & Toum',
      subtitle: 'مرغ ملائی تکہ · ثومية',
      category: 'Tandoor & Tagine',
      description: 'Charcoal-grilled chicken supremes marinated in saffron cream and green cardamom, served with whipped Levantine garlic toum.',
      price: 780,
      dietary: ['Halal', 'Gluten-Free'],
      imageUrl: 'images/malai-tikka.jpg'
    },
    {
      name: 'Saffron & Sumac Roasted Sea Bass',
      subtitle: 'سمك مشوي بالسماق',
      category: 'Dum Biryani & Mains',
      description: 'Whole roasted sea bass crusted with tangy sumac, crushed coriander, and preserved lemon over saffron-scented rice.',
      price: 1150,
      dietary: ['Halal', 'Gluten-Free'],
      imageUrl: 'images/sea-bass.jpg'
    },
    {
      name: 'Shahi Tukda & Pistachio Baklava',
      subtitle: 'شاہی ٹکڑا · بقلاوة بالفستق',
      category: 'Shahi Desserts',
      description: 'Crisp ghee-toasted brioche soaked in saffron-cardamom rabri, layered with flaky Antep pistachio baklava and edible silver leaf.',
      price: 480,
      dietary: ['Vegetarian', 'Halal'],
      featured: true,
      imageUrl: 'images/desserts.jpg'
    },
    {
      name: 'Rosewater & Saffron Kunafa',
      subtitle: 'كنافة بالزعفران وماء الورد',
      category: 'Shahi Desserts',
      description: 'Warm spun kataifi pastry filled with sweet clotted cream, drizzled with Damascus rosewater syrup and crushed pistachios.',
      price: 450,
      dietary: ['Vegetarian', 'Halal'],
      imageUrl: 'images/kunafa.jpg'
    },
    {
      name: 'Kashmiri Saffron & Almond Kahwa',
      subtitle: 'قہوہ کشمیری · شاي بالزعفران',
      category: 'Kahwa & Sharbat',
      description: 'Traditional green tea brewed in brass samovar with Pampore saffron strands, cinnamon bark, cardamom, and slivered almonds.',
      price: 280,
      dietary: ['Vegan', 'Zero-Proof', 'Halal'],
      imageUrl: 'images/kahwa.jpg'
    },
    {
      name: 'Medjool Date & Rose Sharbat',
      subtitle: 'شربتِ گلاب و کھجور',
      category: 'Kahwa & Sharbat',
      description: 'Chilled infusion of Medjool dates, rosewater, sabja basil seeds, and sparkling lime.',
      price: 320,
      dietary: ['Vegan', 'Zero-Proof', 'Halal'],
      imageUrl: 'images/sharbat.jpg'
    }
  ]);

  await Table.insertMany([
    { number: 'D-01', zone: 'Diwan Courtyard', capacity: 2, status: 'available' },
    { number: 'D-02', zone: 'Diwan Courtyard', capacity: 4, status: 'available' },
    { number: 'D-03', zone: 'Diwan Courtyard', capacity: 6, status: 'available' },
    { number: 'M-01', zone: 'Majlis Lounge', capacity: 4, status: 'available' },
    { number: 'M-02', zone: 'Majlis Lounge', capacity: 8, status: 'available' },
    { number: 'T-01', zone: 'Shahi Terrace', capacity: 2, status: 'available' },
    { number: 'T-02', zone: 'Shahi Terrace', capacity: 4, status: 'available' },
    { number: 'P-01', zone: 'Dastarkhwan Private', capacity: 10, status: 'available' }
  ]);

  console.log('🌱 Seeded Zafran & Noor menu & tables successfully!');
  await mongoose.disconnect();
  process.exit(0);
};

seedData().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
