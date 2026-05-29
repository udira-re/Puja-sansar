/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Priest, BlogPost, CalendarEvent } from './types';

export const CATEGORIES = [
  { id: 'all', label: 'All Items', labelNp: 'सबै सामान' },
  { id: 'packages', label: 'Puja Packages', labelNp: 'पूजा प्याकेजहरू' },
  { id: 'utensils', label: 'Utensils', labelNp: 'पूजा भाँडाहरू' },
  { id: 'deities-decor', label: 'Deities & Decor', labelNp: 'मूर्ति र सजावट' },
  { id: 'offerings', label: 'Offerings', labelNp: 'प्रसाद र चढाइ' },
  { id: 'aromatic', label: 'Aromatics', labelNp: 'सुगन्धित वस्तु' },
  { id: 'cosmetic', label: 'Cosmetics & Roli', labelNp: 'शृंगार र रोली' },
  { id: 'accessories', label: 'Accessories', labelNp: 'पूजा सहायक' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'pkg-satyanarayan',
    name: 'Complete Satyanarayan Puja Kit',
    nameNp: 'नारायण पूजा सामग्री सेट',
    category: 'packages',
    description: 'All-inclusive premium kit containing authentic items recommended by scriptures for conducting Satyanarayan Vrata Katha at home, office or temple.',
    descriptionNp: 'घर, कार्यालय वा मन्दिरमा सत्यनारायण कथा र पूजा सम्पन्न गर्नका लागि शास्त्रसम्मत आवश्यक सम्पूर्ण सामग्रीहरूको प्रिमियम सेट।',
    price: 3200,
    rating: 4.9,
    image: 'https://www.pandits2u.com/wp-content/uploads/2016/06/IMG_20211030_133339-scaled.jpg',
    isPackage: true,
    includedItems: [
      'Wooden Peetha (Puja Chowki Cloth)',
      'Copper Kalash with Coconut',
      'Panchapatra & Achamani Set',
      'Janai (Sacred Thread)',
      'Akshata Rice (Saffron colored)',
      'Supari (Betel Nuts)',
      'Haldi, Kumkum & Sindoor pack',
      'Incense Sticks & Camphor Box',
      'Cotton Batti & Safety Matches',
      'Panchamrit Ingredients Set',
      'Satyanarayan Vrata Katha Book'
    ],
    includedItemsNp: [
      'काठको पिंध (पूजा चौकी रातो कपडा)',
      'तामाको कलश र नरिवल',
      'पञ्चपात्र र आचमनी सेट',
      'जनै (पवित्र धागो)',
      'केसर रङ्गको अक्षता',
      'सुपारी (१० वटा)',
      'बेसार, कुमकुम र सिन्दूर प्याकेट',
      'धूप र कपुर',
      'रुई बत्ती र सलाई',
      'पञ्चामृत सामग्री सेट',
      'सत्यनारायण व्रत कथा पुस्तक'
    ],
    usageInstructions: 'Cleanse the puja chamber, place the red cloth on the chauki. Arrange the Kalash at the center, place the coconut on top. Follow the step-by-step guidelines inside the Satyanarayan book.',
    usageInstructionsNp: 'पूजा कोठा सफा गर्नुहोस्, चौकीमा रातो कपडा ओछ्याउनुहोस्। बीचमा कलश स्थापना गरी माथि नरिवल राख्नुहोस्। पुस्तकमा दिइएको चरणबद्ध निर्देशन पालना गर्नुहोस्।',
    pujaSuited: ['Satyanarayan Puja', 'Griha Pravesh', 'Full Moon rituals'],
    pujaSuitedNp: ['सत्यनारायण पूजा', 'गृह प्रवेश', 'पुर्णिमा व्रत']
  },
  {
    id: 'pkg-lakshmi',
    name: 'Deepawali Lakshmi Puja Package',
    nameNp: 'लक्ष्मी पूजा सामग्री प्याकेज',
    category: 'packages',
    description: 'Bring abundance and divine prosperity home. Specially curated items for Laxmi and Ganesh worship during Tihar, Deepawali or business openings.',
    descriptionNp: 'घरमा सुख, शान्ति र समृद्धि भित्र्याउनुहोस्। तिहार, दीपावली वा नयाँ व्यवसाय सुरु गर्दा लक्ष्मी-गणेश उपासनाका लागि विशेष रूपमा तयार पारिएको पूजा सेट।',
    price: 2500,
    rating: 4.8,
    image:  'https://fulltimeexplorer.com/wp-content/uploads/2020/12/Laxmi-Puja-in-Nepal-Ceremony-3.jpg',
    isPackage: true,
    includedItems: [
      'Lakshmi & Ganesh Clay/Metal Idols',
      'Traditional Brass Diya (Pair)',
      'Auspicious Marigold Toran',
      'Red Velvet Mandir Aasan',
      'Ghee Diya Pack (30 pcs)',
      'Kheel & Batasha (Sweet Offereings)',
      'Dhan (Paddy) & Kamalgatta',
      'Perfumed Dhoop & Chandan Powder',
      'Kumkum & Akshata'
    ],
    includedItemsNp: [
      'लक्ष्मी र गणेशको माटो वा धातुको मूर्ति',
      'परम्परागत पित्तलको दियो (जोर)',
      'शुभ सयपत्री फूलको तोरण',
      'रातो मखमली आसन',
      'घ्यूको दियो प्याक (३० वटा)',
      'खील र बत्तासा (प्रसाद)',
      'धान र कमलको दाना',
      'सुगन्धित धूप र चन्दन धुलो',
      'कुमकुम र अक्षता'
    ],
    usageInstructions: 'Place Lakshmi-Ganesh on the red velvet cloth. Light the brass diyas on either side. Sprinkle akshata and offer the kheel-batasha sweets while chanting Lakshmi Stotra.',
    usageInstructionsNp: 'लक्ष्मी र गणेशलाई रातो आसनमा राख्नुहोस्। दुवैतर्फ पित्तलको दियो बाल्नुहोस्। अक्षता छर्कनुहोस् र लक्ष्मी स्तोत्र पाठ गर्दै खील-बत्तासा चढाउनुहोस्।',
    pujaSuited: ['Lakshmi Puja', 'Tihar Festivities', 'Dhanteras', 'Business Puja'],
    pujaSuitedNp: ['लक्ष्मी पूजा', 'तिहार', 'धनतेरस', 'व्यापारिक पूजा']
  },
  {
    id: 'pkg-griha',
    name: 'Griha Pravesh (Housewarming) Puja Set',
    nameNp: 'गृह प्रवेश पूजा सामग्री सेट',
    category: 'packages',
    description: 'A complete Vedic set for purifying your brand new home. Clears negative energy and brings peace, good fortune, and positive vibrations.',
    descriptionNp: 'नयाँ घरको शुद्धिकरण र कुल पुज्नका लागि पूर्ण वैदिक सेट। नकारात्मक ऊर्जा हटाई शान्ति, संबृद्धि र सकारात्मक उर्जा प्रदान गर्दछ।',
    price: 4500,
    rating: 5.0,
    image:  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKGfjKBoauFt7UYzSot5XI8ninveUkhmWnoQ&s',
    isPackage: true,
    includedItems: [
      'Large Copper Mangal Kalash',
      'Peepal & Mango Leaves Toran',
      'Gau Mutra & Ganga Jal vials',
      'Hawan Samagri & Hawan Wood (Smidha)',
      'Nine Grains (Navadhanya) Pack',
      'Ashta Dhatu Yantra',
      'Pure Desi Ghee Bottle (250g)',
      'Yellow Mustard Seeds',
      'Janeu, Camphor, and Incense'
    ],
    includedItemsNp: [
      'ठूलो तामाको मङ्गल कलश',
      'पिपल र आँपको पातको तोरण',
      'गौमुत्र र गङ्गाजल सीसी',
      'हवन सामग्री र हवन काठ (समिधा)',
      'नवधान्य प्याक (९ थरी अन्न)',
      'अष्टधातु यन्त्र',
      'शुद्ध गाईको घ्यू (२५० ग्राम)',
      'पहेंलो तोरी',
      'जनै, कपुर र धूप'
    ],
    usageInstructions: 'Purify the doors by mixing Ganga Jal and Gau Mutra. Hang the Mango leaf toran on the main entrance. Handover the Hawan samagri to the priest for the main sacrificial fire.',
    usageInstructionsNp: 'गङ्गाजल र गौमुत्र मिसाएर ढोकाहरू सुद्ध गर्नुहोस्। मुख्य प्रवेशद्वारमा आँपको पातको तोरण झुण्ड्याउनुहोस्। हवन सामग्री र घ्यू पण्डितलाई हस्तान्तरण गर्नुहोस्।',
    pujaSuited: ['Griha Pravesh Puja', 'Vastu Shanti', 'Hawan rituals'],
    pujaSuitedNp: ['गृह प्रवेश पूजा', 'वास्तु शान्ति', 'हवन अनुष्ठान']
  },
  {
    id: 'pkg-rudri',
    name: 'Maha Rudri & Shiva Puja Kit',
    nameNp: 'रुद्री तथा शिव पूजा किट',
    category: 'packages',
    description: 'Purificatory kit featuring all ingredients required to performs Shivling Abhishekam, Rudri Path, and special Monday fast rituals.',
    descriptionNp: 'शिवलिंग अभिषेक, रुद्री पाठ र सोमबारे व्रत सम्पन्न गर्न आवश्यक पर्ने सम्पूर्ण पवित्र सामग्रीहरूको संकलन।',
    price: 3900,
    rating: 4.7,
    image: 'https://i.ytimg.com/vi/6ULMRmh5kZw/maxresdefault.jpg',
    isPackage: true,
    includedItems: [
      'Panchamrit Pots Set',
      'Bael Leaves (Belpatra) Fresh-Pack',
      'Honey & Mishri Pots',
      'Rudraksha Mala (108 beads)',
      'Black Sesame Seeds & Barley (Jou)',
      'Bhasma (Sacred Ash)',
      'Chandan Paste box',
      'Camphor & Ghee Diyas'
    ],
    includedItemsNp: [
      'पञ्चामृत भाँडो सेट',
      'ताजा बेलपत्र प्याकेट',
      'मह र मिस्री भाँडो',
      'रुद्राक्ष माला (१०८ दाना)',
      'कालो तिल र जौ प्याक',
      'भस्म (विभूति)',
      'चन्दन लेप बक्स',
      'कपुर र घ्यूको दियो'
    ],
    usageInstructions: 'Perform Abhishekam on the Shivling using milk, water, honey, and ghee respectively. Offer three-leaf Belpatra by putting chandan on them. Apply bhasma on your forehead while reciting Om Namah Shivaya.',
    usageInstructionsNp: 'दूध, पानी, मह र घ्यू प्रयोग गरी शिवलिंगमा अभिषेक गर्नुहोस्। चन्दन लगाएर तीनपाते बेलपत्र चढाउनुहोस्। निधारमा भस्म लगाउनुहोस्।',
    pujaSuited: ['Rudri Puja', 'Maha Shivratri', 'Monday Fasting', 'Pradosha Vrat'],
    pujaSuitedNp: ['रुद्री पूजा', 'महाशिवरात्रि', 'सोमबारे व्रत', 'प्रदोष व्रत']
  },

  // UTENSILS
  {
    id: 'ut-kalash',
    name: 'Scriptural Copper Kalash',
    nameNp: 'तामाको पूजा कलश',
    category: 'utensils',
    description: 'Pure high-quality handcrafted copper kalash designed for storing holy water. Essential for establishing the deity during any Hindu ritual.',
    descriptionNp: 'पवित्र जल राख्नका लागि डिजाइन गरिएको शुद्ध तामाको कलश। कुनै पनि धार्मिक अनुष्ठानमा कलश स्थापनाका लागि अनिवार्य।',
    price: 750,
    rating: 4.6,
    image: 'https://choicemandu.com/image/cache/catalog/products/rr4-1000x1000.jpg',
    isPackage: false,
    usageInstructions: 'Fill with clean water, add a pinch of turmeric, flowers, and put a sacred coin inside before placing five mango leaves and a coconut on top.',
    usageInstructionsNp: 'सफा पानी भर्नुहोस्, बेसार थोरै हाली फूल र सिक्का राख्नुहोस्। माथि ५ वटा आँपको पात र नरिवल राख्नुहोस्।',
    pujaSuited: ['All Pujas', 'Daily worship', 'Vastu Puja'],
    pujaSuitedNp: ['सबै पूजा', 'नित्य पूजा', 'वास्तु पूजा']
  },
  {
    id: 'ut-thali-set',
    name: 'Premium Brass Puja Thali Set (5-Piece)',
    nameNp: 'पित्तलको पञ्चरत्न पूजा थाली',
    category: 'utensils',
    description: 'Elegant thick brass plate consisting of integrated compartments / mini dishes for holding kumkum, akshata, incenses, diya, and a holy bell.',
    descriptionNp: 'बेसार, अक्षता, धूप, दियो र घण्टी राख्नको लागि छुट्टाछुट्टै कचौराहरू भएको प्रिमियम पित्तलको आकर्षक थाली।',
    price: 1499,
    rating: 4.9,
    image: 'https://static-01.daraz.com.np/p/1af77deb923591c0d7d7ae209305bc12.jpg',
    isPackage: false,
    usageInstructions: 'Arrange the holy bell on left, diya on front-right, offerings in the cups, incense burner at back. Wash with pits/lemon to maintain shine.',
    usageInstructionsNp: 'बायाँतर्फ घण्टी, दायाँतर्फ दियो, कटौरीमा अक्षता र केसरी सजाउनुहोस्। चमकदार राख्न कागती वा पीताम्बरीले सफा गर्नुहोस्।',
    pujaSuited: ['Daily Aarti', 'Dashain/Tihar rituals', 'Weddings'],
    pujaSuitedNp: ['नित्य आरती', 'दशैं-तिहार', 'विवाह']
  },
  {
    id: 'ut-panchapatra',
    name: 'Copper Panchapatra & Achmani Spoon Set',
    nameNp: 'तामाको पञ्चपात्र र आचमनी',
    category: 'utensils',
    description: 'Traditional vessel utilized by priests and devotees for ritual purification (Achamanam) and offering holy Ganga water.',
    descriptionNp: 'पूजा गर्नुअघि शुद्धीकरण (आचमन) गर्न र मन्त्रोच्चारणका साथ जल अर्पण गर्न प्रयोग गरिने तामाको परम्परागत भाँडो र चम्चा।',
    price: 550,
    rating: 4.5,
    image: 'https://nutristar.co.in/cdn/shop/products/copperpanchpatra_grande.jpg?v=1654951043',
    isPackage: false,
    usageInstructions: 'Fill with water, add Tulsi leaves. Sip three drops of water from the spoon before rituals for spiritual cleansing.',
    usageInstructionsNp: 'भाँडोमा सफा जल राखी तुलसीको पात हाल्नुहोस्। मन्त्र पढ्दै तीन पटक आचमन गर्नुहोस्।',
    pujaSuited: ['Sandhyavandanam', 'Satyanarayan Vrata', 'Hawan'],
    pujaSuitedNp: ['सन्ध्यावन्दन', 'सत्यनारायण व्रत', 'हवन']
  },
  {
    id: 'ut-diya-pair',
    name: 'Traditional Carved Brass Diya (Pair)',
    nameNp: 'परम्परागत कुँदिएको पित्तलको दियो',
    category: 'utensils',
    description: 'Beautiful pair of stable heavy base brass diyas. Symbolizes the removal of darkness and ignorance. Perfect for daily or festive lighting.',
    descriptionNp: 'अन्धकार र अज्ञानता हटी दिव्य प्रकाश छर्न दुवैतर्फ बालिने पित्तलको गह्रौं तथा आकर्षक जोर दियो।',
    price: 650,
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/71IMIwBUltL.jpg',
    isPackage: false,
    usageInstructions: 'Insert cotton thread wicks, fill with ghee or sesame oil, and light using a matchstick facing North or East directions.',
    usageInstructionsNp: 'कपासको बत्ती राख्नुहोस्, गाईको घ्यू वा तिलको तेल हाली उत्तर वा पूर्वतर्फ फर्काएर बाल्नुहोस्।',
    pujaSuited: ['Deepawali', 'Aarti', 'Morning/Evening Prayers'],
    pujaSuitedNp: ['दीपावली', 'आरती', 'नित्य सन्ध्या आरधना']
  },

  // DEITIES & DECOR
  {
    id: 'dec-laxmi-ganesh',
    name: 'Laxmi Ganesh Brass Divine Idol Set',
    nameNp: 'लक्ष्मी र गणेश पित्तलको मूर्ति',
    category: 'deities-decor',
    description: 'Exquisitely crafted, heavy brass idols of Lakshmi, Goddess of Wealth, and Lord Ganesh, the Remover of Obstacles. Brings divine protection and luck.',
    descriptionNp: 'धनकी देवी महालक्ष्मी र विघ्नहर्ता भगवान श्री गणेशको कुँदिएको प्रिमियम पित्तलको मूर्ति। यसले घरमा शुम-लाभ र संमृद्धि ल्याउँछ।',
    price: 2999,
    rating: 4.9,
    image: 'https://i.etsystatic.com/27626002/r/il/729819/3551533226/il_570xN.3551533226_62nj.jpg',
    isPackage: false,
    usageInstructions: 'Keep in the northeast direction of the home temple. Never keep fractured idols, offer prayers daily.',
    usageInstructionsNp: 'घरको मन्दिरको ईशान कोणमा स्थापना गर्नुहोस्। दैनिक धूप र दीपद्वारा पूजा अर्चना गर्नुहोस्।',
    pujaSuited: ['Ganesh Puja', 'Lakshmi Puja', 'New Office Start'],
    pujaSuitedNp: ['गणेश पूजा', 'लक्ष्मी पूजा', 'नयाँ कार्यालय सुरुवात']
  },
  {
    id: 'dec-lingam',
    name: 'Narmada Stone Shiva Lingam with Brass Base',
    nameNp: 'नर्मदेश्वर शिवलिंग र पित्तल आसन',
    category: 'deities-decor',
    description: 'Sacred naturally polished stone collected from the holy Narmada River representing Lord Mahadev, supported by a heavy brass snake frame.',
    descriptionNp: 'नर्मदा नदीबाट प्राप्त पवित्र प्राकृतिक नर्मदेश्वर शिवलिंग जसलाई पित्तलको शेषनाग आसनले सुरक्षित अड्याइएको छ।',
    price: 1299,
    rating: 4.7,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFPhStZyuXblg2wCE74vEanJ_Qo7HZi2NZag&s',
    isPackage: false,
    usageInstructions: 'Place in home mandir where the water spout of the base points to the North. Offer fresh milk, water and wood apple leaf daily.',
    usageInstructionsNp: 'घरको मन्दिरमा यसरी राख्नुहोस् कि जल बग्ने भाग उत्तरतर्फ फर्कियोस्। दैनिक पानी वा काँचो दूध चढाउनुहोस्।',
    pujaSuited: ['Shiv Puja', 'Maha Rudrabhishek', 'Pradosh'],
    pujaSuitedNp: ['शिव पूजा', 'महा रुद्राभिषेक', 'प्रदोष']
  },
  {
    id: 'dec-toran',
    name: 'Handwoven Fresh Mango Leaf & Marigold Toran',
    nameNp: 'ताजा आँप र सयपत्री फूलको तोरण',
    category: 'deities-decor',
    description: 'Auspicious garland handcrafted using farm-fresh orange/yellow marigold blooms and shiny green mango leaves to hang on your entry threshold.',
    descriptionNp: 'घरको मुख्य ढोकामा शुभ संकेतका लागि टाँगिने ताजा पहेंलो-सुन्तला सयपत्री फूल र आँपको हरियो पातको माला।',
    price: 350,
    rating: 4.8,
    image: 'https://i.ytimg.com/vi/xtWCN691JOg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCMl0Za8CWZLns8og7inx5abWvyxA',
    isPackage: false,
    usageInstructions: 'Tie securely across the top lintel of the main entrance before guests arrive or ceremonies begin.',
    usageInstructionsNp: 'विशेष समारोह सुरु हुनु अघि वा पाहुना आउनु अघि मुख्य प्रवेशद्वारको माथिल्लो ढोकामा बाँध्नुहोस्।',
    pujaSuited: ['Griha Pravesh', 'Dashain Festive Days', 'Weddings'],
    pujaSuitedNp: ['गृह प्रवेश', 'दशैं तिहार', 'विवाह समारोह']
  },

  // OFFERINGS
  {
    id: 'off-akshata',
    name: 'Chandan & Saffron Perfumed Akshata Rice',
    nameNp: 'वैदिक चन्दन-केसर मिश्रित अक्षता',
    category: 'offerings',
    description: 'Non-broken finest Basmati grains, gently mixed with organic turmeric, sandalwood extract, and pure saffron water representing complete devotion.',
    descriptionNp: 'भगवनलाई चढाउन पवित्र बेसार, रक्तचन्दन र केसर पानीद्वारा रङ्ग्याइएको सिंगो चामलको सुगन्धित अक्षता।',
    price: 90,
    rating: 4.6,
    image: 'https://thumbs.dreamstime.com/b/op-view-puja-thali-hindu-religious-rituals-flowers-diya-prasad-kumkum-brass-plate-thali-hindu-auspicious-op-299286307.jpg',
    isPackage: false,
    usageInstructions: 'Sprinkle gently upon the heads of deity idols or apply on the forehead along with Kumkum during Tika/ordination.',
    usageInstructionsNp: 'पूजा गर्दा भगवानको शिरमा चढाउनुहोस् वा निधारमा टिका लगाउँदा प्रयोग गर्नुहोस्।',
    pujaSuited: ['Tika Rituals', 'Consecrations', 'All Havan ceremonies'],
    pujaSuitedNp: ['टिका लगाउने', 'भगवानलाई अर्पण', 'हवन']
  },
  {
    id: 'off-kumkum',
    name: 'Double-Refined Asthagandha Kumkum Powder',
    nameNp: 'पवित्र अष्टगन्ध कुमकुम रोली',
    category: 'offerings',
    description: 'Derived naturally from dried turmeric rhizomes, processed with lime and pure herbs to create an astronomical deep red hue safe for skin application.',
    descriptionNp: 'शुद्ध बेसार र जडीबुटीबाट तयार पारिएको चम्किलो गाढा रातो कुमकुम (केशरी), जुन छालाको लागि पूर्ण रूपमा सुरक्षित छ।',
    price: 75,
    rating: 4.7,
    image: 'https://m.media-amazon.com/images/I/81UJlimfASL._AC_UF894,1000_QL80_DpWeblab_.jpg',
    isPackage: false,
    usageInstructions: 'Mix a pinch of kumkum with water or drops of ghee to invoke a paste, apply on Third-Eye center of forehead.',
    usageInstructionsNp: 'थोरै कुमकुममा पानी वा घ्यूको थोपा मिसाई पेस्ट बनाउनुहोस् र निधारको बीच भागमा लगाउनुहोस्।',
    pujaSuited: ['Daily worship', 'Navaratri puja', 'Teej festival'],
    pujaSuitedNp: ['नित्य पूजा', 'नवरात्री पूजा', 'तीज व्रत']
  },
  {
    id: 'off-supari',
    name: 'Aerosol Clean Betel Nuts (Supari Pack of 10)',
    nameNp: 'धोएर सुकाइएको सिंगो पूजा सुपारी (१० वटा)',
    category: 'offerings',
    description: 'Carefully sorted and cleaned high-grade whole betel nuts used as sacred symbols of deities, especially Lord Ganesha or planet spirits.',
    descriptionNp: 'विशेष गरी भगवान गणेश वा नवग्रहको संकल्पका रूपमा प्रयोग गरिने, सफा र सिंगो सुपारीहरूको प्याक।',
    price: 110,
    rating: 4.8,
    image:     'https://cdn.sybazzar.com/public/840-840/files/F56AF6E53BBF93C-hhh.jpg',
    isPackage: false,
    usageInstructions: 'Offer as Tambula (supari + pan leaf) or wrapped with janeu thread to serve as representation of Ganesh during Kalash installation.',
    usageInstructionsNp: 'पानको पातमा सुपारी राखी ताम्बुल अर्पण गर्नुहोस् वा जनै बेरेर गणेशको रूपमा स्थापना गर्नुहोस्।',
    pujaSuited: ['Ganesh Sthapana', 'Navagraha Puja', 'Sankalpa'],
    pujaSuitedNp: ['गणेश स्थापना', 'नवग्रह पूजा', 'संकल्प']
  },

  // AROMATICS
  {
    id: 'aro-agarbatti',
    name: 'Sandalwood (Chandan) Pure Agarbatti (150g)',
    nameNp: 'चन्दन सुगन्धित धूप बत्ती',
    category: 'aromatic',
    description: 'Hand-rolled, high-quality charcoal-free incense sticks soaked in pure sandalwood essential oil. Elevates mood and creates divine calming environment.',
    descriptionNp: 'प्रदुषणरहित र हानिकारक रसायन मुक्त, शुद्ध चन्दनको सुगन्ध भएको परम्परागत धूप बत्ती। कोठामा शान्त र पवित्र वातावरण बनाउँछ।',
    price: 150,
    rating: 4.6,
    image: 'https://giri.in/cdn/shop/files/42500104_Fresh_Sandal_50_Sticks_5_1024x1024.webp?v=1747906173',
    isPackage: false,
    usageInstructions: 'Light the tip, let it flame for 5 seconds, blow out gently and place in safe non-flammable incense holder.',
    usageInstructionsNp: 'धूपको टुप्पोमा आगो लगाउनुहोस्, ५ सेकेन्डपछि बिस्तारै निभाउनुहोस् र धूपदानमा सुरक्षित राख्नुहोस्।',
    pujaSuited: ['Meditation', 'Daily Temple ritual', 'Purification'],
    pujaSuitedNp: ['ध्यान र योग', 'नित्य मन्दिर पूजा', 'शुद्धिकरण']
  },
  {
    id: 'aro-camphor',
    name: 'Pure Bhimseni Camphor Tablets (Kapur)',
    nameNp: 'शुद्ध भीमसेनी कपुर',
    category: 'aromatic',
    description: '100% organic and volatile Bhimseni Kapur tabs that burn completely without leaving black soot, emitting a powerful refreshing scent.',
    descriptionNp: '१००% जैविक र धुलोरहित भीमसेनी कपुर, जुन पूर्ण रूपमा बलदछ र कुनै कालो अवशेष छोड्दैन। यसले कीटाणु नास गर्दछ।',
    price: 110,
    rating: 4.9,
    image:  'https://m.media-amazon.com/images/I/61LBUwLuYRL._AC_UF894,1000_QL80_.jpg',
    isPackage: false,
    usageInstructions: 'Place in an aarti spoon, ignite. Rotate clockwise in front of the deity to symbolize dissipation of ego.',
    usageInstructionsNp: 'आरती थाल/चम्चामा राखी बाल्नुहोस्। मन्त्रोच्चारणका साथ भगवानको अगाडि घुमाउनुहोस्।',
    pujaSuited: ['Aarti conclusion', 'Havan fire primer', 'Evil-eye removal'],
    pujaSuitedNp: ['आरतीको अन्त्य', 'हवन प्रज्वलन', 'नजर नजर दोष निवारण']
  },
  {
    id: 'aro-ghee-diya',
    name: 'Ready-to-use Cow Ghee Diyas (Pack of 30)',
    nameNp: 'गाईको घ्यू हालेको पूजा बत्ती (३० वटा)',
    category: 'aromatic',
    description: 'Solidified pure cow ghee poured directly around cotton wicks inside small cups. Save time on daily custom ghee preparation.',
    descriptionNp: 'दैनिक कपासको बत्ती बाल्ने झन्झटबाट मुक्ति। शुद्ध गाईको घ्यू प्रयोग गरी ठोस बनाइएको तयारी दियो बत्ती।',
    price: 250,
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/61Y5Oj55ZCL._AC_UF894,1000_QL80_.jpg',
    isPackage: false,
    usageInstructions: 'Place one solid cup directly into any clay or metal diya container. Ignite, burns continuously for 25-30 minutes.',
    usageInstructionsNp: 'एउटा कचौरालाई सीधा माटो वा धातुको दियोमा राख्नुहोस्। करिब २५-३० मिनेटसम्म लगातार बल्दछ।',
    pujaSuited: ['Daily Morning Prayers', 'Navadevi puja', 'Sandhya Deep'],
    pujaSuitedNp: ['बिहानी नित्य आरती', 'नवदुर्गा पूजा', 'साँझको बत्ती']
  },

  // COSMETICS
  {
    id: 'cos-haldi',
    name: 'Organic Kasturi Turmeric / Haldi',
    nameNp: 'पवित्र कस्तूरी पूजा बेसार प्याकेट',
    category: 'cosmetic',
    description: 'Pure, yellow fragrant mountain turmeric ground and double-filtered. Highly holy and carries vast pharmacological attributes.',
    descriptionNp: 'पवित्र पूजा र अभिषेकका लागि प्रशोधित कस्तुरी पहेंलो बेसार। यो आयुर्वेदिक औषधीय गुणहरूले भरिपूर्ण छ।',
    price: 90,
    rating: 4.5,
    image:'https://i.etsystatic.com/36883096/r/il/8ecf09/5755514608/il_570xN.5755514608_4ir1.jpg',
    isPackage: false,
    usageInstructions: 'Mix with rice powder/vermillion or water to create puja paste, smear on deity legs or apply during thread-bearing (Bratabandha) ceremony.',
    usageInstructionsNp: 'धार्मिक चन्दन पेस्ट बनाउन मिसाउनुहोस्, वा व्रतबन्ध/विवाह समारोहमा प्रयोग गर्नुहोस्।',
    pujaSuited: ['Bratabandha', 'Marriage Puja', 'Laxmi Puja'],
    pujaSuitedNp: ['व्रतबन्ध अनुष्ठान', 'विवाह', 'लक्ष्मी पूजा']
  },
  {
    id: 'cos-alta',
    name: 'Traditional Saffron-Red Alta liquid (Safe-Ink)',
    nameNp: 'सौभाग्यवर्धक रातो अल्ता',
    category: 'cosmetic',
    description: 'Auspicious red dye applied on hands and feet of women during grand fasts and festivals like Teej, Dashain, and wedding days, symbolizing marital joy.',
    descriptionNp: 'तीज, दशैं, विवाह र उत्सवहरूमा महिलाको हात र खुट्टामा कलात्मक रूपमा लगाइने रातो शुभ शृङ्गार।',
    price: 110,
    rating: 4.7,
    image: 'https://static-01.daraz.com.np/p/4402696b4a275ec4e4a65c74c2642f99.png',
    isPackage: false,
    usageInstructions: 'Using cotton pad, apply a circle in the center of palms and broad red line around the borders of feet sole.',
    usageInstructionsNp: 'कपासको टुक्राको सहायताले हत्केलाको बीच भागमा र पाइतालाको किनारामा आकर्षक रेखा कोर्नुहोस्।',
    pujaSuited: ['Teej Festival', 'Vivah Sanskar', 'Dashain Tika-Aashirwad'],
    pujaSuitedNp: ['तीज व्रत', 'विवाह संस्कार', 'दशैं तथा तिहार टीका']
  },

  // ACCESSORIES
  {
    id: 'acc-janai',
    name: 'Double-Spun Holy Janai Thread (Pack of 5)',
    nameNp: 'नेपाली दोहोरो काँचो धागो जनै (५ थान)',
    category: 'accessories',
    description: 'Meticulously spun pure white cotton thick cords knotted individually by expert Brahmins according to Vedic systems for Upanayana rituals.',
    descriptionNp: 'वैदिक मन्त्रोच्चारणका साथ तयार पारिएको ब्राम्हण धागो जनै। व्रतबन्ध संस्कार पछि अनिवार्य धारण गरिने पवित्र उपवीत।',
    price: 100,
    rating: 4.8,
    image: 'https://m.media-amazon.com/images/I/71gjDVVu2vL._AC_UF894,1000_QL80_.jpg',
    isPackage: false,
    usageInstructions: 'Worn diagonally over the left shoulder and under the right arm. Replace during Rishi Panchami or Janai Purnima rituals.',
    usageInstructionsNp: 'बायाँ काँधबाट छड्के पारी दायाँ कोखा तल पर्ने गरी धारण गर्नुहोस्। जनै पूर्णिमका दिन फेर्नुहोस्।',
    pujaSuited: ['Janai Purnima', 'Upanayan Ceremony', 'Daily protection'],
    pujaSuitedNp: ['जनै पूर्णिमा', 'उपनयन संस्कार', 'नित्य सुरक्षा']
  },
  {
    id: 'acc-rudraksha',
    name: 'Natural 5-Mukhi Rudraksha Japa Mala (108+1)',
    nameNp: 'पञ्चमुखी रुद्राक्ष जप माला (१०८ दाना)',
    category: 'accessories',
    description: 'Authentic five-faceted holy Rudraksha seeds handpicked from elite Himalayan ranges of Nepal, woven strongly with red cotton tassels for meditation.',
    descriptionNp: 'ध्यान तथा मन्त्र जपका लागि नेपालको उच्च पहाडी भेगबाट संकलन गरिएको शुभ पञ्चमुखी रुद्राक्ष माला।',
    price: 450,
    rating: 4.9,
    image: 'https://m.media-amazon.com/images/I/81X3-ejvMGL.jpg',
    isPackage: false,
    usageInstructions: 'Use for chanting Shiva, Gayatri, or Guru mantras. Hold on middle finger, slide beads with thumb. Never touch index finger during japa.',
    usageInstructionsNp: 'शिव वा गायत्री मन्त्र जप गर्न प्रयोग गर्नुहोस्। चोर औंलाको स्पर्श बिना माझी औंला र माझीको मद्दतले दाना घुमाउनुहोस्।',
    pujaSuited: ['Mantra Chanting', 'Daily Meditation', 'Maha Shivratri'],
    pujaSuitedNp: ['मन्त्र जप', 'नित्य ध्यान', 'महाशिवरात्रि']
  },
  {
    id: 'acc-wicks',
    name: 'Fine Cotton Wicks (Rui Batti - 100 pcs)',
    nameNp: 'हाते टोपे कपासको बत्ती (१०० थान)',
    category: 'accessories',
    description: 'Softest chemical-free cotton rolled by local women into stable pointy wicks perfect for oil and ghee deepaks.',
    descriptionNp: 'रासायनिक प्रकृया बिना हातले बुनेको गुणस्तरीय कपासको बत्ती, जुन तेल वा घ्यू हालेर सजिलै बाल्न सकिन्छ।',
    price: 60,
    rating: 4.6,
    image:     'https://static-01.daraz.com.np/p/64cbe2afde7ff91874d3354b5349c14a.jpg',
    isPackage: false,
    usageInstructions: 'Soak the bottom fully in ghee or sesame oil inside the diya, light only the stiff dynamic top tip.',
    usageInstructionsNp: 'दियोमा घ्यू वा तेलमा तलको भाग पूरै डुबाउनुहोस् र टुप्पो उज्यालो बनाउनुहोस्।',
    pujaSuited: ['All Pujas', 'Aarti', 'Sandhya Diya'],
    pujaSuitedNp: ['सबै पूजा', 'आरती', 'संध्या दीप']
  }
];

