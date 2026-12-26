// Default (starter) content. Admin panel se sab kuch badal sakte ho.

export const DEFAULT_CONTENT = {
  settings: {
    brandName: 'WebVerse Studio',
    tagline: 'Ready-made & custom websites — kharido, rent pe lo ya apni banwao',
    whatsapp: '919315122793',
    email: '',
    workingHours: 'Roz subah 10 baje se raat 10 baje tak',
    currency: '₹',

    heroBadge: '✦ NEW • Premium Websites Collection',
    heroTitle: 'Apni Dream Website',
    heroHighlight: 'Ab Ek Click Door',
    heroSubtitle:
      'Ready-made premium websites kharido ya monthly rent pe lo. Chahiye kuch alag? Hum aapke liye bilkul nayi custom website bhi banate hain.',
    heroPrimaryCta: 'Websites Dekho',
    heroSecondaryCta: 'WhatsApp pe Baat Karo',
    heroJp: 'ウェブ',

    accent: '#ff4fa3',
    accent2: '#7c5cff',
    accent3: '#22d3ee',

    announcementEnabled: true,
    announcementText:
      '🎉 Launch Offer: Pehle 10 customers ko FREE setup support! WhatsApp pe abhi message karo.',

    buyMessage:
      'Hi! Mujhe *{title}* website kharidni hai (Price: {price}). Kya aap details bata sakte hain? {url}',
    rentMessage:
      'Hi! Mujhe *{title}* website rent pe leni hai ({rent}). Kya aap details bata sakte hain? {url}',
    generalMessage:
      'Hi! Mujhe aapki websites ke baare me baat karni hai.',
    customMessage:
      'Hi! Mujhe apne business ke liye nayi custom website banwani hai. Kya hum baat kar sakte hain?',

    instagram: '',
    youtube: '',
    telegram: '',
    facebook: '',

    footerText:
      'Premium websites — buy, rent ya custom. Fast delivery, honest pricing, WhatsApp support.',

    metaPixelId: '',

    seoTitle: 'WebVerse Studio — Ready-made & Custom Websites (Buy / Rent)',
    seoDescription:
      'Premium ready-made websites kharido ya rent pe lo. Custom website development bhi available. WhatsApp pe seedhi baat karo.',

    stats: [
      { value: '50+', label: 'Websites Ready' },
      { value: '100%', label: 'Mobile Friendly' },
      { value: '24h', label: 'Fast Response' },
      { value: '₹0', label: 'Hidden Charges' },
    ],
  },

  categories: [
    { id: 'ecommerce', name: 'E-commerce', emoji: '🛒' },
    { id: 'portfolio', name: 'Portfolio', emoji: '🎨' },
    { id: 'business', name: 'Business', emoji: '💼' },
    { id: 'restaurant', name: 'Restaurant', emoji: '🍜' },
    { id: 'education', name: 'Education', emoji: '📚' },
    { id: 'fitness', name: 'Fitness', emoji: '💪' },
  ],

  websites: [
    {
      id: 'w_demo1',
      slug: 'anime-merch-store',
      title: 'Anime Merch Store',
      category: 'ecommerce',
      shortDesc: 'Full online store: products, cart, WhatsApp checkout aur admin dashboard.',
      description:
        '# Kya milega?\nEk complete e-commerce website jisme product listing, categories, search, cart aur WhatsApp checkout ready hai.\n\n# Kiske liye best hai?\n- Merchandise ya clothing sellers\n- Chhote online shops\n- Instagram sellers jo apni website chahte hain',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 7999,
      oldPrice: 12999,
      rentEnabled: true,
      rentPrice: 799,
      rentPeriod: '/month',
      features: 'Product catalog\nShopping cart\nWhatsApp checkout\nSearch & filters\nAdmin dashboard\nMobile responsive',
      techStack: 'Next.js, React, Node.js',
      tags: 'shop, store, ecommerce',
      deliveryTime: '3-5 din',
      badge: 'HOT',
      featured: true,
      visible: true,
      status: 'available',
      createdAt: 1730000000000,
    },
    {
      id: 'w_demo2',
      slug: 'portfolio-pro',
      title: 'Portfolio Pro',
      category: 'portfolio',
      shortDesc: 'Stylish personal portfolio — projects, skills, resume aur contact form ke saath.',
      description:
        '# Kya milega?\nModern portfolio website jo aapke kaam ko professional tareeke se dikhaye.\n\n# Highlights\n- Smooth animations\n- Project showcase\n- Downloadable resume button',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 2499,
      oldPrice: 3999,
      rentEnabled: true,
      rentPrice: 299,
      rentPeriod: '/month',
      features: 'Hero section\nProjects gallery\nSkills section\nContact form\nSEO ready\nFast loading',
      techStack: 'Next.js, CSS',
      tags: 'portfolio, personal, resume',
      deliveryTime: '1-2 din',
      badge: '',
      featured: true,
      visible: true,
      status: 'available',
      createdAt: 1730000100000,
    },
    {
      id: 'w_demo3',
      slug: 'restaurant-menu-site',
      title: 'Restaurant Menu & Ordering',
      category: 'restaurant',
      shortDesc: 'Digital menu, photo gallery, table booking aur WhatsApp order button.',
      description:
        '# Kya milega?\nRestaurant, cafe ya cloud kitchen ke liye complete website with digital menu.\n\n# Features\n- Category wise menu\n- WhatsApp se order\n- Google Maps location',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 4999,
      oldPrice: 7499,
      rentEnabled: true,
      rentPrice: 499,
      rentPeriod: '/month',
      features: 'Digital menu\nWhatsApp ordering\nPhoto gallery\nTable booking form\nGoogle Maps\nOffers section',
      techStack: 'Next.js, Node.js',
      tags: 'restaurant, cafe, food',
      deliveryTime: '2-3 din',
      badge: 'NEW',
      featured: true,
      visible: true,
      status: 'available',
      createdAt: 1730000200000,
    },
    {
      id: 'w_demo4',
      slug: 'gym-fitness-website',
      title: 'Gym & Fitness Website',
      category: 'fitness',
      shortDesc: 'Membership plans, trainers, timetable aur free-trial enquiry form.',
      description:
        '# Kya milega?\nGym aur fitness studios ke liye energetic website jo visitors ko members me convert kare.',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 3999,
      oldPrice: 5999,
      rentEnabled: true,
      rentPrice: 399,
      rentPeriod: '/month',
      features: 'Membership plans\nTrainer profiles\nClass timetable\nBMI calculator\nEnquiry form',
      techStack: 'Next.js, CSS',
      tags: 'gym, fitness',
      deliveryTime: '2-3 din',
      badge: '',
      featured: false,
      visible: true,
      status: 'available',
      createdAt: 1730000300000,
    },
    {
      id: 'w_demo5',
      slug: 'coaching-education-site',
      title: 'Coaching & Education Website',
      category: 'education',
      shortDesc: 'Courses, faculty, results aur admission enquiry — coaching institutes ke liye.',
      description:
        '# Kya milega?\nCoaching centres, tutors aur online academies ke liye professional website.',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 5499,
      oldPrice: 8499,
      rentEnabled: true,
      rentPrice: 549,
      rentPeriod: '/month',
      features: 'Course listing\nFaculty section\nResults showcase\nAdmission form\nBlog section',
      techStack: 'Next.js, Node.js',
      tags: 'coaching, education, school',
      deliveryTime: '3-4 din',
      badge: '',
      featured: false,
      visible: true,
      status: 'available',
      createdAt: 1730000400000,
    },
    {
      id: 'w_demo6',
      slug: 'business-landing-page',
      title: 'Business Landing Page',
      category: 'business',
      shortDesc: 'Ek powerful landing page jo visitors ko customers banaye. Lead form included.',
      description:
        '# Kya milega?\nSingle page, high-converting landing page jo kisi bhi business ke liye perfect hai.',
      image: '',
      gallery: '',
      demoUrl: '',
      buyEnabled: true,
      buyPrice: 1999,
      oldPrice: 2999,
      rentEnabled: true,
      rentPrice: 249,
      rentPeriod: '/month',
      features: 'Hero + CTA\nServices section\nTestimonials\nLead form\nWhatsApp button',
      techStack: 'Next.js, CSS',
      tags: 'landing, business',
      deliveryTime: '1 din',
      badge: 'BEST VALUE',
      featured: false,
      visible: true,
      status: 'available',
      createdAt: 1730000500000,
    },
  ],

  services: [
    { icon: '🛍️', title: 'Ready-Made Websites', desc: 'Pehle se bani premium websites — pasand karo, kharido aur jaldi live karo.' },
    { icon: '🔑', title: 'Websites on Rent', desc: 'Kam budget? Monthly rent pe website lo, bina bade investment ke business shuru karo.' },
    { icon: '🛠️', title: 'Custom Website Development', desc: 'Aapke idea ke hisaab se bilkul nayi website — design se launch tak.' },
    { icon: '🚀', title: 'Hosting & Domain Help', desc: 'Domain, hosting aur live karne ka pura setup hum sambhal lete hain.' },
    { icon: '🎨', title: 'Redesign & Upgrade', desc: 'Purani website ko modern, fast aur mobile-friendly banwao.' },
    { icon: '💬', title: 'Maintenance & Support', desc: 'Update, bug fix aur changes ke liye WhatsApp pe seedha support.' },
  ],

  steps: [
    { title: 'Website Chuno', desc: 'Collection me se apni pasand ki website select karo ya custom request bhejo.' },
    { title: 'WhatsApp pe Baat', desc: 'Buy / Rent button dabao — seedha mujhse WhatsApp pe baat hogi.' },
    { title: 'Customize & Payment', desc: 'Aapka naam, logo, colors aur content set karte hain. Phir payment.' },
    { title: 'Website Live!', desc: 'Delivery ke baad aapki website live — saath me support bhi.' },
  ],

  faqs: [
    { q: 'Website kharidne ke baad kya milega?', a: 'Aapko website ka pura source code / ya live setup (deal ke hisaab se), customization aur basic support milta hai.' },
    { q: 'Rent pe website kaise kaam karti hai?', a: 'Aap monthly rent dete ho aur website aapke naam / content ke saath live rehti hai. Rent band karne pe website hata di jati hai. Details Rental Policy me hain.' },
    { q: 'Kya hum apne hisaab se changes karwa sakte hain?', a: 'Haan! Logo, colors, text, images — sab customize hota hai. Bade changes ke liye alag se quote diya jata hai.' },
    { q: 'Payment kaise karna hota hai?', a: 'UPI / bank transfer se. Pehle WhatsApp pe baat hoti hai, phir payment details di jati hain.' },
    { q: 'Delivery me kitna time lagta hai?', a: 'Ready-made websites 1-5 din me. Custom website ka time project ke hisaab se alag hota hai.' },
  ],

  testimonials: [
    { name: 'Rohit S.', role: 'Cafe Owner', text: 'Bahut fast delivery mili aur website ekdum professional lagti hai. Customers ko menu dikhana ab easy ho gaya.', rating: 5 },
    { name: 'Neha K.', role: 'Freelancer', text: 'Rent pe portfolio liya — low budget me high quality. Support bhi WhatsApp pe turant mila.', rating: 5 },
    { name: 'Aman V.', role: 'Shop Owner', text: 'Store website ne mera online business shuru kar diya. Pricing bhi honest thi.', rating: 4 },
  ],

  policies: [
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      visible: true,
      content:
        'Last updated: is website ke admin panel se update hota hai.\n\n# 1. Hum kya information lete hain\nJab aap enquiry form bharte ho ya WhatsApp pe contact karte ho, hum aapka naam, phone number aur message save karte hain taaki aapse baat kar saken.\n\n# 2. Information ka use\n- Aapki enquiry ka reply dene ke liye\n- Order aur delivery process karne ke liye\n- Service better banane ke liye\n\n# 3. Information share nahi karte\n{{brand}} aapki personal information kisi third party ko bechta ya share nahi karta, sirf legal requirement ko chhodkar.\n\n# 4. Data security\nHum aapki information ko surakshit rakhne ki puri koshish karte hain, lekin internet par 100% security guarantee nahi di ja sakti.\n\n# 5. Cookies\nWebsite basic analytics aur better experience ke liye cookies / local storage use kar sakti hai.\n\n# 6. Data delete karwana\nAgar aap apna data delete karwana chahte ho to WhatsApp ({{whatsapp}}) pe message karo.\n\n# 7. Contact\nSawal ho to {{whatsapp}} pe WhatsApp karo.',
    },
    {
      slug: 'terms-and-conditions',
      title: 'Terms & Conditions',
      visible: true,
      content:
        '{{brand}} ki website use karke aap in terms ko accept karte ho.\n\n# 1. Services\n{{brand}} ready-made websites ki sale, rental aur custom website development ki service deta hai.\n\n# 2. Pricing\n- Website par dikhayi gayi prices indicative hain aur bina notice ke badal sakti hain.\n- Final price WhatsApp par confirm hone ke baad hi valid hogi.\n\n# 3. Ownership\n- Purchase ki gayi website ke rights deal me tay hue terms ke hisaab se transfer hote hain.\n- Rent ki gayi website ki ownership {{brand}} ke paas rehti hai.\n- Original design / template ko dobara bechna ya resell karna bina permission allowed nahi hai.\n\n# 4. Customer ki zimmedari\n- Customer apna content (text, images, logo) dene ke liye zimmedar hai.\n- Illegal, adult, fraud ya kisi ko nuksan pahunchane wale content ke liye website use nahi ho sakti.\n\n# 5. Service rokna\nTerms todne par {{brand}} bina notice ke service band kar sakta hai.\n\n# 6. Liability\nHum website ke use se hone wale kisi indirect nuksan ke liye zimmedar nahi honge.\n\n# 7. Changes\nHum kabhi bhi in terms ko update kar sakte hain.',
    },
    {
      slug: 'refund-policy',
      title: 'Refund & Cancellation Policy',
      visible: true,
      content:
        '# 1. Ready-made websites (Purchase)\n- Digital product hone ki wajah se delivery ke baad refund nahi diya jata.\n- Agar website me koi technical problem aati hai jo hum theek nahi kar pate, to case-by-case refund consider kiya ja sakta hai.\n\n# 2. Custom website\n- Kaam shuru hone se pehle cancel karne par advance wapas ho sakta hai (processing charges kat sakte hain).\n- Kaam shuru hone ke baad done hui work ke hisaab se amount adjust hoga.\n\n# 3. Rental\n- Rent advance me liya jata hai aur chalu mahine ka rent refundable nahi hota.\n- Aap agle mahine se rent band kar sakte ho, uske liye pehle se WhatsApp par inform karna hoga.\n\n# 4. Refund process\nRefund approve hone par 5-7 working days me original payment method / UPI par bhej diya jata hai.\n\n# 5. Request kaise karein\nWhatsApp ({{whatsapp}}) par apna order detail aur reason bhejo.',
    },
    {
      slug: 'rental-policy',
      title: 'Website Rental Policy',
      visible: true,
      content:
        '# 1. Rent kaise kaam karta hai\nRent par website lene par aapko website monthly fee ke badle me milti hai. Website aapke naam, logo aur content ke saath customize hoti hai.\n\n# 2. Payment\n- Rent har mahine advance me dena hota hai.\n- Time par payment na hone par website temporarily band ho sakti hai.\n\n# 3. Ownership\nRent ki website ki ownership {{brand}} ke paas rehti hai. Source code aapko transfer nahi hota.\n\n# 4. Customization\nBasic customization (naam, logo, colors, text) rent me included hai. Bade changes ke liye alag charges lag sakte hain.\n\n# 5. Hosting\nRent me hosting included hai (jab tak plan me alag se likha na ho). Custom domain ka kharcha customer ka hoga.\n\n# 6. Cancel karna\nAap kabhi bhi cancel kar sakte ho. Cancel ke baad website hata di jayegi aur data delete ho jayega.\n\n# 7. Misuse\nIllegal ya galat use par bina notice ke website band ki ja sakti hai.',
    },
    {
      slug: 'delivery-policy',
      title: 'Payment & Delivery Policy',
      visible: true,
      content:
        '# Payment\n- Payment UPI ya bank transfer se li jati hai.\n- Pehle WhatsApp par deal confirm hoti hai, uske baad payment details share ki jati hain.\n- Custom projects me 50% advance aur 50% delivery se pehle liya ja sakta hai.\n\n# Delivery\n- Ready-made website: 1-5 working days (customization ke hisaab se).\n- Custom website: project ke scope ke hisaab se, quote ke time bata diya jata hai.\n- Delivery digital hoti hai — live link ya files WhatsApp / email par di jati hain.\n\n# Delay\nAgar customer ka content / details late milti hain to delivery time utna badh sakta hai.',
    },
    {
      slug: 'support-policy',
      title: 'Support Policy',
      visible: true,
      content:
        '# Support timings\n{{brand}} ka support WhatsApp par milta hai: {{whatsapp}}\n\n# Kya support me included hai\n- Website setup me madad\n- Bug fix (hamari galti se aayi problem)\n- Chhote text / image changes (plan ke hisaab se)\n\n# Kya included nahi hai\n- Naye features / pages banwana\n- Third-party service ki problems (domain, hosting provider, payment gateway)\n\n# Response time\nAam taur par 24 ghante ke andar reply diya jata hai.',
    },
  ],
};








