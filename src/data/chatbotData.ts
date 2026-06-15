export interface ChatResponse {
  text: string
  suggestions?: string[]
}

type KeywordEntry = string[] | string

interface Intent {
  keywords: KeywordEntry[]
  response: ChatResponse
  category?: string
}

const intents: Intent[] = [
  // ── Greetings & General ──
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste', 'greetings', 'howdy', 'good afternoon'],
    response: {
      text: 'Hello! I\'m Nurtura Assistant, your pregnancy and maternal health companion. How can I help you today? You can ask me about pregnancy concerns, hospital booking, emergencies, or any maternity-related question.',
      suggestions: ['Pregnancy concerns', 'Find hospitals near me', 'Emergency help', 'How to book a bed'],
    },
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'appreciate', 'thanks a lot', 'thank you so much', 'thx', 'thankyou'],
    response: {
      text: 'You\'re welcome! I\'m always here to support you through your pregnancy journey. Is there anything else you\'d like to know?',
    },
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'thanks bye', 'bye bye', 'take care', 'see you later', 'good night'],
    response: {
      text: 'Take care! Wishing you a safe and healthy pregnancy journey. Remember, I\'m here 24/7 whenever you need help or have questions.',
    },
  },
  {
    keywords: ['what can you do', 'help me', 'capabilities', 'what do you do', 'features', 'options', 'what can i ask', 'how can you help'],
    response: {
      text: 'I can help you with anything related to pregnancy, maternal health, and our platform! Here\'s what I can assist with:\n\n👶 **Pregnancy & Health** — Symptoms, diet, exercise, emergencies, labor, delivery, and newborn care\n🏥 **Hospitals** — Find hospitals, compare facilities, check ratings\n🛏️ **Booking** — Book maternity beds, schedule doctor visits\n🚨 **Emergencies** — Water breaking, bleeding, injuries, reduced fetal movement\n📋 **Platform** — Account setup, profile, insurance, payments\n\nJust ask me anything in your own words!',
      suggestions: ['Pregnancy symptoms', 'Emergency what to do', 'Find hospitals', 'Book a bed'],
    },
  },

  // ── Water Breaking ──
  {
    keywords: ['water broke', 'water break', 'amniotic', 'leaking', 'water breaking early', 'waters broke', 'my water broke', 'amniotic fluid', 'leaking fluid', 'bag of water', 'membrane rupture', 'water has broken', 'fluid leaking', 'amniotic sac', 'water leak', 'water broken', 'broken water'],
    response: {
      text: 'If your water breaks (amniotic sac ruptures), here\'s what to do:\n\n1. **Stay calm** — Note the exact time it happened and what color the fluid was (clear is normal, green/brown may indicate baby passed meconium)\n2. **Call your hospital or doctor immediately** — They will advise you on when to come in\n3. **Go to the hospital** — Even if you\'re not having contractions yet, you need to be evaluated\n4. **Do not insert anything** — No baths, tampons, or sexual activity\n\n**What happens next:**\n• The hospital will check if you\'re in labor\n• If labor doesn\'t start naturally within 12-24 hours, induction may be recommended to reduce infection risk\n• You and baby will be monitored throughout\n• NICU team is kept on standby if baby is premature\n\n⚠️ Call 108 if the fluid is green/brown, if there\'s heavy bleeding, or if you feel the umbilical cord protruding.',
      suggestions: ['Signs of labor', 'When to go to hospital', 'Induction process', 'Preterm labor signs'],
    },
  },
  {
    keywords: ['preterm labor', 'premature labor', 'early labor', 'preterm', 'premature', 'early contractions', 'labor before 37 weeks', 'preterm birth', 'preterm delivery'],
    response: {
      text: '**Preterm labor** (labor before 37 weeks) requires immediate medical attention:\n\n**Signs to watch for:**\n• Regular contractions before 37 weeks\n• Lower back pain that comes and goes\n• Pelvic pressure (feeling like baby is pushing down)\n• Menstrual-like cramps\n• Increase in vaginal discharge or leaking fluid\n• Water breaking early\n\n**What to do:**\n1. Contact your doctor or hospital immediately\n2. Go to the hospital for evaluation\n3. They may give medications to slow or stop labor (tocolytics)\n4. Steroid injections may be given to speed up baby\'s lung development\n5. You may be put on bed rest\n\n🚨 Call 108 if contractions are strong, frequent, or you\'re bleeding heavily.\n\nHospitals with NICU facilities (especially Level III) are best equipped for preterm care.',
      suggestions: ['NICU facilities', 'Water broke early', 'Bleeding during pregnancy', 'Best hospitals for high-risk'],
    },
  },

  // ── Injuries & Accidents ──
  {
    keywords: ['injury', 'injured', 'fell', 'fall', 'accident', 'hit', 'bump', 'trauma', 'stomach hit', 'abdominal injury', 'fell down', 'car accident', 'slip', 'tripped', 'physical injury', 'hurt myself', 'hurt my stomach', 'pregnant injury', 'pregnant woman injured', 'pregnant lady injured', 'pregnant fell'],
    response: {
      text: '⚠️ **If you\'ve had any injury or fall during pregnancy, seek medical evaluation immediately — even if you feel fine.**\n\n**What to do after a fall or accident:**\n1. **Don\'t panic** — Your body provides good protection for baby, but you still need to be checked\n2. **Call your doctor or go to the hospital** — They need to check baby\'s heartbeat and your condition\n3. **Watch for these warning signs and go to ER if you experience:**\n   • Any abdominal pain or tenderness\n   • Vaginal bleeding or fluid leakage\n   • Decreased fetal movement\n   • Contractions\n   • Dizziness or fainting\n\n**Common pregnancy injury scenarios:**\n• **Minor fall (same level):** Usually baby is well-protected by amniotic fluid and uterus. Still get checked.\n• **Fall from height or direct blow to abdomen:** Higher risk — go to ER immediately\n• **Car accident:** Go to hospital immediately — placental abruption is a risk even with minor accidents\n\n🚨 Call 108 for any significant injury, loss of consciousness, bleeding, or severe pain.',
      suggestions: ['Bleeding during pregnancy', 'Reduced fetal movement', 'Emergency protocols', 'Find nearest hospital'],
    },
  },
  {
    keywords: ['abdominal pain', 'stomach pain', 'belly pain', 'tummy pain', 'severe pain', 'sharp pain', 'cramping', 'lower abdominal pain', 'abdomen hurts', 'belly hurts', 'stomach hurts', 'pain in stomach'],
    response: {
      text: '⚠️ Abdominal pain during pregnancy needs to be evaluated to determine the cause. Here\'s a general guide:\n\n**When to seek immediate medical help (call 108 or go to ER):**\n• Severe or sharp pain that doesn\'t go away\n• Pain with vaginal bleeding\n• Pain with fever or chills\n• Pain with dizziness or fainting\n• Pain after a fall or injury\n\n**Common causes of mild pain:**\n• **Round ligament pain** (2nd trimester) — Sharp, short pains on sides of belly, especially when changing position. Normal.\n• **Gas or constipation** — Common in pregnancy. Try gentle movement and hydration.\n• **Braxton Hicks** — Irregular, painless tightening. Not labor.\n• **Ligament stretching** — Dull ache as uterus grows.\n\n**Always consult your doctor** about any pain you\'re worried about. It\'s better to get checked than to wait.',
      suggestions: ['Emergency help', 'Bleeding during pregnancy', 'When to go to hospital', 'Find a doctor'],
    },
  },
  {
    keywords: ['bleeding', 'spotting', 'blood', 'hemorrhage', 'bleed', 'bleeds', 'heavy bleeding', 'vaginal bleeding', 'blood clot', 'blood clots', 'bright red blood', 'brown discharge blood', 'implantation bleeding'],
    response: {
      text: '⚠️ **Bleeding during pregnancy should always be taken seriously.**\n\n**Immediate steps:**\n1. **Heavy bleeding (soaking a pad in an hour):** Call 108 immediately\n2. **Light bleeding/spotting:** Contact your doctor or hospital right away\n3. **Don\'t use tampons** — use a pad to monitor the amount and color\n4. **Don\'t have sex** until you\'ve been checked\n\n**Possible causes (only a doctor can determine):**\n• **First trimester:** Implantation bleeding, miscarriage, ectopic pregnancy\n• **Second/third trimester:** Placenta previa, placental abruption, preterm labor\n\n**What the hospital will do:**\n• Ultrasound to check baby and placenta\n• Blood tests\n• Monitor your vital signs\n• Blood transfusion if needed (blood banks available at major hospitals)\n\n🚨 **Go to ER if:** Bleeding is heavy, you have severe pain, or you feel faint.',
      suggestions: ['Abdominal pain', 'Emergency help', 'Find a hospital', 'Blood bank availability'],
    },
  },

  // ── Fetal Movement ──
  {
    keywords: ['fetal movement', 'baby movement', 'kick', 'kicking', 'baby moving', 'fetal kick', 'decreased movement', 'baby not moving', 'less movement', 'reduced movement', 'fetal motion', 'baby kicks', 'movement count', 'kick count', 'baby not kicking', 'stopped moving'],
    response: {
      text: '**Monitoring your baby\'s movements is one of the most important things you can do.**\n\n**Normal movement:**\n• You should feel baby move every day, especially in the third trimester\n• Babies have sleep cycles (20-40 minutes) — don\'t panic if baby is quiet for a bit\n• Movements may feel like kicks, rolls, flutter, or swishes\n\n**When to be concerned (decreased fetal movement):**\n1. If you feel less than 10 movements in 2 hours while lying on your side (after 28 weeks)\n2. If movements have significantly decreased from baby\'s normal pattern\n3. If baby has stopped moving entirely\n\n**What to do if you\'re concerned:**\n1. Lie on your left side and focus on movements for 60-90 minutes\n2. Drink something cold or have a small snack — sometimes this wakes baby up\n3. If still not feeling normal movements, **go to the hospital immediately**\n\n🚨 **Do not wait until the next day** — decreased fetal movement can be a sign of distress. Hospitals can check baby\'s heartbeat and do an ultrasound to make sure everything is okay.',
      suggestions: ['Emergency help', 'Find nearest hospital', 'Third trimester care', 'When to go to hospital'],
    },
  },

  // ── Labor & Delivery ──
  {
    keywords: ['labour', 'labor', 'labour pain', 'labor pain', 'delivery', 'giving birth', 'childbirth', 'birth', 'delivery process', 'stages of labor', 'active labor', 'early labor', 'labor signs', 'going into labor', 'signs of labor', 'labor contractions'],
    response: {
      text: '**Understanding Labor & Delivery:**\n\n**Signs that labor is approaching:**\n• **Lightening** — Baby drops lower in your pelvis (few weeks before)\n• **Bloody show** — Pink/brown mucus discharge (days before)\n• **Water breaking** — Gush or trickle of fluid (call hospital immediately)\n• **Regular contractions** — Coming at consistent intervals, getting stronger\n\n**Stages of Labor:**\n1️⃣ **Early labor** — Contractions 5-20 mins apart, cervix dilates to 3cm. Stay home if comfortable.\n2️⃣ **Active labor** — Contractions 3-5 mins apart, cervix 4-7cm. Go to hospital.\n3️⃣ **Transition** — Contractions 1-2 mins apart, cervix 8-10cm. Baby is coming soon.\n4️⃣ **Pushing & Delivery** — Baby is born\n5️⃣ **Placenta delivery** — Within 30 minutes of baby\n\n**When to go to the hospital:**\n• Contractions every 5 minutes for at least 1 hour (first-time moms)\n• Contractions every 7-10 minutes (subsequent pregnancies)\n• Water breaks\n• Heavy bleeding\n• Decreased fetal movement\n\n🚨 Call 108 if you\'re alone, if delivery seems very fast, or if there\'s an emergency.',
      suggestions: ['Pack hospital bag', 'Water broke', 'Birth plan creation', 'Pain management options'],
    },
  },
  {
    keywords: ['contractions', 'contraction', 'timing contractions', 'fake contractions', 'braxton hicks', 'real vs fake contractions', 'practice contractions', 'contraction timer', 'contraction pain', 'regular contractions'],
    response: {
      text: '**Understanding Contractions:**\n\n**Braxton Hicks (False Labor):**\n• Irregular, don\'t get closer together\n• Often stop with movement or position change\n• Usually just uncomfortable, not painful\n• No pattern — they don\'t increase in intensity\n\n**True Labor Contractions:**\n• Come at regular intervals\n• Gradually get closer together (e.g., from 10 mins apart to 5 mins apart)\n• Get stronger and more intense over time\n• Continue regardless of movement or position change\n• Often start in lower back and wrap around to front\n\n**How to time contractions:**\n• Note when one contraction starts\n• Note when it ends\n• Measure the gap between the end of one and the start of the next\n• Track for 1 hour to see the pattern\n\n⏰ **When to go to hospital:** Contractions every 5 minutes, lasting 60 seconds, for 1 hour (for first-time moms). Call your hospital for guidance.',
      suggestions: ['When to go to hospital', 'Stages of labor', 'Pain management', 'Pack hospital bag'],
    },
  },
  {
    keywords: ['pain management', 'epidural', 'natural pain relief', 'pain relief labor', 'labor pain management', 'water birth', 'gas and air', 'nitrous', 'pain relief options', 'delivery without pain', 'manage labor pain'],
    response: {
      text: '**Pain Management Options During Labor:**\n\n**Non-Medical (Natural):**\n• Breathing techniques and relaxation\n• Movement and position changes (walking, rocking, birthing ball)\n• Warm shower or bath (water birth available at some hospitals)\n• Massage and counter-pressure\n• Hypnobirthing and meditation\n• TENS machine (some hospitals provide)\n\n**Medical Options:**\n• **Epidural** — Numbs from waist down, most effective pain relief, allows you to be awake. Available at most hospitals.\n• **Spinal block** — Faster than epidural, used for C-sections\n• **Gas and air (Entonox)** — Inhaled pain relief, takes the edge off contractions\n• **IV opioids** — Pain medication through IV, can make you sleepy\n\n**Your birth plan** — Discuss options with your doctor during prenatal visits. Each hospital offers different choices.\n\nSome hospitals also offer doula services and birthing classes.',
      suggestions: ['Normal delivery', 'C-section info', 'Birth plan creation', 'Hospital facilities'],
    },
  },
  {
    keywords: ['c-section', 'c section', 'cesarean', 'surgery', 'operation', 'c-section cost', 'c-section delivery', 'cesarean delivery', 'surgical delivery', 'c section cost', ['c-section', 'recovery'], ['cesarean', 'recovery'], ['c-section', 'healing']],
    response: {
      text: '**C-Section (Cesarean Delivery) Information:**\n\n**When is it needed?**\n• Baby is in breech/transverse position\n• Placenta previa (placenta covering cervix)\n• Fetal distress during labor\n• Multiple pregnancy (twins/triplets)\n• Previous C-section (some cases)\n• Labor not progressing\n\n**What to expect:**\n• Spinal or epidural anesthesia (you\'ll be awake)\n• Partner can usually be present\n• Baby is born within 5-10 minutes of starting\n• Surgery takes about 45 minutes total\n• Hospital stay: 3-5 days\n\n**Recovery Tips:**\n• Rest — don\'t lift anything heavier than baby\n• Walk gently as soon as you\'re able (reduces blood clot risk)\n• Keep the incision clean and dry\n• Wear loose, comfortable clothing\n• Avoid stairs if possible\n• Take pain medication as prescribed\n\n**Cost range:** ₹18,000 - ₹1,00,000 depending on hospital and room type.\n\nMost women recover fully and go on to have normal deliveries in future pregnancies (VBAC).',
      suggestions: ['C-section cost', 'Normal delivery', 'VBAC', 'Postpartum recovery'],
    },
  },
  {
    keywords: ['normal delivery', 'natural birth', 'vaginal delivery', 'normal birth', 'natural delivery', ['normal', 'delivery'], ['natural', 'childbirth'], ['vaginal', 'birth'], ['normal', 'labor']],
    response: {
      text: '**Normal Vaginal Delivery:**\n\nAll our listed hospitals support normal delivery. Labor rooms are equipped with:\n• Birthing beds with adjustable positions\n• Fetal monitors to track baby\'s heartbeat during labor\n• Resuscitation equipment for newborn\n• Oxygen and suction for emergency use\n\n**Additional comfort options at some hospitals:**\n• Birthing pools for water birth\n• Birthing balls and stools\n• Aromatherapy\n• Squatting bars\n• Music therapy\n\n**Benefits of normal delivery:**\n• Shorter hospital stay (24-48 hours)\n• Faster recovery\n• Lower risk of infection\n• Baby gets beneficial bacteria during birth\n• Immediate skin-to-skin contact\n\nYour doctor will recommend the safest delivery method based on your health, baby\'s position, and any risk factors.',
      suggestions: ['C-section information', 'Pain management', 'Hospital birthing facilities', 'Birth plan tips'],
    },
  },
  {
    keywords: ['breech', 'breech baby', 'breech position', 'transverse', 'baby position', 'baby turned', ['baby', 'wrong position'], ['baby', 'position'], ['baby', 'facing up'], ['baby', 'head down'], ['baby', 'not head down']],
    response: {
      text: '**Baby Position Concerns:**\n\n**Head-down (cephalic)** — Ideal position for normal delivery, most babies assume this by 32-36 weeks.\n\n**Breech (bottom first):**\n• About 3-4% of babies at term\n• Types: Frank breech (feet up by head), Complete breech (cross-legged), Footling breech (feet down)\n• Your doctor might try ECV (External Cephalic Version) — gentle pressure on your belly to turn baby\n• If baby doesn\'t turn, C-section is usually recommended for safety\n\n**Transverse (sideways):**\n• Baby is lying horizontally in the uterus\n• Almost always requires C-section\n\n**What you can try (with doctor\'s approval):**\n• Pelvic tilt exercises\n• Swimming and kneeling positions\n• Spinning Babies techniques\n• Acupuncture or moxibustion (some evidence)\n\n⚠️ Always consult your doctor before trying any position-changing methods, especially if you have complications.',
      suggestions: ['C-section delivery', 'Normal delivery', 'Prenatal exercises', 'Doctor consultation'],
    },
  },

  // ── Pregnancy Symptoms & Conditions ──
  {
    keywords: ['morning sickness', 'nausea', 'vomiting', 'throwing up', 'feeling sick', ['nausea', 'pregnancy'], ['vomiting', 'pregnancy'], ['morning', 'sickness'], 'queasy', 'sick to stomach'],
    response: {
      text: '**Morning Sickness (Nausea & Vomiting in Pregnancy):**\n\nDespite the name, it can happen at ANY time of day. It\'s most common in the first trimester.\n\n**Tips to manage nausea:**\n• Eat small, frequent meals — an empty stomach makes nausea worse\n• Keep dry crackers/biscuits by your bed and eat one before getting up\n• Ginger tea, ginger candies, or lemon water\n• Avoid strong smells and greasy/spicy foods\n• Stay hydrated — sip water throughout the day\n• Vitamin B6 supplements (check with your doctor first)\n• Cold foods often smell less and are easier to tolerate\n\n**When to call your doctor:**\n• You can\'t keep any food or water down for 24 hours\n• You\'re losing weight\n• You feel dizzy or faint\n• You have severe vomiting multiple times a day (may be Hyperemesis Gravidarum)\n\n⚠️ Severe morning sickness (Hyperemesis Gravidarum) needs medical treatment — don\'t suffer in silence.',
      suggestions: ['Pregnancy diet', 'Dehydration', 'First trimester tips', 'Doctor visit'],
    },
  },
  {
    keywords: ['back pain', 'backache', ['back', 'pain'], 'lower back pain', 'upper back pain', 'back hurts', 'back ache'],
    response: {
      text: '**Back Pain During Pregnancy:**\n\nVery common — affects 50-80% of pregnant women, especially in later trimesters.\n\n**Causes:**\n• Weight gain shifts your center of gravity\n• Hormones loosen your ligaments and joints\n• Posture changes as belly grows\n• Separation of abdominal muscles\n\n**Tips for relief:**\n• Use a pregnancy support pillow when sleeping\n• Sit with good posture — use a small pillow behind your lower back\n• Wear supportive, low-heeled shoes\n• Avoid lifting heavy objects\n• Apply heat packs to the painful area\n• Gentle prenatal yoga or swimming\n• Maternity support belt\n• Sleep on your side with a pillow between your knees\n\n**When to see a doctor:**\n• Pain is severe or sudden\n• Pain with fever or burning during urination\n• Pain that radiates down your leg with numbness\n• Pain with contractions or bleeding\n\n⚠️ Sudden severe back pain in third trimester could be a sign of preterm labor or preeclampsia.',
      suggestions: ['Prenatal yoga', 'Sleep positions', 'Preeclampsia symptoms', 'Exercise during pregnancy'],
    },
  },
  {
    keywords: ['swelling', 'edema', 'swollen', 'swollen feet', 'swollen ankles', 'swollen hands', 'swollen fingers', 'swollen legs', 'fluid retention', 'puffy', ['feet', 'swollen'], ['ankles', 'swollen'], ['hands', 'swollen']],
    response: {
      text: '**Swelling (Edema) During Pregnancy:**\n\nMild swelling of feet, ankles, hands, and face is VERY common, especially in third trimester.\n\n**Normal swelling:**\n• Feet and ankles swell more at the end of the day\n• Goes down overnight\n• Not painful (just uncomfortable)\n\n**Tips to reduce swelling:**\n• Elevate your feet when sitting\n• Avoid standing for long periods\n• Wear comfortable, non-restrictive shoes\n• Drink plenty of water (sounds counterintuitive but helps!)\n• Reduce salt intake\n• Gentle walking improves circulation\n• Compression stockings if your doctor recommends them\n\n**⚠️ SUDDEN or SEVERE swelling, especially in your face, hands, or around eyes, could be preeclampsia — contact your doctor immediately.**\n\n**Also call your doctor if:**\n• One leg is more swollen than the other (may be a blood clot)\n• Swelling with headache or vision changes\n• Swelling with shortness of breath',
      suggestions: ['Preeclampsia signs', 'Pregnancy diet', 'Blood pressure', 'Doctor visit'],
    },
  },
  {
    keywords: ['headache', 'headaches', 'migraine', ['head', 'pain'], 'head hurting', 'bad headache', 'persistent headache', 'head ache'],
    response: {
      text: '**Headaches During Pregnancy:**\n\nVery common, especially in first trimester due to hormonal changes and increased blood volume.\n\n**Common causes:**\n• Hormonal changes\n• Dehydration — make sure you\'re drinking enough water\n• Lack of sleep\n• Caffeine withdrawal (if you\'ve reduced intake)\n• Eye strain\n• Stress and anxiety\n• Low blood sugar (eat regular meals)\n\n**Safe relief:**\n• Rest in a dark, quiet room\n• Cold or warm compress on your forehead\n• Gentle neck and shoulder massage\n• Stay hydrated\n• Acetaminophen/paracetamol is generally considered safe — ask your doctor about dosage\n\n**⚠️ See a doctor immediately for:**\n• Severe headache that won\'t go away\n• Headache with vision changes (blurred vision, spots)\n• Headache with sudden swelling in hands/face\n• Headache with high blood pressure\n• Headache with nausea/vomiting in third trimester\n\nThese could be signs of **preeclampsia**, which needs immediate medical attention.',
      suggestions: ['Preeclampsia signs', 'Blood pressure', 'Pregnancy diet', 'Rest and relaxation'],
    },
  },
  {
    keywords: ['heartburn', 'acidity', 'acid reflux', 'indigestion', 'burning sensation', ['chest', 'burning'], ['acidity', 'pregnancy'], 'gas', 'bloating', ['digestion', 'problem'], ['stomach', 'burning']],
    response: {
      text: '**Heartburn & Acidity During Pregnancy:**\n\nVery common — pregnancy hormones relax the valve between your stomach and esophagus, allowing acid to flow back up.\n\n**Tips for relief:**\n• Eat small, frequent meals (don\'t overfill your stomach)\n• Avoid spicy, fried, and acidic foods\n• Don\'t lie down right after eating — wait 2-3 hours\n• Sleep with your head elevated on extra pillows\n• Drink milk or eat yogurt — can neutralize acid\n• Avoid caffeine and carbonated drinks\n• Chew gum after meals (stimulates saliva which neutralizes acid)\n\n**Safe medications (ask your doctor):**\n• Antacids containing calcium or magnesium\n• Some over-the-counter options are pregnancy-safe\n\n⚠️ If heartburn is severe or doesn\'t respond to diet changes, talk to your doctor. Persistent acid reflux can damage your esophagus.',
      suggestions: ['Pregnancy diet', 'Sleep positions', 'Nutrition tips', 'Doctor consultation'],
    },
  },
  {
    keywords: ['constipation', 'constipated', ['constipation', 'pregnancy'], 'hard stool', 'difficulty passing stool', 'irregular bowel', 'bowel movement', ['can\'t', 'poop'], ['cant', 'poop'], ['trouble', 'bowel']],
    response: {
      text: '**Constipation During Pregnancy:**\n\nVery common! Pregnancy hormones slow down your digestive system, and the growing uterus puts pressure on your intestines. Iron supplements can also contribute.\n\n**Tips for relief:**\n• **Hydrate** — Drink 8-10 glasses of water daily\n• **Fiber** — Eat plenty of fruits (prunes, figs, apples), vegetables, and whole grains\n• **Gentle exercise** — Walking daily helps stimulate digestion\n• **Prune juice** — Natural and effective\n• **Don\'t strain** — Can cause hemorrhoids\n• **Establish a routine** — Try to go at the same time each day\n\n**Safe options (ask your doctor):**\n• Fiber supplements (psyllium husk)\n• Stool softeners (docusate sodium)\n• Glycerin suppositories\n\n⚠️ Avoid castor oil and some herbal laxatives — they can stimulate contractions.',
      suggestions: ['Pregnancy diet', 'Hemorrhoids relief', 'Exercise', 'Hydration tips'],
    },
  },
  {
    keywords: ['hemorrhoids', 'piles', ['hemorrhoids', 'pregnancy'], ['piles', 'pregnancy'], 'rectal pain', 'blood in stool', ['bottom', 'pain'], ['anal', 'pain'], ['rectal', 'pain']],
    response: {
      text: '**Hemorrhoids (Piles) During Pregnancy:**\n\nVery common due to increased blood volume, pressure from the growing uterus, and constipation. They often appear in the third trimester.\n\n**Symptoms:**\n• Itching or irritation around the anus\n• Pain or discomfort\n• Swelling around the anus\n• Bright red blood on toilet paper or in stool\n\n**Tips for relief:**\n• Don\'t strain during bowel movements\n• Use moist wipes instead of dry toilet paper\n• Apply cold compresses or ice packs\n• Sit in a warm bath (sitz bath) for 10-15 minutes\n• Witch hazel pads can reduce itching\n• Avoid sitting for long periods\n• Use a donut cushion if sitting is uncomfortable\n\n**Prevention:**\n• Prevent constipation (high fiber, plenty of water)\n• Gentle exercise\n• Don\'t sit on the toilet for too long\n\n⚠️ Most hemorrhoids resolve after delivery. If they persist or are very painful, your doctor can recommend pregnancy-safe treatments.',
      suggestions: ['Constipation relief', 'Postpartum recovery', 'Exercise during pregnancy', 'Doctor visit'],
    },
  },
  {
    keywords: ['anemia', 'anemic', 'low iron', 'iron deficiency', ['iron', 'supplement'], ['hemoglobin', 'low'], ['low', 'hemoglobin'], ['blood', 'iron'], ['hb', 'low']],
    response: {
      text: '**Anemia During Pregnancy:**\n\nAnemia (low hemoglobin or iron levels) is common in pregnancy because your body needs more iron to make hemoglobin for you and baby.\n\n**Symptoms:**\n• Extreme tiredness and weakness\n• Pale skin\n• Shortness of breath\n• Dizziness or lightheadedness\n• Cold hands and feet\n• Fast heartbeat\n\n**How to manage:**\n• Take iron supplements as prescribed by your doctor\n• Eat iron-rich foods: spinach, beans, lentils, fortified cereals, red meat, poultry\n• Pair iron-rich foods with Vitamin C (citrus fruits, tomatoes) to help absorption\n• Avoid tea or coffee with meals — they reduce iron absorption\n\n**⚠️ Severe anemia can lead to:**\n• Preterm delivery\n• Low birth weight baby\n• Postpartum depression\n• Need for blood transfusion during delivery\n\nYour doctor monitors your hemoglobin at each prenatal visit. Iron supplements are routine. If you experience severe symptoms, your doctor may recommend IV iron or blood transfusion.',
      suggestions: ['Pregnancy diet', 'Prenatal vitamins', 'Rest and energy', 'Doctor visit'],
    },
  },
  {
    keywords: ['gestational diabetes', 'diabetes', ['diabetes', 'pregnancy'], ['gestational', 'diabetes'], ['high', 'blood sugar'], ['sugar', 'pregnancy'], ['glucose', 'test'], ['gtt', 'test'], ['ogtt', 'test'], 'gd'],
    response: {
      text: '**Gestational Diabetes Mellitus (GDM):**\n\nGestational diabetes is high blood sugar that develops during pregnancy in women who didn\'t have diabetes before. It\'s detected through a glucose tolerance test typically between 24-28 weeks.\n\n**Risk factors:**\n• Overweight before pregnancy\n• Family history of diabetes\n• Previous gestational diabetes\n• Age over 30\n• PCOS\n\n**Management:**\n1. **Diet** — Eat regular, balanced meals. Reduce sugar and refined carbs. Include protein and fiber.\n2. **Exercise** — Gentle walking after meals helps control blood sugar\n3. **Monitoring** — You\'ll check your blood sugar 4 times daily\n4. **Medication** — Some women need insulin or metformin if diet alone isn\'t enough\n\n**Most women with GDM deliver healthy babies.** After delivery, blood sugar usually returns to normal. However, you\'ll need to be tested for diabetes 6-8 weeks postpartum and yearly after that.\n\n**Risks if not managed:**\n• Baby may grow too large (macrosomia)\n• Higher chance of C-section\n• Baby may have low blood sugar after birth\n\n⚠️ Choose a hospital with good NICU facilities and an endocrinologist on staff.',
      suggestions: ['Pregnancy diet', 'NICU facilities', 'Exercise during pregnancy', 'Find hospitals with specialists'],
    },
  },
  {
    keywords: ['preeclampsia', 'high blood pressure', 'bp', 'high bp', 'blood pressure high', ['preeclampsia', 'pregnancy'], ['preeclampsia', 'symptoms'], ['high', 'blood pressure symptoms'], ['pre-eclampsia', 'signs']],
    response: {
      text: '**Preeclampsia — A Serious Pregnancy Condition:**\n\nPreeclampsia is a complication characterized by high blood pressure and signs of damage to another organ system (often kidneys). It usually occurs after 20 weeks.\n\n**Warning signs (call your doctor immediately if you experience ANY of these):**\n• Sudden, severe swelling of face, hands, or eyes\n• Severe headache that won\'t go away\n• Vision changes — blurred vision, seeing spots, sensitivity to light\n• Upper right belly pain (under ribs)\n• Nausea or vomiting in third trimester\n• Sudden weight gain (more than 2 kg in a week)\n• Shortness of breath\n\n**Risk factors:**\n• First pregnancy\n• History of preeclampsia\n• Multiple pregnancy (twins, triplets)\n• Over age 40\n• Pre-existing high blood pressure or kidney disease\n• Obesity\n\n**Treatment:**\n• Close monitoring of BP and urine protein\n• Medication to lower blood pressure\n• Bed rest\n• In severe cases, early delivery may be necessary (even preterm) to protect mother and baby\n\n🚨 **Preeclampsia is a medical emergency.** Without treatment, it can progress to eclampsia (seizures) which is life-threatening.',
      suggestions: ['Emergency help', 'Best high-risk hospitals', 'BP management', 'Doctor visit'],
    },
  },

  // ── Nutrition & Diet ──
  {
    keywords: ['diet', 'nutrition', ['what to eat', 'pregnancy'], ['what to eat', 'pregnant'], ['food', 'pregnancy'], ['diet', 'pregnant'], ['healthy', 'eating pregnancy'], ['nutritious', 'food pregnancy'], ['pregnancy', 'diet plan'], ['pregnancy', 'nutrition'], 'pregnancy diet', 'pregnancy nutrition', ['eat', 'during pregnancy']],
    response: {
      text: '**Healthy Eating During Pregnancy:**\n\nEating well helps your baby grow and keeps you healthy.\n\n**What to eat MORE of:**\n• **Fruits & Vegetables** — 5+ servings daily, variety of colors\n• **Protein** — Lentils, beans, eggs, lean meat, fish, paneer, tofu\n• **Calcium** — Milk, yogurt, cheese, fortified plant milks, ragi\n• **Iron** — Spinach, lentils, red meat, fortified cereals (pair with Vitamin C)\n• **Folic Acid** — Green leafy vegetables, citrus fruits, beans (take supplement as prescribed)\n• **Whole Grains** — Brown rice, whole wheat, oats, millets\n• **Healthy Fats** — Nuts, seeds, avocado, ghee in moderation\n• **Water** — 8-10 glasses daily\n\n**What to AVOID or limit:**\n• 🚫 Alcohol (no amount is safe)\n• 🚫 Raw or undercooked meat, eggs, fish (toxoplasmosis risk)\n• 🚫 High-mercury fish (shark, swordfish, king mackerel)\n• 🚫 Unpasteurized dairy\n• 🚫 Raw sprouts\n• ☕ Limit caffeine to 200mg/day (about 1-2 small cups of coffee)\n\n**Key nutrients:** Folic acid (400-800 mcg/day), Iron, Calcium, Vitamin D, DHA (omega-3), Iodine.\n\n⚠️ Always discuss major diet changes with your doctor.',
      suggestions: ['Prenatal vitamins', 'Foods to avoid', 'Weight gain', 'Hydration tips'],
    },
  },
  {
    keywords: ['foods to avoid', ['avoid', 'pregnancy'], ['what not to eat', 'pregnant'], ['dangerous', 'food pregnancy'], ['unsafe', 'food pregnancy'], ['foods', 'avoid when pregnant'], ['can i eat', 'pregnant'], ['allowed', 'pregnancy'], ['safe', 'food pregnancy']],
    response: {
      text: '**Foods to Avoid During Pregnancy:**\n\n🚫 **Alcohol** — No amount is safe. Can cause fetal alcohol syndrome.\n🚫 **Raw or undercooked meat, poultry, seafood** — Risk of toxoplasmosis and listeria\n🚫 **Raw eggs** — Risk of salmonella (includes homemade mayo, raw batter)\n🚫 **High-mercury fish** — Shark, swordfish, king mackerel, tilefish (limit tuna)\n🚫 **Unpasteurized milk, cheese, or juice** — Risk of listeria\n🚫 **Raw sprouts** — Alfalfa, clover, radish sprouts\n🚫 **Unwashed fruits and vegetables** — Can carry toxoplasma\n🚫 **Too much caffeine** — Limit to 200mg/day (2 small cups of coffee)\n🚫 **Certain herbal teas** — Not all herbs are safe in pregnancy\n\n**Safe to eat (with proper preparation):**\n• ✅ Fully cooked meat and eggs\n• ✅ Low-mercury fish (salmon, sardines, tilapia) — rich in omega-3\n• ✅ Pasteurized dairy products\n• ✅ Washed fruits and vegetables\n• ✅ Canned tuna (in limited amounts)\n\nWhen in doubt, ask your doctor. When eating out, choose well-cooked food from reputable places.',
      suggestions: ['Pregnancy diet', 'Prenatal vitamins', 'Healthy recipes', 'Doctor visit'],
    },
  },
  {
    keywords: ['prenatal vitamins', ['prenatal', 'vitamins'], ['prenatal', 'supplements'], ['pregnancy', 'supplements'], ['pregnancy', 'vitamins'], ['multivitamin', 'pregnancy'], ['folic acid', 'pregnancy'], ['folic acid', 'supplement'], ['calcium', 'pregnancy'], ['vitamin d', 'pregnancy'], ['iron', 'supplement'], ['omega', 'pregnancy'], ['dha', 'pregnancy'], ['supplements', 'during pregnancy']],
    response: {
      text: '**Prenatal Vitamins & Supplements:**\n\nTaking the right supplements during pregnancy is crucial for your health and baby\'s development.\n\n**Essential supplements (prescribed by your doctor):**\n\n💊 **Folic Acid (400-800 mcg/day)** — Start before conception, continue through first trimester. Prevents neural tube defects.\n\n💊 **Iron (30-60 mg/day)** — Prevents anemia. Common in pregnancy. May cause constipation.\n\n💊 **Calcium (1000 mg/day)** — For baby\'s bones and teeth. Prevents bone loss in mother.\n\n💊 **Vitamin D (400-600 IU/day)** — For calcium absorption and immune health\n\n💊 **DHA/Omega-3 (200-300 mg/day)** — For baby\'s brain and eye development\n\n💊 **Iodine (150 mcg/day)** — For baby\'s thyroid and brain development\n\n**Tips:**\n• Take with food to reduce nausea (especially iron)\n• Don\'t take iron with coffee, tea, or milk (reduces absorption)\n• Pair iron with Vitamin C (orange juice, lemon water) for better absorption\n• Always take supplements as prescribed — more is NOT always better\n\n⚠️ Some supplements can be harmful in high doses (Vitamin A, certain herbs). Only take what your doctor recommends.',
      suggestions: ['Pregnancy diet', 'Anemia management', 'Nausea relief', 'Doctor visit'],
    },
  },
  {
    keywords: ['weight gain', ['weight', 'pregnancy'], ['gain', 'weight pregnancy'], ['how much weight', 'pregnancy'], ['weight', 'gain during pregnancy'], ['pregnancy', 'weight'], ['weight', 'baby bump'], ['overweight', 'pregnancy'], ['underweight', 'pregnancy']],
    response: {
      text: '**Weight Gain During Pregnancy:**\n\nHealthy weight gain is important for your baby\'s growth. General guidelines based on pre-pregnancy BMI:\n\n**How much weight to gain:**\n• **Underweight (BMI < 18.5):** 12.5 - 18 kg\n• **Normal weight (BMI 18.5-24.9):** 11.5 - 16 kg\n• **Overweight (BMI 25-29.9):** 7 - 11.5 kg\n• **Obese (BMI > 30):** 5 - 9 kg\n\n**How it typically distributes:**\n• Baby: 3-4 kg\n• Placenta: 0.5-1 kg\n• Amniotic fluid: 1 kg\n• Uterus: 1 kg\n• Breast tissue: 0.5-1 kg\n• Blood volume: 1.5-2 kg\n• Extra fat stores: 2-4 kg\n\n**Pace of gain:**\n• First trimester: 0.5-2 kg total\n• Second & third trimester: ~0.5 kg per week\n\n**⚠️ Don\'t diet or try to lose weight during pregnancy.** Focus on eating nutritious food. If you\'re concerned about weight gain, talk to your doctor.',
      suggestions: ['Pregnancy diet', 'Exercise during pregnancy', 'Healthy eating', 'Doctor visit'],
    },
  },
  {
    keywords: ['cravings', 'craving', ['craving', 'pregnancy'], ['food cravings', 'pregnant'], ['strange cravings', 'pregnancy'], ['pregnancy', 'cravings'], ['weird food', 'cravings'], ['ice', 'craving'], ['pica', 'pregnancy']],
    response: {
      text: '**Pregnancy Cravings:**\n\nFood cravings during pregnancy are very common and usually normal. They may be influenced by hormonal changes, nutritional needs, or just comfort.\n\n**Common cravings:**\n• Sweet foods (chocolate, ice cream, fruits)\n• Salty snacks (chips, pickles)\n• Spicy food\n• Dairy products\n• Unusual combinations (pickles with ice cream!)\n\n**Tips to handle cravings:**\n• It\'s okay to indulge occasionally in moderation\n• Try healthier versions of what you\'re craving\n• Eat regular meals to prevent extreme hunger\n• Stay hydrated — sometimes thirst feels like cravings\n\n**⚠️ Pica — craving non-food items (ice, dirt, clay, chalk, laundry starch):**\nThis can indicate a nutritional deficiency (often iron). If you\'re craving non-food items, tell your doctor and get your iron levels checked.',
      suggestions: ['Pregnancy diet', 'Healthy snacks', 'Anemia check', 'Doctor visit'],
    },
  },
  {
    keywords: ['hydration', 'water', ['drink', 'water', 'pregnancy'], ['how much water', 'pregnancy'], ['dehydration', 'pregnancy'], ['dehydrated', 'pregnant'], 'thirsty', 'fluid intake'],
    response: {
      text: '**Staying Hydrated During Pregnancy:**\n\nProper hydration is crucial during pregnancy — your blood volume increases by about 50%!\n\n**How much to drink:**\n• Aim for 8-10 glasses (about 2-2.5 liters) of water daily\n• More in hot weather or if you\'re exercising\n\n**Why hydration matters:**\n• Prevents constipation and hemorrhoids\n• Reduces swelling\n• Prevents urinary tract infections\n• Maintains amniotic fluid levels\n• Reduces risk of preterm labor\n• Helps with fatigue and headache\n\n**Tips:**\n• Carry a water bottle with you\n• Add lemon, cucumber, or mint for flavor\n• Include water-rich foods: watermelon, cucumber, oranges, soups\n• Limit caffeine (it\'s dehydrating)\n\n**Signs of dehydration:**\n• Dark yellow urine\n• Dry mouth\n• Dizziness\n• Headache\n• Less frequent urination\n\n⚠️ If you\'re vomiting and can\'t keep fluids down for 24 hours, call your doctor — you may need IV fluids.',
      suggestions: ['Morning sickness tips', 'Constipation relief', 'Pregnancy diet', 'Doctor visit'],
    },
  },

  // ── Exercise & Wellness ──
  {
    keywords: ['exercise', 'workout', ['exercise', 'pregnancy'], ['workout', 'pregnant'], ['prenatal', 'exercise'], ['prenatal', 'yoga'], ['yoga', 'pregnancy'], ['walking', 'pregnancy'], ['swimming', 'pregnancy'], ['exercise', 'safe pregnancy'], 'prenatal fitness', ['fitness', 'pregnancy']],
    response: {
      text: '**Exercise During Pregnancy — Safe & Beneficial!**\n\nStaying active during pregnancy is healthy for both you and your baby — unless your doctor has advised bed rest or limited activity.\n\n**Safe exercises:**\n🚶‍♀️ **Walking** — The safest and most accessible exercise throughout pregnancy\n🏊 **Swimming** — Gentle on joints, great full-body workout\n🧘 **Prenatal yoga** — Improves flexibility, reduces stress, helps with labor preparation\n🚴 **Stationary cycling** — Safe, low-impact\n💪 **Strength training** — Light weights, focus on proper form\n\n**Exercises to avoid:**\n• Contact sports (football, boxing)\n• Activities with fall risk (skiing, horse riding, gymnastics)\n• Heavy lifting or exercises lying flat on your back after first trimester\n• Hot yoga or exercise in extreme heat\n• Scuba diving\n\n**Benefits:**\n• Reduces back pain\n• Improves sleep\n• Reduces risk of gestational diabetes\n• Lowers stress and anxiety\n• Helps with labor endurance\n• Faster postpartum recovery\n\n⚠️ **Stop and call your doctor if you experience:** Bleeding, dizziness, shortness of breath, contractions, leaking fluid, or decreased fetal movement during exercise.',
      suggestions: ['Prenatal yoga poses', 'Walking tips', 'Pregnancy diet', 'Back pain relief'],
    },
  },
  {
    keywords: ['sleep', 'insomnia', ['sleep', 'pregnancy'], ['can\'t sleep', 'pregnancy'], ['cant sleep', 'pregnancy'], ['sleepless', 'pregnancy'], ['sleep position', 'pregnancy'], ['sleeping', 'pregnant'], ['difficulty sleeping', 'pregnancy'], ['tired', 'sleepy'], ['fatigue', 'pregnancy'], ['exhausted', 'pregnancy']],
    response: {
      text: '**Sleep During Pregnancy — Getting Rest When You\'re Expecting:**\n\nSleep problems are very common in pregnancy, especially in the third trimester.\n\n**Best sleep positions:**\n• **Left side is BEST** — Improves blood flow to baby and reduces swelling\n• **Pillow between knees** — Relieves hip and back pressure\n• **Under-belly support pillow** — Takes weight off your back\n• **Elevate upper body with pillows** — Helps with heartburn and breathing\n\n**Avoid:** Sleeping flat on your back in late pregnancy (can reduce blood flow to baby).\n\n**Tips for better sleep:**\n• Establish a consistent bedtime routine\n• Use pregnancy pillows for support\n• Limit fluids 2 hours before bed (to reduce night trips to bathroom)\n• Avoid screens 1 hour before bed\n• Gentle prenatal yoga or stretching before bed\n• Warm (not hot) bath before sleep\n• Keep the room cool and dark\n\n**Common issues:**\n• **Restless legs** — Try magnesium supplement (ask your doctor), gentle leg massage\n• **Leg cramps** — Stretch your calf before bed, stay hydrated\n• **Frequent urination** — Normal, don\'t reduce water intake (just stop 2h before bed)\n• **Anxiety** — Talk to your partner or doctor, practice relaxation techniques\n\n⚠️ Fatigue in first trimester is normal due to hormones. Fatigue in late pregnancy can be from anemia or poor sleep.',
      suggestions: ['Prenatal yoga', 'Back pain relief', 'Anxiety during pregnancy', 'Pregnancy pillows'],
    },
  },
  {
    keywords: ['travel', ['travel', 'pregnancy'], ['flying', 'pregnant'], ['flight', 'pregnancy'], ['air travel', 'pregnancy'], ['road trip', 'pregnant'], ['travelling', 'pregnant'], ['safe to travel', 'pregnancy'], ['travel restrictions', 'pregnancy'], ['long journey', 'pregnancy']],
    response: {
      text: '**Travel During Pregnancy:**\n\nMost women can safely travel during pregnancy, but some precautions are needed.\n\n**When is travel safest?**\n• **Second trimester (14-28 weeks)** — Best time to travel. Energy is back, nausea is gone, miscarriage risk is low.\n• **First trimester** — Possible, but nausea and fatigue can make it uncomfortable\n• **Third trimester (after 36 weeks)** — Most airlines and doctors advise against long-distance travel\n\n**Air travel:**\n• Most airlines allow flying up to 36 weeks (check airline policy)\n• Request an aisle seat for easy bathroom access\n• Walk every hour to prevent blood clots\n• Wear compression stockings on long flights\n• Stay well hydrated\n• Carry your medical records\n\n**Road trips:**\n• Stop every 2 hours to stretch and walk\n• Wear seat belt with lap belt under your belly\n• Stay hydrated\n• Pack healthy snacks\n\n**⚠️ Avoid travel if:**\n• You have pregnancy complications\n• History of miscarriage or preterm labor\n• Preeclampsia or high blood pressure\n• Placenta previa\n• Your doctor has advised against it\n\n📋 **Always consult your doctor before making travel plans, especially in third trimester.**',
      suggestions: ['Exercise during pregnancy', 'When to stop working', 'Hospital bag checklist', 'Find hospitals in other cities'],
    },
  },

  // ── Mental Health ──
  {
    keywords: ['anxiety', 'anxious', ['anxiety', 'pregnancy'], ['anxious', 'pregnant'], ['worried', 'pregnancy'], ['stress', 'pregnancy'], ['stressed', 'pregnant'], ['fear', 'pregnancy'], ['scared', 'pregnancy'], ['nervous', 'pregnancy'], ['mental health', 'pregnancy'], ['emotional', 'pregnancy'], ['mood swings', 'pregnancy'], ['crying', 'pregnancy'], 'pregnancy anxiety', 'pregnancy stress'],
    response: {
      text: '**Mental Health During Pregnancy — You\'re Not Alone:**\n\nPregnancy brings huge emotional and physical changes. It\'s normal to feel anxious, overwhelmed, or emotional.\n\n**Common concerns:**\n• Worry about baby\'s health\n• Fear of labor and delivery\n• Body image changes\n• Relationship stress\n• Financial worries\n• Work and career concerns\n• Previous pregnancy loss\n\n**Tips to manage anxiety:**\n• **Talk about it** — Share feelings with your partner, family, friends, or a counselor\n• **Breathe** — Deep breathing exercises can calm your nervous system\n• **Gentle exercise** — Walking or prenatal yoga releases feel-good endorphins\n• **Limit news and social media** — Too much information can be overwhelming\n• **Prenatal classes** — Knowing what to expect reduces fear of the unknown\n• **Write it down** — Journaling helps process emotions\n• **Rest when you need to** — Give yourself grace\n\n**⚠️ When to seek professional help:**\n• Anxiety is overwhelming and constant\n• You can\'t eat or sleep properly\n• You have panic attacks\n• You feel hopeless or numb\n• You have thoughts of harming yourself\n\n📞 **Call your doctor, a therapist, or a helpline.** You deserve support. Perinatal mental health conditions are treatable.',
      suggestions: ['Partner support', 'Prenatal classes', 'Postpartum support', 'Speak to a counselor'],
    },
  },
  {
    keywords: ['depression', ['depression', 'pregnancy'], ['depressed', 'pregnant'], ['sad', 'pregnancy'], ['hopeless', 'pregnancy'], ['postpartum depression', 'ppd'], ['baby blues', 'postpartum'], ['postnatal depression'], ['perinatal depression']],
    response: {
      text: '**Depression During & After Pregnancy — You Are Not Alone:**\n\nPerinatal depression (depression during pregnancy or after birth) is a real medical condition — not a sign of weakness.\n\n**Signs to watch for:**\n• Persistent sadness, emptiness, or hopelessness\n• Loss of interest in things you used to enjoy\n• Sleeping too much or too little\n• Changes in appetite (eating too much or too little)\n• Difficulty bonding with baby\n• Withdrawing from family and friends\n• Feeling worthless or guilty\n• Difficulty concentrating or making decisions\n• Thoughts of harming yourself or baby\n\n**What helps:**\n• **Talk therapy** (counseling) — Very effective\n• **Medication** — Some antidepressants are safe during pregnancy and breastfeeding\n• **Support groups** — Connecting with other mothers helps\n• **Help from family** — Don\'t be afraid to ask for help\n\n**⚠️ If you have thoughts of harming yourself or your baby, call a helpline or go to the ER immediately.**\n\n📞 **India Helplines:**\n• iCall: 022-25521111 (Mon-Sat, 8am-10pm)\n• Vandrevala Foundation: 1860-266-2345 (24/7)\n\nYou deserve support. This is treatable, and you will feel better with help.',
      suggestions: ['Anxiety during pregnancy', 'Partner support', 'Postpartum care', 'Speak to a counselor'],
    },
  },
  {
    keywords: ['partner', ['partner', 'support pregnancy'], ['husband', 'support'], ['how to support', 'pregnant wife'], ['partner', 'during labor'], ['partner', 'delivery room'], ['doulas', 'pregnancy'], ['birth', 'partner'], 'support person', ['father', 'pregnancy']],
    response: {
      text: '**Partner\'s Role During Pregnancy & Birth:**\n\nA supportive partner makes a huge difference!\n\n**During pregnancy:**\n• Attend prenatal appointments together\n• Help with household chores\n• Listen — sometimes she needs to vent, not problem-solve\n• Learn about pregnancy and birth together\n• Help with the birth plan\n• Be patient with mood swings and physical changes\n• Give gentle massages (especially back and feet)\n\n**During labor (as a birth partner):**\n• Help with breathing and relaxation techniques\n• Offer sips of water and ice chips\n• Apply counter-pressure on her lower back\n• Encourage position changes\n• Speak up for her wishes (if she can\'t)\n• Cut the cord if you want to!\n\n**Your feelings matter too:**\n• It\'s normal to feel anxious or overwhelmed\n• Talk to other dads or join a support group\n• Take care of your own health and sleep\n• Ask for help when you need it\n\nSome hospitals also offer **doula services** — professional birth companions who provide continuous support during labor.',
      suggestions: ['Birth plan creation', 'Hospital bag checklist', 'Anxiety during pregnancy', 'Prenatal classes'],
    },
  },

  // ── Postpartum & Newborn ──
  {
    keywords: ['postpartum', ['postpartum', 'recovery'], ['after birth', 'recovery'], ['after delivery', 'care'], ['post birth', 'recovery'], ['six weeks', 'after delivery'], ['postnatal', 'care'], ['postpartum', 'care'], ['healing', 'after birth'], ['recovery', 'after delivery'], ['lochia', 'postpartum'], ['perineal', 'tear'], ['episiotomy', 'recovery']],
    response: {
      text: '**Postpartum Recovery — What to Expect After Birth:**\n\nYour body needs time to heal after childbirth — be patient and gentle with yourself.\n\n**Physical recovery:**\n• **Vaginal bleeding (lochia)** — Lasts 4-6 weeks. Use pads (no tampons). Heavy at first, then tapers.\n• **Uterus shrinking** — You\'ll feel cramps, especially during breastfeeding (this is normal and helps healing)\n• **Perineal soreness** — If you had a tear or episiotomy, keep clean and use a peri-bottle. Warm sitz baths help.\n• **C-section incision** — Keep clean and dry. No heavy lifting.\n• **Breasts** — May be engorged when milk comes in (days 3-5). Feed frequently or pump for relief.\n• **Hemorrhoids** — Common after pushing. Warm baths and stool softeners help.\n\n**Emotional recovery:**\n• **Baby blues** (first 2 weeks) — Mood swings, crying, irritability. Normal, resolves on its own.\n• **Postpartum depression** — If symptoms persist beyond 2 weeks or feel severe, seek help.\n\n**Self-care tips:**\n• Rest when baby sleeps (trite but true!)\n• Accept help from family and friends\n• Eat nutritious meals\n• Stay hydrated\n• Gentle walking when cleared by doctor\n• Don\'t sit for too long (especially after C-section)\n\n⚠️ **Call your doctor if:** Bleeding soaks more than 1 pad/hour, fever >100.4°F, severe pain, foul-smelling discharge, painful urination, or signs of depression.',
      suggestions: ['Postpartum depression', 'Breastfeeding tips', 'Newborn care', 'Postnatal checkup'],
    },
  },
  {
    keywords: ['breastfeeding', ['breastfeed', 'tips'], ['breastfeeding', 'newborn'], ['breastfeeding', 'help'], ['breastfeeding', 'position'], ['latching', 'baby'], ['milk', 'supply'], ['breast milk', 'production'], ['nursing', 'pregnancy'], ['pumping', 'breast milk'], ['colostrum', 'breastfeeding'], ['breastfeeding', 'benefits'], ['breast', 'feeding baby']],
    response: {
      text: '**Breastfeeding — Getting Started:**\n\nBreastfeeding is natural but can take practice for both you and baby.\n\n**Benefits:**\n• Perfect nutrition for baby\n• Antibodies protect against infections\n• Helps your uterus shrink after birth\n• Lowers your risk of breast and ovarian cancer\n• Free and always available!\n\n**Getting started:**\n• **First milk (colostrum)** — Thick, yellowish. Small amount is all baby needs in first days.\n• **Milk comes in** — Days 3-5 after birth. Breasts may feel full and firm.\n• **Feed on demand** — Newborns feed 8-12 times in 24 hours\n\n**Good latch signs:**\n• Baby\'s mouth covers both nipple and areola\n• Lips are flanged out (like a fish)\n• You hear swallowing sounds\n• It shouldn\'t hurt (some tenderness is normal, but not sharp pain)\n\n**Common issues:**\n• **Sore nipples** — Check latch, use lanolin cream\n• **Engorgement** — Feed frequently, warm compress before feeding\n• **Low supply** — Feed more often, stay hydrated, eat well, rest\n• **Clogged duct** — Massage the lump while feeding, warm compress\n\n**Breastfeeding positions:** Cradle hold, cross-cradle, football hold, side-lying\n\nMost hospitals have lactation consultants who can help. Don\'t hesitate to ask!',
      suggestions: ['Postpartum recovery', 'Newborn care', 'Pumping tips', 'Breastfeeding problems'],
    },
  },
  {
    keywords: ['newborn care', ['newborn', 'baby care'], ['caring for', 'newborn'], ['new baby', 'care'], ['baby care', 'tips'], ['newborn', 'sleep'], ['newborn', 'feeding'], ['newborn', 'bathing'], ['newborn', 'diaper'], ['newborn', 'umbilical cord'], ['baby', 'sleep schedule'], ['infant', 'care']],
    response: {
      text: '**Newborn Care Basics:**\n\nCongratulations! Here\'s what you need to know about caring for your newborn.\n\n**Feeding:**\n• Breastfeed or formula feed every 2-3 hours (8-12 times/day)\n• Watch for hunger cues: rooting, sucking on hands, smacking lips\n• Crying is a LATE sign of hunger — try to feed before baby gets frantic\n\n**Diapering:**\n• Newborns need 6-10 diaper changes daily\n• Urine should be pale yellow; poop changes from black (meconium) to yellow over first week\n• Clean front to back (especially for baby girls)\n• Apply diaper cream to prevent rash\n\n**Sleep:**\n• Newborns sleep 14-17 hours/day but wake every 2-3 hours to feed\n• **Always place baby on back to sleep** — reduces SIDS risk\n• Use a firm mattress, no pillows/blankets/stuffed animals in the crib\n• Room share (not bed share) for first 6-12 months\n\n**Bathing:**\n• Sponge baths until umbilical cord falls off (1-2 weeks)\n• After that, 2-3 tub baths per week is enough\n• Use warm (not hot) water, mild baby soap\n\n**Umbilical cord care:**\n• Keep clean and dry\n• Fold diaper below the stump\n• It will fall off naturally in 1-2 weeks\n• Call doctor if area looks red, has pus, or bleeds\n\n**When to call the doctor:**\n• Fever (rectal temp 100.4°F / 38°C or higher)\n• Not feeding well\n• Fewer wet diapers than usual\n• Persistent crying or unusual fussiness\n• Yellow skin or eyes (jaundice)\n• Trouble breathing',
      suggestions: ['Breastfeeding tips', 'Newborn sleep', 'Newborn vaccinations', 'Postpartum support'],
    },
  },
  {
    keywords: ['newborn vaccines', ['newborn', 'vaccination'], ['baby', 'vaccination'], ['newborn', 'vaccines'], ['baby', 'shots'], ['immunization', 'baby'], ['vaccination schedule', 'baby'], ['bcg', 'vaccine'], ['hepatitis', 'baby'], ['polio', 'vaccine'], ['pentavalent', 'vaccine'], ['mmr', 'vaccine'], ['vaccine', 'schedule newborn']],
    response: {
      text: '**Newborn & Infant Vaccination Schedule (India):**\n\nVaccines protect your baby from serious diseases. Follow your pediatrician\'s schedule.\n\n**At Birth:**\n• BCG (Tuberculosis)\n• Hepatitis B - Dose 1\n• OPV (Oral Polio) - Dose 0\n\n**6 Weeks:**\n• Hepatitis B - Dose 2\n• Pentavalent (DPT + Hib + Hep B) - Dose 1\n• OPV/IPV - Dose 1\n• Rotavirus - Dose 1\n• PCV (Pneumococcal) - Dose 1\n\n**10 Weeks:**\n• Pentavalent - Dose 2\n• OPV/IPV - Dose 2\n• Rotavirus - Dose 2\n• PCV - Dose 2\n\n**14 Weeks:**\n• Pentavalent - Dose 3\n• OPV/IPV - Dose 3\n• Rotavirus - Dose 3 (if required)\n• PCV - Booster\n\n**9 Months:**\n• Measles, Mumps, Rubella (MMR) - Dose 1\n\n**12 Months:**\n• Hepatitis A - Dose 1\n• PCV - Booster\n\n**15-18 Months:**\n• MMR - Dose 2\n• DPT - Booster\n• Varicella (Chickenpox) - Dose 1\n\n💡 Keep your vaccination card safe — it\'s needed for school admission.\n\n⚠️ Always follow your pediatrician\'s recommended schedule. Some vaccines may be given on different timelines.',
      suggestions: ['Newborn care', 'Breastfeeding tips', 'Well-baby checkup', 'Pediatrician visit'],
    },
  },
  {
    keywords: ['hospital bag', ['hospital bag', 'checklist'], ['pack', 'hospital bag'], ['what to pack', 'hospital'], ['delivery bag', 'checklist'], ['maternity bag', 'pack'], ['things to bring', 'hospital delivery'], ['hospital', 'essentials'], ['going to', 'hospital bag']],
    response: {
      text: '**Hospital Bag Checklist — What to Pack for Delivery:**\n\nPack by 36 weeks! Keep the bag in your car or by the door.\n\n**For You (Mother):**\n• ✅ Identity documents, insurance card, medical records\n• ✅ Comfortable nightgowns or loose clothes (3-4)\n• ✅ Maternity pads (heavy-duty, bring plenty)\n• ✅ Nursing bras and breast pads\n• ✅ Slippers or non-slip socks\n• ✅ Toiletries (toothbrush, soap, shampoo, lip balm)\n• ✅ Towel\n• ✅ Phone charger with long cable\n• ✅ Water bottle with straw (very helpful during labor)\n• ✅ Snacks for after delivery\n\n**For Baby:**\n• ✅ 3-4 newborn onesies/night suits\n• ✅ 3-4 baby blankets\n• ✅ Newborn diapers (1 pack)\n• ✅ Baby wipes\n• ✅ Going-home outfit (seasonally appropriate)\n• ✅ Baby hat and socks\n• ✅ Car seat (installed in car before labor)\n\n**For Partner:**\n• ✅ Comfortable clothes and shoes\n• ✅ Snacks and drinks\n• ✅ Phone charger\n• ✅ Pillow and blanket\n• ✅ Watch or phone with timer (for contractions)\n• ✅ Camera (if you want birth photos)\n\n**Optional:**\n• Birthing ball (some hospitals have these)\n• Essential oils or aromatherapy\n• Music playlist\n• Birth plan printed copy (2-3 copies)\n\nPro tip: Keep a separate "go bag" with just the essentials and a larger bag for after delivery.',
      suggestions: ['Birth plan creation', 'Stages of labor', 'When to go to hospital', 'C-section preparation'],
    },
  },

  // ── High-Risk & Special Situations ──
  {
    keywords: ['high risk', ['high', 'risk pregnancy'], ['high-risk', 'pregnancy'], ['complicated', 'pregnancy'], ['specialist', 'pregnancy'], ['advanced', 'maternal age'], ['multiple', 'pregnancy'], ['elderly', 'primigravida'], ['high risk', 'hospital'], ['high-risk', 'care'], ['risk factors', 'pregnancy']],
    response: {
      text: '**High-Risk Pregnancy — What You Need to Know:**\n\nA high-risk pregnancy means you or your baby have a higher chance of complications. It requires extra monitoring and specialized care.\n\n**Common reasons for high-risk:**\n• Maternal age (under 17 or over 35)\n• Pre-existing medical conditions (diabetes, high BP, thyroid, kidney disease)\n• Previous pregnancy complications\n• Multiple pregnancy (twins, triplets)\n• Gestational diabetes or preeclampsia\n• Autoimmune disorders\n• Obesity or underweight\n\n**What to do:**\n1. **Choose the right hospital** — Look for Level III NICU, 24/7 specialists, ICU, blood bank\n2. **Attend ALL appointments** — You may need more frequent check-ups\n3. **Follow doctor\'s advice** — Diet, rest, medications\n4. **Know the warning signs** — Bleeding, severe headache, vision changes, decreased fetal movement\n5. **Have an emergency plan** — Know when to call and where to go\n\n**Hospitals specializing in high-risk pregnancies:**\nCloudnine, Fortis La Femme, Apollo, Sakra World Hospital — all have multi-specialty teams.\n\n⚠️ If you have a high-risk pregnancy, deliver at a hospital with a NICU. Home delivery or small clinics are not recommended.',
      suggestions: ['Best hospitals for high-risk', 'Preeclampsia signs', 'Emergency planning', 'Update medical profile'],
    },
  },
  {
    keywords: ['twins', 'twin', 'multiple pregnancy', ['twins', 'pregnancy'], ['twins', 'delivery'], ['twin', 'birth'], ['twins', 'c-section'], ['twins', 'normal delivery'], ['twins', 'preterm'], ['multiple', 'babies'], ['triplets', 'pregnancy'], 'twins pregnancy', ['twin', 'complications']],
    response: {
      text: '**Twin/Multiple Pregnancy Guide:**\n\nCongratulations on your multiples! Twin and multiple pregnancies need extra care.\n\n**Key differences from singleton pregnancy:**\n• More frequent prenatal visits (every 2 weeks in third trimester)\n• Higher nutritional needs (more iron, folic acid, calories)\n• More weight gain (17-25 kg for twins)\n• Higher risk of: preterm labor, preeclampsia, gestational diabetes, anemia\n\n**Delivery considerations:**\n• Most twins are delivered by C-section (especially if not both head-down)\n• Vaginal delivery possible if both are head-down and no complications\n• Twins are often born earlier (36-37 weeks is considered full-term for twins)\n• NICU is almost always needed for observation\n\n**Preparing for twins:**\n• Choose a hospital with Level III NICU\n• Plan for extra help at home after birth\n• Double your baby essentials (car seats, diapers, clothes)\n• Consider joining a twins/multiples support group\n\n⚠️ **Preterm labor is the biggest risk** — Learn the signs and go to hospital immediately if you notice any.',
      suggestions: ['NICU facilities', 'Preterm labor signs', 'C-section info', 'Best high-risk hospitals'],
    },
  },
  {
    keywords: ['ivf', ['ivf', 'pregnancy'], ['ivf', 'treatment'], ['ivf', 'conception'], ['in vitro', 'fertilization'], ['assisted', 'reproduction'], ['ivf', 'success'], ['ivf', 'care pregnancy'], ['ivf', 'specialist'], ['ivf', 'hospital'], 'ivf pregnancy'],
    response: {
      text: '**IVF Pregnancy — Special Considerations:**\n\nPregnancy achieved through IVF (In Vitro Fertilization) is a wonderful milestone! IVF pregnancies are considered higher risk and need extra monitoring.\n\n**What\'s different:**\n• **Early monitoring** — More frequent scans and blood tests in first trimester\n• **Hormone support** — You may need progesterone supplements for the first 12 weeks\n• **Higher chance of multiples** — Depending on how many embryos were transferred\n• **Slightly higher risk of:** Preterm delivery, low birth weight, preeclampsia, gestational diabetes\n\n**Tips for a healthy IVF pregnancy:**\n• Take all medications exactly as prescribed\n• Attend ALL follow-up appointments\n• Rest when you need to\n• Eat well and stay hydrated\n• Manage stress — consider counseling or meditation\n• Don\'t compare your journey with others\n\n**Choose a hospital with:**\n• Good NICU facilities\n• A maternal-fetal medicine specialist\n• 24/7 emergency care\n\nMany women go on to have perfectly healthy babies after IVF. Follow your doctor\'s advice and take it one day at a time.',
      suggestions: ['High-risk pregnancy guide', 'NICU facilities', 'Prenatal vitamins', 'Stress management'],
    },
  },
  {
    keywords: ['vbac', ['vbac', 'pregnancy'], ['vaginal birth', 'after cesarean'], ['natural birth', 'after c-section'], ['c-section', 'next pregnancy'], ['previous c-section', 'normal delivery'], ['trial of labor', 'after cesarean'], ['tobac', 'pregnancy']],
    response: {
      text: '**VBAC — Vaginal Birth After Cesarean:**\n\nMany women who have had a previous C-section can safely have a vaginal delivery for their next pregnancy.\n\n**Good candidates for VBAC:**\n• One previous C-section with low-transverse incision\n• No other uterine scars or ruptures\n• Pregnancy is otherwise low-risk\n• Baby is head-down\n• The reason for your first C-section isn\'t present this time\n• Hospital has resources for emergency C-section if needed\n\n**Factors that lower VBAC success:**\n• Two or more previous C-sections\n• Vertical (classical) C-section incision\n• Multiple pregnancy\n• Baby is large or breech\n• Medical conditions (diabetes, preeclampsia)\n\n**Benefits of VBAC:**\n• Avoids major abdominal surgery\n• Shorter hospital stay\n• Faster recovery\n• Lower risk of infection\n• Higher chance of successful future VBACs\n\n⚠️ **VBAC requires a hospital that can do an emergency C-section within 30 minutes** if needed. Not all hospitals offer VBAC. Discuss with your doctor early in pregnancy.',
      suggestions: ['C-section information', 'Normal delivery info', 'Best hospitals for VBAC', 'Birth plan creation'],
    },
  },

  // ── Scans, Tests & Appointments ──
  {
    keywords: ['ultrasound', ['ultrasound', 'pregnancy'], ['scan', 'pregnancy'], ['sonography', 'pregnancy'], ['anomaly', 'scan'], ['nt', 'scan'], ['dating', 'scan'], ['growth', 'scan'], ['level 2', 'scan'], ['ultrasound', 'baby'], ['pregnancy', 'scan'], ['3d ultrasound', 'pregnancy'], ['doppler', 'pregnancy'], ['ultrasound', 'safe']],
    response: {
      text: '**Pregnancy Scans & Ultrasounds:**\n\nUltrasounds use sound waves (not radiation) and are completely safe for you and baby.\n\n**Standard scan schedule in India:**\n\n📅 **6-8 Weeks (Dating Scan):**\n• Confirms pregnancy\n• Checks heartbeat\n• Determines due date\n• Rules out ectopic pregnancy\n\n📅 **11-14 Weeks (NT Scan):**\n• Nuchal Translucency — screens for Down syndrome and other chromosomal abnormalities\n• Checks baby\'s anatomy\n• Can determine baby\'s sex (not always accurate this early)\n\n📅 **18-22 Weeks (Anomaly Scan / Level 2):**\n• Detailed anatomy scan\n• Checks all organs: brain, heart, spine, stomach, kidneys, limbs\n• Most accurate time to determine baby\'s sex\n• Checks placenta position\n\n📅 **28-32 Weeks (Growth Scan):**\n• Checks baby\'s growth and position\n• Amniotic fluid levels\n• Placental health\n\n📅 **36+ Weeks (If needed):**\n• Final position check\n• Estimated baby weight\n• Doppler study of blood flow\n\n💡 **3D/4D ultrasounds** are optional and not medically necessary. They show baby\'s face and features.\n\n⚠️ Always get scans done at reputable diagnostic centers or hospitals with experienced sonographers.',
      suggestions: ['Prenatal tests', 'Baby growth tracking', 'Genetic testing', 'Find diagnostic centers'],
    },
  },
  {
    keywords: ['prenatal tests', ['prenatal', 'testing'], ['prenatal', 'screening'], ['genetic', 'testing pregnancy'], ['amniocentesis', 'pregnancy'], ['cvs', 'pregnancy'], ['nipt', 'pregnancy'], ['double marker', 'test'], ['triple marker', 'test'], ['quad', 'test'], ['glucose tolerance', 'test'], ['blood test', 'pregnancy'], ['anomaly', 'test']],
    response: {
      text: '**Prenatal Tests & Screenings — What to Expect:**\n\nYour doctor will recommend various tests at different stages to monitor your health and baby\'s development.\n\n**First Trimester (Weeks 8-13):**\n• **Complete Blood Count** — Checks for anemia\n• **Blood type & Rh factor** — Important if you\'re Rh-negative\n• **Urine test** — Checks for infection, protein, sugar\n• **VDRL/HIV/HBsAg** — Screens for syphilis, HIV, hepatitis B\n• **TSH (Thyroid)** — Thyroid disorders are common\n• **NT Scan + Double Marker** — Screens for Down syndrome\n\n**Second Trimester (Weeks 16-22):**\n• **Triple/Quad Marker** — Additional genetic screening\n• **Glucose Challenge Test (GCT)** — Screens for gestational diabetes (24-28 weeks)\n• **Anomaly Scan** — Detailed anatomy scan (18-22 weeks)\n\n**Third Trimester (Weeks 28+):**\n• **Glucose Tolerance Test (GTT)** — If GCT was abnormal\n• **HbA1c** — Long-term blood sugar check\n• **Growth Scan** — Baby\'s growth and position\n• **Group B Strep (GBS) test** — 35-37 weeks\n\n⚠️ All tests are optional — discuss with your doctor which ones are right for you.',
      suggestions: ['Ultrasound schedule', 'Genetic counseling', 'Rh factor', 'Diabetes screening'],
    },
  },
  {
    keywords: ['rh factor', ['rh', 'negative pregnancy'], ['rh', 'incompatibility'], ['rh-negative', 'pregnancy'], ['anti-d', 'injection'], ['rhogam', 'pregnancy'], ['rh', 'positive baby'], ['rh', 'negative blood'], ['rh', 'factor pregnancy']],
    response: {
      text: '**Rh Factor Incompatibility in Pregnancy:**\n\n**What is it?**\n• If you are Rh-negative and your baby is Rh-positive, your immune system may see baby\'s blood as "foreign" and make antibodies\n• This usually doesn\'t affect first pregnancy, but can harm future babies\n\n**How common?**\n• About 15% of people are Rh-negative\n\n**Prevention:**\n• You\'ll be tested for blood type and Rh factor early in pregnancy\n• If you\'re Rh-negative, you\'ll get an **Anti-D injection (Rhogam)** at:\n  1️⃣ Around 28 weeks of pregnancy\n  2️⃣ Within 72 hours after delivery (if baby is Rh-positive)\n  3️⃣ After any bleeding, amniocentesis, or pregnancy loss\n\n**The injection is safe and highly effective** at preventing Rh sensitization. It\'s routine in all good hospitals.\n\nWithout the injection, future pregnancies could be at risk for hemolytic disease of the newborn (anemia, jaundice, etc.).\n\n⚠️ **Always tell your doctor** about your Rh-negative status. All hospitals on our platform provide the Anti-D injection.',
      suggestions: ['Prenatal tests', 'Blood type testing', 'Newborn jaundice', 'Hospital facilities'],
    },
  },

  // ── Safety & Medications ──
  {
    keywords: ['medication', ['medication', 'safe pregnancy'], ['medicine', 'pregnant'], ['drugs', 'pregnancy'], ['tablets', 'pregnancy'], ['painkiller', 'pregnancy'], ['antibiotic', 'pregnancy'], ['paracetamol', 'pregnancy'], ['acetaminophen', 'pregnancy'], ['ibuprofen', 'pregnancy'], ['aspirin', 'pregnancy'], ['cold medicine', 'pregnancy'], ['allergy medicine', 'pregnancy'], 'safe medicines pregnancy', ['ayurvedic', 'pregnancy'], ['herbal', 'pregnancy']],
    response: {
      text: '**Medications During Pregnancy — Safety Guide:**\n\n⚠️ **Always consult your doctor before taking ANY medication during pregnancy** — including over-the-counter, herbal, and ayurvedic remedies.\n\n**Generally considered SAFE (with doctor\'s approval):**\n• ✅ Paracetamol/Acetaminophen (for fever/pain — short term, lowest effective dose)\n• ✅ Most prenatal vitamins\n• ✅ Some antibiotics (penicillin, cephalosporins — doctor prescribed)\n• ✅ Some antacids (calcium-based)\n• ✅ Some antihistamines (for allergies — ask doctor)\n• ✅ Insulin (for gestational diabetes)\n\n**⚠️ AVOID unless prescribed by doctor:**\n• ❌ Ibuprofen/Advil (especially in third trimester — can affect baby\'s heart)\n• ❌ Aspirin (can cause bleeding complications)\n• ❌ Most herbal supplements (not regulated, safety not proven)\n• ❌ Ayurvedic medicines (may contain heavy metals or unsafe herbs)\n• ❌ Essential oils (some can trigger contractions)\n• ❌ High-dose vitamins (especially Vitamin A — can harm baby)\n\n**General rules:**\n• Don\'t stop prescribed medications without talking to your doctor\n• Some chronic condition medications (thyroid, BP, epilepsy) MUST be continued\n• The risk of untreated illness is often higher than the risk of medication\n\n📋 **Keep a list of all medications you take** and share it with every doctor you see.',
      suggestions: ['Prenatal vitamins', 'Chronic conditions', 'Morning sickness relief', 'Doctor consultation'],
    },
  },
  {
    keywords: ['vaccination', ['vaccination', 'pregnancy'], ['vaccine', 'pregnant'], ['flu shot', 'pregnancy'], ['tdap', 'vaccine pregnancy'], ['covid vaccine', 'pregnancy'], ['vaccine', 'safe pregnancy'], ['pregnancy', 'vaccination schedule'], ['hepatitis', 'vaccine pregnancy'], ['influenza', 'vaccine pregnancy']],
    response: {
      text: '**Vaccinations During Pregnancy:**\n\nSome vaccines are recommended during pregnancy to protect you and your baby. Others should be avoided.\n\n**✅ SAFE & RECOMMENDED:**\n\n💉 **Flu (Influenza) Vaccine** — Safe at any stage of pregnancy. Protects you from severe flu (which can be dangerous in pregnancy).\n\n💉 **Tdap (Tetanus, Diphtheria, Pertussis)** — Recommended at 27-36 weeks. Protects newborn from whooping cough until they get their own vaccine.\n\n💉 **COVID-19 Vaccine** — Recommended for pregnant women. Not linked to any pregnancy complications.\n\n**⚠️ AVOID (live vaccines):**\n• ❌ MMR (Measles, Mumps, Rubella)\n• ❌ Varicella (Chickenpox)\n• ❌ BCG (Tuberculosis)\n• ❌ Oral Typhoid\n• ❌ Nasal Flu Spray\n\n**If you need to travel or are at risk for certain diseases, discuss with your doctor which vaccines are appropriate.**\n\n💡 Getting vaccinated during pregnancy also passes protective antibodies to your baby!',
      suggestions: ['Newborn vaccinations', 'Flu prevention', 'Prenatal care checklist', 'Doctor consultation'],
    },
  },

  // ── Platform Features (Hospital Booking, Profile etc.) ──
  {
    keywords: ['hospital', 'hospitals', 'near me', 'find hospital', 'search hospital', 'nearby', 'nearest', 'closest', 'where can i go', 'maternity hospital', 'delivery hospital', 'recommend hospital', 'good hospital', 'best hospital'],
    response: {
      text: 'You can find and compare hospitals through our platform:\n\n1. Go to **Dashboard** → Click **"Find a Hospital"**\n2. Use filters to search by your location and budget\n3. View hospital details: ratings, facilities, NICU level, doctor profiles\n4. See distance from your home (if you\'ve shared your location)\n5. Switch to Map view to see hospitals on a map\n\nEach hospital page shows:\n• Room types and prices (Shared, Private, Deluxe)\n• Available doctors with experience and fees\n• Emergency protocols and contact numbers\n• Patient reviews and ratings\n• NICU and ICU facilities\n• Blood bank availability\n\nI can help you find a hospital in any major Indian city!',
      suggestions: ['Hospital facilities', 'Compare hospitals', 'Room prices', 'Best hospitals in my city'],
    },
  },
  {
    keywords: ['book', 'booking', 'bed', 'maternity bed', 'room', 'reserve', 'admission', 'admit', 'book a bed', 'book bed', 'how to book', 'reserve bed', 'bed booking'],
    response: {
      text: '**How to Book a Maternity Bed on Nurtura:**\n\n1. Go to **Dashboard** → **"Find a Hospital"**\n2. Select your preferred hospital\n3. Go to the **"Rooms & Prices"** tab\n4. Choose your room type:\n   🛏️ **Shared Ward** — Affordable, basic amenities\n   🛏️ **Private Room** — More privacy, TV, WiFi, attached bathroom\n   🛏️ **Deluxe Suite** — Premium, extra space, premium amenities\n5. Click **"Book Now"**\n6. Fill in patient details (you can book for yourself or a family member)\n7. Add any medical conditions or special requirements\n8. Confirm and submit\n\nYour booking status will appear on your Dashboard. The hospital will confirm shortly.\n\n⚠️ Beds that are already booked cannot be rebooked. Available count is shown on each room type.',
      suggestions: ['Room prices', 'Cancel booking', 'Doctor availability', 'Insurance info'],
    },
  },
  {
    keywords: ['cancel', 'cancellation', 'cancel booking', 'cancel bed', 'modify booking', 'cancel my booking'],
    response: {
      text: '**How to Cancel a Booking:**\n\n1. Go to your **Dashboard**\n2. Find the booking card you want to cancel\n3. Click the **"Cancel Booking"** button\n4. The status will update to "Cancelled" immediately\n\n**What happens after cancellation:**\n• The bed becomes available for other patients\n• You\'ll see a success confirmation\n\n**Modifying a booking:**\nCurrently, you can\'t modify a booking directly. Please cancel the existing booking and create a new one with your updated preferences.\n\nIf you need help, contact the hospital directly using the phone number on their page.',
    },
  },
  {
    keywords: ['price', 'cost', 'room price', 'room cost', 'how much', 'charges', 'fee', 'budget', 'pricing', 'rate', 'rates', 'expensive', 'cheap', 'affordable', 'costs'],
    response: {
      text: '**Hospital Room Pricing Guide:**\n\nTypical price ranges in India:\n\n🛏️ **Shared Ward:** ₹1,000 - ₹3,000 per day\n🛏️ **Private Room:** ₹2,500 - ₹8,500 per day\n🛏️ **Deluxe Suite:** ₹4,000 - ₹15,000 per day\n\n**Delivery costs (approximate, excluding room charges):**\n• Normal delivery: ₹15,000 - ₹60,000\n• C-section: ₹40,000 - ₹1,50,000\n\n**Factors affecting cost:**\n• City and hospital reputation\n• Room type selected\n• Doctor fees\n• Duration of stay\n• Additional procedures or medications\n• Insurance coverage\n\n💰 **See exact prices** on each hospital\'s detail page under the **"Rooms & Prices"** tab.\n\n💡 Most hospitals accept insurance for cashless treatment. Check your insurance network before booking.',
      suggestions: ['Insurance info', 'Compare hospitals', 'C-section cost', 'Book a bed'],
    },
  },
  {
    keywords: ['doctor', 'doctors', 'obgyn', 'ob-gyn', 'gynecologist', 'specialist', 'pediatrician', 'physician', 'surgeon', 'dr', 'choose doctor', 'doctor list', 'available doctors'],
    response: {
      text: '**Finding & Choosing a Doctor:**\n\nEach hospital page lists all available doctors with:\n• Specialization (OB-GYN, Pediatrician, Anesthesiologist, etc.)\n• Years of experience\n• Educational qualifications\n• Consultation fees\n• Available time slots\n\n**To choose a doctor:**\n1. Go to a hospital\'s detail page\n2. Click the **"Doctors"** tab\n3. Browse doctor profiles\n4. Select your preferred doctor during booking\n\n**To meet a doctor in person before delivery:**\n• Use the **"Book a Visit"** option on the hospital page\n• Choose your preferred doctor, date, and time\n• Add notes about what you\'d like to discuss\n\nThe visit will appear on your Dashboard.',
      suggestions: ['Book a visit', 'Doctor fees', 'Hospital facilities', 'Specialist consultation'],
    },
  },
  {
    keywords: ['emergency', 'urgent', 'ambulance', 'help', 'critical', 'emergency help', 'sos', 'emergency number', 'call ambulance', '108', '112', 'medical emergency', 'emergency contact'],
    response: {
      text: '🚨 **Medical Emergency? Call 108 (Ambulance) or 112 immediately.**\n\n**Common pregnancy emergencies that need immediate attention:**\n• ⚠️ Heavy vaginal bleeding (soaking a pad in under 1 hour)\n• ⚠️ Water breaking (especially with green/brown fluid)\n• ⚠️ Severe abdominal pain or injury/fall\n• ⚠️ Decreased or no fetal movement\n• ⚠️ Severe headache with vision changes\n• ⚠️ Sudden swelling of face/hands\n• ⚠️ Seizures or loss of consciousness\n• ⚠️ Signs of preterm labor (before 37 weeks)\n\n**For hospital-specific emergencies:**\n• Each hospital has a 24/7 emergency response team\n• Check the **"Emergency" tab** on any hospital\'s page for their specific protocol\n• Ambulance response times vary by hospital and location\n\n**While waiting for help:**\n• Stay as calm as possible\n• Lie on your left side (improves blood flow)\n• Have someone stay with you\n• Keep your phone charged\n• Have your medical records handy',
      suggestions: ['Water broke early', 'Bleeding during pregnancy', 'Injury during pregnancy', 'Reduced fetal movement'],
    },
  },
  {
    keywords: ['profile', 'account', 'signup', 'login', 'register', 'sign up', 'create account', 'my profile', 'registration', 'sign in', 'create profile'],
    response: {
      text: '**Getting Started with Nurtura:**\n\n1. Click **"Get Started"** on the homepage to **Sign Up**\n2. Enter your name, email, and create a password\n3. Complete your profile with:\n   • Basic information (booking for self or family member)\n   • Medical history (conditions, medications, allergies)\n   • Blood group and insurance details\n   • Emergency contact information\n4. Start exploring hospitals and booking beds!\n\n**Already have an account?** Click **"Sign In"** to log in.\n\nYour profile helps hospitals be better prepared for your care. Keep it updated!',
    },
  },
  {
    keywords: ['dashboard', 'my account', 'my bookings', 'my profile', 'activity', 'my dashboard', 'my page', 'home page', 'control panel'],
    response: {
      text: '**Your Dashboard — Your Control Center:**\n\nFrom your Dashboard you can:\n\n📊 **See your stats:** Total bookings, upcoming visits, unique hospitals\n👶 **Next upcoming visit** — Featured card showing your next scheduled appointment\n🏥 **Action cards:**\n   • Find a Hospital\n   • Book a Maternity Bed\n   • Emergency Support\n\n🛏️ **Bed Bookings:**\n• View all your bed bookings\n• See status (Pending, Confirmed, Cancelled, Completed)\n• Cancel bookings if needed\n\n🏥 **Hospital Visits:**\n• View all scheduled doctor visits\n• See dates, times, and hospital details\n\n📋 **Medical Profile:**\n• Quick summary of your profile\n• Track completion progress\n• Update your details\n\nClick **"Dashboard"** in the top navigation to access it anytime.',
    },
  },
  {
    keywords: ['visit', 'appointment', 'meet doctor', 'consult', 'consultation', 'book visit', 'book appointment', 'schedule visit', 'doctor appointment', 'hospital visit'],
    response: {
      text: '**Booking a Hospital Visit (Doctor Appointment):**\n\n1. Go to any hospital\'s detail page\n2. Click the **"Book a Visit"** button\n3. Choose your preferred doctor\n4. Select a date and time\n5. Add any notes about your concern (optional)\n6. Submit — the hospital will confirm your appointment\n\nYour visit details will appear on your Dashboard under "Hospital Visits". You can see upcoming visits with the date, time, and hospital name.\n\n**To cancel a visit:** Go to your Dashboard and click "Cancel" on the visit card.',
    },
  },
  {
    keywords: ['insurance', 'cashless', 'claim', 'tpa', 'medical insurance', 'cover', 'insurance cover', 'insurance claim', 'health insurance', 'insurance accepted', 'insurance provider', 'policy', 'coverage'],
    response: {
      text: '**Insurance & Payment Information:**\n\n**Accepted insurance:**\n• Most hospitals accept major insurance plans\n• Cashless treatment available if the hospital is in your insurance network\n\n**How to use insurance on Nurtura:**\n1. Add your insurance details in your **Profile** (provider, policy number, expiry)\n2. When booking a bed, enter your insurance information\n3. The hospital will verify your coverage\n\n**What\'s typically covered:**\n• Room charges (up to sub-limits)\n• Delivery costs\n• Doctor fees\n• Medications\n• Lab tests\n\n**What may NOT be covered:**\n• Pre-existing condition waiting period (check your policy)\n• Certain room categories (some policies only cover shared/private)\n\n💡 **For specific coverage questions, contact the hospital directly.** Each hospital\'s page has their contact information.\n\nPro tip: Call the hospital beforehand to confirm your insurance is accepted and understand the cashless process.',
      suggestions: ['Room prices', 'Update profile', 'Contact hospital', 'Book a bed'],
    },
  },
  {
    keywords: ['blood bank', 'blood', 'blood group', 'transfusion', 'donor', 'blood availability', 'blood test', 'blood type', 'blood unit'],
    response: {
      text: '**Blood Bank Availability at Our Hospitals:**\n\n• **Most major hospitals have in-house blood banks**\n• Emergency blood transfusion is available 24/7\n\n**Example blood banks:**\n• Apollo: Apollo Blood Bank (240+ units in stock)\n• Fortis: Fortis Blood Centre (180+ units)\n• Sakra World Hospital: Sakra Blood Bank (400+ units)\n• Cloudnine: Arranges through partner blood banks\n\n**For rare blood types:**\nHospitals coordinate with nearby blood banks and the Red Cross for rare blood types.\n\n**During emergency:**\n• Blood is cross-matched before transfusion\n• Family members can also donate blood\n\nCheck each hospital\'s **"Overview"** tab for specific blood bank details.',
    },
  },
  {
    keywords: ['facilities', 'amenities', 'features', 'whats included', 'services', 'hospital facilities', 'what do you offer', 'available services', 'hospital services'],
    response: {
      text: '**Hospital Facilities at a Glance:**\n\n🏥 **Medical Facilities:**\n• NICU (Level I, II, or III depending on hospital)\n• ICU for mothers\n• 24/7 Emergency Department\n• In-house Pharmacy\n• Lab and Diagnostic Services\n• Blood Bank (at major hospitals)\n• Operating Theatres for C-sections\n\n🛏️ **Room Amenities by Type:**\n\n**Shared Ward:**\n• Basic bed and mattress\n• Shared bathroom\n• Nurse call button\n\n**Private Room:**\n• AC and temperature control\n• TV\n• WiFi\n• Attached bathroom\n• Furniture for one attendant\n• Meals included\n\n**Deluxe Suite:**\n• All Private Room amenities\n• Larger space / separate living area\n• Smart TV\n• Minibar/refrigerator\n• Premium furnishings\n• Nursery corner\n• Butler service (at premium hospitals)\n\nCheck each hospital\'s page for their specific amenities.',
      suggestions: ['Room prices', 'Compare hospitals', 'NICU facilities', 'Hospital ratings'],
    },
  },
  {
    keywords: ['nicu', 'neonatal', 'newborn', 'premature', 'preterm', 'baby care', 'intensive care baby', 'nicu facility', 'incubator', 'neonatal care', 'nicu level', 'preterm baby', 'premature baby'],
    response: {
      text: '**NICU (Neonatal Intensive Care Unit) Levels:**\n\nNICUs are categorized by the level of care they can provide:\n\n**Level I — Basic Care:**\n• Incubators for temperature regulation\n• Phototherapy for jaundice\n• Oxygen support\n• Routine newborn care\n\n**Level II — Specialty Care:**\n• All Level I facilities\n• Advanced monitoring (heart rate, oxygen, breathing)\n• CPAP for breathing support\n• Specialized feeding support\n• IV fluids and medications\n\n**Level III — Subspecialty Care:**\n• All Level I & II facilities\n• Ventilator support (for very premature babies)\n• Total Parenteral Nutrition (IV nutrition)\n• Surgical care for newborns\n• ECMO (in highest-level centers)\n\n**Hospitals with Level III NICU:**\nCloudnine, Apollo, Fortis La Femme, Sakra World Hospital\n\nCheck each hospital\'s **"Overview"** tab for their NICU capabilities. If you\'re at risk for preterm delivery, choose a hospital with at least Level II NICU.',
      suggestions: ['Preterm care', 'High-risk pregnancy', 'Best hospitals in city', 'Hospital facilities'],
    },
  },

  // ── Contact & Support ──
  {
    keywords: ['contact', 'call', 'phone', 'mobile', 'reach', 'talk', 'speak', 'contact number', 'phone number', 'mobile number', 'call hospital', 'helpline'],
    response: {
      text: '**Contact Information:**\n\n**For any hospital:**\n• Each hospital\'s detail page has a **"Call Hospital"** button\n• Phone numbers and email addresses are listed in the hero section\n\n**For platform support:**\n📞 Helpline: +91 1800 123 4567\n📧 Email: support@nurtura.com\n💬 Chat: I\'m here 24/7!\n\n**To schedule a meeting with a doctor:**\nUse the **"Book a Visit"** option on any hospital\'s page.',
    },
  },
  {
    keywords: ['review', 'rating', 'feedback', 'testimonial', 'reputation', 'patient review', 'hospital rating', 'star', 'reviews', 'patient experience'],
    response: {
      text: '**Patient Reviews & Ratings:**\n\nYou can read verified patient reviews for each hospital to help make your decision:\n\n1. Go to any hospital\'s detail page\n2. Click on the **"Reviews"** tab\n3. See:\n   • Overall star rating\n   • Written reviews from other mothers\n   • Ratings for specific aspects (cleanliness, staff behavior, facilities)\n\nReviews are from verified patients who have delivered or been treated at the hospital.\n\nYour own experience matters too — after your delivery, you can leave a review to help other mothers!',
    },
  },

  // ── Symptoms General ──
  {
    keywords: ['symptom', 'pain', 'cramp', 'nausea', 'vomiting', 'dizziness', 'swelling', 'headache', 'fever', 'contraction', 'back pain', 'morning sickness', 'stomach pain', 'body ache', 'tired', 'fatigue', 'symptoms', 'discomfort', 'feeling unwell'],
    response: {
      text: '⚠️ I can provide general information, but please consult your doctor for medical advice.\n\n**Common pregnancy symptoms and what helps:**\n\n🤢 **Morning sickness (Nausea/Vomiting)** — First trimester. Eat small frequent meals, ginger, avoid triggers.\n💆‍♀️ **Back pain** — Support pillows, good posture, gentle exercise, warm compress.\n🦶 **Swelling (Edema)** — Elevate feet, stay hydrated, reduce salt. ⚠️ Sudden swelling could be preeclampsia.\n🤕 **Headaches** — Rest, hydration, cold compress. ⚠️ Severe/continuous headache with vision changes = preeclampsia.\n🔄 **Dizziness** — Stand up slowly, eat regularly, stay hydrated.\n🔥 **Heartburn** — Small meals, avoid lying down after eating, avoid spicy food.\n💪 **Fatigue** — Normal in first and third trimesters. Rest when you can.\n\n**⚠️ See a doctor immediately for:**\n• Severe or persistent pain\n• Heavy bleeding\n• High fever\n• Vision changes\n• Severe swelling (face/hands)\n• Decreased fetal movement\n• Severe headache that won\'t go away',
      suggestions: ['Emergency help', 'Find a hospital', 'Doctor consultation', 'Prenatal vitamins'],
    },
  },

  // ── Vaccination for baby ──
  {
    keywords: ['cord blood', ['cord blood', 'banking'], ['stem cell', 'preservation'], ['cord blood', 'storage'], ['umbilical cord', 'blood banking'], ['cord blood', 'cost'], ['cord blood', 'benefits']],
    response: {
      text: '**Cord Blood Banking:**\n\nCord blood contains stem cells that can be used to treat certain diseases.\n\n**What is it?**\nAfter your baby is born and the cord is cut, the blood remaining in the umbilical cord is collected. This blood is rich in hematopoietic stem cells (similar to bone marrow).\n\n**Two options:**\n\n🏦 **Public Banking (FREE):**\n• Donated to a public bank\n• Available for anyone who needs a match\n• No cost to you\n• Helps save lives\n\n🏦 **Private Banking (PAID):**\n• Stored exclusively for your family\'s use\n• Cost: ₹50,000 - ₹1,00,000 initial + annual storage fees\n• Can be used if your child or family member needs stem cell treatment\n\n**Benefits:**\n• Treats blood disorders (leukemia, thalassemia)\n• Treats immune system disorders\n• Treats metabolic disorders\n• Less rejection risk for family members\n\n**Limitations:**\n• Not all hospitals offer cord blood collection\n• Only useful for certain conditions\n• Private banking is expensive\n\n💡 Discuss cord blood banking with your doctor during pregnancy if you\'re interested.',
      suggestions: ['Newborn care', 'Hospital facilities', 'Delivery planning', 'Doctor consultation'],
    },
  },
  {
    keywords: ['birth plan', ['birth plan', 'creation'], ['birth plan', 'template'], ['birth plan', 'ideas'], ['delivery', 'preferences'], ['birth', 'wishes'], ['how to write', 'birth plan'], ['birth plan', 'checklist']],
    response: {
      text: '**Creating Your Birth Plan:**\n\nA birth plan helps you communicate your preferences to your healthcare team.\n\n**What to include in your birth plan:**\n\n📋 **Labor Preferences:**\n• Who will be with you during labor (partner, doula, family)\n• Pain management preferences (natural, epidural, gas)\n• Positions you\'d like to try during labor\n• Whether you want to move around freely or prefer continuous monitoring\n• Lights, music, or other atmosphere preferences\n\n📋 **Delivery Preferences:**\n• Preferred delivery positions\n• Who cuts the cord (partner)\n• Delayed cord clamping (recommended)\n• Skin-to-skin contact immediately after birth\n• Cord blood donation/banking wishes\n\n📋 **Newborn Care:**\n• Breastfeeding preferences\n• Rooming-in vs nursery\n• Circumcision (if applicable)\n• Vaccination preferences\n\n📋 **Emergency Situations:**\n• Preferences for C-section (if needed)\n• Who makes decisions if you can\'t\n\n**Tips:**\n• Keep it to one page\n• Discuss with your doctor beforehand\n• Bring 3-4 copies to the hospital\n• Be flexible — emergencies may require deviation from the plan\n\nMost hospitals on our platform respect birth plans and will work with you to honor your preferences.',
      suggestions: ['Pain management options', 'Hospital bag checklist', 'Normal delivery info', 'C-section info'],
    },
  },

  // ── Medications & Safety ──
  {
    keywords: ['city', 'mumbai', 'delhi', 'bangalore', 'bengaluru', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'in mumbai', 'in delhi', 'in bangalore', 'in chennai', 'in hyderabad', 'in pune'],
    response: {
      text: 'We have hospitals available across all major Indian cities! To find hospitals in your city:\n\n1. Go to **Dashboard** → **"Find a Hospital"**\n2. Use the city filter dropdown\n3. Select your city from the list\n\nYou can also use the **"Use My Location"** button to automatically find hospitals near you.\n\nCurrently available in: Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Pune, Kolkata, Ahmedabad, Jaipur, Lucknow, and more.',
      suggestions: ['Use my location', 'Find hospitals', 'Best hospitals in Mumbai', 'Hospital in my area'],
    },
  },
  {
    keywords: ['room type', 'shared', 'private', 'deluxe', 'ward', 'suite', 'room types', 'room category', 'ac room', 'non ac', 'room comparison'],
    response: {
      text: '**Room Types Available:**\n\n🛏️ **Shared Ward** — Most affordable\n• Basic bed and nursing care\n• Shared bathroom\n• Best for budget-conscious mothers\n\n🛏️ **Private Room** — Most popular choice\n• Single occupancy\n• TV, WiFi, AC\n• Attached bathroom\n• Attendant bed for partner/family\n• Meals included\n\n🛏️ **Deluxe Suite** — Premium experience\n• All Private Room amenities\n• Larger space with separate living area\n• Premium furnishings\n• Smart TV, minibar\n• Butler service (at select hospitals)\n\n**Prices vary by hospital.** Check the "Rooms & Prices" tab on each hospital\'s page for exact rates and availability.',
      suggestions: ['Room prices', 'Compare hospitals', 'Book a bed', 'Hospital facilities'],
    },
  },
  {
    keywords: ['map', 'direction', 'how to reach', 'location', 'distance', 'far', 'route', 'reach hospital', 'hospital location', 'google map', 'navigate'],
    response: {
      text: '**Finding Your Way to the Hospital:**\n\nEach hospital\'s detail page has a **map showing the hospital location.**\n\n**To access the map:**\n1. Go to any hospital\'s detail page\n2. Scroll down to the **"Location Map"** section in the Overview tab\n3. You\'ll see the hospital pinned on the map\n\n**Distance from your location:**\nIf you\'ve shared your location (via "Use My Location"), the app will show the distance from your home to each hospital. This helps you choose the closest hospital, especially in emergencies.\n\n**Navigation tips:**\n• Know at least two routes to the hospital (in case of traffic)\n• Keep the hospital\'s phone number handy\n• If in active labor, call the hospital before leaving so they can prepare',
      suggestions: ['Find hospitals near me', 'Emergency planning', 'Hospital contact info', 'Use my location'],
    },
  },
  {
    keywords: ['helpline', 'support', 'customer', 'help center', 'query', 'customer support', 'help', 'support team', 'contact support', ['help', 'me'], 'troubleshoot', 'issue', 'problem'],
    response: {
      text: '**Need Additional Help?**\n\n📞 **Helpline:** +91 1800 123 4567 (Mon-Sat, 9AM-8PM)\n📧 **Email:** support@nurtura.com\n💬 **Chat:** I\'m always here to help!\n\n**You can also:**\n• Check your Dashboard for booking-related issues\n• Contact the hospital directly from their detail page\n• Visit the Help Center on our website for FAQs and guides\n\nIf you\'re experiencing a technical issue, please email us with your account details and we\'ll resolve it ASAP.',
    },
  },
  {
    keywords: ['baby registry', ['baby', 'registry'], ['baby', 'shopping list'], ['what to buy', 'new baby'], ['newborn', 'essentials shopping'], ['baby', 'must haves'], ['baby', 'necessities'], ['baby', 'gear'], ['prepare for', 'baby arrival']],
    response: {
      text: '**Baby Registry / Shopping Checklist:**\n\nPreparing for your baby\'s arrival is exciting! Here\'s what you\'ll need:\n\n**Essentials for newborn:**\n\n👕 **Clothing:**\n• 6-8 onesies/vests (newborn size)\n• 4-6 sleepsuits/nighties\n• 2-3 swaddles/wraps\n• Baby hats and socks/mittens\n• 2-3 baby blankets\n\n🚼 **Diapering:**\n• Newborn diapers (1-2 packs)\n• Baby wipes\n• Diaper cream\n• Changing mat\n\n🍼 **Feeding:**\n• Breast pump (if planning to pump)\n• Bottles and nipples (2-3 small ones)\n• Bottle brush and sterilizer\n• Nursing pillow\n• Burp cloths (6-10)\n\n🛁 **Bath & Grooming:**\n• Baby bathtub\n• Mild baby soap and shampoo\n• Soft hooded towels\n• Baby lotion and oil\n• Nail clippers/scissors\n• Baby hairbrush\n• Thermometer\n\n🛌 **Sleep:**\n• Crib/bassinet with firm mattress\n• Fitted sheets (2-3)\n• Sleep sacks (no loose blankets)\n\n🚗 **Travel:**\n• Car seat (mandatory for hospital discharge)\n• Baby carrier/wrap\n• Diaper bag\n\n💡 Buy things gradually during pregnancy — you don\'t need everything at once!',
      suggestions: ['Hospital bag checklist', 'Newborn care', 'Breastfeeding tips', 'Nursery setup'],
    },
  },
  {
    keywords: ['maternity leave', ['maternity', 'leave India'], ['maternity', 'benefits'], ['maternity', 'act'], ['maternity', 'law'], ['maternity', 'rights'], ['paid leave', 'maternity'], ['maternity', 'entitlement'], ['work', 'during pregnancy'], ['working while', 'pregnant'], ['maternity', 'leave policy']],
    response: {
      text: '**Maternity Leave & Benefits in India:**\n\nUnder the **Maternity Benefit Act, 1961 (amended 2017):**\n\n**Eligibility:**\n• Worked for at least 80 days in the 12 months before delivery\n\n**Benefits:**\n✅ **26 weeks (6 months) paid maternity leave** — For first two children (12 weeks for third child)\n✅ **8 weeks before delivery** — You can start leave up to 8 weeks before your due date\n✅ **Nursing breaks** — Two breaks per day until baby is 15 months old\n✅ **Medical bonus** — If employer doesn\'t provide medical care\n✅ **Work from home** — Possible after leave, based on mutual agreement\n\n**For adoptive mothers:**\n• 12 weeks from the date of adoption (for babies under 3 months)\n\n**For commissioning mothers (surrogacy):**\n• 12 weeks from the date baby is handed over\n\n**How to apply:**\n• Notify your employer in writing\n• Submit a medical certificate confirming pregnancy and expected due date\n\n💡 Check your company\'s specific policy — some offer additional benefits beyond the legal minimum.',
      suggestions: ['Pregnancy planning', 'Financial planning', 'Work-life balance', 'Postpartum planning'],
    },
  },
  {
    keywords: ['sex', ['sex', 'pregnancy'], ['intercourse', 'pregnancy'], ['intimacy', 'pregnancy'], ['safe', 'pregnancy sex'], ['sex', 'safe during pregnancy'], ['sexual activity', 'pregnancy'], ['sex', 'third trimester'], ['sex', 'first trimester']],
    response: {
      text: '**Sex During Pregnancy — What\'s Safe:**\n\n**In most normal pregnancies, sex is safe at all stages.**\n\n**First trimester:**\n• Safe, though nausea and fatigue may reduce your desire\n• Miscarriage concerns are normal, but sex does NOT cause miscarriage\n\n**Second trimester:**\n• Often the most comfortable time for sex\n• Increased blood flow may even increase pleasure\n\n**Third trimester:**\n• Safe, though you may need to experiment with positions\n• Side-lying or woman-on-top positions are most comfortable\n\n**⚠️ When to AVOID sex (consult your doctor):**\n• If you have bleeding or spotting\n• If your water has broken\n• If you have placenta previa\n• If you have a history of preterm labor\n• If your doctor has advised pelvic rest\n• If you\'re at risk for miscarriage\n\n**Common concerns:**\n• Sex does NOT harm the baby — baby is well-protected by amniotic fluid and the mucus plug\n• Orgasm may cause mild contractions (Braxton Hicks) — these are normal and temporary\n• It\'s normal for your desire to fluctuate throughout pregnancy\n\n💡 Open communication with your partner is key. Do what feels comfortable for both of you.',
      suggestions: ['Pregnancy wellness', 'Partner support', 'Body changes', 'Third trimester tips'],
    },
  },
]