export const PRIESTS: Priest[] = [
  {
    id: 'pr-ram',
    name: 'Pandit Ram Prasad Sharma',
    location: 'Kathmandu (New Baneshwor)',
    locationNp: 'काठमाडौँ (नयाँ बानेश्वर)',
    rating: 4.9,
    experience: 22,
    pricePerDay: 5000,
    languages: ['Nepali', 'Sanskrit', 'Hindi'],
    specialties: ['Satyanarayan Puja', 'Griha Pravesh', 'Vastu Shanti Puja', 'Shraddha Rituals'],
    specialtiesNp: ['सत्यनारायण पूजा', 'गृह प्रवेश', 'वास्तु शान्ति पूजा', 'श्राद्ध कार्य'],
    availableDates: ['2026-05-28', '2026-05-29', '2026-05-31', '2026-06-01', '2026-06-03'],
    image:     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScWthHa2O0keTaBtZxc7OL-IjZOZtwK7XhGg&s',
    bio: 'Priyacharya Pandit Ram Prasad studied at Gurukul Veda Vidyashram in Devghat. He has conducted over 1,500 sacred ceremonies over 2 decades. Highly articulate with deep Sanskrit pronunciation.',
    bioNp: 'पण्डित रामप्रसाद देवघाटको गुरुकुल वेद विद्याश्रमबाट दीक्षित हुनुहुन्छ। २ दशकमा १५०० भन्दा बढी यज्ञ र पूजा यज्ञ गर्नुभएको छ। स्पष्ट उच्चारण र सरल व्याख्याका साथ पूजा गराउनुहुन्छ।'
  },
  {
    id: 'pr-hari',
    name: 'Pandit Hari Prasad Acharya',
    location: 'Lalitpur (Jhamsikhel)',
    locationNp: 'ललितपुर (झम्सीखेल)',
    rating: 4.8,
    experience: 15,
    pricePerDay: 4500,
    languages: ['Nepali', 'Sanskrit', 'English'],
    specialties: ['Lakshmi Puja', 'Ganesh Puja', 'Navagraha Shanti', 'Baby Naming (Nwaran)'],
    specialtiesNp: ['लक्ष्मी पूजा', 'गणेश पूजा', 'नवग्रह शान्ति', 'न्वारन पूजा'],
    availableDates: ['2026-05-28', '2026-05-30', '2026-05-31', '2026-06-02', '2026-06-04'],
    image:    'https://astrobigyan.com/media/services/chetan_bhattarai_BbeM23A.jpg.400x400_q85_crop_upscale.jpg',
    bio: 'Pandit Hari is specialized in Vedic Astrology & ritual methodologies. Fluent in English, making him standard for modern multi-ethnic households and expats.',
    bioNp: 'पण्डित हरि वैदिक ज्योतिष र कर्मकाण्ड दुवैमा पोख्त हुनुहुन्छ। अंग्रेजी भाषामा पनि पोख्त हुनुभएकाले आधुनिक परिवार र विदेशी बस्ने घरमा पूजा गराउन सहज छ।'
  },
  {
    id: 'pr-bishnu',
    name: 'Pandit Bishnu Sharma Acharya',
    location: 'Bhaktapur (Suryabinayak)',
    locationNp: 'भक्तपुर (सूर्यविनायक)',
    rating: 4.95,
    experience: 25,
    pricePerDay: 6000,
    languages: ['Nepali', 'Sanskrit', 'Hindi', 'Newari'],
    specialties: ['Maha Rudri Path', 'Navagraha Puja', 'Griha Pravesh', 'Laghu Rudri Hawan'],
    specialtiesNp: ['महा रुद्री पाठ', 'नवग्रह पूजा', 'गृह प्रवेश', 'लघु रुद्री हवन'],
    availableDates: ['2026-05-29', '2026-05-30', '2026-06-01', '2026-06-05'],
    image:  'https://content.jdmagicbox.com/v2/comp/kolkata/w7/033pxx33.xx33.210719095658.p4w7/catalogue/pandit-akhilesh-radhe-krishna-shastri-new-town-action-area-1-kolkata-pandits-pmskj06s1g-250.jpg',
    bio: 'A distinguished Sanskrit Acharya who commands phenomenal scriptural authority. Ideal for big family functions, Shanti path, and complex yagnas.',
    bioNp: 'एक प्रतिष्ठित संस्कृत आचार्य जसको धर्मशास्त्रमा गहिरो ज्ञान छ। ठूला पारिवारिक कार्यक्रम, ग्रह शान्ति यज्ञ र जटिल महायज्ञ गराउन उत्कृष्ट।'
  },
  {
    id: 'pr-krishna',
    name: 'Pandit Krishna Joshi',
    location: 'Pokhara (Lakeside)',
    locationNp: 'पोखरा (लेकसाइड)',
    rating: 4.75,
    experience: 18,
    pricePerDay: 5500,
    languages: ['Nepali', 'Sanskrit', 'Hindi', 'English'],
    specialties: ['Wedding Puja', 'Bratabandha Puja', 'Satyanarayan Puja'],
    specialtiesNp: ['विवाह संस्कार', 'व्रतबन्ध पूजा', 'सत्यनारायण पूजा'],
    availableDates: ['2026-05-28', '2026-05-29', '2026-05-30', '2026-06-01', '2026-06-02', '2026-06-06'],
    image:     'https://c8.alamy.com/comp/2BW7TA6/kathmandunepal-august-142019-hindu-priest-waiting-people-to-tie-sacred-thread-during-janai-purnima-rakshya-bandhan-festival-in-pashupatinath-temp-2BW7TA6.jpg',
    bio: 'Highly requested and amicable, Pandit Krishna specializes in multi-day wedding sequences and sacred thread bearing ceremonies.',
    bioNp: 'नरम स्वभाव र मिजासिलो व्यवहार भएका पण्डित कृष्ण विवाह संस्कार र व्रतबन्ध समारोह चलाउन पोखरा क्षेत्रमा असाध्यै लोकप्रिय हुनुहुन्छ।'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-satyanarayan-guide',
    title: 'How to Perform Satyanarayan Puja at Home',
    titleNp: 'घरमै सत्यनारायण पूजा कसरी गर्ने: भिडियो र गाइड',
    category: 'how-tos',
    categoryNp: 'यसरी गर्नुहोस्',
    excerpt: 'Step-by-step master guide detailing setups, altar decorations, and Sankalpa vows for performing flawless Satyanarayan Puja.',
    excerptNp: 'सत्यनारायण पूजा र कथा घरमा वा कार्यालयमा आफैं कसरी तयारी सुरु गर्ने र पवित्र संकल्प गर्ने भन्नेबारे पूर्ण जानकारी।',
    content: 'The Satyanarayan Puja is a magnificent Vedic ritual dedicated to Lord Vishnu. Performing it brings auspiciousness and clears household struggles.\n\n### 1. Auspicious Day Selection\nPurnima (Full Moon day) or any Ekadashi is highly suitable for this Puja. Choose an auspicious hour after consultation with PujaSansar Pandits.\n\n### 2. Basic Ingredients\nYou will need the complete Satyanarayan Puja kit, fresh mango leaves, fruits, milk, yoghurt, honey, pure cow ghee, and fine bananas for the "Siri Prosad" pudding.\n\n### 3. Creating the Mandap\nSet up a wooden chowki in the north-east corner of your room, cover it with the red cloth, and establish the Kalash. Draw a lotus symbol using rice grains and place Lord Narayan\'s idol or frame with love.',
    contentNp: 'भगवान विष्णुको आराधना गरिने सत्यनारायण पूजा हिन्दु धर्ममा अत्यन्तै कल्याणकारी मानिन्छ। यस पूजाले पारिवारिक कलह र संकटलाई हटाई सुख र शान्ति प्रदान गर्दछ।\n\n### १. शुभ साइत र समय\nपूर्णिमा वा कुनै पनि एकादशी तिथि यस पूजाका लागि उत्तम मानिन्छ। हाम्रो पण्डित सेवासँग परामर्श लिएर शुभ समय निर्धारण गर्नुहोस्।\n\n### २. आवश्यक सामग्रीहरू\nसत्यनारायण पूजा सामग्री किट, आँपको ताजा पात, पञ्चामृत (दूध, दही, घ्यू, मह, चिनी) र शिरा प्रसाद बनाउन गहुँको सूजी र केरा आवश्यक पर्छ।\n\n### ३. मण्डप र कलश स्थापना\nपूजा कोठाको उत्तर-पूर्व कुनामा काठको चौकी राखी रातो कपडा ओछ्याउनुहोस् र मङ्गल कलश राख्न चामलको अष्टदल बनाउनुहोस्।',
    date: 'May 20, 2026',
    readTime: '5 mins read',
    image:     'https://tyoharmart.com/cdn/shop/files/background-editor_output_f00ee644-ebfd-4cd9-aba7-d44e5af6fbd8.png?v=1725885752',

  },
  {
    id: 'blog-lakshmi-preparation',
    title: 'How to Prepare for Lakshmi Puja & Awaken Abundance',
    titleNp: 'लक्ष्मी पूजाको पूर्व तयारी र सुख-समृद्धिको रहस्य',
    category: 'how-tos',
    categoryNp: 'यसरी गर्नुहोस्',
    excerpt: 'Cleanliness is next to godliness. Learn the ritualistic sequence of welcoming Goddess Lakshmi inside your home during festivals.',
    excerptNp: 'देवी लक्ष्मीको आगमनका लागि घरको सफाइ, प्रवेशद्वारको सजावट र पूजा स्थल तयार गर्ने शास्त्रसम्मत विधिहरू।',
    content: 'Goddess Lakshmi symbolizes prosperity, beauty, and auspicious light. She is believed to reside where there is purity, devotion, and lighting.\n\n### 1. Threshold Purification\nThe entrance of the home represents the gate for cosmic energy. Wash the threshold, apply sacred vermillion swastikas on sides, and hang a fresh marigold toran.\n\n### 2. Set Up the Treasure Box\nPlace a silver/gold coin and dynamic red cloth inside your puja thali. Keep accounts books or currency notes nearby to seek blessings for financial stability.',
    contentNp: 'लक्ष्मी माता धन, वैभव र सौभाग्यकी प्रतीक हुनुहुन्छ। उहाँ त्यहाँ बास गर्नुहुन्छ जहाँ स्वच्छता, समर्पण र प्रकाश हुन्छ।\n\n### १. प्रवेशद्वार शुद्धीकरण\nघरको मुख्य ढोका सकारात्मक उर्जाको प्रवेशद्वार हो। यसलाई धोएर चम्किलो बनाउनुहोस्, स्वस्तिक चिन्ह कोर्नुहोस् र तोरण झुण्ड्याउनुहोस्।\n\n### २. धनको आसन र पूजा\nदियोहरू बालेर धन आसन स्थापना गर्नुहोस्। चामल र फूल माथि चम्किला धातुका मुद्रा/सिक्का राखी लक्ष्मीको आह्वान गर्नुहोस्।',
    date: 'May 24, 2026',
    readTime: '4 mins read',
    image: 'https://5.imimg.com/data5/SELLER/Default/2022/8/PN/WM/MT/78573047/71n-c0x8nas-sl1500-.jpg'
  },
  {
    id: 'blog-camphor-science',
    title: 'Why Do We Use Camphor (Kapur) in Hindu Rituals?',
    titleNp: 'पूजा र आरतीमा कपुर किन बालिन्छ ? वैज्ञानिक र आध्यात्मिक कारण',
    category: 'myths',
    categoryNp: 'वैज्ञानिक र मिथक',
    excerpt: 'Deconstructing the profound symbolic and scientific reason behind waving glowing camphor tablets at the end of prayers.',
    excerptNp: 'प्रार्थना र आरतीको समापनमा कपुर बाल्नुको पौराणिक रहस्य तथा स्वास्थ्यसँग जोडिएको वैज्ञानिक पाटो।',
    content: 'Camphor (Kampur) has a deep space in Hindu yagnas and aratris. It represents several divine elements:\n\n### 1. Symbolic Dissolution of Ego\nUnlike wood or cotton, pure camphor melts completely under flame. It leaves behind no soot or stain. This symbolizes the melting of individual human ego into the cosmic infinite light of Paradhama.\n\n### 2. Cleansing Atmospheric Pathogens\nOn a scientific scale, burning Bhimseni camphor contains potent vapors that naturally destroy air-borne bacteria, molds, and repels insects. It cleanses the breathing atmosphere inside prayer halls.',
    contentNp: 'हिन्दु धर्ममा आरती गर्दा कपुरको प्रयोग अनिवार्य मानिन्छ। यसको पछाडि गम्भीर आध्यात्मिक र स्वास्थ्य सम्बन्धी वैज्ञानिक रहस्यहरू छन्:\n\n### १. अहङ्कारको विसर्जन (आध्यात्मिक पाटो)\nकपुर यस्तो चीज हो जुन बल्दा कुनै अवशेष वा कालो दाग छोड्दैन। यसले मानव अहङ्कार पूर्ण रूपमा नाश भई परमात्मामा लीन हुने संकेत गर्दछ।\n\n### २. वायु शुद्धीकरण (वैज्ञानिक पाटो)\nभीमसेनी कपुर बाल्दा निस्कने बास्नाले हावामा रहेका हानिकारक व्याक्टेरिया र कीटाणुहरू नष्ट गर्छ र सास फेर्ने हावा सुधार्छ।',
    date: 'May 26, 2026',
    readTime: '3 mins read',
    image:     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4nx_ohuD2A5uXRZxIgGVXTQJVRjzCFaJOfw&s',

  },
  {
    id: 'blog-tulsi-importance',
    title: 'Why Is Tulsi (Holy Basil) Indispensable in Rituals?',
    titleNp: 'तुलसी पत्र पूजामा किन अनिवार्य मानिन्छ ? पौराणिक मान्यता',
    category: 'myths',
    categoryNp: 'वैज्ञानिक र मिथक',
    excerpt: 'Uncover the story of Vrinda and Vishnu, why Shiva Pujas ban Tulsi while Hari Pujas remain incomplete without her.',
    excerptNp: 'वृन्दा देवी र भगवान हरिको पावन सम्बन्ध, र शालिग्राम वा नारायण पूजामा तुलसीको महिमा।',
    content: 'Tulsi is not just a botanical plant but revered as Goddess Vrinda—the consort of Vishnu in tree embodiment.\n\nNo offering (Naivedyam) to Lord Krishna or Narayana is authenticated without placing a fresh leaf of Tulsi over it. Interestingly, scriptures ban offering Tulsi to Lord Shiva and Ganesha due to separate mythological events described in Brahma Vaivarta Purana.',
    contentNp: 'वैज्ञानिक रूपमा २४ सै घण्टा अक्सिजन दिने र वायुमण्डल चम्किलो राख्ने यो बोट हिन्दु धर्ममा देवी वृन्दाको स्वरूपमा अमर छ। भगवान नारायण वा कृष्णलाई तुलसी पत्र बिना कुनै पनि प्रसाद भोग लगाइँदैन।',
    date: 'May 28, 2026',
    readTime: '4 mins read',
    image:     'https://www.hachettebookgroup.com/wp-content/uploads/2023/02/Tulsi_or_Tulasi_Holy_basil.jpg',

  }
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal-1',
    date: '2026-05-28',
    tithi: 'Shukla Paksha Dwadashi (Nirjala Ekadashi Vrat Paran)',
    tithiNp: 'शुक्ल पक्ष द्वादशी (निर्जला एकादशी व्रत पारण)',
    nakshatra: 'Chitra',
    nakshatraNp: 'चित्रा',
    goodFor: 'Lakshmi Puja, Pitru Tarpan, Daily devotion',
    goodForNp: 'लक्ष्मी पूजा, पितृ तर्पण, शुभ यात्रा र नित्य कर्म',
    festivals: ['Pradosha Vrata preparation'],
    festivalsNp: ['प्रदोष व्रत पूर्व तयारी'],
    isSpecial: true
  },
  {
    id: 'cal-2',
    date: '2026-05-29',
    tithi: 'Shukla Paksha Trayodashi',
    tithiNp: 'शुक्ल पक्ष त्रयोदशी',
    nakshatra: 'Swati',
    nakshatraNp: 'स्वाती',
    goodFor: 'Shiv Shani Puja, Devotional fast, purchasing utensils',
    goodForNp: 'शिव शनि पूजा, सोमबारे व्रत सङ्कल्प, धातु भाँडा खरिद',
    festivals: ['Soma Pradosha Vrat'],
    festivalsNp: ['सोम प्रदोष व्रत'],
    isSpecial: true
  },
  {
    id: 'cal-3',
    date: '2026-05-30',
    tithi: 'Shukla Paksha Chaturdashi',
    tithiNp: 'शुक्ल पक्ष चतुर्दशी',
    nakshatra: 'Vishakha',
    nakshatraNp: 'विशाखा',
    goodFor: 'Mantra chanting, reciting Upanishad texts',
    goodForNp: 'मन्त्र जप, उपनिषद् र गीता पाठ, नवग्रह शान्ति पूजा',
    festivals: ['Satyanarayan Vrata Preparation'],
    festivalsNp: ['सत्यनारायण व्रत पूर्व तयारी'],
    isSpecial: false
  },
  {
    id: 'cal-4',
    date: '2026-05-31',
    tithi: 'Shukla Paksha Purnima (Jyeshtha Purnima)',
    tithiNp: 'शुक्ल पक्ष पूर्णिमा (ज्येष्ठ पूर्णिमा)',
    nakshatra: 'Anuradha',
    nakshatraNp: 'अनुराधा',
    goodFor: 'Satyanarayan Puja, Charity (Daan), Holy Bathing',
    goodForNp: 'नारायण पूजा र कथा वाचन, दान तथा गंगा स्नान, कुल धर्म',
    festivals: ['Jyeshtha Purnima Vrat', 'Snan Dan Purnima'],
    festivalsNp: ['नेपाली ज्येष्ठ पूर्णिमा व्रत', 'स्नान दान पुर्णिमा'],
    isSpecial: true
  },
  {
    id: 'cal-5',
    date: '2026-06-01',
    tithi: 'Krishna Paksha Pratipada',
    tithiNp: 'कृष्ण पक्ष प्रतिपदा',
    nakshatra: 'Jyeshtha',
    nakshatraNp: 'ज्येष्ठा',
    goodFor: 'Household chores, gardening, sorting puja altars',
    goodForNp: 'मन्दिर सरसफाई, नयाँ कार्य आरम्भ, शैक्षिक कार्य',
    festivals: ['Aashadh Snan Begins'],
    festivalsNp: ['आषाढ स्नान आरम्भ'],
    isSpecial: false
  },
  {
    id: 'cal-6',
    date: '2026-06-11',
    tithi: 'Krishna Paksha Amavasya (Jyeshtha Amavasya)',
    tithiNp: 'कृष्ण पक्ष औंसी (ज्येष्ठ औंसी)',
    nakshatra: 'Rohini',
    nakshatraNp: 'रोहिणी',
    goodFor: 'Pitru Tarpan, donation to hermits, Shanti Puja',
    goodForNp: 'पितृ तर्पण कार्य, अनाथालय सहयोग, नवग्रह दोष निवारण शान्ति',
    festivals: ['Shani Jayanti', 'Vat Savitri Vrata'],
    festivalsNp: ['शनि जयन्ती', 'वट सावित्री व्रत'],
    isSpecial: true
  }
];