// // Default (starter) content. Admin panel se sab kuch badal sakte ho.

// export const DEFAULT_CONTENT = {
//   settings: {
//     brandName: 'WebVerse Studio',
//     tagline: 'Ready-made & custom websites — kharido, rent pe lo ya apni banwao',
//     whatsapp: '919315122793',
//     email: '',
//     workingHours: 'Roz subah 10 baje se raat 10 baje tak',
//     currency: '₹',

//     heroBadge: '✦ NEW • Premium Websites Collection',
//     heroTitle: 'Apni Dream Website',
//     heroHighlight: 'Ab Ek Click Door',
//     heroSubtitle:
//       'Ready-made premium websites kharido ya monthly rent pe lo. Chahiye kuch alag? Hum aapke liye bilkul nayi custom website bhi banate hain.',
//     heroPrimaryCta: 'Websites Dekho',
//     heroSecondaryCta: 'WhatsApp pe Baat Karo',
//     heroJp: 'ウェブ',

//     accent: '#ff4fa3',
//     accent2: '#7c5cff',
//     accent3: '#22d3ee',

//     announcementEnabled: true,
//     announcementText:
//       '🎉 Launch Offer: Pehle 10 customers ko FREE setup support! WhatsApp pe abhi message karo.',

//     buyMessage:
//       'Hi! Mujhe *{title}* website kharidni hai (Price: {price}). Kya aap details bata sakte hain? {url}',
//     rentMessage:
//       'Hi! Mujhe *{title}* website rent pe leni hai ({rent}). Kya aap details bata sakte hain? {url}',
//     generalMessage:
//       'Hi! Mujhe aapki websites ke baare me baat karni hai.',
//     customMessage:
//       'Hi! Mujhe apne business ke liye nayi custom website banwani hai. Kya hum baat kar sakte hain?',

