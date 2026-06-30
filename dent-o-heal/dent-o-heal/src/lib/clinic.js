// Single source of truth for clinic content.
// Edit this file to update copy, hours, contact info, services, and reviews
// across the entire site without touching component code.

export const clinic = {
  name: 'DENT-O-HEAL',
  nameHindi: 'डेंट-ओ-हील',
  tagline: 'Gentle, precise dental care in the heart of Tagore Garden.',
  doctor: 'Dr. Manvir Sidhu',
  phoneDisplay: '096500 84918',
  phoneTel: '+919650084918',
  whatsapp: '919650084918',
  rating: 5.0,
  reviewCount: 45,
  address: {
    line1: 'EA-126/1, Ground Floor, Tagore Garden',
    line2: 'Tagore Garden Extension, New Delhi, Delhi 110027',
    plusCode: 'J4X7+5F New Delhi, Delhi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DENT-O-HEAL+Tagore+Garden+New+Delhi',
    embedQuery: 'EA-126/1 Tagore Garden Extension New Delhi Delhi 110027'
  },
  badges: ['LGBTQ+ friendly', 'Senior-friendly care', 'Same-week appointments'],

  // 24-hour time strings. Edit to match the clinic's confirmed schedule —
  // these are set from the publicly listed "Closed · Opens 4:45 pm" pattern,
  // assuming a standard split morning/evening shift common to the area.
  hours: {
    mon: [['10:30', '14:00'], ['16:45', '20:30']],
    tue: [['10:30', '14:00'], ['16:45', '20:30']],
    wed: [['10:30', '14:00'], ['16:45', '20:30']],
    thu: [['10:30', '14:00'], ['16:45', '20:30']],
    fri: [['10:30', '14:00'], ['16:45', '20:30']],
    sat: [['10:30', '14:00'], ['16:45', '20:30']],
    sun: [] // closed / by appointment only
  },

  services: [
    {
      name: 'Root Canal Treatment',
      desc: 'Painless, single-to-multi-sitting RCT using rotary endodontics — a treatment patients specifically call out in their reviews.'
    },
    {
      name: 'Cosmetic & Restorative Crowns',
      desc: 'Natural-finish crowns and bridges — patients describe the result as "best quality" and built to last.'
    },
    {
      name: 'Senior & Anxious-Patient Care',
      desc: 'Extra time, clear explanations, and a calm chairside manner for elderly patients and first-time visitors.'
    },
    {
      name: 'Scaling & Polishing',
      desc: 'Routine cleaning and gum-health checks to catch problems before they need a procedure.'
    },
    {
      name: 'Extractions & Minor Oral Surgery',
      desc: 'Wisdom tooth and routine extractions performed with a focus on minimising pain and recovery time.'
    },
    {
      name: 'Dentures & Tooth Replacement',
      desc: 'Custom-fit dentures and replacement options for patients needing full or partial restoration.'
    }
  ],

  // Verbatim, attributed reviews supplied by the clinic from its Google Business profile.
  reviews: [
    {
      name: 'Hriday Singh',
      meta: '9 reviews · 2 weeks ago',
      text: 'I would like to express my sincere gratitude to Dr Manvir Sidhu and his entire team for the excellent dental treatment I received.'
    },
    {
      name: 'Kartik Mishra',
      meta: '3 reviews · 2 months ago',
      text: 'I am fully satisfied with the service and after the product (teeth) provided by the Doctor is of best quality. Thank you so much.'
    },
    {
      name: 'Bhawani Bhandari',
      meta: 'Local Guide · 4 reviews · 3 years ago',
      text: "My grandmother was suffering from acute pain in her teeth for the last week. She is unable to hear properly due to her old age, but Dr. Sidhu was very professional and patient. He made sure my dadi felt safe and understood the procedure beforehand, and she didn't feel any pain at all. Highest respect to the whole staff for being so polite and welcoming."
    }
  ]
}
