import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    reviews: 'Reviews',
    contact: 'Contact',
    callNow: 'Call Now',
    
    // Hero
    heroTitle: 'Expert Business Consulting',
    heroSubtitle: 'in Patna, Bihar',
    heroDescription: 'Trusted guidance for your business growth. From startup consulting to financial planning, we help entrepreneurs succeed.',
    getConsultation: 'Get Business Consultation',
    whatsappChat: 'WhatsApp Chat',
    rating: 'Rating',
    happyClients: 'Happy Clients',
    yearsExperience: 'Years Experience',
    
    // About
    aboutTitle: 'About Aashish Business Consultant',
    aboutDescription: 'With years of dedicated experience in business consulting, we have helped hundreds of entrepreneurs and businesses in Patna and Bihar achieve their goals. Our expertise spans across startup guidance, financial planning, and government registrations.',
    aboutPoint1: 'Personalized business strategies',
    aboutPoint2: 'Expert financial guidance',
    aboutPoint3: 'Government compliance support',
    aboutPoint4: 'Startup mentorship programs',
    
    // Services
    servicesTitle: 'Our Services',
    servicesSubtitle: 'Comprehensive business solutions tailored for your success',
    service1Title: 'Business Consulting',
    service1Desc: 'Strategic planning and business development advice to help your company grow and thrive in competitive markets.',
    service2Title: 'Startup Guidance',
    service2Desc: 'Complete support for new entrepreneurs from idea validation to market launch and scaling strategies.',
    service3Title: 'Financial Planning',
    service3Desc: 'Expert financial advice including budgeting, investment planning, and cash flow management.',
    service4Title: 'Government Registration',
    service4Desc: 'Assistance with GST, MSME, company registration, and other compliance requirements.',
    
    // Reviews
    reviewsTitle: 'What Our Clients Say',
    reviewsSubtitle: 'Read reviews from satisfied business owners',
    writeReview: 'Write a Review',
    submitReview: 'Submit Review',
    yourName: 'Your Name',
    yourRating: 'Your Rating',
    yourReview: 'Your Review',
    reviewPlaceholder: 'Share your experience with our consulting services...',
    reviewSubmitted: 'Thank you! Your review has been submitted for approval.',
    noReviews: 'No reviews yet. Be the first to share your experience!',
    
    // Contact
    contactTitle: 'Contact Us',
    contactSubtitle: 'Get in touch for a free consultation',
    sendMessage: 'Send Message',
    yourEmail: 'Your Email',
    yourPhone: 'Your Phone',
    yourMessage: 'Your Message',
    messagePlaceholder: 'Tell us about your business needs...',
    messageSent: 'Message sent successfully! We will contact you soon.',
    address: 'Address',
    phone: 'Phone',
    businessHours: 'Business Hours',
    openHours: 'Mon - Sat: 9:00 AM - 6:30 PM',
    closed: 'Sunday: Closed',
    visitOffice: 'Visit Our Office',
    
    // Footer
    footerTagline: 'Your trusted partner for business growth in Bihar',
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Info',
    followUs: 'Follow Us',
    allRights: 'All rights reserved',
    
    // Admin
    adminLogin: 'Admin Login',
    password: 'Password',
    login: 'Login',
    dashboard: 'Dashboard',
    inquiries: 'Inquiries',
    manageReviews: 'Manage Reviews',
    logout: 'Logout',
    totalInquiries: 'Total Inquiries',
    unreadInquiries: 'Unread',
    pendingReviews: 'Pending Reviews',
    approvedReviews: 'Approved',
    avgRating: 'Avg Rating',
    approve: 'Approve',
    reject: 'Reject',
    delete: 'Delete',
    markRead: 'Mark as Read',
    noInquiries: 'No inquiries yet',
    noPendingReviews: 'No pending reviews',
  },
  hi: {
    // Navigation
    home: 'होम',
    about: 'हमारे बारे में',
    services: 'सेवाएं',
    reviews: 'समीक्षाएं',
    contact: 'संपर्क करें',
    callNow: 'अभी कॉल करें',
    
    // Hero
    heroTitle: 'विशेषज्ञ बिजनेस कंसल्टिंग',
    heroSubtitle: 'पटना, बिहार में',
    heroDescription: 'आपके व्यवसाय की वृद्धि के लिए विश्वसनीय मार्गदर्शन। स्टार्टअप परामर्श से लेकर वित्तीय योजना तक, हम उद्यमियों को सफल होने में मदद करते हैं।',
    getConsultation: 'बिजनेस परामर्श प्राप्त करें',
    whatsappChat: 'व्हाट्सएप चैट',
    rating: 'रेटिंग',
    happyClients: 'खुश ग्राहक',
    yearsExperience: 'वर्षों का अनुभव',
    
    // About
    aboutTitle: 'आशीष बिजनेस कंसल्टेंट के बारे में',
    aboutDescription: 'व्यवसाय परामर्श में वर्षों के समर्पित अनुभव के साथ, हमने पटना और बिहार में सैकड़ों उद्यमियों और व्यवसायों को उनके लक्ष्य प्राप्त करने में मदद की है। हमारी विशेषज्ञता स्टार्टअप मार्गदर्शन, वित्तीय योजना और सरकारी पंजीकरण में फैली हुई है।',
    aboutPoint1: 'व्यक्तिगत व्यवसाय रणनीतियाँ',
    aboutPoint2: 'विशेषज्ञ वित्तीय मार्गदर्शन',
    aboutPoint3: 'सरकारी अनुपालन सहायता',
    aboutPoint4: 'स्टार्टअप मेंटरशिप कार्यक्रम',
    
    // Services
    servicesTitle: 'हमारी सेवाएं',
    servicesSubtitle: 'आपकी सफलता के लिए व्यापक व्यवसाय समाधान',
    service1Title: 'बिजनेस कंसल्टिंग',
    service1Desc: 'आपकी कंपनी को प्रतिस्पर्धी बाजारों में बढ़ने और फलने-फूलने में मदद करने के लिए रणनीतिक योजना और व्यवसाय विकास सलाह।',
    service2Title: 'स्टार्टअप मार्गदर्शन',
    service2Desc: 'नए उद्यमियों के लिए विचार सत्यापन से लेकर बाजार लॉन्च और स्केलिंग रणनीतियों तक पूर्ण समर्थन।',
    service3Title: 'वित्तीय योजना',
    service3Desc: 'बजट, निवेश योजना और नकदी प्रवाह प्रबंधन सहित विशेषज्ञ वित्तीय सलाह।',
    service4Title: 'सरकारी पंजीकरण',
    service4Desc: 'GST, MSME, कंपनी पंजीकरण और अन्य अनुपालन आवश्यकताओं में सहायता।',
    
    // Reviews
    reviewsTitle: 'हमारे ग्राहक क्या कहते हैं',
    reviewsSubtitle: 'संतुष्ट व्यवसाय मालिकों की समीक्षाएं पढ़ें',
    writeReview: 'समीक्षा लिखें',
    submitReview: 'समीक्षा जमा करें',
    yourName: 'आपका नाम',
    yourRating: 'आपकी रेटिंग',
    yourReview: 'आपकी समीक्षा',
    reviewPlaceholder: 'हमारी परामर्श सेवाओं के साथ अपना अनुभव साझा करें...',
    reviewSubmitted: 'धन्यवाद! आपकी समीक्षा अनुमोदन के लिए जमा कर दी गई है।',
    noReviews: 'अभी तक कोई समीक्षा नहीं। अपना अनुभव साझा करने वाले पहले व्यक्ति बनें!',
    
    // Contact
    contactTitle: 'संपर्क करें',
    contactSubtitle: 'मुफ्त परामर्श के लिए संपर्क करें',
    sendMessage: 'संदेश भेजें',
    yourEmail: 'आपका ईमेल',
    yourPhone: 'आपका फोन',
    yourMessage: 'आपका संदेश',
    messagePlaceholder: 'हमें अपनी व्यावसायिक जरूरतों के बारे में बताएं...',
    messageSent: 'संदेश सफलतापूर्वक भेजा गया! हम जल्द ही आपसे संपर्क करेंगे।',
    address: 'पता',
    phone: 'फोन',
    businessHours: 'व्यापार के घंटे',
    openHours: 'सोम - शनि: सुबह 9:00 - शाम 6:30',
    closed: 'रविवार: बंद',
    visitOffice: 'हमारे कार्यालय पर जाएं',
    
    // Footer
    footerTagline: 'बिहार में व्यवसाय वृद्धि के लिए आपका विश्वसनीय साथी',
    quickLinks: 'त्वरित लिंक',
    contactInfo: 'संपर्क जानकारी',
    followUs: 'हमें फॉलो करें',
    allRights: 'सर्वाधिकार सुरक्षित',
    
    // Admin
    adminLogin: 'एडमिन लॉगिन',
    password: 'पासवर्ड',
    login: 'लॉगिन',
    dashboard: 'डैशबोर्ड',
    inquiries: 'पूछताछ',
    manageReviews: 'समीक्षाएं प्रबंधित करें',
    logout: 'लॉगआउट',
    totalInquiries: 'कुल पूछताछ',
    unreadInquiries: 'अपठित',
    pendingReviews: 'लंबित समीक्षाएं',
    approvedReviews: 'स्वीकृत',
    avgRating: 'औसत रेटिंग',
    approve: 'स्वीकृत करें',
    reject: 'अस्वीकार करें',
    delete: 'हटाएं',
    markRead: 'पढ़ा हुआ चिह्नित करें',
    noInquiries: 'अभी तक कोई पूछताछ नहीं',
    noPendingReviews: 'कोई लंबित समीक्षा नहीं',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  
  const t = (key) => translations[language][key] || key;
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