//     instagram: '',
//     youtube: '',
//     telegram: '',
//     facebook: '',

//     footerText:
//       'Premium websites — buy, rent ya custom. Fast delivery, honest pricing, WhatsApp support.',

//     seoTitle: 'WebVerse Studio — Ready-made & Custom Websites (Buy / Rent)',
//     seoDescription:
//       'Premium ready-made websites kharido ya rent pe lo. Custom website development bhi available. WhatsApp pe seedhi baat karo.',

//     stats: [
//       { value: '50+', label: 'Websites Ready' },
//       { value: '100%', label: 'Mobile Friendly' },
//       { value: '24h', label: 'Fast Response' },
//       { value: '₹0', label: 'Hidden Charges' },
//     ],
//   },

//   categories: [
//     { id: 'ecommerce', name: 'E-commerce', emoji: '🛒' },
//     { id: 'portfolio', name: 'Portfolio', emoji: '🎨' },
//     { id: 'business', name: 'Business', emoji: '💼' },
//     { id: 'restaurant', name: 'Restaurant', emoji: '🍜' },
//     { id: 'education', name: 'Education', emoji: '📚' },
//     { id: 'fitness', name: 'Fitness', emoji: '💪' },
//   ],

//   websites: [
//     {
//       id: 'w_demo1',
//       slug: 'anime-merch-store',
//       title: 'Anime Merch Store',
//       category: 'ecommerce',
//       shortDesc: 'Full online store: products, cart, WhatsApp checkout aur admin dashboard.',
//       description:
//         '# Kya milega?\nEk complete e-commerce website jisme product listing, categories, search, cart aur WhatsApp checkout ready hai.\n\n# Kiske liye best hai?\n- Merchandise ya clothing sellers\n- Chhote online shops\n- Instagram sellers jo apni website chahte hain',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 7999,
//       oldPrice: 12999,
//       rentEnabled: true,
//       rentPrice: 799,
//       rentPeriod: '/month',
//       features: 'Product catalog\nShopping cart\nWhatsApp checkout\nSearch & filters\nAdmin dashboard\nMobile responsive',
//       techStack: 'Next.js, React, Node.js',
//       tags: 'shop, store, ecommerce',
//       deliveryTime: '3-5 din',
//       badge: 'HOT',
//       featured: true,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000000000,
//     },
//     {
//       id: 'w_demo2',
//       slug: 'portfolio-pro',
//       title: 'Portfolio Pro',
//       category: 'portfolio',
//       shortDesc: 'Stylish personal portfolio — projects, skills, resume aur contact form ke saath.',
//       description:
//         '# Kya milega?\nModern portfolio website jo aapke kaam ko professional tareeke se dikhaye.\n\n# Highlights\n- Smooth animations\n- Project showcase\n- Downloadable resume button',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 2499,
//       oldPrice: 3999,
//       rentEnabled: true,
//       rentPrice: 299,
//       rentPeriod: '/month',
//       features: 'Hero section\nProjects gallery\nSkills section\nContact form\nSEO ready\nFast loading',
//       techStack: 'Next.js, CSS',
//       tags: 'portfolio, personal, resume',
//       deliveryTime: '1-2 din',
//       badge: '',
//       featured: true,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000100000,
//     },
//     {
//       id: 'w_demo3',
//       slug: 'restaurant-menu-site',
//       title: 'Restaurant Menu & Ordering',
//       category: 'restaurant',
//       shortDesc: 'Digital menu, photo gallery, table booking aur WhatsApp order button.',
//       description:
//         '# Kya milega?\nRestaurant, cafe ya cloud kitchen ke liye complete website with digital menu.\n\n# Features\n- Category wise menu\n- WhatsApp se order\n- Google Maps location',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 4999,
//       oldPrice: 7499,
//       rentEnabled: true,
//       rentPrice: 499,
//       rentPeriod: '/month',
//       features: 'Digital menu\nWhatsApp ordering\nPhoto gallery\nTable booking form\nGoogle Maps\nOffers section',
//       techStack: 'Next.js, Node.js',
//       tags: 'restaurant, cafe, food',
//       deliveryTime: '2-3 din',
//       badge: 'NEW',
//       featured: true,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000200000,
//     },
//     {
//       id: 'w_demo4',
//       slug: 'gym-fitness-website',
//       title: 'Gym & Fitness Website',
//       category: 'fitness',
//       shortDesc: 'Membership plans, trainers, timetable aur free-trial enquiry form.',
//       description:
//         '# Kya milega?\nGym aur fitness studios ke liye energetic website jo visitors ko members me convert kare.',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 3999,
//       oldPrice: 5999,
//       rentEnabled: true,
//       rentPrice: 399,
//       rentPeriod: '/month',
//       features: 'Membership plans\nTrainer profiles\nClass timetable\nBMI calculator\nEnquiry form',
//       techStack: 'Next.js, CSS',
//       tags: 'gym, fitness',
//       deliveryTime: '2-3 din',
//       badge: '',
//       featured: false,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000300000,
//     },
//     {
//       id: 'w_demo5',
//       slug: 'coaching-education-site',
//       title: 'Coaching & Education Website',
//       category: 'education',
//       shortDesc: 'Courses, faculty, results aur admission enquiry — coaching institutes ke liye.',
//       description:
//         '# Kya milega?\nCoaching centres, tutors aur online academies ke liye professional website.',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 5499,
//       oldPrice: 8499,
//       rentEnabled: true,
//       rentPrice: 549,
//       rentPeriod: '/month',
//       features: 'Course listing\nFaculty section\nResults showcase\nAdmission form\nBlog section',
//       techStack: 'Next.js, Node.js',
//       tags: 'coaching, education, school',
//       deliveryTime: '3-4 din',
//       badge: '',
//       featured: false,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000400000,
//     },
//     {
//       id: 'w_demo6',
//       slug: 'business-landing-page',
//       title: 'Business Landing Page',
//       category: 'business',
//       shortDesc: 'Ek powerful landing page jo visitors ko customers banaye. Lead form included.',
//       description:
//         '# Kya milega?\nSingle page, high-converting landing page jo kisi bhi business ke liye perfect hai.',
//       image: '',
//       gallery: '',
//       demoUrl: '',
//       buyEnabled: true,
//       buyPrice: 1999,
//       oldPrice: 2999,
//       rentEnabled: true,
//       rentPrice: 249,
//       rentPeriod: '/month',
//       features: 'Hero + CTA\nServices section\nTestimonials\nLead form\nWhatsApp button',
//       techStack: 'Next.js, CSS',
//       tags: 'landing, business',
//       deliveryTime: '1 din',
//       badge: 'BEST VALUE',
//       featured: false,
//       visible: true,
//       status: 'available',
//       createdAt: 1730000500000,
//     },
//   ],

