import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.admin': 'Admin Panel',
    'hero.badge': '#1 Custom Apparel',
    'hero.title': 'Elevate Your Brand with Premium Custom Clothing',
    'hero.subtitle': 'High-quality convection services for businesses, communities, and events. We bring your vision to life with precision and style.',
    'hero.catalogBtn': 'View Catalog',
    'hero.contactBtn': 'Contact Us',
    'feature.1.title': 'Premium Quality',
    'feature.1.desc': 'Using only the best fabrics and meticulous stitching techniques.',
    'feature.2.title': 'Guaranteed Results',
    'feature.2.desc': '100% satisfaction guarantee on all our custom print & embroidery.',
    'feature.3.title': 'On-Time Delivery',
    'feature.3.desc': 'Fast turnaround times to meet your strict event deadlines.',
    'catalog.title': 'Our Custom Catalog',
    'catalog.desc': 'Explore our most popular customizable garments.',
    'catalog.empty': 'No products available at the moment. Please check back later.',
    'product.add': 'Add',
    'footer.desc': 'Premium custom apparel manufacturing for businesses, events, and individuals. High quality, delivered on time.',
    'footer.links': 'Quick Links',
    'footer.products': 'Products',
    'footer.about': 'About Us',
    'footer.contactUs': 'Contact',
    'footer.contactHeader': 'Contact Us',
    'footer.rights': 'All rights reserved.',
  },
  id: {
    'nav.home': 'Beranda',
    'nav.admin': 'Panel Admin',
    'hero.badge': '#1 Pilihan Konveksi',
    'hero.title': 'Tingkatkan Merek Anda dengan Pakaian Kustom Premium',
    'hero.subtitle': 'Layanan konveksi berkualitas tinggi untuk bisnis, komunitas, dan acara. Kami mewujudkan visi Anda dengan presisi dan gaya.',
    'hero.catalogBtn': 'Lihat Katalog',
    'hero.contactBtn': 'Hubungi Kami',
    'feature.1.title': 'Kualitas Premium',
    'feature.1.desc': 'Menggunakan kain terbaik dan teknik jahitan yang sangat teliti.',
    'feature.2.title': 'Hasil Terjamin',
    'feature.2.desc': 'Garansi kepuasan 100% pada semua cetakan & bordir kustom kami.',
    'feature.3.title': 'Tepat Waktu',
    'feature.3.desc': 'Waktu pengerjaan cepat untuk memenuhi tenggat waktu acara Anda.',
    'catalog.title': 'Katalog Kustom Kami',
    'catalog.desc': 'Jelajahi pakaian kustom kami yang paling populer.',
    'catalog.empty': 'Belum ada produk saat ini. Silakan periksa kembali nanti.',
    'product.add': 'Tambah',
    'footer.desc': 'Manufaktur pakaian kustom premium untuk bisnis, acara, dan individu. Kualitas tinggi, pengerjaan tepat waktu.',
    'footer.links': 'Tautan Cepat',
    'footer.products': 'Produk',
    'footer.about': 'Tentang Kami',
    'footer.contactUs': 'Kontak',
    'footer.contactHeader': 'Hubungi Kami',
    'footer.rights': 'Hak Cipta Dilindungi.',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('konveksi_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('konveksi_lang', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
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
