// TECHSETU: Smart Citizen Assistance - Verified 6-Category Multilingual Dataset

const LAST_UPDATED_LABEL = {
  en: "December 2026",
  mr: "डिसेंबर २०२६",
  hi: "दिसंबर 2026"
};

const SECTION_META = {
  schemes: {
    id: "schemes",
    color: "blue",
    title: {
      en: "Government Schemes (Central & Maharashtra)",
      mr: "सरकारी योजना (केंद्र व महाराष्ट्र राज्य)",
      hi: "सरकारी योजनाएं (केंद्र एवं महाराष्ट्र राज्य)"
    },
    subtitle: {
      en: "Senior citizen pensions, welfare support, eligibility, documents, and step-by-step official application guides.",
      mr: "ज्येष्ठ नागरिक पेन्शन, कल्याणकारी योजना, पात्रता, कागदपत्रे आणि अधिकृत अर्ज प्रक्रिया.",
      hi: "वरिष्ठ नागरिक पेंशन, कल्याणकारी योजनाएं, पात्रता, दस्तावेज और आधिकारिक आवेदन चरण।"
    }
  },
  healthcare: {
    id: "healthcare",
    color: "green",
    title: {
      en: "Healthcare Services & PM Ayushman Card",
      mr: "आरोग्य सेवा आणि पीएम आयुष्मान कार्ड",
      hi: "स्वास्थ्य सेवाएं एवं पीएम आयुष्मान कार्ड"
    },
    subtitle: {
      en: "Health insurance cards, Maharashtra MJPJAY coverage, government hospital OPD booking, and affordable medicine centres.",
      mr: "आरोग्य विमा कार्ड, महात्मा फुले जन आरोग्य योजना, सरकारी रुग्णालय ओपीडी नोंदणी व स्वस्त औषध केंद्रे.",
      hi: "स्वास्थ्य बीमा कार्ड, महात्मा फुले जन आरोग्य योजना, सरकारी अस्पताल ओपीडी और सस्ती दवा केंद्र।"
    }
  },
  education: {
    id: "education",
    color: "blue",
    title: {
      en: "Education Services & Scholarships",
      mr: "शिक्षण सेवा आणि शिष्यवृत्ती",
      hi: "शिक्षा सेवाएं एवं छात्रवृत्तियां"
    },
    subtitle: {
      en: "National and Maharashtra scholarships, student financial assistance, admission portals, and free online courses.",
      mr: "राष्ट्रीय व महाडीबीटी शिष्यवृत्ती, विद्यार्थी आर्थिक मदत, प्रवेश पोर्टल व मोफत शिक्षण.",
      hi: "राष्ट्रीय एवं महाडीबीटी छात्रवृत्तियां, छात्र वित्तीय सहायता, प्रवेश जानकारी और मुफ्त कोर्स।"
    }
  },
  payments: {
    id: "payments",
    color: "green",
    title: {
      en: "Digital Payment & UPI Safety Guide",
      mr: "डिजिटल पेमेंट आणि यूपीआय सुरक्षा मार्गदर्शक",
      hi: "डिजिटल भुगतान और यूपीआई सुरक्षा गाइड"
    },
    subtitle: {
      en: "Beginner-friendly steps to use UPI apps, scan QR codes, check payment status, and avoid online fraud.",
      mr: "यूपीआय अ‍ॅप्स वापरणे, QR कोड स्कॅन करणे, पेमेंट स्थिती तपासणे व फसवणुकीपासून वाचण्याचे सोपे नियम.",
      hi: "यूपीआई ऐप का उपयोग, QR कोड स्कैन करना, भुगतान स्थिति जांचना और ऑनलाइन ठगी से बचाव के आसान चरण।"
    }
  },
  shopping: {
    id: "shopping",
    color: "blue",
    title: {
      en: "Online Shopping Assistance",
      mr: "ऑनलाइन खरेदी सहाय्य",
      hi: "ऑनलाइन खरीदारी सहायता"
    },
    subtitle: {
      en: "Step-by-step guide to search products, compare prices, order safely, track delivery, request refunds, and visit trusted stores.",
      mr: "वस्तू शोधणे, किंमत तुलना, सुरक्षित ऑर्डर, डिलिव्हरी ट्रॅकिंग, परतावा व विश्वासू शॉपिंग वेबसाइट्स.",
      hi: "सामान खोजना, कीमत तुलना, सुरक्षित ऑर्डर, डिलीवरी ट्रैक करना, रिफंड और भरोसेमंद शॉपिंग साइट्स।"
    }
  },
  services: {
    id: "services",
    color: "green",
    title: {
      en: "Other Essential Citizen Services",
      mr: "इतर अत्यावश्यक नागरिक सेवा",
      hi: "अन्य आवश्यक नागरिक सेवाएं"
    },
    subtitle: {
      en: "Aadhaar, PAN card, online electricity bills, IRCTC railway ticket booking, and Maharashtra certificate applications.",
      mr: "आधार कार्ड, पॅन कार्ड, वीज बिल भरणे, रेल्वे तिकीट बुकिंग व सरकारी दाखले अर्ज.",
      hi: "आधार कार्ड, पैन कार्ड, ऑनलाइन बिजली बिल, रेलवे टिकट बुकिंग और सरकारी प्रमाण पत्र।"
    }
  }
};