function preprocess(input: string): string[] {
  const lower = input.toLowerCase().trim()
  const tokens = lower.split(/[\s,?.!;:()'"\-]+/).filter(w => w.length > 0)
  const bigrams: string[] = []
  for (let i = 1; i < tokens.length; i++) {
    bigrams.push(tokens[i - 1] + ' ' + tokens[i])
  }
  const trigrams: string[] = []
  for (let i = 2; i < tokens.length; i++) {
    trigrams.push(tokens[i - 2] + ' ' + tokens[i - 1] + ' ' + tokens[i])
  }
  return [...tokens, ...bigrams, ...trigrams]
}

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
  'please', 'could', 'would', 'should', 'tell', 'know', 'think', 'also',
  'already', 'still', 'even', 'much', 'really', 'quite', 'maybe', 'ever',
  'yet', 'well', 'back', 'go', 'going', 'came', 'come', 'take', 'make',
  'said', 'say', 'see', 'let', 'does', 'done', 'doing', 'made', 'makes',
])

function calculateScore(input: string, words: string[], intent: Intent): number {
  let score = 0

  for (const keyword of intent.keywords) {
    if (Array.isArray(keyword)) {
      const allPresent = keyword.every(k => input.includes(k.toLowerCase()))
      if (allPresent) {
        score += keyword.length * 6
        continue
      }
    }

    if (typeof keyword === 'string') {
      const lowerKeyword = keyword.toLowerCase()

      if (input.includes(lowerKeyword)) {
        score += lowerKeyword.split(/\s+/).length * 5
        continue
      }

      const keywordTokens = lowerKeyword.split(/\s+/).filter(t => t.length > 2)
      for (const kt of keywordTokens) {
        for (const word of words) {
          if (word.length < 3) continue
          if (word === kt) {
            score += 4
          } else if (word.startsWith(kt) || kt.startsWith(word)) {
            score += 2
          } else if (kt.includes(word) && word.length >= 4 || word.includes(kt) && kt.length >= 4) {
            score += 1.5
          } else {
            const common = [...kt].filter((c: string) => word.includes(c)).length
            if (common >= Math.min(kt.length, word.length) * 0.7) {
              score += 0.8
            }
          }
        }
      }
    }
  }

  return score
}

