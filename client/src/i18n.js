
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      brand: 'SecureCommunity',
      subtitle: 'CYBER HELP PORTAL',
      nav: {
        home: 'Home',
        awareness: 'Cyber Awareness',
        help: 'Get Help',
        resources: 'Resources',
        login: 'Login'
      },
      hero: {
        badge: 'YOUR SAFETY. OUR PRIORITY.',
        title: 'Navigate the digital world with',
        accent: 'confidence.',
        description: 'A safer internet starts with awareness. Get trusted cybersecurity guidance, multilingual assistance and support when you need it.',
        help: 'Get Cyber Help',
        chat: 'Chat with AI',
        trust: 'Making digital safety accessible to everyone.'
      },
      safety: {
        title: 'Your safety matters.',
        label: 'DIGITAL PROTECTION',
        account: 'Secure your accounts',
        accountDesc: 'Build stronger digital habits',
        threats: 'Understand online threats',
        threatsDesc: 'Stay informed and aware',
        guidance: 'Get guidance when needed',
        guidanceDesc: 'Help in your preferred language'
      },
      features: {
        eyebrow: 'YOUR DIGITAL SAFETY STARTS HERE',
        title: 'How can we help you today?',
        description: 'Whether you want to learn, protect yourself or need help with an incident, we are here for you.',
        awareness: 'Cyber Awareness',
        awarenessDesc: 'Understand online threats, identify scams and learn how to stay protected.',
        immediate: 'Get Immediate Help',
        immediateDesc: 'Get step-by-step guidance for phishing, online fraud and compromised accounts.',
        assistant: 'AI Cyber Assistant',
        assistantDesc: 'Ask questions and receive easy-to-understand cybersecurity guidance.',
        explore: 'Explore'
      },
      languages: {
        eyebrow: 'INCLUSIVE DIGITAL SAFETY',
        title: 'Safety without language barriers.',
        description: 'Access cybersecurity guidance in the language you understand best.',
        choose: 'Choose your preferred language',
        english: 'English',
        hindi: 'Hindi',
        assamese: 'Assamese'
      },
      resources: {
        eyebrow: 'STAY INFORMED. STAY PROTECTED.',
        title: 'Knowledge is your first line of defence.',
        description: 'Explore practical resources designed to help you make safer decisions online.',
        account: 'Account Security',
        accountDesc: 'Protect your identity and online accounts.',
        fraud: 'Online Fraud Awareness',
        fraudDesc: 'Recognise suspicious links, calls and messages.',
        response: 'Incident Response',
        responseDesc: 'Know what to do when something goes wrong.',
        learn: 'Learn more'
      },
      assistant: {
        eyebrow: 'CYBER ASSISTANT',
        title: 'Need help navigating the digital world?',
        description: 'Our multilingual cyber assistant helps explain digital threats in simple language.',
        button: 'Chat with our assistant',
        coming: 'The AI Cyber Assistant will be available soon.'
      },
      footer: {
        description: 'Building a safer digital community, one person at a time.',
        copyright: 'All rights reserved.'
      },
      common: {
        language: 'Language',
        menu: 'Open menu'
      }
    }
  },

  hi: {
    translation: {
      brand: 'सिक्योर कम्युनिटी',
      subtitle: 'साइबर सहायता पोर्टल',
      nav: {
        home: 'होम',
        awareness: 'साइबर जागरूकता',
        help: 'सहायता प्राप्त करें',
        resources: 'संसाधन',
        login: 'लॉगिन'
      },
      hero: {
        badge: 'आपकी सुरक्षा, हमारी प्राथमिकता।',
        title: 'डिजिटल दुनिया में आगे बढ़ें',
        accent: 'आत्मविश्वास के साथ।',
        description: 'सुरक्षित इंटरनेट की शुरुआत जागरूकता से होती है। विश्वसनीय साइबर सुरक्षा मार्गदर्शन और आपकी भाषा में सहायता प्राप्त करें।',
        help: 'साइबर सहायता लें',
        chat: 'AI से बात करें',
        trust: 'डिजिटल सुरक्षा सभी के लिए सुलभ बनाना।'
      },
      safety: {
        title: 'आपकी सुरक्षा महत्वपूर्ण है।',
        label: 'डिजिटल सुरक्षा',
        account: 'अपने अकाउंट सुरक्षित रखें',
        accountDesc: 'बेहतर डिजिटल आदतें अपनाएँ',
        threats: 'ऑनलाइन खतरों को समझें',
        threatsDesc: 'जानकारी रखें और सतर्क रहें',
        guidance: 'ज़रूरत पड़ने पर सहायता पाएँ',
        guidanceDesc: 'अपनी पसंदीदा भाषा में सहायता'
      },
      features: {
        eyebrow: 'आपकी डिजिटल सुरक्षा यहाँ से शुरू होती है',
        title: 'आज हम आपकी कैसे मदद कर सकते हैं?',
        description: 'सीखें, खुद को सुरक्षित रखें या किसी साइबर घटना में सहायता प्राप्त करें।',
        awareness: 'साइबर जागरूकता',
        awarenessDesc: 'ऑनलाइन खतरों और धोखाधड़ी को पहचानना सीखें।',
        immediate: 'तुरंत सहायता',
        immediateDesc: 'फिशिंग और ऑनलाइन धोखाधड़ी से निपटने के लिए मार्गदर्शन प्राप्त करें।',
        assistant: 'AI साइबर सहायक',
        assistantDesc: 'सवाल पूछें और साइबर सुरक्षा के सरल जवाब पाएँ।',
        explore: 'जानें'
      },
      languages: {
        eyebrow: 'सबके लिए डिजिटल सुरक्षा',
        title: 'भाषा की कोई बाधा नहीं।',
        description: 'अपनी समझ की भाषा में साइबर सुरक्षा मार्गदर्शन पाएँ।',
        choose: 'अपनी पसंदीदा भाषा चुनें',
        english: 'अंग्रेज़ी',
        hindi: 'हिंदी',
        assamese: 'असमिया'
      },
      resources: {
        eyebrow: 'जानकारी रखें। सुरक्षित रहें।',
        title: 'ज्ञान आपकी पहली सुरक्षा है।',
        description: 'ऑनलाइन सुरक्षित निर्णय लेने के लिए उपयोगी संसाधन देखें।',
        account: 'अकाउंट सुरक्षा',
        accountDesc: 'अपनी पहचान और ऑनलाइन अकाउंट सुरक्षित रखें।',
        fraud: 'ऑनलाइन धोखाधड़ी जागरूकता',
        fraudDesc: 'संदिग्ध लिंक, कॉल और संदेश पहचानें।',
        response: 'घटना पर प्रतिक्रिया',
        responseDesc: 'समस्या होने पर क्या करना है, जानें।',
        learn: 'और जानें'
      },
      assistant: {
        eyebrow: 'साइबर सहायक',
        title: 'डिजिटल दुनिया में सहायता चाहिए?',
        description: 'हमारा बहुभाषी साइबर सहायक डिजिटल खतरों को सरल भाषा में समझाने में मदद करेगा।',
        button: 'सहायक से बात करें',
        coming: 'AI साइबर सहायक जल्द उपलब्ध होगा।'
      },
      footer: {
        description: 'हर व्यक्ति के साथ एक सुरक्षित डिजिटल समुदाय का निर्माण।',
        copyright: 'सर्वाधिकार सुरक्षित।'
      },
      common: {
        language: 'भाषा',
        menu: 'मेनू खोलें'
      }
    }
  },

  as: {
    translation: {
      brand: 'ছিকিউৰ কমিউনিটি',
      subtitle: 'চাইবাৰ সহায়তা পৰ্টেল',
      nav: {
        home: 'মুখ্য পৃষ্ঠা',
        awareness: 'চাইবাৰ সজাগতা',
        help: 'সহায়তা লাভ কৰক',
        resources: 'সমল',
        login: 'লগইন'
      },
      hero: {
        badge: 'আপোনাৰ সুৰক্ষা আমাৰ অগ্ৰাধিকাৰ।',
        title: 'ডিজিটেল পৃথিৱীত আগবাঢ়ক',
        accent: 'আত্মবিশ্বাসেৰে।',
        description: 'সুৰক্ষিত ইণ্টাৰনেটৰ আৰম্ভণি সজাগতাৰ পৰা হয়। বিশ্বাসযোগ্য চাইবাৰ সুৰক্ষা পৰামৰ্শ আৰু আপোনাৰ ভাষাত সহায় লাভ কৰক।',
        help: 'চাইবাৰ সহায় লওক',
        chat: 'AI ৰ সৈতে কথা পাতক',
        trust: 'সকলোৰে বাবে ডিজিটেল সুৰক্ষা।'
      },
      safety: {
        title: 'আপোনাৰ সুৰক্ষা গুৰুত্বপূৰ্ণ।',
        label: 'ডিজিটেল সুৰক্ষা',
        account: 'আপোনাৰ একাউণ্ট সুৰক্ষিত ৰাখক',
        accountDesc: 'উন্নত ডিজিটেল অভ্যাস গঢ়ি তোলক',
        threats: 'অনলাইন বিপদসমূহ বুজি লওক',
        threatsDesc: 'সজাগ আৰু অৱগত থাকক',
        guidance: 'প্ৰয়োজনত সহায় লাভ কৰক',
        guidanceDesc: 'আপোনাৰ পছন্দৰ ভাষাত সহায়'
      },
      features: {
        eyebrow: 'আপোনাৰ ডিজিটেল সুৰক্ষা ইয়াৰ পৰাই আৰম্ভ',
        title: 'আজি আমি আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?',
        description: 'শিকক, নিজকে সুৰক্ষিত ৰাখক অথবা চাইবাৰ ঘটনাত সহায় লাভ কৰক।',
        awareness: 'চাইবাৰ সজাগতা',
        awarenessDesc: 'অনলাইন বিপদ আৰু প্ৰৱঞ্চনা চিনাক্ত কৰিবলৈ শিকক।',
        immediate: 'তৎক্ষণাত সহায়',
        immediateDesc: 'ফিছিং আৰু অনলাইন জালিয়াতিৰ ক্ষেত্ৰত নিৰ্দেশনা লাভ কৰক।',
        assistant: 'AI চাইবাৰ সহায়ক',
        assistantDesc: 'প্ৰশ্ন সুধক আৰু চাইবাৰ সুৰক্ষাৰ সহজ উত্তৰ লাভ কৰক।',
        explore: 'জানক'
      },
      languages: {
        eyebrow: 'সকলোৰে বাবে ডিজিটেল সুৰক্ষা',
        title: 'ভাষাৰ কোনো বাধা নাই।',
        description: 'আপোনাৰ বুজি পোৱা ভাষাত চাইবাৰ সুৰক্ষাৰ পৰামৰ্শ লাভ কৰক।',
        choose: 'আপোনাৰ পছন্দৰ ভাষা বাছনি কৰক',
        english: 'ইংৰাজী',
        hindi: 'হিন্দী',
        assamese: 'অসমীয়া'
      },
      resources: {
        eyebrow: 'সজাগ থাকক। সুৰক্ষিত থাকক।',
        title: 'জ্ঞানেই আপোনাৰ প্ৰথম সুৰক্ষা।',
        description: 'অনলাইনত সুৰক্ষিত সিদ্ধান্ত ল’বলৈ ব্যৱহাৰিক সমল চাওক।',
        account: 'একাউণ্টৰ সুৰক্ষা',
        accountDesc: 'আপোনাৰ পৰিচয় আৰু অনলাইন একাউণ্ট সুৰক্ষিত ৰাখক।',
        fraud: 'অনলাইন প্ৰৱঞ্চনাৰ সজাগতা',
        fraudDesc: 'সন্দেহজনক লিংক, ফোন আৰু বাৰ্তা চিনাক্ত কৰক।',
        response: 'ঘটনাৰ প্ৰতিক্ৰিয়া',
        responseDesc: 'সমস্যা হ’লে কি কৰিব লাগে জানি লওক।',
        learn: 'অধিক জানক'
      },
      assistant: {
        eyebrow: 'চাইবাৰ সহায়ক',
        title: 'ডিজিটেল পৃথিৱীত সহায়ৰ প্ৰয়োজন নেকি?',
        description: 'আমাৰ বহুভাষিক চাইবাৰ সহায়কে ডিজিটেল বিপদসমূহ সহজ ভাষাত বুজিবলৈ সহায় কৰিব।',
        button: 'সহায়কৰ সৈতে কথা পাতক',
        coming: 'AI চাইবাৰ সহায়ক অতি সোনকালে উপলব্ধ হ’ব।'
      },
      footer: {
        description: 'প্ৰতিজন ব্যক্তিৰ বাবে এক সুৰক্ষিত ডিজিটেল সমাজ গঢ়ি তোলা।',
        copyright: 'সৰ্বস্বত্ব সংৰক্ষিত।'
      },
      common: {
        language: 'ভাষা',
        menu: 'মেনু খোলক'
      }
    }
  }
}

const savedLanguage = localStorage.getItem('sc-portal-language') || 'en'

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: ['en', 'hi', 'as'].includes(savedLanguage) ? savedLanguage : 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n