export const TRANSLATIONS = {
  en: {
    // Brand
    brandName: 'PujaSansar',
    tagline: 'Everything You Need for Every Puja, Delivered with Devotion',
    subtagline: 'Shop authentic Hindu ritual items, complete puja packages, and book trusted priests near you with ease.',
    
    // Header Links
    navHome: 'Home',
    navShop: 'Shop Puja Items',
    navPackages: 'Puja Packages',
    navPriest: 'Book a Priest',
    navBlog: 'Sanskriti Blog',
    navCalendar: 'Hindu Calendar',
    
    // Core Buttons
    btnShopNow: 'Shop Puja Items',
    btnBookPriest: 'Book a Priest',
    btnAddToCart: 'Add to Cart',
    btnAddedToCart: 'Added to Cart',
    btnBookNow: 'Book Now',
    btnReadMore: 'Read Article',
    btnCheckout: 'Proceed to Checkout',
    btnPlaceOrder: 'Place Secure Order',
    btnSearchPlaceholder: 'Search puja tools, items, kits...',
    btnFilterCategory: 'Category',
    btnSortBy: 'Sort By',
    
    // Filters & Sorting Option List
    sortPopular: 'Popularity',
    sortPriceLow: 'Price: Low to High',
    sortPriceHigh: 'Price: High to Low',
    sortRating: 'Avg. Rating',
    
    // Badge info
    badgeAuthentic: '100% Authentic Items',
    descAuthentic: 'Sourced directly from Himalayan foothills & scriptural standards.',
    badgePriests: 'Vedic-Screened Priests',
    descPriests: 'highly educated Pandits carefully verified for proper pronunciation & knowledge.',
    badgeSecure: '100% Secure Payment',
    descSecure: 'Supporting instant eSewa, Khalti transfers & Cash on Delivery.',
    badgeDelivery: 'Next-Day Fast Delivery',
    descDelivery: 'Guaranteed quick courier services within Major Cities of Nepal.',

    // Sections
    secFeaturedPackages: 'Our Sacred Puja Packages',
    secFeaturedPackagesSub: 'Pre-assembled, scripturally certified kits containing each component required for rituals.',
    secPopularCategories: 'Explore Sacred Categories',
    secPriestPromoTitle: 'In Need of an Experienced Priest?',
    secPriestPromoDesc: 'Dont compromise on sacred pronunciations. Schedule verified, highly spiritual Vedic Pandits in Kathmandu Valley, Pokhara, and major cities.',
    secLatestBlog: 'sacred wisdom & rituals blog',
    secCalendarToday: 'Panchang & Tithi (Today)',
    
    // Cart Titles
    cartTitle: 'Sacred Pooja Basket',
    cartEmpty: 'Your Pooja Basket is empty right now. Add sacred items or packages to get started!',
    cartSubtotal: 'Subtotal',
    cartDelivery: 'Delivery Fee',
    cartDiscount: 'Discount Code',
    cartTotal: 'Total Basket Value',
    cartApply: 'Apply',
    cartPromoText: 'PANDIT5 - Save 5% on package matching',
    freeDeliveryText: 'Free delivery on orders above NPR 2,000!',

    // Product details
    prodDetailSuited: 'Suitable For:',
    prodDetailIncluded: 'Included Items in this Bundle:',
    prodDetailInstructions: 'Usage Instructions:',
    prodRelatedTitle: 'Frequently Bought Together',

    // Priest page filters
    priestFilterLoc: 'Filter by Location',
    priestFilterSpecial: 'Specialty',
    priestFilterLang: 'Languages spoken',
    priestPlaceholderLoc: 'All Locations',
    priestPlaceholderSpec: 'All Specialties',
    priestPlaceholderLang: 'All Languages',
    priestPriPricePerDay: 'NPR {price}/day',
    priestExpYrs: '{yrs} Yrs Experience',
    priestBookingDrawerTitle: 'Vedic Marriage & Ritual Scheduler',

    // Calendar widget
    calTithi: 'Tithi',
    calNakshatra: 'Nakshatra',
    calInauspicious: 'Avoid for',
    calAuspicious: 'Highly Good for',
    calFestivals: 'Festivals / Celebrations',
    calUpcoming: 'Upcoming High Tithis & Celebrations',
    calTodaySpec: 'Auspicious Lunar Grid',

    // Checkout
    checkoutHeading: 'Secure Devotional Checkout',
    checkoutSub: 'Please enter shipping details for your ritual items. Our delivery staff maintains clean fasting state before dispatching sacred items.',
    checkoutFormName: 'Devotee’s Full Name',
    checkoutFormPhone: 'WhatsApp / Mobile Number',
    checkoutFormAddress: 'Delivery Street / Landmark',
    checkoutFormCity: 'City of Residence',
    checkoutFormDate: 'Preferred Arrival Date',
    checkoutFormPayment: 'Select Payment Method',
    checkoutNote: 'This is a frontend demo. Real sandbox payments integration requires official API keys.',
    checkoutPlaceOrder: 'Complete Holy Order',
    checkoutSuccessTitle: 'Auspicious Order Received!',
    checkoutSuccessDesc: 'Jai Shree Krishna! Your order has been registered. A confirmation text was dispatched to your mobile. Our packaging assistants are sanitizing their hands and preparing your holy item set now.',

    // Priest Booking success
    priestSuccessTitle: 'Vedic Priest Booking Submitted Successfully!',
    priestSuccessDesc: 'Pranam! Your request with Priest {priest} has been forwarded. He will review your selected date ({date}) and auspicious coordinates, and contact you via phone within 2 hours with preparatory checklist details.'
  },
  np: {
    // Brand
    brandName: 'पूजासंसार',
    tagline: 'हरेक पूजाका लागि आवश्यक सम्पूर्ण सामान, श्रद्धापूर्वक घरदैलोमै',
    subtagline: 'घरमै बसी प्रामाणिक पूजा सामग्रीहरू खरिद गर्नुहोस्, आवश्यक पूजा प्याकेजहरू र दक्ष पण्डितहरू सजिलै बुक गर्नुहोस्।',

    // Header Links
    navHome: 'गृह पृष्ठ',
    navShop: 'पूजा सामग्रीहरू',
    navPackages: 'पूजा प्याकेजहरू',
    navPriest: 'पण्डित बुक गर्नुहोस्',
    navBlog: 'संस्कृति ब्लग',
    navCalendar: 'हिन्दू पात्रो',

    // Core Buttons
    btnShopNow: 'अहिले किन्नुहोस्',
    btnBookPriest: 'पण्डित बुक गर्नुहोस्',
    btnAddToCart: 'कार्टमा थप्नुहोस्',
    btnAddedToCart: 'कार्टमा थपियो',
    btnBookNow: 'अहिले बुक गर्नुहोस्',
    btnReadMore: 'लेख पढ्नुहोस्',
    btnCheckout: 'भुक्तानी गर्न अगाडि बढ्नुहोस्',
    btnPlaceOrder: 'सुरक्षित अर्डर गर्नुहोस्',
    btnSearchPlaceholder: 'पूजा गर्ने कचौरा, तामा भाँडा, दियो खोज्नुहोस्...',
    btnFilterCategory: 'श्रेणीहरू',
    btnSortBy: 'क्रम मिलाउनुहोस्',

    // Filters & Sorting Option List
    sortPopular: 'लोकप्रियता',
    sortPriceLow: 'मूल्य: कम देखि बढी',
    sortPriceHigh: 'मूल्य: बढी देखि कम',
    sortRating: 'उत्कृष्ट मूल्याङ्कन',

    // Badge info
    badgeAuthentic: '१००% प्रामाणिक सामग्री',
    descAuthentic: 'हिलामयको काख र प्राचीन शास्त्र विधिबाट शुद्ध रूपमा संकलित।',
    badgePriests: 'शास्त्र परीक्षित पण्डितहरू',
    descPriests: 'शुद्ध उच्चारण र उच्च नैतिक ज्ञान भएका अनुभवी ब्राम्हण आचार्यहरू।',
    badgeSecure: '१००% सुरक्षित भुक्तानी',
    descSecure: 'eSewa, Khalti मोबाइल अनलाइन भुक्तानी र डेलिभरीमा नगद भुक्तानी।',
    badgeDelivery: 'भोलिपल्टै छिटो डेलिभरी',
    descDelivery: 'नेपालका प्रमुख शहरहरू भित्र २४ घण्टा भित्रै सुरक्षित होम डेलिभरी।',

    // Sections
    secFeaturedPackages: 'हाम्रा विशेष पूजा प्याकेजहरू',
    secFeaturedPackagesSub: 'अनुष्ठानका लागि चाहिने सबै सामग्री शास्त्रअनुसार तयार पारिएको प्याक।',
    secPopularCategories: 'पूजा श्रेणीहरू अन्वेषण गर्नुहोस्',
    secPriestPromoTitle: 'के तपाइँ अनुभवी पूजारी/पण्डित खोज्दै हुनुहुन्छ ?',
    secPriestPromoDesc: 'मन्त्रको शुद्ध उच्चारणमा सम्झौता नगर्नुहोस्। काठमाडौं, पोखरा लगायतका शहरहरूमा दक्ष वेदमन्त्र उच्चारण गर्ने पण्डितहरू सहजै बुक गर्नुहोस्।',
    secLatestBlog: 'पवित्र धार्मिक ज्ञान र अनुष्ठान विधि',
    secCalendarToday: 'आजको पञ्चाङ्ग र तिथि',

    // Cart Titles
    cartTitle: 'पूजा सामग्री थैलो',
    cartEmpty: 'तपाईको पूजाको थैलो अहिले खाली छ। सुरु गर्न सामग्री वा प्याकेज थप्नुहोस्!',
    cartSubtotal: 'सामग्री मूल्य',
    cartDelivery: 'डेलिभरी शुल्क',
    cartDiscount: 'छुट कुपन',
    cartTotal: 'जम्मा तिर्नुपर्ने रकम',
    cartApply: 'लागू गर्नुहोस्',
    cartPromoText: 'PANDIT5 - यसले पूजा प्याकेजमा ५% अतिरिक्त छुट दिन्छ',
    freeDeliveryText: 'NPR २,००० भन्दा माथिको खरिदमा नि: शुल्क डेलिभरी!',

    // Product details
    prodDetailSuited: 'यी कार्यका लागि उपयुक्त:',
    prodDetailIncluded: 'यस प्याकेजमा समावेश भएका सामानहरू:',
    prodDetailInstructions: 'प्रयोग गर्ने विधि:',
    prodRelatedTitle: 'प्रायः सँगै खरिद गरिने सामानहरू',

    // Priest page filters
    priestFilterLoc: 'स्थानअनुसार फिल्टर',
    priestFilterSpecial: 'पूजा विशेषज्ञता',
    priestFilterLang: 'बोल्ने भाषाहरू',
    priestPlaceholderLoc: 'सबै ठाउँहरू',
    priestPlaceholderSpec: 'सबै विशेष कार्यहरू',
    priestPlaceholderLang: 'सबै भाषाहरू',
    priestPriPricePerDay: 'NPR {price}/दैनिक शुल्क',
    priestExpYrs: '{yrs} वर्षको अनुभव',
    priestBookingDrawerTitle: 'वैदिक पूजा तथा पण्डित सल्लाहकार समयतालिका',

    // Calendar widget
    calTithi: 'तिथि',
    calNakshatra: 'नक्षत्र',
    calInauspicious: 'नगर्नुहोस्',
    calAuspicious: 'विशेष राम्रो गर्ने कार्यहरू',
    calFestivals: 'चाडपर्व र विशेष पूजा',
    calUpcoming: 'आगामी ठूला तिथि र चाडपर्वहरू',
    calTodaySpec: 'पञ्चाङ्ग ग्रिड विवरण',

    // Checkout
    checkoutHeading: 'सुरक्षित भक्ति भुक्तानी',
    checkoutSub: 'कृपया पूजा सामग्री पुर्‍याउने ठेगाना भर्नुहोस्। हाम्रा डेलिभरी कर्मचारीहरूले व्रत तथा चोखो अवस्थामा मात्र सामग्री हस्तान्तरण गर्नुहुन्छ।',
    checkoutFormName: 'श्रद्धालु भक्तजनको पूरा नाम',
    checkoutFormPhone: 'सम्पर्क मोबाइल नम्बर',
    checkoutFormAddress: 'सामग्री पुर्‍याउने ठाउँ / बाटोको नाम',
    checkoutFormCity: 'शहर / जिल्ला',
    checkoutFormDate: 'सामग्री घरमा आइपुग्नेpreferred मिति',
    checkoutFormPayment: 'भुक्तानीको माध्यम छनौट गर्नुहोस्',
    checkoutNote: 'यो केवल परीक्षण डेमो हो। वास्तविक बैंकिङ भुक्तानी प्रणाली जडान गर्न पछि API चाहिन्छ।',
    checkoutPlaceOrder: 'अर्डर सुरक्षित सम्पन्न गर्नुहोस्',
    checkoutSuccessTitle: 'पूजा अर्डर प्राप्त भयो !',
    checkoutSuccessDesc: 'जय श्रीकृष्ण ! हजुरको अर्डर सुरक्षित दर्ता भएको छ। हामीले मोबाइलमा एसएमएस पठाएका छौं। हाम्रा चोखा र भक्त कर्मशील प्याकिङ सहायकहरूले हात धोइ चोखो भई सामग्री बुझ्दै हुनुहुन्छ।',

    // Priest Booking success
    priestSuccessTitle: 'पण्डित बुकिङ सफलतापूर्वक दर्ता भयो !',
    priestSuccessDesc: 'प्रणाम ! पण्डित {priest} सँग हजुरको बुकिङ अनुरोध दर्ता भएको छ। उहाँले रोज्नुभएको मिति ({date}) र शुभ साइत जाँच गरी पूजा गर्नुपूर्व आवश्यक सामग्रीबारे बुझ्न २ घण्टा भित्र सम्पर्क गर्नुहुन्छ।'
  }
};
