import { Router, Request, Response } from 'express'
import { getOpenAIResponse } from '../services/openai.js'

const router = Router()

interface ChatResponse {
  text: string
  suggestions?: string[]
}

interface Intent {
  keywords: string[]
  response: ChatResponse
}

const intents: Intent[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste', 'greetings', 'howdy'],
    response: {
      text: 'Hello! I\'m Nurtura Assistant. How can I help you with your pregnancy journey today? You can ask me about hospitals, booking, emergencies, or pregnancy concerns.',
      suggestions: ['Find hospitals near me', 'How to book a bed', 'Emergency help', 'Pregnancy tips'],
    },
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'appreciate', 'thanks a lot', 'thank you so much', 'thx'],
    response: {
      text: 'You\'re welcome! I\'m always here to help. Is there anything else you\'d like to know?',
    },
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'thanks bye', 'bye bye', 'take care', 'see you later'],
    response: {
      text: 'Take care! Wishing you a safe and healthy pregnancy. You can always come back if you need any help.',
    },
  },
  {
    keywords: ['hospital', 'hospitals', 'near me', 'find hospital', 'search hospital', 'nearby', 'nearest', 'closest', 'where can i go', 'maternity hospital', 'delivery hospital'],
    response: {
      text: 'You can find hospitals near you by going to the Dashboard and clicking "Find a Hospital". There you can search by area, filter by budget, and see hospital ratings, facilities, and distances. Would you like me to help you with something specific about hospitals?',
      suggestions: ['Hospital facilities', 'Hospital ratings', 'Compare hospitals', 'Budget options'],
    },
  },
  {
    keywords: ['book', 'booking', 'bed', 'maternity bed', 'room', 'reserve', 'admission', 'admit', 'book a bed', 'book bed', 'how to book', 'reserve bed', 'bed booking'],
    response: {
      text: 'To book a maternity bed:\n\n1. Go to Dashboard → "Find a Hospital"\n2. Select your preferred hospital\n3. Go to the "Rooms & Prices" tab\n4. Choose your room type (Shared, Private, or Deluxe)\n5. Click "Book Now" and fill in the patient details\n\nThe hospital will confirm your booking shortly. Beds that are already booked cannot be rebooked.',
      suggestions: ['Room prices', 'Booking requirements', 'Cancel booking', 'Contact hospital'],
    },
  },
  {
    keywords: ['cancel', 'cancellation', 'cancel booking', 'cancel bed', 'modify booking'],
    response: {
      text: 'To cancel a booking:\n\n1. Go to your Dashboard\n2. Find the booking you want to cancel\n3. Click the "Cancel" button\n\nCancelled bookings free up the bed for other patients. If you need to modify a booking, please contact the hospital directly.',
    },
  },
  {
    keywords: ['price', 'cost', 'room price', 'room cost', 'how much', 'charges', 'fee', 'budget', 'pricing', 'rate', 'rates', 'expensive', 'cheap', 'affordable', 'costs'],
    response: {
      text: 'Hospital room prices vary by type:\n\n• Shared Ward: ₹1,000 - ₹3,000/day\n• Private Room: ₹2,500 - ₹8,500/day\n• Deluxe Suite: ₹4,000 - ₹15,000/day\n\nPrices depend on the hospital and amenities. You can see exact prices on each hospital\'s detail page under the "Rooms & Prices" tab.',
    },
  },
  {
    keywords: ['doctor', 'doctors', 'obgyn', 'ob-gyn', 'gynecologist', 'specialist', 'pediatrician', 'physician', 'surgeon', 'dr', 'choose doctor', 'doctor list', 'available doctors'],
    response: {
      text: 'Each hospital page lists all available doctors with their specialization, experience, education, consultation fees, and availability. You can select your preferred doctor during the booking process. We also offer a "Book a Visit" option to meet doctors in person before delivery.',
      suggestions: ['Doctor fees', 'Book a visit', 'Choose doctor', 'Specializations'],
    },
  },
  {
    keywords: ['emergency', 'urgent', 'ambulance', 'help', 'critical', 'emergency help', 'sos', 'emergency number', 'call ambulance', '108', '112', 'medical emergency', 'emergency contact'],
    response: {
      text: '🚨 If this is a medical emergency, please call 108 (ambulance) or 112 immediately!\n\nFor hospital-specific emergencies:\n• Each hospital has a 24/7 emergency response team\n• Ambulance services are available (response time varies by hospital)\n• Check the "Emergency" tab on any hospital\'s page for their specific protocol\n\nCommon emergency scenarios covered:\n• Water breaking early\n• Bleeding\n• Injury during pregnancy\n• Reduced fetal movement\n\nThe hospital page explains exactly how they handle each scenario.',
      suggestions: ['Water broke early', 'Bleeding during pregnancy', 'Ambulance response time', 'Hospital emergency protocols'],
    },
  },
  {
    keywords: ['water broke', 'water break', 'amniotic', 'leaking', 'water breaking early', 'waters broke', 'my water broke', 'amniotic fluid', 'leaking fluid'],
    response: {
      text: 'If your water breaks:\n\n1. Don\'t panic - note the time it happened\n2. Contact your hospital immediately\n3. Go to the hospital as advised\n\nEach hospital has a specific protocol. Generally, you will be admitted, monitored, and if labor doesn\'t start naturally, induction may be done. NICU team is kept on standby.\n\nCheck the "Emergency" tab on your hospital\'s page for their specific plan.',
    },
  },
  {
    keywords: ['bleeding', 'spotting', 'blood', 'hemorrhage', 'bleed', 'bleeds', 'heavy bleeding', 'vaginal bleeding'],
    response: {
      text: '⚠️ Bleeding during pregnancy should always be taken seriously.\n\n• Contact your doctor or hospital immediately\n• If heavy bleeding, call an ambulance (108)\n• The hospital will assess the cause and provide appropriate care\n• Blood banks are available at major hospitals\n\nPlease seek medical attention right away.',
    },
  },
  {
    keywords: ['c-section', 'c section', 'cesarean', 'surgery', 'operation', 'c-section cost', 'c-section delivery', 'cesarean delivery', 'surgical delivery', 'c section cost'],
    response: {
      text: 'C-section (Cesarean delivery) information:\n\n• Most hospitals offer C-section delivery with experienced surgeons\n• Cost ranges from ₹18,000 to ₹1,00,000 depending on the hospital\n• Typical hospital stay: 3-5 days\n• Spinal or epidural anaesthesia is used\n• Post-operative pain management is included\n\nEach hospital\'s "Rooms & Prices" tab has specific C-section details and costs.',
    },
  },
  {
    keywords: ['normal delivery', 'natural birth', 'vaginal delivery', 'normal birth', 'natural delivery', 'normal labor', 'vaginal birth', 'delivery options'],
    response: {
      text: 'Normal delivery is supported at all our listed hospitals. Labor rooms are equipped with birthing beds, fetal monitors, and resuscitation equipment. Some hospitals offer additional comforts like birthing pools and birthing balls.\n\nYour doctor will guide you on the best delivery method based on your health and pregnancy condition.',
    },
  },
  {
    keywords: ['nicu', 'neonatal', 'newborn', 'premature', 'preterm', 'baby care', 'intensive care baby', 'nicu facility', 'incubator', 'neonatal care'],
    response: {
      text: 'NICU (Neonatal Intensive Care Unit) facilities are available at most hospitals:\n\n• Basic NICU: Incubators, phototherapy, oxygen support\n• Level II NICU: Advanced monitoring, specialized feeding\n• Level III NICU: Ventilator support, total parenteral nutrition, surgical care\n\nCheck each hospital\'s "Overview" tab for their NICU capabilities. Hospitals like Cloudnine and Sakra have Level III NICU facilities.',
    },
  },
  {
    keywords: ['insurance', 'cashless', 'claim', 'tpa', 'medical insurance', 'cover', 'insurance cover', 'insurance claim', 'health insurance', 'insurance accepted', 'insuranc'],
    response: {
      text: 'Insurance information:\n\n• Most hospitals accept major insurance plans\n• Cashless treatment available if the hospital is in your insurance network\n• You can add your insurance details in your profile\n• During booking, you can enter your insurance provider and policy number\n\nFor specific coverage questions, please contact the hospital directly.',
    },
  },
  {
    keywords: ['profile', 'account', 'signup', 'login', 'register', 'sign up', 'create account', 'my profile', 'registration', 'sign in'],
    response: {
      text: 'To get started with Nurtura:\n\n1. Click "Get Started" or "Sign Up" on the homepage\n2. Enter your name, email, and create a password\n3. Complete your profile with:\n   • Basic information (booking for self/family)\n   • Medical history (conditions, medications, allergies)\n   • Contact details and insurance information\n4. Start exploring hospitals and booking beds!',
    },
  },
  {
    keywords: ['dashboard', 'my account', 'my bookings', 'my profile', 'activity', 'my dashboard', 'my page', 'home page'],
    response: {
      text: 'Your Dashboard is your control center. From there you can:\n\n• Find hospitals and book beds\n• View your current and past bookings\n• Schedule hospital visits\n• Update your medical profile\n• Access emergency support\n\nClick "Dashboard" in the navigation to access it anytime.',
    },
  },
  {
    keywords: ['visit', 'appointment', 'meet doctor', 'consult', 'consultation', 'book visit', 'book appointment', 'schedule visit', 'doctor appointment', 'hospital visit'],
    response: {
      text: 'You can book a hospital visit to meet with doctors:\n\n1. Go to any hospital\'s detail page\n2. Click "Book a Visit"\n3. Choose your preferred doctor, date, and time\n4. Add any notes about your concern\n5. Submit - the hospital will confirm your appointment\n\nThe visit details will appear on your Dashboard.',
    },
  },
  {
    keywords: ['pregnancy', 'pregnant', 'due date', 'trimester', 'weeks', 'fetal', 'baby growth', 'pregnancy tips', 'pregnancy care', 'antenatal', 'prenatal', 'pregnancy journey', 'baby development'],
    response: {
      text: 'Pregnancy is an exciting journey! Here are some tips:\n\n• Regular check-ups are essential - book your hospital visits\n• Track your due date and plan your hospital booking in advance\n• Know the emergency protocols of your chosen hospital\n• Keep your medical history updated on your profile\n• Save emergency contacts handy\n\nOur platform helps you find the right hospital and prepare for every stage of your pregnancy.',
      suggestions: ['Find a hospital', 'Emergency planning', 'Book a visit', 'Create profile'],
    },
  },
  {
    keywords: ['blood bank', 'blood', 'blood group', 'transfusion', 'donor', 'blood availability', 'blood test', 'blood type'],
    response: {
      text: 'Blood bank availability varies by hospital:\n\n• Most major hospitals have in-house blood banks\n• Apollo: Apollo Blood Bank (240+ units)\n• Fortis: Fortis Blood Centre (180+ units)\n• Sakra: Sakra Blood Bank (400+ units)\n\nHospitals without blood banks coordinate with nearby banks during emergencies. Check each hospital\'s "Overview" tab for details.',
    },
  },
  {
    keywords: ['facilities', 'amenities', 'features', 'whats included', 'services', 'hospital facilities', 'what do you offer', 'available services'],
    response: {
      text: 'Hospital facilities typically include:\n\n🏥 Common Facilities:\n• NICU (varying levels)\n• ICU\n• 24/7 Emergency\n• Pharmacy\n• Lab Services\n\n🛏️ Room Amenities:\n• AC, TV, WiFi\n• Attendant bed\n• Meals\n• Attached bathroom\n\nPremium rooms may include smart TVs, minibar, nursery corners, and butler service. Check each hospital\'s page for details.',
    },
  },
  {
    keywords: ['contact', 'call', 'phone', 'mobile', 'reach', 'talk', 'speak', 'contact number', 'phone number', 'mobile number', 'call hospital', 'helpline'],
    response: {
      text: 'You can contact any hospital directly:\n\n• Each hospital\'s detail page has a "Call Hospital" button\n• Phone numbers are listed in the hero section\n• Email addresses are also provided\n• You can also use the "Book a Visit" option to schedule a meeting\n\nFor platform support, reach out to us at support@nurtura.com',
    },
  },
  {
    keywords: ['review', 'rating', 'feedback', 'testimonial', 'reputation', 'patient review', 'hospital rating', 'star', 'reviews'],
    response: {
      text: 'You can read verified patient reviews for each hospital:\n\n1. Go to any hospital\'s detail page\n2. Click on the "Reviews" tab\n3. See ratings, comments, and overall scores\n\nThis helps you make an informed decision based on other mothers\' experiences.',
    },
  },
  {
    keywords: ['helpline', 'support', 'customer', 'help center', 'query', 'customer support', 'help', 'support team', 'contact support'],
    response: {
      text: 'Need additional help? Here are ways to reach us:\n\n📞 Helpline: +91 1800 123 4567\n📧 Email: support@nurtura.com\n💬 Chat: I\'m always here to help!\n\nYou can also check the Help Center on our website for FAQs and guides.',
    },
  },
  {
    keywords: ['symptom', 'pain', 'cramp', 'nausea', 'vomiting', 'dizziness', 'swelling', 'headache', 'fever', 'contraction', 'back pain', 'morning sickness', 'stomach pain', 'body ache', 'tired', 'fatigue'],
    response: {
      text: '⚠️ I can provide general information, but please consult your doctor for medical advice.\n\nCommon pregnancy symptoms:\n• Morning sickness: Common in first trimester\n• Back pain: Use support pillows, maintain good posture\n• Swelling: Rest with feet elevated\n• Contractions: Time them - if regular, contact your hospital\n\nIf you experience severe pain, heavy bleeding, or reduced fetal movement, seek immediate medical attention.',
      suggestions: ['Emergency help', 'Find a hospital', 'Book a visit'],
    },
  },
  {
    keywords: ['risk', 'high risk', 'complication', 'complications', 'diabetes', 'bp', 'blood pressure', 'thyroid', 'high bp', 'gestational', 'preeclampsia', 'high-risk pregnancy'],
    response: {
      text: 'For high-risk pregnancies, it\'s important to:\n\n• Choose a hospital with advanced facilities (ICU, NICU, 24/7 specialists)\n• Hospitals like Fortis La Femme, Cloudnine, and Sakra specialize in high-risk cases\n• Keep all medical reports handy\n• Have an emergency plan ready\n\nYour profile stores medical conditions so hospitals can be better prepared for your care.',
      suggestions: ['Best hospitals for high-risk', 'Emergency planning', 'Update my profile'],
    },
  },
  {
    keywords: ['labour', 'labor', 'labour pain', 'labor pain', 'delivery', 'giving birth', 'childbirth', 'birth', 'delivery process', 'stages of labor'],
    response: {
      text: 'Preparing for delivery:\n\n1. Keep your hospital bag ready\n2. Have emergency contacts saved\n3. Know the route to your hospital\n4. Track your contractions\n5. Have a birth plan discussed with your doctor\n\nAll our listed hospitals have 24/7 delivery services with experienced OB-GYNs and nursing staff. You can book your bed in advance through the platform.\n\n🚨 If you\'re in active labor, contact your hospital immediately or call 108.',
      suggestions: ['Book a bed', 'Emergency help', 'Find a hospital', 'Doctor availability'],
    },
  },
  {
    keywords: ['map', 'direction', 'how to reach', 'location', 'distance', 'far', 'route', 'reach hospital', 'hospital location', 'google map'],
    response: {
      text: 'You can find the exact location of any hospital on its detail page — there\'s a map showing the hospital location. If you\'ve shared your location, the app will also show the distance between your home and the hospital.\n\nTo use the map:\n1. Go to any hospital\'s detail page\n2. Scroll down to the "Location Map" section in the Overview tab\n3. You\'ll see the hospital pinned on the map',
    },
  },
  {
    keywords: ['room type', 'shared', 'private', 'deluxe', 'ward', 'suite', 'room types', 'room category', 'ac room', 'non ac'],
    response: {
      text: 'We offer three room types:\n\n🛏️ Shared Ward: Most affordable, basic amenities\n🛏️ Private Room: More privacy, TV, WiFi, attached bathroom\n🛏️ Deluxe Suite: Premium experience, extra space, premium amenities\n\nEach hospital\'s "Rooms & Prices" tab shows exact pricing, availability, and amenities for each room type.',
      suggestions: ['Room prices', 'Compare rooms', 'Book a bed', 'Hospital facilities'],
    },
  },
  {
    keywords: ['city', 'mumbai', 'delhi', 'bangalore', 'bengaluru', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'in mumbai', 'in delhi', 'in bangalore'],
    response: {
      text: 'We have hospitals available across all major Indian cities! To find hospitals in a specific city:\n\n1. Go to Dashboard → "Find a Hospital"\n2. Use the city filter dropdown\n3. Select your city from the list\n\nYou can also use the "Use My Location" button to automatically find hospitals near you.',
      suggestions: ['Use my location', 'Find hospitals', 'Hospital in Mumbai', 'Hospital in Delhi'],
    },
  },
]