//   services: [
//     { icon: '🛍️', title: 'Ready-Made Websites', desc: 'Pehle se bani premium websites — pasand karo, kharido aur jaldi live karo.' },
//     { icon: '🔑', title: 'Websites on Rent', desc: 'Kam budget? Monthly rent pe website lo, bina bade investment ke business shuru karo.' },
//     { icon: '🛠️', title: 'Custom Website Development', desc: 'Aapke idea ke hisaab se bilkul nayi website — design se launch tak.' },
//     { icon: '🚀', title: 'Hosting & Domain Help', desc: 'Domain, hosting aur live karne ka pura setup hum sambhal lete hain.' },
//     { icon: '🎨', title: 'Redesign & Upgrade', desc: 'Purani website ko modern, fast aur mobile-friendly banwao.' },
//     { icon: '💬', title: 'Maintenance & Support', desc: 'Update, bug fix aur changes ke liye WhatsApp pe seedha support.' },
//   ],

//   steps: [
//     { title: 'Website Chuno', desc: 'Collection me se apni pasand ki website select karo ya custom request bhejo.' },
//     { title: 'WhatsApp pe Baat', desc: 'Buy / Rent button dabao — seedha mujhse WhatsApp pe baat hogi.' },
//     { title: 'Customize & Payment', desc: 'Aapka naam, logo, colors aur content set karte hain. Phir payment.' },
//     { title: 'Website Live!', desc: 'Delivery ke baad aapki website live — saath me support bhi.' },
//   ],