const SERVICE_ITEMS = [
  // ==================== A. GOVERNMENT SCHEMES ====================
  {
    id: "shravanbal-pension",
    section: "schemes",
    tags: ["maharashtra", "senior"],
    url: "https://aaplesarkar.mahaonline.gov.in/",
    urlLabel: {
      en: "Aaple Sarkar Maharashtra Portal",
      mr: "आपले सरकार महाराष्ट्र पोर्टल",
      hi: "आपले सरकार महाराष्ट्र पोर्टल"
    },
    title: {
      en: "Shravanbal Seva State Pension Scheme (Maharashtra)",
      mr: "श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना (महाराष्ट्र)",
      hi: "श्रवणबाल सेवा राज्य पेंशन योजना (महाराष्ट्र)"
    },
    summary: {
      en: "Monthly financial pension support by the Government of Maharashtra for needy senior citizens aged 65 years and above.",
      mr: "महाराष्ट्र शासनातर्फे ६५ वर्षे व त्यावरील गरजू ज्येष्ठ नागरिकांसाठी मासिक निवृत्तीवेतन (पेन्शन) योजना.",
      hi: "महाराष्ट्र सरकार द्वारा 65 वर्ष और उससे अधिक आयु के जरूरतमंद वरिष्ठ नागरिकों के लिए मासिक पेंशन योजना।"
    },
    eligibility: {
      en: "Permanent resident of Maharashtra for at least 15 years, aged 65+ years, belonging to BPL or annual family income within prescribed limit.",
      mr: "महाराष्ट्राचा किमान १५ वर्षे रहिवासी, वय ६५ वर्षे किंवा अधिक, दारिद्र्यरेषेखालील किंवा विहित वार्षिक उत्पन्न मर्यादेत.",
      hi: "कम से कम 15 वर्षों से महाराष्ट्र का निवासी, आयु 65+ वर्ष, बीपीएल या निर्धारित वार्षिक आय सीमा के भीतर।"
    },
    benefits: {
      en: "Monthly pension transferred directly to the senior citizen's Aadhaar-linked bank account (DBT).",
      mr: "लाभार्थी ज्येष्ठ नागरिकाच्या आधार-संलग्न बँक खात्यात थेट मासिक पेन्शन जमा होते.",
      hi: "लाभार्थी वरिष्ठ नागरिक के आधार-लिंक्ड बैंक खाते में सीधे मासिक पेंशन प्राप्त होती है।"
    },
    documents: {
      en: ["Aadhaar Card", "Age Proof / Birth Certificate", "Maharashtra Domicile (15 yrs)", "Income Certificate / Ration Card", "Bank Passbook"],
      mr: ["आधार कार्ड", "वयाचा दाखला", "महाराष्ट्र अधिवास प्रमाणपत्र (१५ वर्षे)", "उत्पन्नाचा दाखला / रेशन कार्ड", "बँक पासबुक"],
      hi: ["आधार कार्ड", "आयु प्रमाण पत्र", "महाराष्ट्र निवास प्रमाण (15 वर्ष)", "आय प्रमाण पत्र / राशन कार्ड", "बैंक पासबुक"]
    },
    steps: {
      en: [
        "Keep Aadhaar, age proof, income proof, and bank passbook ready.",
        "Visit the official Aaple Sarkar portal (aaplesarkar.mahaonline.gov.in) or nearest Maha e-Seva Kendra / Tehsil office.",
        "Select Social Justice & Special Assistance Department and choose 'Shravanbal Seva Yojana'.",
        "Fill out the form carefully, upload scanned documents, and submit.",
        "Save the Application ID to track approval status online."
      ],
      mr: [
        "आधार कार्ड, वयाचा दाखला, उत्पन्नाचा दाखला व बँक पासबुक तयार ठेवा.",
        "आपले सरकार पोर्टल (aaplesarkar.mahaonline.gov.in) उघडा किंवा जवळच्या महा ई-सेवा केंद्र / तहसील कार्यालयात जा.",
        "सामाजिक न्याय विभागामधून 'श्रावणबाळ सेवा राज्य निवृत्तीवेतन योजना' निवडा.",
        "अर्ज अचूक भरा, कागदपत्रे अपलोड करा आणि अर्ज सबमिट करा.",
        "स्थिती तपासण्यासाठी अर्ज क्रमांक (Application ID) जपून ठेवा."
      ],
      hi: [
        "आधार कार्ड, आयु प्रमाण, आय प्रमाण और बैंक पासबुक तैयार रखें।",
        "आधिकारिक आपले सरकार पोर्टल (aaplesarkar.mahaonline.gov.in) खोलें या नजदीकी महा ई-सेवा केंद्र जाएं।",
        "सामाजिक न्याय विभाग चुनकर 'श्रवणबाल सेवा योजना' पर क्लिक करें।",
        "फॉर्म भरें, दस्तावेज अपलोड करें और सबमिट करें।",
        "स्थिति जांचने के लिए आवेदन संख्या सुरक्षित रखें।"
      ]
    },
    safetyTip: {
      en: "Never pay bribes or share your bank PIN/OTP for pension approval. Track your form directly with your Application ID.",
      mr: "पेन्शन मंजुरीसाठी कोणालाही लाच देऊ नका आणि बँक पिन किंवा ओटीपी सांगू नका.",
      hi: "पेंशन स्वीकृति के लिए किसी को रिश्वत न दें और अपना बैंक पिन या ओटीपी साझा न करें।"
    }
  },
  {
    id: "ignoaps-pension",
    section: "schemes",
    tags: ["central", "senior"],
    url: "https://nsap.nic.in/",
    urlLabel: {
      en: "NSAP Official Portal",
      mr: "NSAP अधिकृत पोर्टल",
      hi: "NSAP आधिकारिक पोर्टल"
    },
    title: {
      en: "Indira Gandhi National Old Age Pension (IGNOAPS)",
      mr: "इंदिरा गांधी राष्ट्रीय वृद्धापकाळ निवृत्तीवेतन योजना (IGNOAPS)",
      hi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)"
    },
    summary: {
      en: "Central Government pension scheme under NSAP providing regular monthly financial support to senior citizens from low-income households.",
      mr: "केंद्र सरकारच्या NSAP अंतर्गत गरीब कुटुंबातील ज्येष्ठ नागरिकांना नियमित मासिक पेन्शन देणारी योजना.",
      hi: "केंद्र सरकार की एनएसएपी (NSAP) योजना जो कम आय वाले परिवारों के वरिष्ठ नागरिकों को मासिक पेंशन देती है।"
    },
    eligibility: {
      en: "Indian citizen aged 60 years or above belonging to a household below the poverty line (BPL) as per central/state criteria.",
      mr: "६० वर्षे किंवा त्यावरील भारतीय नागरिक जे केंद्र/राज्य निकषांनुसार दारिद्र्यरेषेखालील (BPL) कुटुंबातील आहेत.",
      hi: "60 वर्ष या उससे अधिक आयु के भारतीय नागरिक जो निर्धारित बीपीएल (BPL) श्रेणी में आते हैं।"
    },
    benefits: {
      en: "Monthly central pension assistance (plus state top-up where applicable) credited directly to the beneficiary's bank/post office account.",
      mr: "लाभार्थ्याच्या बँक किंवा पोस्ट ऑफिस खात्यात थेट मासिक केंद्रीय पेन्शन व राज्य हिस्सा जमा होतो.",
      hi: "लाभार्थी के बैंक या डाकघर खाते में सीधे मासिक पेंशन (केंद्र व राज्य अंश सहित) जमा की जाती है।"
    },
    documents: {
      en: ["Aadhaar Card", "Age Proof", "BPL Ration Card / Income Proof", "Bank / Post Office Passbook", "Passport Photo"],
      mr: ["आधार कार्ड", "वयाचा पुरावा", "बीपीएल रेशन कार्ड / उत्पन्न दाखला", "बँक / पोस्ट ऑफिस पासबुक", "फोटो"],
      hi: ["आधार कार्ड", "आयु प्रमाण पत्र", "बीपीएल कार्ड / आय प्रमाण", "बैंक / डाकघर पासबुक", "फोटो"]
    },
    steps: {
      en: [
        "Check eligibility and scheme guidelines at nsap.nic.in.",
        "Collect the pension application form from your Gram Panchayat, Municipal Ward Office, or State Social Welfare Office (or UMANG app).",
        "Attach self-attested copies of Aadhaar, age proof, BPL card, and bank passbook.",
        "Submit the completed form to the designated local officer and obtain a receipt.",
        "Check payment status using your Sanction Order / Aadhaar on the NSAP Beneficiary Portal."
      ],
      mr: [
        "nsap.nic.in वर जाऊन योजनेची पात्रता तपासा.",
        "ग्रामपंचायत, महापालिका प्रभाग कार्यालय किंवा समाजकल्याण कार्यालयातून अर्ज घ्या (किंवा UMANG अ‍ॅप वापरा).",
        "आधार, वयाचा दाखला, बीपीएल कार्ड व बँक पासबुकच्या प्रती जोडा.",
        "अर्ज संबंधित अधिकाऱ्याकडे जमा करून पोचपावती घ्या.",
        "NSAP पोर्टलवर तुमच्या पेन्शन पेमेंटची स्थिती तपासा."
      ],
      hi: [
        "nsap.nic.in पर योजना की पात्रता जांचें।",
        "ग्राम पंचायत, नगर निगम कार्यालय या समाज कल्याण विभाग से आवेदन फॉर्म लें (या UMANG ऐप उपयोग करें)।",
        "आधार, आयु प्रमाण, बीपीएल कार्ड और बैंक पासबुक की प्रति संलग्न करें।",
        "फॉर्म जमा करके रसीद प्राप्त करें।",
        "NSAP पोर्टल पर भुगतान स्थिति ऑनलाइन जांचें।"
      ]
    },
    safetyTip: {
      en: "Only use nsap.nic.in or official state/UMANG portals. Do not trust callers asking for a 'processing fee' to release pension.",
      mr: "फक्त nsap.nic.in किंवा अधिकृत सरकारी पोर्टल वापरा. पेन्शनसाठी 'प्रोसेसिंग फी' मागणाऱ्या कॉल्सवर विश्वास ठेवू नका.",
      hi: "केवल nsap.nic.in या आधिकारिक पोर्टल का उपयोग करें। पेंशन जारी करने के नाम पर पैसे मांगने वालों से सावधान रहें।"
    }
  },
  {
    id: "atal-pension",
    section: "schemes",
    tags: ["central", "senior"],
    url: "https://www.jansuraksha.gov.in/",
    urlLabel: {
      en: "Jan Suraksha Official Portal",
      mr: "जन सुरक्षा अधिकृत पोर्टल",
      hi: "जन सुरक्षा आधिकारिक पोर्टल"
    },
    title: {
      en: "Atal Pension Yojana (APY) — Guaranteed Retirement Pension",
      mr: "अटल पेन्शन योजना (APY) — निश्चित निवृत्तीवेतन",
      hi: "अटल पेंशन योजना (APY) — सुनिश्चित सेवानिवृत्ति पेंशन"
    },
    summary: {
      en: "Government-backed pension scheme providing a guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60.",
      mr: "वय ६० वर्षांनंतर दरमहा ₹१,००० ते ₹५,००० निश्चित पेन्शन देणारी भारत सरकारची सुरक्षित पेन्शन योजना.",
      hi: "60 वर्ष की आयु के बाद प्रति माह ₹1,000 से ₹5,000 तक की सुनिश्चित पेंशन देने वाली सरकारी योजना।"
    },
    eligibility: {
      en: "Indian citizens aged 18–40 years with a savings bank or post office account (non-income-taxpayers as per updated norms).",
      mr: "१८ ते ४० वर्षे वयोगटातील भारतीय नागरिक ज्यांचे बचत बँक किंवा पोस्ट खाते आहे (नियमांनुसार आयकर न भरणारे).",
      hi: "18 से 40 वर्ष की आयु के भारतीय नागरिक जिनका बचत बैंक या डाकघर खाता हो (नियमानुसार गैर-आयकरदाता)।"
    },
    benefits: {
      en: "Guaranteed lifetime monthly pension after age 60; continued pension to spouse and corpus return to nominee.",
      mr: "वय ६० नंतर आयुष्यभर निश्चित मासिक पेन्शन; पती/पत्नीला पेन्शन व नंतर वारसदाराला निधी परत मिळतो.",
      hi: "60 वर्ष के बाद आजीवन मासिक पेंशन; जीवनसाथी को पेंशन जारी और नॉमिनी को जमा राशि की वापसी।"
    },
    documents: {
      en: ["Aadhaar Card", "Active Savings Bank / Post Office Account", "Registered Mobile Number", "Nominee Details"],
      mr: ["आधार कार्ड", "सक्रिय बचत बँक / पोस्ट ऑफिस खाते", "नोंदणीकृत मोबाईल नंबर", "वारसदाराची माहिती"],
      hi: ["आधार कार्ड", "सक्रिय बचत बैंक / डाकघर खाता", "पंजीकृत मोबाइल नंबर", "नॉमिनी विवरण"]
    },
    steps: {
      en: [
        "Visit your bank branch or open your bank's official net-banking / mobile app.",
        "Request enrolment under Atal Pension Yojana (APY) and select your pension slab (₹1,000 to ₹5,000).",
        "Provide Aadhaar, mobile number, and nominee details.",
        "Confirm monthly/quarterly auto-debit from your savings account.",
        "Receive your PRAN (Permanent Retirement Account Number) via SMS."
      ],
      mr: [
        "तुमच्या बँकेच्या शाखेत जा किंवा बँकेचे अधिकृत मोबाइल अ‍ॅप / नेट-बँकिंग उघडा.",
        "अटल पेन्शन योजना (APY) फॉर्म भरा व ₹१,००० ते ₹५,००० मधील पेन्शन रक्कम निवडा.",
        "आधार, मोबाईल क्रमांक आणि वारसदाराचा तपशील द्या.",
        "बचत खात्यातून मासिक/त्रैमासिक ऑटो-डेबिटला संमती द्या.",
        "एसएमएसद्वारे तुमचा PRAN क्रमांक प्राप्त करा."
      ],
      hi: [
        "अपनी बैंक शाखा जाएं या बैंक के आधिकारिक नेट-बैंकिंग/ऐप को खोलें।",
        "अटल पेंशन योजना (APY) चुनें और ₹1,000 से ₹5,000 तक पेंशन विकल्प तय करें।",
        "आधार, मोबाइल नंबर और नॉमिनी का विवरण दें।",
        "बचत खाते से ऑटो-डेबिट की अनुमति दें।",
        "एसएमएस द्वारा अपना PRAN नंबर प्राप्त करें।"
      ]
    },
    safetyTip: {
      en: "Enroll ONLY through your own bank branch or official bank app—never share your net-banking password with agents.",
      mr: "फक्त तुमच्या स्वतःच्या बँकेतून किंवा अधिकृत बँक अ‍ॅपद्वारेच नोंदणी करा; एजंटला पासवर्ड देऊ नका.",
      hi: "केवल अपनी बैंक शाखा या आधिकारिक बैंक ऐप से ही जुड़ें—किसी एजेंट को अपना पासवर्ड न बताएं।"
    }
  },
  {
    id: "ladki-bahin",
    section: "schemes",
    tags: ["maharashtra"],
    url: "https://ladakibahin.maharashtra.gov.in/",
    urlLabel: {
      en: "Ladki Bahin Official Portal",
      mr: "लाडकी बहीण अधिकृत पोर्टल",
      hi: "लाडकी बहिन आधिकारिक पोर्टल"
    },
    title: {
      en: "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)",
      mr: "मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र)",
      hi: "मुख्यमंत्री माझी लाडकी बहिन योजना (महाराष्ट्र)"
    },
    summary: {
      en: "Maharashtra State financial empowerment scheme providing ₹1,500 monthly assistance directly to eligible women.",
      mr: "महाराष्ट्रातील पात्र महिलांना आर्थिक स्वावलंबनासाठी दरमहा ₹१,५०० थेट बँक खात्यात देणारी राज्य योजना.",
      hi: "महाराष्ट्र राज्य की पात्र महिलाओं को आर्थिक सशक्तिकरण के लिए प्रति माह ₹1,500 की सीधी सहायता देने वाली योजना।"
    },
    eligibility: {
      en: "Women residents of Maharashtra aged 21–65 years whose annual family income is within ₹2.5 lakh (subject to official state rules).",
      mr: "२१ ते ६५ वयोगटातील महाराष्ट्रातील रहिवासी महिला ज्यांचे वार्षिक कौटुंबिक उत्पन्न ₹२.५ लाखांपर्यंत आहे.",
      hi: "21 से 65 वर्ष आयु की महाराष्ट्र निवासी महिलाएं जिनकी वार्षिक पारिवारिक आय ₹2.5 लाख के भीतर हो।"
    },
    benefits: {
      en: "₹1,500 per month transferred via DBT into the beneficiary woman's Aadhaar-seeded bank account.",
      mr: "पात्र महिलेच्या आधार-संलग्न बँक खात्यात दरमहा ₹१,५०० थेट जमा (DBT).",
      hi: "पात्र महिला के आधार-लिंक्ड बैंक खाते में प्रति माह ₹1,500 का सीधा हस्तांतरण (DBT)।"
    },
    documents: {
      en: ["Aadhaar Card (with mobile OTP)", "Maharashtra Domicile / Ration Card / Voter ID", "Income Certificate or Yellow/Orange Ration Card", "Aadhaar-linked Bank Account", "Passport Photo"],
      mr: ["आधार कार्ड", "अधिवास दाखला / रेशन कार्ड / मतदार ओळखपत्र", "उत्पन्नाचा दाखला किंवा पिवळे/केशरी रेशन कार्ड", "आधार-संलग्न बँक खाते", "फोटो"],
      hi: ["आधार कार्ड", "निवास प्रमाण / राशन कार्ड / वोटर आईडी", "आय प्रमाण या पीला/केसरिया राशन कार्ड", "आधार-लिंक्ड बैंक खाता", "फोटो"]
    },
    steps: {
      en: [
        "Visit ladakibahin.maharashtra.gov.in or your local Anganwadi / Setu Suvidha Kendra.",
        "Log in using your mobile number and complete OTP verification.",
        "Enter Aadhaar and bank details accurately as printed on your Aadhaar card.",
        "Upload required documents and submit the declaration.",
        "Check application approval & e-KYC status on the official portal."
      ],
      mr: [
        "ladakibahin.maharashtra.gov.in या अधिकृत वेबसाइटवर जा किंवा जवळच्या अंगणवाडी / सेतू केंद्रात जा.",
        "मोबाईल नंबर टाकून ओटीपीद्वारे लॉगिन करा.",
        "आधार कार्डावरील नावाप्रमाणेच अचूक माहिती व बँक तपशील भरा.",
        "आवश्यक कागदपत्रे अपलोड करून अर्ज सबमिट करा.",
        "अधिकृत पोर्टलवर अर्जाची व ई-केवायसीची स्थिती तपासा."
      ],
      hi: [
        "ladakibahin.maharashtra.gov.in वेबसाइट खोलें या नजदीकी आंगनवाड़ी / सेतु केंद्र जाएं।",
        "मोबाइल नंबर और ओटीपी से लॉगिन करें।",
        "आधार कार्ड के अनुसार सही जानकारी और बैंक खाता विवरण भरें।",
        "दस्तावेज अपलोड कर फॉर्म सबमिट करें।",
        "आधिकारिक पोर्टल पर अपने आवेदन की स्थिति जांचें।"
      ]
    },
    safetyTip: {
      en: "Apply only via ladakibahin.maharashtra.gov.in or official Anganwadi/Setu centres. Beware of fake WhatsApp APK apps.",
      mr: "फक्त ladakibahin.maharashtra.gov.in किंवा अधिकृत केंद्रातूनच अर्ज करा. बनावट व्हॉट्सॲप अ‍ॅप्सपासून सावध राहा.",
      hi: "केवल ladakibahin.maharashtra.gov.in या आधिकारिक केंद्र से ही आवेदन करें। नकली व्हाट्सऐप ऐप से बचें।"
    }
  },
  {
    id: "pm-kisan",
    section: "schemes",
    tags: ["central"],
    url: "https://pmkisan.gov.in/",
    urlLabel: {
      en: "PM-KISAN Official Portal",
      mr: "पीएम-किसान अधिकृत पोर्टल",
      hi: "पीएम-किसान आधिकारिक पोर्टल"
    },
    title: {
      en: "PM-KISAN Samman Nidhi (Central Farmer Support)",
      mr: "पीएम-किसान सन्मान निधी (शेतकरी योजना)",
      hi: "पीएम-किसान सम्मान निधि (किसान सहायता)"
    },
    summary: {
      en: "Direct income support of ₹6,000 per year (in 3 equal instalments of ₹2,000) for eligible landholding farmer families.",
      mr: "पात्र शेतकरी कुटुंबांना दरवर्षी ₹६,००० (₹२,००० चे तीन हप्ते) थेट बँक खात्यात देणारी केंद्रीय योजना.",
      hi: "पात्र किसान परिवारों को प्रति वर्ष ₹6,000 (₹2,000 की 3 किश्तों में) की सीधी आर्थिक सहायता।"
    },
    eligibility: {
      en: "Landholding farmer families with cultivable land records and completed Aadhaar e-KYC.",
      mr: "शेतीयोग्य जमीन (७/१२ उतारा) असलेली शेतकरी कुटुंबे ज्यांनी आधार ई-केवायसी पूर्ण केले आहे.",
      hi: "खेती योग्य भूमि वाले किसान परिवार जिन्होंने अपना आधार ई-केवाईसी पूरा कर लिया हो।"
    },
    benefits: {
      en: "₹6,000 annually transferred directly to the farmer's bank account to help with agriculture expenses.",
      mr: "शेती खर्चासाठी मदतीकरिता दरवर्षी ₹६,००० थेट शेतकऱ्याच्या खात्यात जमा होतात.",
      hi: "कृषि खर्चों में सहायता के लिए सालाना ₹6,000 सीधे किसान के खाते में भेजे जाते हैं।"
    },
    documents: {
      en: ["Aadhaar Card", "Land Ownership Record (7/12 Extract)", "Aadhaar-linked Bank Account", "Mobile Number"],
      mr: ["आधार कार्ड", "७/१२ जमीन उतारा", "आधार-संलग्न बँक खाते", "मोबाईल क्रमांक"],
      hi: ["आधार कार्ड", "भूमि स्वामित्व अभिलेख (खसरा/7-12)", "आधार-लिंक्ड बैंक खाता", "मोबाइल नंबर"]
    },
    steps: {
      en: [
        "Open pmkisan.gov.in and click 'New Farmer Registration' (or visit your local CSC / Krishi office).",
        "Enter Aadhaar number, mobile number, and select your state.",
        "Fill in land record details (7/12) and upload supporting documents.",
        "Complete mandatory e-KYC using Aadhaar OTP or biometric at a CSC.",
        "Use 'Know Your Status' on pmkisan.gov.in to track instalments."
      ],
      mr: [
        "pmkisan.gov.in उघडा आणि 'New Farmer Registration' वर क्लिक करा (किंवा CSC केंद्रात जा).",
        "आधार क्रमांक, मोबाईल क्रमांक आणि राज्य निवडा.",
        "७/१२ जमिनीचा तपशील भरून कागदपत्रे अपलोड करा.",
        "आधार ओटीपी किंवा CSC केंद्रावर बायोमेट्रिकद्वारे ई-केवायसी पूर्ण करा.",
        "'Know Your Status' मधून हप्त्याची स्थिती तपासा."
      ],
      hi: [
        "pmkisan.gov.in खोलें और 'New Farmer Registration' पर क्लिक करें (या नजदीकी CSC केंद्र जाएं)।",
        "आधार नंबर, मोबाइल नंबर और अपना राज्य चुनें।",
        "भूमि का विवरण भरें और दस्तावेज अपलोड करें।",
        "आधार ओटीपी या CSC से अनिवार्य ई-केवाईसी पूरा करें।",
        "'Know Your Status' विकल्प से अपनी किश्त की स्थिति जांचें।"
      ]
    },
    safetyTip: {
      en: "Do NOT click unknown WhatsApp links claiming 'PM Kisan ₹2000 Bonus APK'. Check status ONLY on pmkisan.gov.in.",
      mr: "व्हाट्सॲपवरील बनावट 'PM Kisan APK' लिंकवर क्लिक करू नका. फक्त pmkisan.gov.in वरच खात्री करा.",
      hi: "व्हाट्सऐप पर आने वाले नकली 'PM Kisan APK' लिंक पर क्लिक न करें। केवल pmkisan.gov.in का उपयोग करें।"
    }
  },

  // ==================== B. HEALTHCARE SERVICES ====================
  {
    id: "pm-ayushman",
    section: "healthcare",
    tags: ["central", "senior"],
    url: "https://beneficiary.nha.gov.in/",
    urlLabel: {
      en: "NHA Ayushman Beneficiary Portal",
      mr: "आयुष्मान लाभार्थी पोर्टल",
      hi: "आयुष्मान लाभार्थी पोर्टल"
    },
    title: {
      en: "PM Ayushman Bharat Card (PM-JAY & 70+ Vaya Vandana)",
      mr: "पीएम आयुष्मान भारत कार्ड (PM-JAY आणि ७०+ वय वंदना)",
      hi: "पीएम आयुष्मान भारत कार्ड (PM-JAY एवं 70+ वय वंदना)"
    },
    summary: {
      en: "Free cashless health insurance up to ₹5 lakh per year at empanelled government and private hospitals. Includes all senior citizens aged 70+.",
      mr: "नोंदणीकृत सरकारी व खाजगी रुग्णालयांत दरवर्षी ₹५ लाखांपर्यंत मोफत उपचार. ७० वर्षांवरील सर्व ज्येष्ठ नागरिकांसाठी विशेष वय वंदना कार्ड.",
      hi: "सूचीबद्ध सरकारी और निजी अस्पतालों में प्रति वर्ष ₹5 लाख तक का मुफ्त इलाज। 70+ वर्ष के सभी वरिष्ठ नागरिकों के लिए भी उपलब्ध।"
    },
    eligibility: {
      en: "Eligible families listed under PM-JAY / State database, AND all Indian senior citizens aged 70 years or older regardless of income.",
      mr: "PM-JAY यादीतील पात्र कुटुंबे आणि उत्पन्नाची अट न राहता ७० वर्षे व त्यावरील सर्व ज्येष्ठ नागरिक.",
      hi: "PM-JAY सूची के पात्र परिवार, तथा आय की परवाह किए बिना 70 वर्ष या अधिक आयु के सभी भारतीय वरिष्ठ नागरिक।"
    },
    benefits: {
      en: "Up to ₹5 lakh cashless hospitalization coverage per year covering surgeries, diagnostics, ICU, and medicines.",
      mr: "शस्त्रक्रिया, तपासण्या, आयसीयू व औषधांसह प्रति वर्ष ₹५ लाखांपर्यंत कॅशलेस उपचार सुविधा.",
      hi: "सर्जरी, जांच, आईसीयू और दवाओं सहित प्रति वर्ष ₹5 लाख तक कैशलेस अस्पताल उपचार।"
    },
    documents: {
      en: ["Aadhaar Card (Mandatory for 70+ & e-KYC)", "Ration Card / Family ID", "Mobile Number for OTP"],
      mr: ["आधार कार्ड (ई-केवायसीसाठी आवश्यक)", "रेशन कार्ड / कुटुंब ओळखपत्र", "ओटीपीसाठी मोबाईल क्रमांक"],
      hi: ["आधार कार्ड (ई-केवाईसी के लिए अनिवार्य)", "राशन कार्ड / परिवार आईडी", "ओटीपी के लिए मोबाइल नंबर"]
    },
    steps: {
      en: [
        "Go to beneficiary.nha.gov.in or open the official 'Ayushman App' from Google Play Store.",
        "Enter your mobile number and verify with OTP.",
        "Search by State (e.g., Maharashtra), District, and Aadhaar/Ration Card — or select 'Enroll 70+ Senior Citizen'.",
        "Complete Aadhaar e-KYC and take a clear selfie/photo.",
        "Once approved, download your Ayushman Card PDF and keep it printed or in DigiLocker."
      ],
      mr: [
        "beneficiary.nha.gov.in उघडा किंवा अधिकृत 'Ayushman App' डाउनलोड करा.",
        "मोबाईल नंबर टाकून ओटीपीद्वारे लॉगिन करा.",
        "महाराष्ट्र राज्य, जिल्हा व आधार क्रमांकावरून नाव शोधा (किंवा ७०+ ज्येष्ठ नागरिक पर्याय निवडा).",
        "आधार ई-केवायसी पूर्ण करून फोटो काढा.",
        "मंजुरीनंतर आयुष्मान कार्ड PDF डाउनलोड करा किंवा डिजिलॉकरमध्ये सेव्ह करा."
      ],
      hi: [
        "beneficiary.nha.gov.in खोलें या आधिकारिक 'Ayushman App' डाउनलोड करें।",
        "मोबाइल नंबर और ओटीपी से लॉगिन करें।",
        "राज्य, जिला और आधार से नाम खोजें (या 70+ वरिष्ठ नागरिक विकल्प चुनें)।",
        "आधार ई-केवाईसी और फोटो सत्यापन पूरा करें।",
        "स्वीकृति के बाद अपना आयुष्मान कार्ड डाउनलोड करें।"
      ]
    },
    safetyTip: {
      en: "Ayushman Card generation on beneficiary.nha.gov.in is FREE. Do not pay unauthorized agents or share OTPs with strangers.",
      mr: "beneficiary.nha.gov.in वर आयुष्मान कार्ड काढणे मोफत आहे. अनोळखी व्यक्तींना पैसे किंवा ओटीपी देऊ नका.",
      hi: "beneficiary.nha.gov.in पर आयुष्मान कार्ड बनवाना निःशुल्क है। अनजान लोगों को पैसे या ओटीपी न दें।"
    }
  },
  {
    id: "mjpjay-maharashtra",
    section: "healthcare",
    tags: ["maharashtra"],
    url: "https://www.jeevandayee.gov.in/",
    urlLabel: {
      en: "MJPJAY Maharashtra Portal",
      mr: "MJPJAY महाराष्ट्र पोर्टल",
      hi: "MJPJAY महाराष्ट्र पोर्टल"
    },
    title: {
      en: "Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY)",
      mr: "महात्मा ज्योतिराव फुले जन आरोग्य योजना (महाराष्ट्र)",
      hi: "महात्मा ज्योतिराव फुले जन आरोग्य योजना (महाराष्ट्र)"
    },
    summary: {
      en: "Maharashtra's flagship cashless health assurance scheme providing ₹5 lakh per family per year across network hospitals.",
      mr: "महाराष्ट्र राज्यातील कुटुंबांना नोंदणीकृत रुग्णालयांत प्रति वर्ष ₹५ लाखांपर्यंत मोफत उपचारांची संरक्षण योजना.",
      hi: "महाराष्ट्र राज्य की प्रमुख स्वास्थ्य बीमा योजना, जो सूचीबद्ध अस्पतालों में प्रति वर्ष ₹5 लाख तक मुफ्त इलाज देती है।"
    },
    eligibility: {
      en: "Residents of Maharashtra holding valid Ration Cards (Yellow/Orange/Antyodaya/Annapurna) or eligible state categories.",
      mr: "पिवळे, केशरी, अंत्योदय किंवा अन्नपूर्णा रेशन कार्ड असलेली महाराष्ट्रातील पात्र कुटुंबे.",
      hi: "महाराष्ट्र के वैध राशन कार्ड (पीला/केसरिया/अंत्योदय) धारक और पात्र राज्य परिवार।"
    },
    benefits: {
      en: "Cashless treatment up to ₹5 lakh per year for 1,350+ medical and surgical procedures with follow-up care.",
      mr: "१,३५०+ शस्त्रक्रिया व उपचारांसाठी दरवर्षी ₹५ लाखांपर्यंत कॅशलेस वैद्यकीय सुविधा.",
      hi: "1,350+ चिकित्सा और शल्य प्रक्रियाओं के लिए प्रति वर्ष ₹5 लाख तक कैशलेस उपचार।"
    },
    documents: {
      en: ["Ration Card / Domicile Proof", "Aadhaar Card", "Hospital Diagnosis Report"],
      mr: ["रेशन कार्ड / अधिवास पुरावा", "आधार कार्ड", "वैद्यकीय तपासणी अहवाल"],
      hi: ["राशन कार्ड / निवास प्रमाण", "आधार कार्ड", "मेडिकल जांच रिपोर्ट"]
    },
    steps: {
      en: [
        "Check nearest empanelled network hospitals on jeevandayee.gov.in.",
        "Visit the hospital and meet the 'Arogya Mitra' desk with your Ration Card and Aadhaar.",
        "Doctor evaluates the condition and raises an online pre-authorization request.",
        "Once approved, receive cashless treatment without paying hospital bills covered under the package."
      ],
      mr: [
        "jeevandayee.gov.in वर जवळचे नोंदणीकृत रुग्णालय पहा.",
        "रुग्णालयातील 'आरोग्य मित्र' कक्षात रेशन कार्ड व आधार कार्ड घेऊन भेटा.",
        "डॉक्टरांच्या तपासणीनंतर ऑनलाइन मंजुरी (Pre-authorization) पाठवली जाते.",
        "मंजुरीनंतर योजनेअंतर्गत मोफत (कॅशलेस) उपचार मिळतात."
      ],
      hi: [
        "jeevandayee.gov.in पर नजदीकी सूचीबद्ध अस्पताल की सूची देखें।",
        "अस्पताल जाकर राशन कार्ड और आधार के साथ 'आरोग्य मित्र' डेस्क से मिलें।",
        "डॉक्टर जांच के बाद ऑनलाइन स्वीकृति भेजते हैं।",
        "स्वीकृति के बाद पैकेज के तहत कैशलेस इलाज मिलता है।"
      ]
    },
    safetyTip: {
      en: "Always contact the official Arogya Mitra inside the hospital or call the toll-free MJPJAY helpline listed on jeevandayee.gov.in.",
      mr: "नेहमी रुग्णालयातील अधिकृत 'आरोग्य मित्र' यांचेशीच संपर्क साधा; दलालांपासून सावध राहा.",
      hi: "हमेशा अस्पताल में आधिकारिक 'आरोग्य मित्र' से ही संपर्क करें और बिचौलियों से बचें।"
    }
  },
  {
    id: "govt-hospital-ors",
    section: "healthcare",
    tags: ["central"],
    url: "https://ors.gov.in/",
    urlLabel: {
      en: "ORS Online Hospital Appointment",
      mr: "ORS ऑनलाइन रुग्णालय नोंदणी",
      hi: "ORS ऑनलाइन अस्पताल अपॉइंटमेंट"
    },
    title: {
      en: "Government Hospitals & Online OPD Appointment (ORS)",
      mr: "सरकारी रुग्णालये व ऑनलाइन ओपीडी अपॉइंटमेंट (ORS)",
      hi: "सरकारी अस्पताल एवं ऑनलाइन ओपीडी अपॉइंटमेंट (ORS)"
    },
    summary: {
      en: "Book OPD doctor appointments online at AIIMS, central, and state government hospitals to avoid standing in long queues.",
      mr: "लांब रांगेत न थांबता एम्स (AIIMS) आणि सरकारी रुग्णालयांत घरबसल्या ऑनलाइन ओपीडी अपॉइंटमेंट बुक करा.",
      hi: "लंबी कतारों से बचने के लिए एम्स (AIIMS) और सरकारी अस्पतालों में घर बैठे ऑनलाइन ओपीडी अपॉइंटमेंट बुक करें।"
    },
    eligibility: {
      en: "Open to all Indian citizens (with or without ABHA Health ID).",
      mr: "सर्व भारतीय नागरिकांसाठी उपलब्ध (ABHA हेल्थ आयडी किंवा मोबाईलद्वारे).",
      hi: "सभी भारतीय नागरिकों के लिए उपलब्ध (मोबाइल या ABHA आईडी के साथ)।"
    },
    benefits: {
      en: "Saves travel & waiting time for senior citizens, shows doctor availability, and connects lab reports digitally.",
      mr: "ज्येष्ठ नागरिकांचा रांगेतील वेळ वाचतो, डॉक्टरांची उपलब्धता कळते व रिपोर्ट ऑनलाइन पाहता येतात.",
      hi: "वरिष्ठ नागरिकों का इंतजार का समय बचता है और डॉक्टर की उपलब्धता पहले ही दिख जाती है।"
    },
    documents: {
      en: ["Mobile Number for OTP", "Aadhaar / ABHA ID (optional)"],
      mr: ["ओटीपीसाठी मोबाईल क्रमांक", "आधार / ABHA आयडी (ऐच्छिक)"],
      hi: ["ओटीपी के लिए मोबाइल नंबर", "आधार / ABHA आईडी (वैकल्पिक)"]
    },
    steps: {
      en: [
        "Open ors.gov.in and click 'Book Appointment'.",
        "Verify your mobile number via OTP or ABHA ID.",
        "Choose State, Government Hospital, and Medical Department (e.g., Medicine, Eye, Ortho).",
        "Pick an available date on the calendar and confirm.",
        "Show the SMS/slip at the hospital counter on your visit day."
      ],
      mr: [
        "ors.gov.in उघडून 'Book Appointment' वर क्लिक करा.",
        "मोबाईल नंबर व ओटीपीद्वारे लॉगिन करा.",
        "राज्य, सरकारी रुग्णालय आणि विभाग (उदा. नेत्र, अस्थिरोग, जनरल मेडिसिन) निवडा.",
        "उपलब्ध तारीख निवडून बुकिंग पक्के करा.",
        "भेटीच्या दिवशी रुग्णालयात एसएमएस/स्लिप दाखवा."
      ],
      hi: [
        "ors.gov.in खोलकर 'Book Appointment' पर क्लिक करें।",
        "मोबाइल नंबर और ओटीपी से सत्यापन करें।",
        "राज्य, सरकारी अस्पताल और विभाग चुनें।",
        "उपलब्ध तारीख चुनकर बुकिंग कन्फर्म करें।",
        "निर्धारित दिन अस्पताल काउंटर पर एसएमएस/स्लिप दिखाएं।"
      ]
    },
    safetyTip: {
      en: "ORS government OPD booking is free or nominal as per hospital policy. Use only ors.gov.in.",
      mr: "फक्त ors.gov.in या अधिकृत पोर्टलवरूनच सरकारी रुग्णालय नोंदणी करा.",
      hi: "केवल आधिकारिक ors.gov.in पोर्टल से ही सरकारी अस्पताल की अपॉइंटमेंट बुक करें।"
    }
  },
  {
    id: "janaushadhi",
    section: "healthcare",
    tags: ["central", "senior"],
    url: "https://janaushadhi.gov.in/",
    urlLabel: {
      en: "Jan Aushadhi Official Portal",
      mr: "जन औषधी अधिकृत पोर्टल",
      hi: "जन औषधि आधिकारिक पोर्टल"
    },
    title: {
      en: "PM Jan Aushadhi Kendra (Affordable Quality Medicines)",
      mr: "प्रधानमंत्री जन औषधी केंद्र (स्वस्त व दर्जेदार औषधे)",
      hi: "पीएम जन औषधि केंद्र (सस्ती और गुणवत्तापूर्ण दवाएं)"
    },
    summary: {
      en: "Government-certified generic medicines for diabetes, BP, heart, and daily care at 50%–90% lower prices than branded medicines.",
      mr: "मधुमेह, रक्तदाब, हृदयविकार व इतर आजारांची प्रमाणित जेनेरिक औषधे बाजारापेक्षा ५०% ते ९०% स्वस्त दरात मिळतात.",
      hi: "डायबिटीज, बीपी, हृदय रोग आदि की प्रमाणित जेनेरिक दवाएं बाजार से 50%–90% कम कीमत पर उपलब्ध।"
    },
    eligibility: {
      en: "Every citizen with a valid doctor's prescription.",
      mr: "डॉक्टरांच्या वैध प्रिस्क्रिप्शनसह प्रत्येक नागरिक.",
      hi: "डॉक्टर के वैध पर्चे (प्रिस्क्रिप्शन) के साथ हर नागरिक।"
    },
    benefits: {
      en: "Huge monthly savings on chronic medicines—especially helpful for senior citizens.",
      mr: "ज्येष्ठ नागरिकांच्या नियमित औषधांच्या मासिक खर्चात मोठी बचत होते.",
      hi: "नियमित दवाओं के मासिक खर्च में बड़ी बचत—वरिष्ठ नागरिकों के लिए बेहद उपयोगी।"
    },
    documents: {
      en: ["Doctor's Valid Prescription"],
      mr: ["डॉक्टरांचे वैध प्रिस्क्रिप्शन (औषध चिठ्ठी)"],
      hi: ["डॉक्टर का वैध पर्चा (प्रिस्क्रिप्शन)"]
    },
    steps: {
      en: [
        "Visit janaushadhi.gov.in or use the 'Jan Aushadhi Sugam' app to locate your nearest Kendra.",
        "Carry your doctor's prescription to the nearest Jan Aushadhi store.",
        "Show the prescription and ask for equivalent quality-tested Jan Aushadhi medicines.",
        "Always check the printed MRP, expiry date, and bill receipt."
      ],
      mr: [
        "janaushadhi.gov.in वर किंवा 'Jan Aushadhi Sugam' अ‍ॅपवर जवळचे केंद्र शोधा.",
        "डॉक्टरांचे प्रिस्क्रिप्शन घेऊन जवळच्या जन औषधी दुकानात जा.",
        "सममूल्य प्रमाणित जन औषधी औषधांची मागणी करा.",
        "औषधाची एक्सपायरी तारीख आणि पक्के बिल तपासून घ्या."
      ],
      hi: [
        "janaushadhi.gov.in या 'Jan Aushadhi Sugam' ऐप से नजदीकी केंद्र खोजें।",
        "डॉक्टर का पर्चा लेकर नजदीकी जन औषधि स्टोर जाएं।",
        "उसी साल्ट की प्रमाणित जन औषधि दवाएं लें।",
        "दवा की एक्सपायरी डेट और पक्का बिल जरूर जांचें।"
      ]
    },
    safetyTip: {
      en: "Never change medicine dosage on your own—always consult your doctor before switching or adjusting doses.",
      mr: "डॉक्टरांच्या सल्ल्याशिवाय औषधांचे प्रमाण किंवा डोस स्वतःहून बदलू नका.",
      hi: "डॉक्टर की सलाह के बिना दवा की मात्रा या खुराक अपने आप न बदलें।"
    }
  },

  // ==================== C. EDUCATION SERVICES ====================
  {
    id: "nsp-scholarships",
    section: "education",
    tags: ["central"],
    url: "https://scholarships.gov.in/",
    urlLabel: {
      en: "National Scholarship Portal (NSP)",
      mr: "राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP)",
      hi: "राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)"
    },
    title: {
      en: "National Scholarship Portal (NSP) — Central Scholarships",
      mr: "राष्ट्रीय शिष्यवृत्ती पोर्टल (NSP) — केंद्रीय शिष्यवृत्ती",
      hi: "राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) — केंद्रीय छात्रवृत्ति"
    },
    summary: {
      en: "One-stop portal for Central Pre-Matric, Post-Matric, Merit-cum-Means, and Higher Education student scholarships.",
      mr: "शालेय व महाविद्यालयीन विद्यार्थ्यांसाठी केंद्र सरकारच्या सर्व शिष्यवृत्ती अर्जांचे एकच अधिकृत पोर्टल.",
      hi: "स्कूल और कॉलेज के छात्रों के लिए केंद्रीय प्री-मैट्रिक, पोस्ट-मैट्रिक और उच्च शिक्षा छात्रवृत्तियों का एकीकृत पोर्टल।"
    },
    eligibility: {
      en: "Indian students enrolled in recognized schools/colleges meeting family income and marks criteria of the specific scholarship.",
      mr: "मान्यताप्राप्त शाळा/महाविद्यालयातील विद्यार्थी जे संबंधित शिष्यवृत्तीचे उत्पन्न व गुण निकष पूर्ण करतात.",
      hi: "मान्यता प्राप्त स्कूल/कॉलेज में पढ़ने वाले छात्र जो संबंधित योजना की आय और अंक पात्रता पूरी करते हों।"
    },
    benefits: {
      en: "Tuition fee reimbursement and maintenance allowance credited directly to the student's Aadhaar-seeded bank account.",
      mr: "शिक्षण शुल्क व निर्वाह भत्ता थेट विद्यार्थ्याच्या आधार-संलग्न बँक खात्यात जमा होतो.",
      hi: "ट्यूशन फीस और निर्वाह भत्ता सीधे छात्र के आधार-लिंक्ड बैंक खाते में प्राप्त होता है।"
    },
    documents: {
      en: ["Aadhaar & OTR Number", "Previous Year Marksheet", "Income Certificate", "Caste / Domicile Certificate (if applicable)", "Bonafide Certificate", "Bank Passbook"],
      mr: ["आधार व OTR क्रमांक", "मागील वर्षाची गुणपत्रिका", "उत्पन्नाचा दाखला", "जात / अधिवास दाखला", "बोनाफाईड प्रमाणपत्र", "बँक पासबुक"],
      hi: ["आधार और OTR नंबर", "पिछली मार्कशीट", "आय प्रमाण पत्र", "जाति / निवास प्रमाण पत्र", "बोनाफाइड सर्टिफिकेट", "बैंक पासबुक"]
    },
    steps: {
      en: [
        "Open scholarships.gov.in and generate your OTR (One Time Registration) ID using Aadhaar face/OTP e-KYC.",
        "Log in with OTR and check eligible central scholarships.",
        "Fill academic, family income, and bank details carefully.",
        "Upload required scanned documents and click Final Submit.",
        "Submit a printout to your school/college nodal officer for institute verification."
      ],
      mr: [
        "scholarships.gov.in उघडून आधारद्वारे OTR (One Time Registration) तयार करा.",
        "OTR वापरून लॉगिन करा आणि पात्र शिष्यवृत्ती पहा.",
        "शैक्षणिक, उत्पन्न व बँकेचा तपशील अचूक भरा.",
        "कागदपत्रे अपलोड करून अर्ज सबमिट करा.",
        "संस्थेच्या पडताळणीसाठी अर्जाची प्रिंट आपल्या शाळा/महाविद्यालयात जमा करा."
      ],
      hi: [
        "scholarships.gov.in खोलकर आधार ई-केवाईसी से OTR (One Time Registration) बनाएं।",
        "OTR से लॉगिन कर पात्र छात्रवृत्तियों की सूची देखें।",
        "शैक्षणिक, आय और बैंक जानकारी ध्यान से भरें।",
        "दस्तावेज अपलोड कर अंतिम सबमिट करें।",
        "संस्थान सत्यापन के लिए प्रिंटआउट अपने स्कूल/कॉलेज में जमा करें।"
      ]
    },
    safetyTip: {
      en: "Never share your NSP login password or Aadhaar OTP with cyber-cafe strangers; verify your institute verification status regularly.",
      mr: "तुमचा NSP पासवर्ड व आधार ओटीपी सायबर कॅफेतील अनोळखी व्यक्तींना देऊ नका.",
      hi: "अपना NSP पासवर्ड या आधार ओटीपी किसी को न बताएं और समय-समय पर आवेदन स्थिति जांचते रहें।"
    }
  },
  {
    id: "mahadbt",
    section: "education",
    tags: ["maharashtra"],
    url: "https://mahadbt.maharashtra.gov.in/",
    urlLabel: {
      en: "MahaDBT Official Portal",
      mr: "महाडीबीटी अधिकृत पोर्टल",
      hi: "महाडीबीटी आधिकारिक पोर्टल"
    },
    title: {
      en: "MahaDBT Scholarship Portal (Maharashtra Students)",
      mr: "महाडीबीटी शिष्यवृत्ती पोर्टल (महाराष्ट्र विद्यार्थी)",
      hi: "महाडीबीटी छात्रवृत्ति पोर्टल (महाराष्ट्र छात्र)"
    },
    summary: {
      en: "Government of Maharashtra portal for Post-Matric Scholarships, Rajarshi Shahu Maharaj Tuition Fee Waiver, and Hostel allowances.",
      mr: "महाराष्ट्र शासनाच्या पोस्ट-मॅट्रिक शिष्यवृत्ती, राजर्षी शाहू महाराज शिक्षण शुल्क सवलत व वसतिगृह भत्ता योजनांचे पोर्टल.",
      hi: "महाराष्ट्र सरकार की पोस्ट-मैट्रिक छात्रवृत्ति, राजर्षि शाहू महाराज शुल्क प्रतिपूर्ति और छात्रावास सहायता का पोर्टल।"
    },
    eligibility: {
      en: "Maharashtra domicile students enrolled in recognized post-matric courses (11th, ITI, Diploma, Degree, PG) meeting income/category norms.",
      mr: "मान्यताप्राप्त ११वी, आयटीआय, डिप्लोमा, पदवी व पदव्युत्तर अभ्यासक्रमातील महाराष्ट्र रहिवासी विद्यार्थी.",
      hi: "11वीं, आईटीआई, डिप्लोमा, डिग्री या पीजी में पढ़ने वाले महाराष्ट्र निवासी छात्र जो आय/श्रेणी शर्तें पूरी करते हों।"
    },
    benefits: {
      en: "Direct fee reimbursement and maintenance scholarship directly to student bank account.",
      mr: "परीक्षा व शिक्षण शुल्क प्रतिपूर्ती आणि निर्वाह भत्ता थेट बँक खात्यात मिळतो.",
      hi: "शिक्षण शुल्क प्रतिपूर्ति और छात्रवृत्ति सीधे छात्र के बैंक खाते में मिलती है।"
    },
    documents: {
      en: ["Aadhaar Card (NPCI Bank Seeded)", "Maharashtra Domicile", "Income Certificate (Tehsildar)", "CAP Allotment / Admission Receipt", "Previous Marksheet", "Caste Validity (where required)"],
      mr: ["आधार कार्ड (NPCI बँक लिंक)", "महाराष्ट्र अधिवास दाखला", "उत्पन्नाचा दाखला (तहसीलदार)", "प्रवेश पावती / CAP पत्र", "मागील गुणपत्रिका", "जात व वैधता प्रमाणपत्र"],
      hi: ["आधार कार्ड (NPCI बैंक सीडेड)", "महाराष्ट्र निवास प्रमाण", "आय प्रमाण पत्र", "प्रवेश रसीद / CAP पत्र", "पिछली मार्कशीट", "जाति प्रमाण पत्र"]
    },
    steps: {
      en: [
        "Visit mahadbt.maharashtra.gov.in and click 'New Applicant Registration'.",
        "Complete Aadhaar authentication and create your username & password.",
        "Fill your Profile (100% completion), address, income, and course details.",
        "Go to 'All Schemes', choose matching department schemes, and click Apply.",
        "Also ensure your bank account has Aadhaar-NPCI DBT seeding enabled at your bank."
      ],
      mr: [
        "mahadbt.maharashtra.gov.in वर जाऊन 'New Applicant Registration' करा.",
        "आधार पडताळणी पूर्ण करून युझरनेम व पासवर्ड तयार करा.",
        "तुमची प्रोफाइल १००% पूर्ण भरा (पत्ता, उत्पन्न, अभ्यासक्रम तपशील).",
        "'All Schemes' मध्ये जाऊन पात्र योजना निवडा व अर्ज सबमिट करा.",
        "तुमच्या बँक खात्याचे आधार-NPCI मॅपिंग सुरू असल्याची खात्री करा."
      ],
      hi: [
        "mahadbt.maharashtra.gov.in पर 'New Applicant Registration' करें।",
        "आधार सत्यापन पूरा कर यूजरनेम व पासवर्ड बनाएं।",
        "अपनी प्रोफाइल 100% भरें (पता, आय, कॉलेज और कोर्स विवरण)।",
        "'All Schemes' में जाकर पात्र योजना चुनें और अप्लाई करें।",
        "सुनिश्चित करें कि आपके बैंक खाते में आधार-NPCI (DBT) सक्रिय है।"
      ]
    },
    safetyTip: {
      en: "Always keep your own mobile number linked to MahaDBT and check 'Redeem' voucher notifications inside your portal login.",
      mr: "महाडीबीटीवर नेहमी स्वतःचाच मोबाईल नंबर नोंदवा आणि पोर्टलवर आलेले 'Redeem' संदेश तपासा.",
      hi: "महाडीबीटी में हमेशा अपना ही मोबाइल नंबर जोड़ें और लॉगिन में 'Redeem' विकल्प की जांच करते रहें।"
    }
  },
  {
    id: "mahacet-admissions",
    section: "education",
    tags: ["maharashtra"],
    url: "https://cetcell.mahacet.org/",
    urlLabel: {
      en: "Maharashtra State CET Cell",
      mr: "महाराष्ट्र राज्य CET सेल पोर्टल",
      hi: "महाराष्ट्र राज्य CET सेल पोर्टल"
    },
    title: {
      en: "College Admissions & Entrance Portal (Maharashtra CET Cell)",
      mr: "महाविद्यालयीन प्रवेश व प्रवेश परीक्षा पोर्टल (CET Cell)",
      hi: "कॉलेज प्रवेश एवं परीक्षा पोर्टल (महाराष्ट्र CET सेल)"
    },
    summary: {
      en: "Official portal for Engineering, Pharmacy, MBA, Law, Nursing, and Polytechnic admissions & CAP counselling in Maharashtra.",
      mr: "महाराष्ट्रातील अभियांत्रिकी, फार्मसी, एमबीए, विधी, नर्सिंग व पॉलिटेक्निक प्रवेश परीक्षा आणि CAP प्रवेश प्रक्रियेचे अधिकृत पोर्टल.",
      hi: "महाराष्ट्र में इंजीनियरिंग, फार्मेसी, एमबीए, लॉ, नर्सिंग और पॉलिटेक्निक प्रवेश परीक्षा व CAP काउंसलिंग का आधिकारिक पोर्टल।"
    },
    eligibility: {
      en: "Students who have passed or are appearing for 10th / 12th / Graduation depending on the chosen course.",
      mr: "संबंधित अभ्यासक्रमानुसार १०वी / १२वी / पदवी उत्तीर्ण किंवा परीक्षा देणारे विद्यार्थी.",
      hi: "संबंधित कोर्स के अनुसार 10वीं / 12वीं / स्नातक उत्तीर्ण या परीक्षा देने वाले छात्र।"
    },
    benefits: {
      en: "Transparent centralized merit-based seat allotment (CAP rounds) and official college cut-off lists.",
      mr: "पारदर्शक केंद्रीय गुणवत्ता-आधारित प्रवेश प्रक्रिया (CAP फेऱ्या) व अधिकृत कट-ऑफ माहिती.",
      hi: "पारदर्शी केंद्रीकृत मेरिट आधारित सीट आवंटन (CAP राउंड) और आधिकारिक कट-ऑफ सूची।"
    },
    documents: {
      en: ["10th & 12th Marksheets", "Aadhaar Card", "Domicile & Nationality Certificate", "CET Scorecard", "Category / EWS Documents (if applicable)"],
      mr: ["१०वी व १२वी गुणपत्रिका", "आधार कार्ड", "अधिवास व राष्ट्रीयत्व प्रमाणपत्र", "CET गुणपत्रिका", "प्रवर्ग / EWS कागदपत्रे"],
      hi: ["10वीं और 12वीं की मार्कशीट", "आधार कार्ड", "निवास और राष्ट्रीयता प्रमाण", "CET स्कोरकार्ड", "श्रेणी / EWS दस्तावेज"]
    },
    steps: {
      en: [
        "Visit cetcell.mahacet.org and check current admission notices & schedules.",
        "Register for the entrance exam or CAP admission round with valid email and mobile.",
        "Fill personal/academic details and verify documents at a Scrutiny Centre (e-Scrutiny or Physical).",
        "Submit your college option form carefully before the deadline.",
        "Accept/Freeze the allotted seat and report to the college."
      ],
      mr: [
        "cetcell.mahacet.org उघडून अधिकृत वेळापत्रक व सूचना वाचा.",
        "मोबाईल व ईमेलद्वारे प्रवेश परीक्षा किंवा CAP प्रवेश नोंदणी करा.",
        "कागदपत्रांची पडताळणी (e-Scrutiny किंवा FC केंद्र) पूर्ण करा.",
        "मुदतीपूर्वी महाविद्यालयांचे पसंतीक्रम (Option Form) भरा.",
        "मिळालेल्या जागेची खात्री करून महाविद्यालयात प्रवेश घ्या."
      ],
      hi: [
        "cetcell.mahacet.org पर जाकर नवीनतम प्रवेश सूचना और समय-सारणी देखें।",
        "वैध ईमेल और मोबाइल से प्रवेश परीक्षा या CAP राउंड के लिए पंजीकरण करें।",
        "दस्तावेजों का सत्यापन (e-Scrutiny या केंद्र पर) पूरा करें।",
        "अंतिम तिथि से पहले कॉलेज विकल्प (Option Form) भरें।",
        "आवंटित सीट कन्फर्म कर कॉलेज में प्रवेश लें।"
      ]
    },
    safetyTip: {
      en: "Never pay money to touts promising 'guaranteed backdoor admission'—all seats are allotted transparently through official CAP portals.",
      mr: "पैशांच्या बदल्यात प्रवेश मिळवून देणाऱ्या दलालांवर विश्वास ठेवू नका; प्रवेश फक्त अधिकृत CAP फेरीतूनच होतात.",
      hi: "पैसे लेकर प्रवेश दिलाने का दावा करने वाले दलालों से दूर रहें; प्रवेश केवल आधिकारिक CAP पोर्टल से होते हैं।"
    }
  },
  {
    id: "swayam-learning",
    section: "education",
    tags: ["central"],
    url: "https://swayam.gov.in/",
    urlLabel: {
      en: "SWAYAM Free Learning Portal",
      mr: "SWAYAM मोफत शिक्षण पोर्टल",
      hi: "SWAYAM मुफ्त शिक्षा पोर्टल"
    },
    title: {
      en: "SWAYAM & DIKSHA — Free Government Online Courses",
      mr: "SWAYAM आणि DIKSHA — मोफत सरकारी ऑनलाइन अभ्यासक्रम",
      hi: "SWAYAM एवं DIKSHA — मुफ्त सरकारी ऑनलाइन कोर्स"
    },
    summary: {
      en: "Free online video courses by IITs, universities, and NCERT covering school subjects, digital skills, and college degrees.",
      mr: "IITs, विद्यापीठे आणि NCERT यांचे शालेय विषय, डिजिटल कौशल्ये व उच्च शिक्षणाचे मोफत ऑनलाइन अभ्यासक्रम.",
      hi: "IITs, विश्वविद्यालयों और NCERT द्वारा स्कूल विषयों, डिजिटल कौशल और कॉलेज कोर्स की मुफ्त ऑनलाइन कक्षाएं।"
    },
    eligibility: {
      en: "Anyone—students, teachers, senior citizens, and lifelong learners—can enroll for free.",
      mr: "कोणीही—विद्यार्थी, शिक्षक, ज्येष्ठ नागरिक आणि नवीन काही शिकू इच्छिणारे सर्वजण मोफत प्रवेश घेऊ शकतात.",
      hi: "कोई भी व्यक्ति—छात्र, शिक्षक, वरिष्ठ नागरिक और सीखने के इच्छुक सभी नागरिक मुफ्त जुड़ सकते हैं।"
    },
    benefits: {
      en: "100% free video lectures and study notes; optional low-cost certificate exam for college credit transfer.",
      mr: "१००% मोफत व्हिडिओ लेक्चर्स व नोट्स; हवे असल्यास अल्प शुल्कात प्रमाणपत्र परीक्षा.",
      hi: "100% मुफ्त वीडियो लेक्चर और नोट्स; चाहें तो कम शुल्क में प्रमाणपत्र परीक्षा भी दे सकते हैं।"
    },
    documents: {
      en: ["Email ID or Mobile Number"],
      mr: ["ईमेल आयडी किंवा मोबाईल क्रमांक"],
      hi: ["ईमेल आईडी या मोबाइल नंबर"]
    },
    steps: {
      en: [
        "Open swayam.gov.in (for college/skills) or diksha.gov.in (for school textbooks).",
        "Click 'Sign In / Register' and create a free account.",
        "Search your topic (e.g., Basic Computers, Spoken English, Science) and click 'Join'.",
        "Watch weekly lessons at your own pace from phone or computer."
      ],
      mr: [
        "महाविद्यालयीन कौशल्यांसाठी swayam.gov.in किंवा शालेय पुस्तकांसाठी diksha.gov.in उघडा.",
        "'Sign In / Register' वर क्लिक करून मोफत खाते उघडा.",
        "तुम्हाला हवा असलेला विषय शोधून 'Join' दाबा.",
        "मोबाईल किंवा संगणकावरून तुमच्या सोयीच्या वेळी धडे पहा."
      ],
      hi: [
        "swayam.gov.in (कॉलेज/कौशल) या diksha.gov.in (स्कूल पुस्तकें) खोलें।",
        "'Sign In / Register' पर क्लिक कर मुफ्त खाता बनाएं।",
        "अपना विषय खोजें और 'Join' पर क्लिक करें।",
        "फोन या कंप्यूटर पर अपनी सुविधा के अनुसार वीडियो पाठ देखें।"
      ]
    },
    safetyTip: {
      en: "Enrolling and learning on SWAYAM and DIKSHA is completely free—do not pay third-party sites for free government lectures.",
      mr: "SWAYAM व DIKSHA वर शिकणे पूर्णपणे मोफत आहे; मोफत धड्यांसाठी इतर वेबसाइटना पैसे देऊ नका.",
      hi: "SWAYAM और DIKSHA पर सीखना पूरी तरह मुफ्त है—तीसरी पार्टी की वेबसाइटों को पैसे न दें।"
    }
  },

  // ==================== D. DIGITAL PAYMENT GUIDE ====================
  {
    id: "upi-setup",
    section: "payments",
    tags: ["central", "senior"],
    url: "https://www.bhimupi.org.in/",
    urlLabel: {
      en: "BHIM UPI Official Website",
      mr: "BHIM UPI अधिकृत वेबसाइट",
      hi: "BHIM UPI आधिकारिक वेबसाइट"
    },
    title: {
      en: "How to Use UPI Digital Payment Apps Safely",
      mr: "यूपीआय (UPI) डिजिटल पेमेंट अ‍ॅप्स सुरक्षितपणे कसे वापरावेत",
      hi: "यूपीआई (UPI) डिजिटल भुगतान ऐप सुरक्षित रूप से कैसे चलाएं"
    },
    summary: {
      en: "Learn how to link your bank account once to BHIM, Google Pay, or PhonePe and send money instantly without cash.",
      mr: "BHIM, Google Pay किंवा PhonePe ला बँक खाते जोडून रोख पैशांशिवाय त्वरित व्यवहार कसे करायचे ते शिका.",
      hi: "BHIM, Google Pay या PhonePe से अपना बैंक खाता जोड़कर बिना नकदी के सुरक्षित भुगतान करना सीखें।"
    },
    eligibility: {
      en: "Anyone with a bank account, ATM/Debit card (or Aadhaar OTP setup), and that same mobile number in their smartphone.",
      mr: "ज्यांचे बँक खाते आहे, एटीएम कार्ड (किंवा आधार ओटीपी) आहे आणि बँकेशी जोडलेला मोबाईल नंबर फोनमध्ये आहे.",
      hi: "जिनका बैंक खाता हो, एटीएम कार्ड (या आधार ओटीपी सुविधा) हो और वही मोबाइल नंबर फोन में लगा हो।"
    },
    benefits: {
      en: "Works 24x7 with zero extra fees, sends money directly bank-to-bank, and saves every receipt automatically.",
      mr: "२४ तास मोफत सेवा, एका बँकेतून दुसऱ्या बँकेत थेट पैसे जातात आणि प्रत्येक व्यवहाराची नोंद राहते.",
      hi: "24 घंटे मुफ्त सेवा, सीधे बैंक-से-बैंक ट्रांसफर और हर भुगतान की रसीद ऐप में सुरक्षित रहती है।"
    },
    documents: {
      en: ["Bank-registered SIM card inside phone", "Debit/ATM Card (last 6 digits + expiry) or Aadhaar"],
      mr: ["बँकेशी जोडलेले सिम कार्ड", "डेबिट/एटीएम कार्ड (किंवा आधार)"],
      hi: ["बैंक में पंजीकृत सिम कार्ड", "डेबिट/एटीएम कार्ड (या आधार)"]
    },
    steps: {
      en: [
        "Download ONLY an official app (BHIM, Google Pay, PhonePe, or your bank's app) from Google Play Store / Apple App Store.",
        "Open the app and verify the SIM card registered with your bank.",
        "Choose your bank name from the list; your account appears automatically.",
        "Set a secret 4-digit or 6-digit UPI PIN using your ATM card details (never share this PIN!).",
        "Add an App Lock (Fingerprint/PIN) on the payment app for extra safety."
      ],
      mr: [
        "Play Store किंवा App Store वरून फक्त अधिकृत अ‍ॅप (BHIM, Google Pay, PhonePe) डाउनलोड करा.",
        "अ‍ॅप उघडून बँकेशी जोडलेल्या सिम कार्डची पडताळणी करा.",
        "यादीतून तुमची बँक निवडा; तुमचे खाते आपोआप दिसेल.",
        "एटीएम कार्डचा तपशील वापरून गुप्त ४ किंवा ६ अंकी UPI PIN सेट करा (हा पिन कोणालाही सांगू नका!).",
        "अतिरिक्त सुरक्षेसाठी अ‍ॅपला फिंगरप्रिंट/पिन लॉक लावा."
      ],
      hi: [
        "Play Store या App Store से केवल आधिकारिक ऐप (BHIM, Google Pay, PhonePe) डाउनलोड करें।",
        "ऐप खोलें और बैंक में रजिस्टर्ड सिम कार्ड सत्यापित करें।",
        "सूची से अपना बैंक चुनें; आपका खाता अपने आप जुड़ जाएगा।",
        "एटीएम कार्ड की मदद से गुप्त 4 या 6 अंकों का UPI PIN बनाएं (यह किसी को न बताएं!)।",
        "सुरक्षा के लिए ऐप पर फिंगरप्रिंट/पिन लॉक लगाएं।"
      ]
    },
    safetyTip: {
      en: "NEVER share your UPI PIN, ATM PIN, or bank OTP with anyone—even if they claim to be bank staff or family friends.",
      mr: "बँक कर्मचारी असल्याचे सांगणाऱ्या कोणालाही तुमचा UPI PIN, ATM PIN किंवा OTP कधीही देऊ नका.",
      hi: "किसी को भी—चाहे वह खुद को बैंक अधिकारी बताए—अपना UPI PIN, ATM PIN या OTP कभी न बताएं।"
    }
  },
  {
    id: "upi-qr-scan",
    section: "payments",
    tags: ["central", "senior"],
    url: "https://www.npci.org.in/what-we-do/upi/product-overview",
    urlLabel: {
      en: "NPCI UPI Guide",
      mr: "NPCI यूपीआय माहिती",
      hi: "NPCI यूपीआई जानकारी"
    },
    title: {
      en: "How to Scan a QR Code & Make a Payment Step-by-Step",
      mr: "QR कोड स्कॅन करून पेमेंट कसे करावे (सोप्या पायऱ्या)",
      hi: "QR कोड स्कैन करके भुगतान कैसे करें (सरल चरण)"
    },
    summary: {
      en: "Easy beginner instructions to pay at grocery shops, pharmacies, and bills by scanning a QR code.",
      mr: "किराणा दुकान, मेडिकल किंवा बिलांसाठी QR कोड स्कॅन करून पैसे भरण्याची अगदी सोपी पद्धत.",
      hi: "किराना दुकान, मेडिकल स्टोर या बिल भरने के लिए QR कोड स्कैन करके भुगतान करने की आसान विधि।"
    },
    eligibility: {
      en: "Active UPI app with set UPI PIN and internet connection.",
      mr: "सक्रिय यूपीआय अ‍ॅप, सेट केलेला पिन आणि इंटरनेट.",
      hi: "सक्रिय यूपीआई ऐप, सेट किया हुआ पिन और इंटरनेट।"
    },
    benefits: {
      en: "No need to type long bank account numbers or IFSC codes—zero typing mistakes.",
      mr: "मोठे बँक खाते क्रमांक किंवा IFSC कोड टाईप करण्याची गरज नाही.",
      hi: "लंबा बैंक खाता नंबर या IFSC कोड टाइप करने की जरूरत नहीं पड़ती।"
    },
    documents: {
      en: ["Smartphone Camera + UPI App"],
      mr: ["स्मार्टफोन कॅमेरा + यूपीआय अ‍ॅप"],
      hi: ["स्मार्टफोन कैमरा + यूपीआई ऐप"]
    },
    steps: {
      en: [
        "Open your UPI app and tap 'Scan any QR Code'.",
        "Point your phone camera at the shopkeeper's QR code stand.",
        "Check the receiver's NAME shown on your screen and confirm with the shopkeeper.",
        "Type the exact rupee amount carefully (for example ₹250, check zeros!).",
        "Enter your secret UPI PIN and tap the tick (✓) button. Wait for the green 'Payment Successful' tick."
      ],
      mr: [
        "तुमचे यूपीआय अ‍ॅप उघडून 'Scan QR' बटनावर दाबा.",
        "दुकानदाराच्या QR कोडसमोर फोनचा कॅमेरा धरा.",
        "स्क्रीनवर दिसणारे दुकानदाराचे नाव तपासून खात्री करा.",
        "नेमकी रक्कम अचूक टाईप करा (शून्य नीट मोजा!).",
        "तुमचा गुप्त UPI PIN टाकून बरोबर (✓) दाबा आणि हिरवी 'Payment Successful' खूण येईपर्यंत थांबा."
      ],
      hi: [
        "अपना यूपीआई ऐप खोलें और 'Scan QR' पर टैप करें।",
        "दुकानदार के QR कोड के सामने फोन का कैमरा रखें।",
        "स्क्रीन पर दिखने वाले प्राप्तकर्ता के नाम की पुष्टि करें।",
        "सही राशि सावधानी से टाइप करें (शून्य ध्यान से गिनें!)।",
        "अपना गुप्त UPI PIN डालकर (✓) दबाएं और हरी 'Payment Successful' स्क्रीन आने तक रुकें।"
      ]
    },
    safetyTip: {
      en: "IMPORTANT: You NEVER scan a QR code or enter your UPI PIN to RECEIVE money. Entering your PIN ALWAYS sends money OUT.",
      mr: "महत्त्वाचे: पैसे मिळवण्यासाठी कधीही QR कोड स्कॅन किंवा UPI PIN टाकावा लागत नाही. पिन टाकल्यास पैसे खात्यातून बाहेर जातात!",
      hi: "जरूरी बात: पैसे पाने के लिए कभी QR कोड स्कैन या पिन नहीं डालना होता। पिन डालने पर पैसे खाते से कटते हैं!"
    }
  },
  {
    id: "upi-status-fraud",
    section: "payments",
    tags: ["central", "senior"],
    url: "https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism",
    urlLabel: {
      en: "NPCI UPI Dispute Help",
      mr: "NPCI तक्रार निवारण पोर्टल",
      hi: "NPCI विवाद समाधान पोर्टल"
    },
    title: {
      en: "Checking Payment Status & Preventing Online Fraud",
      mr: "पेमेंट स्थिती तपासणे आणि ऑनलाइन फसवणूक टाळणे",
      hi: "भुगतान स्थिति जांचना और ऑनलाइन धोखाधड़ी से बचाव"
    },
    summary: {
      en: "What to do if a payment shows 'Pending' or 'Failed', how to check history, and key rules to block UPI fraudsters.",
      mr: "पेमेंट 'Pending' किंवा 'Failed' दिसल्यास काय करावे, इतिहास कसा पहावा आणि फसवणूक कशी ओळखावी.",
      hi: "भुगतान 'Pending' या 'Failed' दिखने पर क्या करें, इतिहास कैसे जांचें और ठगों से कैसे बचें।"
    },
    eligibility: {
      en: "Every UPI and digital banking user.",
      mr: "सर्व यूपीआय व डिजिटल बँकिंग वापरकर्ते.",
      hi: "सभी यूपीआई और डिजिटल बैंकिंग उपयोगकर्ता।"
    },
    benefits: {
      en: "Prevents paying twice by mistake and protects life savings from scam calls and fake links.",
      mr: "चुकून दोनदा पैसे भरणे टळते आणि आयुष्यभराची बचत फसवणुकीपासून सुरक्षित राहते.",
      hi: "गलती से दो बार भुगतान रुकता है और आपकी जमा पूंजी साइबर ठगी से बचती है।"
    },
    documents: {
      en: ["Transaction Reference / UTR Number (12 digits)", "Screenshot of Status"],
      mr: ["व्यवहाराचा १२ अंकी UTR क्रमांक", "स्थितीचा स्क्रीनशॉट"],
      hi: ["लेनदेन का 12 अंकों का UTR नंबर", "भुगतान स्थिति का स्क्रीनशॉट"]
    },
    steps: {
      en: [
        "To check status: Open 'Transaction History' in your UPI app and tap the payment.",
        "If status says 'Pending', wait 15–30 minutes and check your Bank SMS/Passbook before paying again.",
        "If money was cut for a 'Failed' transaction, it usually auto-refunds in 3–5 working days. Use 'Raise Dispute' in the app or NPCI portal.",
        "Never install screen-sharing apps (AnyDesk/TeamViewer) when asked on a phone call.",
        "If cheated, call 1930 immediately or report on cybercrime.gov.in."
      ],
      mr: [
        "स्थिती तपासण्यासाठी यूपीआय अ‍ॅपमधील 'Transaction History' उघडून व्यवहारावर टॅप करा.",
        "स्थिती 'Pending' असल्यास लगेच पुन्हा पैसे भरू नका—१५–३० मिनिटे वाट पहा व बँक मेसेज तपासा.",
        "'Failed' व्यवहाराचे पैसे कापले गेल्यास ३–५ दिवसांत परत येतात; अ‍ॅपमधील 'Raise Dispute' वापरा.",
        "कोणाच्याही फोनवर सांगण्यावरून स्क्रीन-शेअरिंग अ‍ॅप्स (AnyDesk/TeamViewer) डाउनलोड करू नका.",
        "फसवणूक झाल्यास ताबडतोब 1930 वर कॉल करा किंवा cybercrime.gov.in वर तक्रार नोंदवा."
      ],
      hi: [
        "स्थिति जांचने के लिए ऐप में 'Transaction History' खोलें और उस भुगतान पर टैप करें।",
        "यदि 'Pending' दिखे तो दोबारा पैसे न भेजें—15–30 मिनट इंतजार करें और बैंक एसएमएस देखें।",
        "'Failed' लेनदेन का पैसा कटने पर 3–5 कार्यदिवसों में वापस आता है; ऐप में 'Raise Dispute' चुनें।",
        "फोन कॉल पर किसी के कहने से स्क्रीन-शेयरिंग ऐप (AnyDesk/TeamViewer) कभी इंस्टॉल न करें।",
        "ठगी होने पर तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत दर्ज करें।"
      ]
    },
    safetyTip: {
      en: "Never call customer care numbers found randomly on Google search—use ONLY the official Help button inside your app or bank passbook.",
      mr: "गुगलवर सापडलेल्या अनोळखी कस्टमर केअर नंबरवर कॉल करू नका; फक्त अ‍ॅपमधील 'Help' किंवा पासबुकवरील नंबर वापरा.",
      hi: "गूगल सर्च में मिले अनजान कस्टमर केअर नंबर पर कॉल न करें; केवल ऐप के अंदर या बैंक पासबुक का नंबर उपयोग करें।"
    }
  },

  // ==================== E. ONLINE SHOPPING ASSISTANCE ====================
  {
    id: "shop-search-compare",
    section: "shopping",
    tags: ["central"],
    url: "https://www.amazon.in/",
    urlLabel: {
      en: "Open Amazon India",
      mr: "अ‍ॅमेझॉन इंडिया उघडा",
      hi: "अमेज़न इंडिया खोलें"
    },
    title: {
      en: "Step 1: How to Search, Compare Prices & Select Quality Items",
      mr: "पायरी १: वस्तू शोधणे, किंमत तुलना आणि योग्य वस्तू निवडणे",
      hi: "चरण 1: सामान खोजना, कीमत तुलना और सही उत्पाद चुनना"
    },
    summary: {
      en: "Learn how to search items clearly, read star ratings and customer photos, and compare prices before buying.",
      mr: "योग्य वस्तू कशी शोधावी, ग्राहकांचे रिव्ह्यू व स्टार रेटिंग कसे वाचावे आणि किंमतीची तुलना कशी करावी ते शिका.",
      hi: "उत्पाद कैसे खोजें, स्टार रेटिंग और ग्राहक समीक्षाएं कैसे पढ़ें, और खरीदने से पहले कीमत तुलना कैसे करें।"
    },
    eligibility: {
      en: "Any citizen with a smartphone and trusted shopping app or browser.",
      mr: "स्मार्टफोन व इंटरनेट वापरणारा कोणताही नागरिक.",
      hi: "स्मार्टफोन और इंटरनेट वाला कोई भी नागरिक।"
    },
    benefits: {
      en: "Avoids low-quality items and helps you get genuine products at the best price from home.",
      mr: "खराब दर्जाच्या वस्तू घेणे टळते आणि घरबसल्या योग्य दरात चांगली वस्तू मिळते.",
      hi: "खराब गुणवत्ता वाले सामान से बचाव होता है और घर बैठे सही कीमत पर असली सामान मिलता है।"
    },
    documents: {
      en: ["No documents needed to browse and compare"],
      mr: ["पाहण्यासाठी व तुलना करण्यासाठी कोणतेही कागदपत्र लागत नाही"],
      hi: ["सामान देखने और तुलना करने के लिए कोई दस्तावेज नहीं चाहिए"]
    },
    steps: {
      en: [
        "Open a trusted app/site (like Amazon, Flipkart, or ONDC Mystore) — check the exact spelling of the URL.",
        "Type what you need in the Search bar (e.g., 'Digital BP Monitor' or 'Cotton Kurta').",
        "Check the Rating (prefer 4.0★ or higher with many reviews) and read recent buyer photos.",
        "Compare price, delivery charge, and check whether 'Return / Replacement' is available.",
        "Compare the same product on 2 trusted sites before deciding."
      ],
      mr: [
        "विश्वासू अ‍ॅप किंवा वेबसाइट (उदा. Amazon, Flipkart, ONDC Mystore) उघडा आणि स्पेलिंग नीट पहा.",
        "सर्च बॉक्समध्ये हवी असलेली वस्तू लिहा (उदा. 'BP Machine' किंवा 'Cotton Saree').",
        "रेटिंग पहा (शक्यतो ४.०★ पेक्षा जास्त व अनेक रिव्ह्यू असलेली वस्तू निवडा) आणि ग्राहकांचे फोटो पहा.",
        "किंमत, डिलिव्हरी शुल्क आणि 'Return / Replacement' आहे का ते तपासा.",
        "निवडण्यापूर्वी २ विश्वासू वेबसाइटवर किंमतीची तुलना करा."
      ],
      hi: [
        "भरोसेमंद ऐप या वेबसाइट (जैसे Amazon, Flipkart, या ONDC Mystore) खोलें और सही स्पेलिंग जांचें।",
        "सर्च बॉक्स में सामान का नाम लिखें (जैसे 'BP Monitor' या 'Pressure Cooker')।",
        "स्टार रेटिंग (4.0★ या अधिक) और असली ग्राहकों की फोटो व रिव्यू पढ़ें।",
        "कीमत, डिलीवरी चार्ज और 'Return / Replacement' नीति जांचें।",
        "खरीदने से पहले 2 भरोसेमंद साइटों पर कीमत की तुलना जरूर करें।"
      ]
    },
    safetyTip: {
      en: "Beware of fake ads on social media offering branded phones or sarees for ₹99–₹299. If an offer looks too good to be true, it is a scam.",
      mr: "सोशल मीडियावर ₹९९–₹२९९ मध्ये महागडे फोन किंवा साड्या देणाऱ्या खोट्या जाहिरातींपासून सावध राहा.",
      hi: "सोशल मीडिया पर ₹99–₹299 में महंगे फोन या कपड़े देने वाले नकली विज्ञापनों से बिल्कुल दूर रहें।"
    }
  },
  {
    id: "shop-cart-order",
    section: "shopping",
    tags: ["central"],
    url: "https://www.flipkart.com/",
    urlLabel: {
      en: "Open Flipkart",
      mr: "फ्लिपकार्ट उघडा",
      hi: "फ्लिपकार्ट खोलें"
    },
    title: {
      en: "Step 2: Add to Cart, Enter Address & Place Order Safely",
      mr: "पायरी २: कार्टमध्ये जोडणे, पत्ता भरणे आणि सुरक्षित ऑर्डर देणे",
      hi: "चरण 2: कार्ट में जोड़ना, पता भरना और सुरक्षित ऑर्डर करना"
    },
    summary: {
      en: "Beginner steps to add items to your cart, check your delivery pin code, choose Cash on Delivery or safe UPI, and place the order.",
      mr: "वस्तू कार्टमध्ये कशी टाकावी, पिनकोड तपासून पत्ता कसा भरावा आणि Cash on Delivery किंवा सुरक्षित यूपीआयने ऑर्डर कशी करावी.",
      hi: "सामान कार्ट में जोड़ने, डिलीवरी पता जांचने, कैश ऑन डिलीवरी या सुरक्षित यूपीआई से ऑर्डर करने की आसान विधि।"
    },
    eligibility: {
      en: "Registered mobile number on the trusted shopping platform.",
      mr: "विश्वासू शॉपिंग अ‍ॅपवर मोबाईल क्रमांकासह नोंदणी.",
      hi: "भरोसेमंद शॉपिंग साइट पर मोबाइल नंबर से पंजीकृत खाता।"
    },
    benefits: {
      en: "Full control over quantity, delivery date, and safe payment choice including Cash on Delivery.",
      mr: "संख्या, डिलिव्हरी तारीख आणि Cash on Delivery सह सुरक्षित पेमेंट निवडण्याचे पूर्ण नियंत्रण मिळते.",
      hi: "मात्रा, डिलीवरी तारीख और कैश ऑन डिलीवरी सहित सुरक्षित भुगतान विकल्प का पूरा नियंत्रण मिलता है।"
    },
    documents: {
      en: ["Full Delivery Address with 6-digit PIN Code", "Active Mobile Number"],
      mr: ["६ अंकी पिनकोडसह पूर्ण पत्ता", "सक्रिय मोबाईल नंबर"],
      hi: ["6 अंकों के पिनकोड सहित पूरा पता", "सक्रिय मोबाइल नंबर"]
    },
    steps: {
      en: [
        "Select size/quantity and tap 'Add to Cart' (if buying multiple items) or 'Buy Now'.",
        "Open the Cart icon (top-right) and double-check item name, price, and quantity.",
        "Enter or select your complete delivery address, landmark, and PIN code.",
        "Choose Payment Method: Beginners & senior citizens can select 'Cash on Delivery / Pay on Delivery' or pay via verified UPI.",
        "Tap 'Place Order' and note down your Order ID."
      ],
      mr: [
        "योग्य आकार/संख्या निवडून 'Add to Cart' (अनेक वस्तूंसाठी) किंवा 'Buy Now' दाबा.",
        "वरच्या कोपऱ्यातील Cart चिन्हावर जाऊन वस्तू, संख्या व एकूण रक्कम पुन्हा तपासा.",
        "तुमचा पूर्ण पत्ता, जवळची खूण आणि पिनकोड अचूक निवडा.",
        "पेमेंट पद्धत निवडा: नवीन वापरकर्ते 'Cash on Delivery' (माल आल्यावर पैसे) किंवा सुरक्षित यूपीआय निवडू शकतात.",
        "'Place Order' दाबा आणि Order ID जपून ठेवा."
      ],
      hi: [
        "सही साइज/मात्रा चुनकर 'Add to Cart' या 'Buy Now' पर टैप करें।",
        "ऊपर दाईं ओर Cart आइकन खोलकर सामान, मात्रा और कुल कीमत दोबारा जांचें।",
        "अपना पूरा पता, लैंडमार्क और 6 अंकों का पिनकोड भरें।",
        "भुगतान चुनें: शुरुआत में 'Cash on Delivery (डिलीवरी पर नकद)' या सुरक्षित यूपीआई चुनना सबसे आसान है।",
        "'Place Order' दबाएं और अपना Order ID नोट कर लें।"
      ]
    },
    safetyTip: {
      en: "Never pay an unknown caller asking for extra 'delivery/customs charges' via UPI before your parcel arrives.",
      mr: "पार्सल येण्यापूर्वी कोणी फोन करून अतिरिक्त 'डिलिव्हरी फी' मागितल्यास अजिबात पैसे पाठवू नका.",
      hi: "पार्सल आने से पहले फोन पर अतिरिक्त 'डिलीवरी या कस्टम शुल्क' मांगने वाले को कभी पैसे न भेजें।"
    }
  },
  {
    id: "shop-track-return",
    section: "shopping",
    tags: ["central"],
    url: "https://www.mystore.in/",
    urlLabel: {
      en: "Open ONDC Mystore",
      mr: "ONDC Mystore उघडा",
      hi: "ONDC Mystore खोलें"
    },
    title: {
      en: "Step 3: Track Deliveries, Open-Box Check & Request Returns/Refunds",
      mr: "पायरी ३: डिलिव्हरी ट्रॅक करणे आणि रिटर्न/परतावा (Refund) मिळवणे",
      hi: "चरण 3: डिलीवरी ट्रैक करना और रिटर्न/रिफंड का अनुरोध करना"
    },
    summary: {
      en: "How to see where your parcel is, verify Open-Box delivery OTP, and return damaged or wrong items easily.",
      mr: "तुमचे पार्सल कुठपर्यंत आले ते पाहणे, डिलिव्हरी ओटीपी तपासणे आणि खराब/चुकीची वस्तू परत करून पैसे परत मिळवणे.",
      hi: "पार्सल की लोकेशन देखना, डिलीवरी ओटीपी जांचना और गलत या खराब सामान वापस कर रिफंड पाना सीखें।"
    },
    eligibility: {
      en: "Items bought within the seller's active Return/Replacement window (usually 7–10 days).",
      mr: "वस्तूच्या रिटर्न कालावधीत (साधारण ७ ते १० दिवस) असलेले सर्व ऑर्डर्स.",
      hi: "वापसी अवधि (आमतौर पर 7–10 दिन) के भीतर खरीदे गए सभी ऑर्डर।"
    },
    benefits: {
      en: "Ensures you never lose money if an item arrives broken, wrong size, or defective.",
      mr: "वस्तू तुटलेली, चुकीची किंवा सदोष आल्यास तुमचे पैसे पूर्णपणे सुरक्षित राहतात.",
      hi: "सामान टूटा, गलत साइज या खराब आने पर आपके पूरे पैसे सुरक्षित वापस मिल जाते हैं।"
    },
    documents: {
      en: ["Order ID in 'My Orders'", "Photo/Unboxing video (recommended for costly items)"],
      mr: ["'My Orders' मधील Order ID", "खराब वस्तूचा फोटो / अनबॉक्सिंग व्हिडिओ"],
      hi: ["'My Orders' में Order ID", "खराब सामान की फोटो / अनबॉक्सिंग वीडियो"]
    },
    steps: {
      en: [
        "Open the shopping app and tap 'My Orders' to see live tracking (Ordered → Shipped → Out for Delivery).",
        "At delivery: For Open-Box delivery, check the item physically BEFORE giving the delivery OTP.",
        "If damaged or wrong: Open 'My Orders', select the item, and tap 'Return or Replace' within the return window.",
        "Choose the reason (e.g., 'Damaged item' / 'Wrong size') and select your refund method (Original payment or Bank account).",
        "Hand over the item with original box/tags to the pickup agent and wait for refund SMS."
      ],
      mr: [
        "अ‍ॅपमधील 'My Orders' उघडून पार्सलची स्थिती पहा (Ordered → Shipped → Out for Delivery).",
        "डिलिव्हरीच्या वेळी: Open-Box डिलिव्हरी असल्यास आधी वस्तू तपासा आणि मगच डिलिव्हरी OTP द्या.",
        "वस्तू खराब किंवा चुकीची असल्यास 'My Orders' मधून 'Return or Replace' निवडा.",
        "कारण निवडा आणि पैसे परत मिळण्याचा पर्याय (बँक खाते / मूळ पेमेंट) निवडा.",
        "पिकअप एजंटकडे मूळ बॉक्ससह वस्तू द्या आणि परतावा (Refund) एसएमएस तपासा."
      ],
      hi: [
        "ऐप में 'My Orders' खोलकर अपने पार्सल की लाइव स्थिति देखें।",
        "डिलीवरी के समय: Open-Box डिलीवरी होने पर पहले सामान ठीक से जांचें, उसके बाद ही डिलीवरी OTP दें।",
        "यदि सामान खराब या गलत हो, तो 'My Orders' में जाकर 'Return or Replace' चुनें।",
        "कारण चुनें और रिफंड का तरीका (मूल भुगतान या बैंक खाता) चुनें।",
        "पिकअप एजेंट को असली बॉक्स/टैग सहित सामान लौटाएं और रिफंड एसएमएस जांचें।"
      ]
    },
    safetyTip: {
      en: "Never share a delivery/cancel OTP unless the delivery person is standing right in front of you with your parcel.",
      mr: "डिलिव्हरी एजंट पार्सल घेऊन समोर उभा असल्याशिवाय फोनवर कोणताही डिलिव्हरी/कॅन्सल OTP देऊ नका.",
      hi: "जब तक डिलीवरी एजेंट पार्सल लेकर आपके सामने न खड़ा हो, फोन पर कोई डिलीवरी या कैंसिल OTP न बताएं।"
    }
  },

  // ==================== F. OTHER ESSENTIAL SERVICES ====================
  {
    id: "aadhaar-services",
    section: "services",
    tags: ["central", "senior"],
    url: "https://myaadhaar.uidai.gov.in/",
    urlLabel: {
      en: "myAadhaar Official Portal",
      mr: "मायआधार अधिकृत पोर्टल",
      hi: "मायआधार आधिकारिक पोर्टल"
    },
    title: {
      en: "Aadhaar Services (Download e-Aadhaar, Address Update & Lock)",
      mr: "आधार सेवा (ई-आधार डाउनलोड, पत्ता बदल आणि सुरक्षा लॉक)",
      hi: "आधार सेवाएं (ई-आधार डाउनलोड, पता अपडेट और बायोमेट्रिक लॉक)"
    },
    summary: {
      en: "Download your digital Aadhaar card, order a PVC Aadhaar card, update your address online, or lock biometrics for safety.",
      mr: "ई-आधार डाउनलोड करणे, PVC आधार कार्ड मागवणे, पत्ता बदलणे किंवा सुरक्षिततेसाठी बायोमेट्रिक लॉक करणे.",
      hi: "ई-आधार डाउनलोड करें, पीवीसी कार्ड मंगवाएं, ऑनलाइन पता बदलें और सुरक्षा के लिए बायोमेट्रिक लॉक करें।"
    },
    eligibility: {
      en: "Any Aadhaar cardholder (mobile number linked to Aadhaar required for online OTP login).",
      mr: "प्रत्येक आधार धारक (ऑनलाइन सुविधांसाठी आधारशी जोडलेला मोबाईल नंबर आवश्यक).",
      hi: "सभी आधार धारक (ऑनलाइन सेवाओं के लिए आधार से जुड़ा मोबाइल नंबर आवश्यक)।"
    },
    benefits: {
      en: "Saves trips to Aadhaar centres for address updates, PVC reprint, and biometric safety protection.",
      mr: "पत्ता बदलण्यासाठी व कार्ड प्रिंटसाठी केंद्रावर जावे लागत नाही व बायोमेट्रिक फसवणूक टळते.",
      hi: "पता बदलने और कार्ड प्रिंट के लिए केंद्र जाने की जरूरत नहीं पड़ती और बायोमेट्रिक सुरक्षा मिलती है।"
    },
    documents: {
      en: ["12-digit Aadhaar Number", "Linked Mobile Number", "Valid Address Proof (for address update)"],
      mr: ["१२ अंकी आधार क्रमांक", "नोंदणीकृत मोबाईल नंबर", "पत्त्याचा वैध पुरावा (पत्ता बदलासाठी)"],
      hi: ["12 अंकों का आधार नंबर", "पंजीकृत मोबाइल नंबर", "पते का वैध प्रमाण (पता अपडेट हेतु)"]
    },
    steps: {
      en: [
        "Open myaadhaar.uidai.gov.in and click 'Login'.",
        "Enter your 12-digit Aadhaar number, captcha, and mobile OTP.",
        "Choose your service: 'Download Aadhaar', 'Order PVC Card', 'Address Update', or 'Lock/Unlock Biometrics'.",
        "Note: Opened e-Aadhaar PDF password is the first 4 letters of your NAME in CAPITALS + birth year (e.g., RAJU1960)."
      ],
      mr: [
        "myaadhaar.uidai.gov.in उघडून 'Login' वर क्लिक करा.",
        "१२ अंकी आधार क्रमांक, कॅप्चा आणि मोबाईल OTP टाका.",
        "हवी असलेली सेवा निवडा: 'Download Aadhaar', 'Order PVC Card', 'Address Update' किंवा 'Lock Biometrics'.",
        "टीप: ई-आधार PDF उघडण्याचा पासवर्ड म्हणजे तुमच्या नावाची पहिली ४ अक्षरे CAPITALS मध्ये + जन्मवर्ष (उदा. RAJU1960)."
      ],
      hi: [
        "myaadhaar.uidai.gov.in खोलकर 'Login' पर क्लिक करें।",
        "12 अंकों का आधार नंबर, कैप्चा और मोबाइल ओटीपी दर्ज करें।",
        "अपनी सेवा चुनें: 'Download Aadhaar', 'Order PVC Card', 'Address Update', या 'Lock Biometrics'।",
        "नोट: ई-आधार PDF का पासवर्ड आपके नाम के पहले 4 अक्षर CAPITALS में + जन्म वर्ष होता है (जैसे RAJU1960)।"
      ]
    },
    safetyTip: {
      en: "Keep 'Lock Biometrics' turned ON in myAadhaar when not using fingerprints, and unlock temporarily only when needed.",
      mr: "गरज नसताना myAadhaar मध्ये 'Lock Biometrics' चालू ठेवल्यास कोणीही तुमच्या ठशांचा गैरवापर करू शकत नाही.",
      hi: "जब जरूरत न हो तो myAadhaar में 'Lock Biometrics' चालू रखें ताकि कोई आपके फिंगरप्रिंट का दुरुपयोग न कर सके।"
    }
  },
  {
    id: "pan-services",
    section: "services",
    tags: ["central"],
    url: "https://www.incometax.gov.in/iec/foportal/",
    urlLabel: {
      en: "Income Tax / e-PAN Portal",
      mr: "आयकर / ई-पॅन पोर्टल",
      hi: "आयकर / ई-पैन पोर्टल"
    },
    title: {
      en: "PAN Card Services (Instant e-PAN & Aadhaar-PAN Link)",
      mr: "पॅन कार्ड सेवा (त्वरित ई-पॅन व आधार-पॅन लिंक)",
      hi: "पैन कार्ड सेवाएं (तुरंत ई-पैन और आधार-पैन लिंक)"
    },
    summary: {
      en: "Check whether your Aadhaar is linked to PAN, get free instant e-PAN using Aadhaar, or reprint a lost PAN card.",
      mr: "तुमचा पॅन कार्ड आधारशी लिंक आहे का ते तपासणे, मोफत ई-पॅन मिळवणे किंवा हरवलेले कार्ड पुन्हा मागवणे.",
      hi: "अपना आधार-पैन लिंक स्टेटस जांचें, आधार से मुफ्त ई-पैन पाएं या खोया पैन कार्ड दोबारा मंगवाएं।"
    },
    eligibility: {
      en: "All Indian citizens with valid Aadhaar and mobile number.",
      mr: "वैध आधार कार्ड व मोबाईल क्रमांक असलेले सर्व भारतीय नागरिक.",
      hi: "वैध आधार और मोबाइल नंबर वाले सभी भारतीय नागरिक।"
    },
    benefits: {
      en: "Keeps bank accounts active without TDS trouble and gives a valid instant digital PAN.",
      mr: "बँक खात्यांमधील अडचणी टळतात आणि त्वरित डिजिटल पॅन मिळतो.",
      hi: "बैंक खातों में टीडीएस या केवाईसी की समस्या नहीं आती और तुरंत डिजिटल पैन मिल जाता है।"
    },
    documents: {
      en: ["PAN Number (if already issued)", "Aadhaar Card", "Linked Mobile Number"],
      mr: ["पॅन क्रमांक", "आधार कार्ड", "नोंदणीकृत मोबाईल नंबर"],
      hi: ["पैन नंबर", "आधार कार्ड", "पंजीकृत मोबाइल नंबर"]
    },
    steps: {
      en: [
        "Visit incometax.gov.in (under Quick Links on the left side).",
        "Click 'Link Aadhaar Status' to verify if your PAN and Aadhaar are already linked.",
        "For a brand new free digital PAN, click 'Instant E-PAN' using your Aadhaar OTP.",
        "For physical PVC reprint, use official Protean (onlineservices.nsdl.com) or UTIITSL portals."
      ],
      mr: [
        "incometax.gov.in पोर्टल उघडा (डाव्या बाजूला Quick Links पहा).",
        "पॅन-आधार लिंक तपासण्यासाठी 'Link Aadhaar Status' वर क्लिक करा.",
        "नवीन मोफत ई-पॅनसाठी 'Instant E-PAN' पर्याय वापरा.",
        "छापील PVC कार्डसाठी अधिकृत Protean (onlineservices.nsdl.com) किंवा UTIITSL वापरा."
      ],
      hi: [
        "incometax.gov.in खोलें (बाईं ओर Quick Links देखें)।",
        "स्टेटस जांचने के लिए 'Link Aadhaar Status' पर क्लिक करें।",
        "नए मुफ्त ई-पैन के लिए आधार ओटीपी से 'Instant E-PAN' चुनें।",
        "फिजिकल कार्ड के लिए आधिकारिक Protean (onlineservices.nsdl.com) या UTIITSL उपयोग करें।"
      ]
    },
    safetyTip: {
      en: "Use only .gov.in, nsdl.com, or utiitsl.com sites—never pay inflated fees to fake 'PAN agent' pop-up sites.",
      mr: "फक्त अधिकृत सरकारी किंवा NSDL/UTIITSL वेबसाइट वापरा; बनावट पॅन एजंट साइट्सवर जादा पैसे देऊ नका.",
      hi: "केवल आधिकारिक .gov.in, NSDL या UTIITSL वेबसाइट का ही उपयोग करें; नकली एजेंट साइट्स से बचें।"
    }
  },
  {
    id: "electricity-bills",
    section: "services",
    tags: ["maharashtra", "central"],
    url: "https://www.mahadiscom.in/",
    urlLabel: {
      en: "Mahavitaran (MSEDCL) Portal",
      mr: "महावितरण अधिकृत पोर्टल",
      hi: "महावितरण आधिकारिक पोर्टल"
    },
    title: {
      en: "Online Electricity & Utility Bill Payments",
      mr: "ऑनलाइन वीज बिल आणि इतर बिले भरणे",
      hi: "ऑनलाइन बिजली बिल और अन्य बिल भुगतान"
    },
    summary: {
      en: "Pay Maharashtra (Mahavitaran / MSEDCL) electricity bills, piped gas, and mobile bills safely from home without standing in queues.",
      mr: "रांगेत उभे न राहता घरबसल्या महावितरण (MSEDCL) वीज बिल, गॅस आणि इतर युटिलिटी बिले सुरक्षितपणे भरा.",
      hi: "लाइन में लगे बिना घर बैठे महावितरण (MSEDCL) बिजली बिल, गैस और अन्य बिल सुरक्षित रूप से भरें।"
    },
    eligibility: {
      en: "Any electricity/utility consumer with their 12-digit Consumer Number.",
      mr: "१२ अंकी ग्राहक क्रमांक (Consumer Number) असलेला कोणताही वीज ग्राहक.",
      hi: "12 अंकों के उपभोक्ता नंबर (Consumer Number) वाला कोई भी बिजली ग्राहक।"
    },
    benefits: {
      en: "Instant receipt generation, zero late-payment penalties, and easy access for senior citizens from home.",
      mr: "त्वरित पावती मिळते, उशीर दंड टळतो आणि ज्येष्ठ नागरिक घरूनच बिल भरू शकतात.",
      hi: "तुरंत रसीद मिलती है, लेट फीस नहीं लगती और वरिष्ठ नागरिक घर बैठे बिल भर सकते हैं।"
    },
    documents: {
      en: ["12-digit Consumer Number & Billing Unit (BU) printed on your bill"],
      mr: ["बिलावरील १२ अंकी ग्राहक क्रमांक व BU कोड"],
      hi: ["बिल पर छपा 12 अंकों का उपभोक्ता नंबर और BU कोड"]
    },
    steps: {
      en: [
        "Open mahadiscom.in (or open Bharat BillPay inside your trusted UPI app).",
        "Click 'View / Pay Bill' and enter your 12-digit Consumer Number and 4-digit Billing Unit (BU).",
        "Check the bill holder's name and exact bill amount before paying.",
        "Pay via UPI or Net-Banking and download/save the payment receipt."
      ],
      mr: [
        "mahadiscom.in उघडा (किंवा तुमच्या यूपीआय अ‍ॅपमधील 'Electricity Bill' निवडा).",
        "बिलावरील १२ अंकी ग्राहक क्रमांक व ४ अंकी BU क्रमांक टाका.",
        "बिलावरील ग्राहकाचे नाव आणि रक्कम नीट तपासा.",
        "यूपीआय किंवा नेट-बँकिंगने बिल भरून पावती डाउनलोड करा."
      ],
      hi: [
        "mahadiscom.in खोलें (या अपने यूपीआई ऐप में 'Electricity Bill' चुनें)।",
        "12 अंकों का उपभोक्ता नंबर और 4 अंकों का BU कोड डालें।",
        "ग्राहक का नाम और बिल की राशि ध्यान से जांचें।",
        "यूपीआई या नेट-बैंकिंग से भुगतान कर रसीद सेव करें।"
      ]
    },
    safetyTip: {
      en: "SCAM ALERT: Never call numbers from SMS saying 'Your electricity will disconnect tonight at 9:30 PM'. Always verify on mahadiscom.in.",
      mr: "सावधान: 'आज रात्री ९:३० वाजता तुमची वीज बंद होईल' अशा खोट्या एसएमएसवरील नंबरवर कॉल करू नका. फक्त mahadiscom.in वर तपासा.",
      hi: "सावधान: 'आज रात 9:30 बजे बिजली कट जाएगी' जैसे नकली एसएमएस के नंबर पर कॉल न करें। हमेशा mahadiscom.in पर जांचें।"
    }
  },
  {
    id: "irctc-railway",
    section: "services",
    tags: ["central", "senior"],
    url: "https://www.irctc.co.in/",
    urlLabel: {
      en: "IRCTC Official Booking Portal",
      mr: "IRCTC अधिकृत तिकीट पोर्टल",
      hi: "IRCTC आधिकारिक बुकिंग पोर्टल"
    },
    title: {
      en: "Railway Ticket Booking & Senior Citizen Lower Berth Guide",
      mr: "रेल्वे तिकीट बुकिंग व ज्येष्ठ नागरिक लोअर बर्थ मार्गदर्शन",
      hi: "रेलवे टिकट बुकिंग एवं वरिष्ठ नागरिक लोअर बर्थ गाइड"
    },
    summary: {
      en: "Book confirmed Indian Railways train tickets online, choose Senior Citizen lower-berth quota, and check PNR status easily.",
      mr: "घरबसल्या अधिकृत रेल्वे तिकीट बुक करा, ज्येष्ठ नागरिकांसाठी लोअर बर्थ पर्याय निवडा आणि PNR स्थिती पहा.",
      hi: "ऑनलाइन कन्फर्म ट्रेन टिकट बुक करें, वरिष्ठ नागरिकों के लिए लोअर बर्थ कोटा चुनें और PNR स्थिति जांचें।"
    },
    eligibility: {
      en: "Registered IRCTC account holders (Senior Citizen Lower Berth preference available for men 60+ and women 45+).",
      mr: "IRCTC खातेधारक (६०+ पुरुष व ४५+ महिलांसाठी लोअर बर्थ प्राधान्य उपलब्ध).",
      hi: "IRCTC खाताधारक (60+ पुरुष और 45+ महिलाओं के लिए लोअर बर्थ विकल्प उपलब्ध)।"
    },
    benefits: {
      en: "Saves travel to railway reservation counters and gives instant e-ticket on SMS/WhatsApp.",
      mr: "रेल्वे स्थानकाच्या रांगेत जावे लागत नाही आणि फोनवरच ई-तिकीट मिळते.",
      hi: "रेलवे आरक्षण काउंटर पर जाने की जरूरत नहीं पड़ती और फोन पर ही ई-टिकट मिल जाता है।"
    },
    documents: {
      en: ["Passenger Name, Age & Gender", "Original Govt Photo ID (carry during train journey)"],
      mr: ["प्रवाशाचे नाव, वय व लिंग", "प्रवासादरम्यान मूळ सरकारी ओळखपत्र (आधार इ.)"],
      hi: ["यात्री का नाम, आयु और लिंग", "यात्रा के समय मूल सरकारी पहचान पत्र (आधार आदि)"]
    },
    steps: {
      en: [
        "Open irctc.co.in or the official 'IRCTC Rail Connect' app and log in.",
        "Enter 'From' station, 'To' station, Travel Date, and tap 'Search Trains'.",
        "Choose a train & class (Sleeper, 3AC, Chair Car) showing 'AVAILABLE' seats.",
        "Enter passenger details; for senior citizens, select 'Lower Berth' preference.",
        "Review details, pay via UPI/Card, and download your e-ticket."
      ],
      mr: [
        "irctc.co.in उघडा किंवा अधिकृत 'IRCTC Rail Connect' अ‍ॅपमध्ये लॉगिन करा.",
        "'From' व 'To' स्टेशन, प्रवासाची तारीख निवडून 'Search' करा.",
        "उपलब्ध ('AVAILABLE') जागा असलेली ट्रेन व वर्ग निवडा.",
        "प्रवाशाचा तपशील भरा; ज्येष्ठ नागरिकांसाठी 'Lower Berth' पसंती निवडा.",
        "माहिती तपासून यूपीआय/कार्डने पैसे भरा आणि ई-तिकीट डाउनलोड करा."
      ],
      hi: [
        "irctc.co.in खोलें या आधिकारिक 'IRCTC Rail Connect' ऐप में लॉगिन करें।",
        "'From' और 'To' स्टेशन तथा तारीख चुनकर ट्रेन खोजें।",
        "'AVAILABLE' सीट वाली ट्रेन और क्लास चुनें।",
        "यात्री का विवरण भरें; वरिष्ठ नागरिकों के लिए 'Lower Berth' प्राथमिकता चुनें।",
        "यूपीआई/कार्ड से भुगतान कर ई-टिकट डाउनलोड करें।"
      ]
    },
    safetyTip: {
      en: "Only book from irctc.co.in or IRCTC Rail Connect—avoid lookalike ticket websites charging huge extra fees.",
      mr: "फक्त irctc.co.in वरूनच तिकीट काढा; जादा शुल्क घेणाऱ्या बनावट वेबसाइटपासून सावध राहा.",
      hi: "केवल irctc.co.in या आधिकारिक ऐप से ही टिकट बुक करें; ज्यादा पैसे लेने वाली नकली साइटों से बचें।"
    }
  },
  {
    id: "aaple-sarkar-docs",
    section: "services",
    tags: ["maharashtra", "senior"],
    url: "https://aaplesarkar.mahaonline.gov.in/",
    urlLabel: {
      en: "Aaple Sarkar Certificates",
      mr: "आपले सरकार दाखले पोर्टल",
      hi: "आपले सरकार प्रमाण पत्र पोर्टल"
    },
    title: {
      en: "Government Certificates (Income, Domicile & Senior Citizen ID)",
      mr: "सरकारी दाखले (उत्पन्न, अधिवास आणि ज्येष्ठ नागरिक ओळखपत्र)",
      hi: "सरकारी प्रमाण पत्र (आय, निवास और वरिष्ठ नागरिक पहचान पत्र)"
    },
    summary: {
      en: "Apply online for Income Certificate, Domicile/Nationality Certificate, Caste Certificate, and Senior Citizen Certificate in Maharashtra.",
      mr: "महाराष्ट्रात उत्पन्नाचा दाखला, रहिवासी/अधिवास दाखला, जात प्रमाणपत्र आणि ज्येष्ठ नागरिक ओळखपत्रासाठी ऑनलाइन अर्ज करा.",
      hi: "महाराष्ट्र में आय प्रमाण पत्र, निवास प्रमाण पत्र, जाति प्रमाण पत्र और वरिष्ठ नागरिक कार्ड के लिए ऑनलाइन आवेदन करें।"
    },
    eligibility: {
      en: "Residents of Maharashtra needing official certificates for scholarships, pensions, or government schemes.",
      mr: "शिष्यवृत्ती, पेन्शन किंवा सरकारी योजनांसाठी दाखले हवे असलेले महाराष्ट्राचे रहिवासी.",
      hi: "छात्रवृत्ति, पेंशन या सरकारी योजनाओं के लिए प्रमाण पत्र चाहने वाले महाराष्ट्र निवासी।"
    },
    benefits: {
      en: "Digitally signed certificates delivered online—valid in DigiLocker and all government offices.",
      mr: "डिजिटल सहीचे दाखले ऑनलाइन मिळतात जे डिजिलॉकर व सर्व शासकीय कार्यालयांमध्ये वैध आहेत.",
      hi: "डिजिटल हस्ताक्षरित प्रमाण पत्र ऑनलाइन मिलते हैं जो डिजिलॉकर और सभी कार्यालयों में मान्य हैं।"
    },
    documents: {
      en: ["Aadhaar Card", "Ration Card / Electricity Bill", "Self-Declaration Form", "Passport Photo", "Age Proof (for Senior Citizen Card)"],
      mr: ["आधार कार्ड", "रेशन कार्ड / वीज बिल", "स्वयंघोषणापत्र", "पासपोर्ट फोटो", "वयाचा पुरावा"],
      hi: ["आधार कार्ड", "राशन कार्ड / बिजली बिल", "स्व-घोषणा पत्र", "पासपोर्ट फोटो", "आयु प्रमाण"]
    },
    steps: {
      en: [
        "Open aaplesarkar.mahaonline.gov.in and register with your mobile number.",
        "Select Revenue Department (for Income/Domicile) or Social Justice (for Senior Citizen Certificate).",
        "Fill out the online application form and attach self-attested scanned documents.",
        "Pay the standard nominal government fee online and save your receipt.",
        "Download your digitally signed certificate once approved."
      ],
      mr: [
        "aaplesarkar.mahaonline.gov.in वर मोबाईल क्रमांकासह नोंदणी करा.",
        "महसूल विभाग (उत्पन्न/अधिवास) किंवा सामाजिक न्याय विभाग (ज्येष्ठ नागरिक दाखला) निवडा.",
        "ऑनलाइन अर्ज भरून कागदपत्रे अपलोड करा.",
        "शासकीय विहित शुल्क भरून पावती जतन करा.",
        "मंजुरीनंतर डिजिटल सही असलेला दाखला डाउनलोड करा."
      ],
      hi: [
        "aaplesarkar.mahaonline.gov.in पर मोबाइल नंबर से रजिस्टर करें।",
        "राजस्व विभाग (आय/निवास) या सामाजिक न्याय (वरिष्ठ नागरिक कार्ड) चुनें।",
        "ऑनलाइन फॉर्म भरें और दस्तावेज अपलोड करें।",
        "निर्धारित सरकारी शुल्क भरकर रसीद सेव करें।",
        "स्वीकृति के बाद डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड करें।"
      ]
    },
    safetyTip: {
      en: "Always keep your certificate downloaded in DigiLocker (digilocker.gov.in) so you never lose the original copy.",
      mr: "मिळालेले सर्व दाखले डिजिलॉकर (digilocker.gov.in) मध्ये सुरक्षित ठेवा.",
      hi: "अपने सभी प्रमाण पत्र DigiLocker (digilocker.gov.in) में सुरक्षित रखें।"
    }
  }
];