function findBestMatch(input: string): ChatResponse {
  const lowerInput = input.toLowerCase().trim()
  if (!lowerInput) {
    return {
      text: 'Please type a message. I\'m here to help with anything about pregnancy, hospitals, booking, or emergencies!',
    }
  }

  const words = lowerInput.split(/\s+/).filter(w => w.length > 1 && !stopWords.has(w))
  const allNGrams = preprocess(lowerInput)

  let bestMatch: Intent | null = null
  let maxScore = 0

  for (const intent of intents) {
    const score = calculateScore(lowerInput, words, intent)
    if (score > maxScore) {
      maxScore = score
      bestMatch = intent
    }
  }

  if (bestMatch && maxScore >= 2) {
    return bestMatch.response
  }

  return {
    text: 'I\'m here to help with all your pregnancy and maternity questions! Could you please tell me a bit more about what you\'d like to know? You can ask me about:\n\n👶 **Pregnancy concerns** — Symptoms, diet, exercise, medications\n🚨 **Emergencies** — Water breaking, bleeding, injuries, falls\n🏥 **Hospitals** — Finding, comparing, booking beds\n🛏️ **Booking** — Room types, prices, insurance\n👶 **Labor & Delivery** — Signs, stages, pain management, C-section\n👼 **Newborn care** — Breastfeeding, baby care, vaccines\n💆‍♀️ **Wellness** — Mental health, sleep, exercise, nutrition',
    suggestions: ['Pregnancy symptoms', 'Water broke', 'Find hospitals', 'How to book a bed'],
  }
}

export function getChatResponse(input: string): ChatResponse {
  return findBestMatch(input)
}