//   faqs: [
//     { q: 'Website kharidne ke baad kya milega?', a: 'Aapko website ka pura source code / ya live setup (deal ke hisaab se), customization aur basic support milta hai.' },
//     { q: 'Rent pe website kaise kaam karti hai?', a: 'Aap monthly rent dete ho aur website aapke naam / content ke saath live rehti hai. Rent band karne pe website hata di jati hai. Details Rental Policy me hain.' },
//     { q: 'Kya hum apne hisaab se changes karwa sakte hain?', a: 'Haan! Logo, colors, text, images — sab customize hota hai. Bade changes ke liye alag se quote diya jata hai.' },
//     { q: 'Payment kaise karna hota hai?', a: 'UPI / bank transfer se. Pehle WhatsApp pe baat hoti hai, phir payment details di jati hain.' },
//     { q: 'Delivery me kitna time lagta hai?', a: 'Ready-made websites 1-5 din me. Custom website ka time project ke hisaab se alag hota hai.' },
//   ],

//   testimonials: [
//     { name: 'Rohit S.', role: 'Cafe Owner', text: 'Bahut fast delivery mili aur website ekdum professional lagti hai. Customers ko menu dikhana ab easy ho gaya.', rating: 5 },
//     { name: 'Neha K.', role: 'Freelancer', text: 'Rent pe portfolio liya — low budget me high quality. Support bhi WhatsApp pe turant mila.', rating: 5 },
//     { name: 'Aman V.', role: 'Shop Owner', text: 'Store website ne mera online business shuru kar diya. Pricing bhi honest thi.', rating: 4 },
//   ],