const TRUSTED_SHOPPING_PLATFORMS = [
  {
    name: "Amazon India",
    url: "https://www.amazon.in/",
    desc: {
      en: "Wide selection of household, healthcare, electronics & Cash on Delivery support.",
      mr: "घरगुती, आरोग्य व इलेक्ट्रॉनिक वस्तूंसाठी मोठी निवड व Cash on Delivery सुविधा.",
      hi: "घरेलू, स्वास्थ्य और इलेक्ट्रॉनिक सामान की बड़ी रेंज व कैश ऑन डिलीवरी सुविधा।"
    }
  },
  {
    name: "Flipkart",
    url: "https://www.flipkart.com/",
    desc: {
      en: "Popular Indian marketplace with Open-Box delivery protection and easy returns.",
      mr: "ओपन-बॉक्स डिलिव्हरी सुरक्षा व सोप्या रिटर्न सुविधेसह लोकप्रिय भारतीय वेबसाइट.",
      hi: "ओपन-बॉक्स डिलीवरी सुरक्षा और आसान रिटर्न के साथ लोकप्रिय भारतीय शॉपिंग प्लेटफॉर्म।"
    }
  },
  {
    name: "ONDC (Mystore)",
    url: "https://www.mystore.in/",
    desc: {
      en: "Government-supported Open Network (ONDC) connecting local sellers and small shops.",
      mr: "स्थानिक दुकानदारांना जोडणारे भारत सरकार पुरस्कृत ONDC ऑनलाइन शॉपिंग नेटवर्क.",
      hi: "स्थानीय दुकानदारों और छोटे विक्रेताओं को जोड़ने वाला भारत सरकार समर्थित ONDC नेटवर्क।"
    }
  },
  {
    name: "JioMart",
    url: "https://www.jiomart.com/",
    desc: {
      en: "Convenient daily groceries, staples, and home essentials delivery.",
      mr: "दैनंदिन किराणा, धान्य आणि घरगुती वस्तू घरपोच मिळण्याचे व्यासपीठ.",
      hi: "दैनिक किराना, अनाज और घरेलू जरूरत के सामान की होम डिलीवरी।"
    }
  },
  {
    name: "BigBasket",
    url: "https://www.bigbasket.com/",
    desc: {
      en: "Fresh fruits, vegetables, dairy, and kitchen essentials delivered on time.",
      mr: "ताजी फळे, भाजीपाला, दूध आणि स्वयंपाकघरातील वस्तू वेळेवर घरपोच.",
      hi: "ताजे फल, सब्जियां, डेयरी और रसोई का सामान समय पर घर पहुंचाने की सेवा।"
    }
  }
];

const TECHSETU_HELPLINES = [
  { num: "14567", key: "hlElder" },
  { num: "1930", key: "hlCyber" },
  { num: "112", key: "hlEmergency" },
  { num: "108", key: "hlHealth" },
  { num: "1915", key: "hlConsumer" }
];