const stopWords = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'shall', 'can', 'need', 'dare', 'ought',
  'used', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from',
  'as', 'into', 'through', 'during', 'before', 'after', 'above', 'below',
  'between', 'out', 'off', 'over', 'under', 'again', 'further', 'then',
  'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'each',
  'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such', 'no',
  'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very',
  'just', 'because', 'but', 'and', 'or', 'if', 'while', 'that', 'this',
  'these', 'those', 'it', 'its', 'i', 'me', 'my', 'we', 'our', 'you',
  'your', 'he', 'she', 'they', 'them', 'their', 'what', 'which', 'who',
  'whom', 'about', 'up', 'down', 'got', 'get', 'tell', 'like', 'want',
])

function findBestMatch(input: string): ChatResponse {
  const lowerInput = input.toLowerCase().trim()
  if (!lowerInput) {
    return {
      text: 'Please type a message. I\'m here to help with anything about hospitals, pregnancy, booking, or emergencies!',
    }
  }

  const words = lowerInput.split(/\s+/).filter(w => w.length > 1 && !stopWords.has(w))

  let bestMatch: Intent | null = null
  let maxScore = 0

  for (const intent of intents) {
    let score = 0

    for (const keyword of intent.keywords) {
      const lowerKeyword = keyword.toLowerCase()

      if (lowerInput.includes(lowerKeyword)) {
        score += lowerKeyword.split(/\s+/).length * 4
        continue
      }

      const keywordTokens = lowerKeyword.split(/\s+/).filter(t => t.length > 2)
      for (const kt of keywordTokens) {
        for (const word of words) {
          if (word.length < 3) continue
          if (word === kt) {
            score += 3
          } else if (word.startsWith(kt) || kt.startsWith(word)) {
            score += 1.5
          } else if (word.includes(kt) || kt.includes(word)) {
            score += 0.5
          }
        }
      }
    }

    if (score > maxScore) {
      maxScore = score
      bestMatch = intent
    }
  }

  if (bestMatch && maxScore >= 3) {
    return bestMatch.response
  }

  return {
    text: 'I\'m not sure I understood that. Could you please rephrase? You can ask me about:\n\n🏥 Finding hospitals\n🛏️ Booking beds\n🚨 Emergency help\n👶 Pregnancy concerns\n📋 App features\n💳 Insurance & payments',
    suggestions: ['Find hospitals', 'How to book a bed', 'Emergency support', 'Pregnancy tips', 'Room prices', 'Doctor visit'],
  }
}

router.post('/query', async (req: Request, res: Response) => {
  try {
    const { message, history } = req.body
    if (!message) {
      res.status(400).json({ message: 'Message is required' })
      return
    }

    const openAIResponse = await getOpenAIResponse(message, history || [])
    if (openAIResponse) {
      res.json({ response: openAIResponse })
      return
    }

    const response = findBestMatch(message)
    res.json({ response })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({ message: 'Error processing chat query' })
  }
})

export default router