//   policies: [
//     {
//       slug: 'privacy-policy',
//       title: 'Privacy Policy',
//       visible: true,
//       content:
//         'Last updated: is website ke admin panel se update hota hai.\n\n# 1. Hum kya information lete hain\nJab aap enquiry form bharte ho ya WhatsApp pe contact karte ho, hum aapka naam, phone number aur message save karte hain taaki aapse baat kar saken.\n\n# 2. Information ka use\n- Aapki enquiry ka reply dene ke liye\n- Order aur delivery process karne ke liye\n- Service better banane ke liye\n\n# 3. Information share nahi karte\n{{brand}} aapki personal information kisi third party ko bechta ya share nahi karta, sirf legal requirement ko chhodkar.\n\n# 4. Data security\nHum aapki information ko surakshit rakhne ki puri koshish karte hain, lekin internet par 100% security guarantee nahi di ja sakti.\n\n# 5. Cookies\nWebsite basic analytics aur better experience ke liye cookies / local storage use kar sakti hai.\n\n# 6. Data delete karwana\nAgar aap apna data delete karwana chahte ho to WhatsApp ({{whatsapp}}) pe message karo.\n\n# 7. Contact\nSawal ho to {{whatsapp}} pe WhatsApp karo.',
//     },
//     {
//       slug: 'terms-and-conditions',
//       title: 'Terms & Conditions',
//       visible: true,
//       content:
//         '{{brand}} ki website use karke aap in terms ko accept karte ho.\n\n# 1. Services\n{{brand}} ready-made websites ki sale, rental aur custom website development ki service deta hai.\n\n# 2. Pricing\n- Website par dikhayi gayi prices indicative hain aur bina notice ke badal sakti hain.\n- Final price WhatsApp par confirm hone ke baad hi valid hogi.\n\n# 3. Ownership\n- Purchase ki gayi website ke rights deal me tay hue terms ke hisaab se transfer hote hain.\n- Rent ki gayi website ki ownership {{brand}} ke paas rehti hai.\n- Original design / template ko dobara bechna ya resell karna bina permission allowed nahi hai.\n\n# 4. Customer ki zimmedari\n- Customer apna content (text, images, logo) dene ke liye zimmedar hai.\n- Illegal, adult, fraud ya kisi ko nuksan pahunchane wale content ke liye website use nahi ho sakti.\n\n# 5. Service rokna\nTerms todne par {{brand}} bina notice ke service band kar sakta hai.\n\n# 6. Liability\nHum website ke use se hone wale kisi indirect nuksan ke liye zimmedar nahi honge.\n\n# 7. Changes\nHum kabhi bhi in terms ko update kar sakte hain.',
//     },
//     {
//       slug: 'refund-policy',
//       title: 'Refund & Cancellation Policy',
//       visible: true,
//       content:
//         '# 1. Ready-made websites (Purchase)\n- Digital product hone ki wajah se delivery ke baad refund nahi diya jata.\n- Agar website me koi technical problem aati hai jo hum theek nahi kar pate, to case-by-case refund consider kiya ja sakta hai.\n\n# 2. Custom website\n- Kaam shuru hone se pehle cancel karne par advance wapas ho sakta hai (processing charges kat sakte hain).\n- Kaam shuru hone ke baad done hui work ke hisaab se amount adjust hoga.\n\n# 3. Rental\n- Rent advance me liya jata hai aur chalu mahine ka rent refundable nahi hota.\n- Aap agle mahine se rent band kar sakte ho, uske liye pehle se WhatsApp par inform karna hoga.\n\n# 4. Refund process\nRefund approve hone par 5-7 working days me original payment method / UPI par bhej diya jata hai.\n\n# 5. Request kaise karein\nWhatsApp ({{whatsapp}}) par apna order detail aur reason bhejo.',
//     },
//     {
//       slug: 'rental-policy',
//       title: 'Website Rental Policy',
//       visible: true,
//       content:
//         '# 1. Rent kaise kaam karta hai\nRent par website lene par aapko website monthly fee ke badle me milti hai. Website aapke naam, logo aur content ke saath customize hoti hai.\n\n# 2. Payment\n- Rent har mahine advance me dena hota hai.\n- Time par payment na hone par website temporarily band ho sakti hai.\n\n# 3. Ownership\nRent ki website ki ownership {{brand}} ke paas rehti hai. Source code aapko transfer nahi hota.\n\n# 4. Customization\nBasic customization (naam, logo, colors, text) rent me included hai. Bade changes ke liye alag charges lag sakte hain.\n\n# 5. Hosting\nRent me hosting included hai (jab tak plan me alag se likha na ho). Custom domain ka kharcha customer ka hoga.\n\n# 6. Cancel karna\nAap kabhi bhi cancel kar sakte ho. Cancel ke baad website hata di jayegi aur data delete ho jayega.\n\n# 7. Misuse\nIllegal ya galat use par bina notice ke website band ki ja sakti hai.',
//     },
//     {
//       slug: 'delivery-policy',
//       title: 'Payment & Delivery Policy',
//       visible: true,
//       content:
//         '# Payment\n- Payment UPI ya bank transfer se li jati hai.\n- Pehle WhatsApp par deal confirm hoti hai, uske baad payment details share ki jati hain.\n- Custom projects me 50% advance aur 50% delivery se pehle liya ja sakta hai.\n\n# Delivery\n- Ready-made website: 1-5 working days (customization ke hisaab se).\n- Custom website: project ke scope ke hisaab se, quote ke time bata diya jata hai.\n- Delivery digital hoti hai — live link ya files WhatsApp / email par di jati hain.\n\n# Delay\nAgar customer ka content / details late milti hain to delivery time utna badh sakta hai.',
//     },
//     {
//       slug: 'support-policy',
//       title: 'Support Policy',
//       visible: true,
//       content:
//         '# Support timings\n{{brand}} ka support WhatsApp par milta hai: {{whatsapp}}\n\n# Kya support me included hai\n- Website setup me madad\n- Bug fix (hamari galti se aayi problem)\n- Chhote text / image changes (plan ke hisaab se)\n\n# Kya included nahi hai\n- Naye features / pages banwana\n- Third-party service ki problems (domain, hosting provider, payment gateway)\n\n# Response time\nAam taur par 24 ghante ke andar reply diya jata hai.',
//     },
//   ],
// };
