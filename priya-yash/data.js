/*
  ============================================================
  INVITATION DETAILS - edit only this file.
  Keep the quotes "..." and commas exactly as they are.
  Wording is copied from the family's card.
  ============================================================
*/
window.INVITE = {
  defaultGuest: "",                          // no name line; open the link with ?to=Patel Family to show one
  music: "music-v2.mp3",                         // file in assets/audio, or "" for no music
  mainMoment: "2027-01-10T19:15:00+05:30",    // countdown points here (Hast Melap)
  invitees: ["Mrs. Leena Jayeshkumar Patel", "Mr. Jayeshkumar Jayantilal Patel"],

  blessing: {
    shlok: ["|| Shree Ganeshay Namah ||", "|| Shree Umiya Namah ||"],
    top: ["With the divine blessings of", "Shree Umiya Mataji"],
    hosts: "Mrs. Leenaben & Mr. Jayeshkumar Jayantilal Patel",
    ask: ["cordially invite you to the", "wedding ceremony of loving daughter"],
    son: "(S/o. Mrs. Shobhanaben & Mr. Bhupendrakumar Patel)",
    joy: ["With joy in our hearts, we invite you,", "to witness a bond so sacred and true."],
    grace: ["Kindly grace the occasion with", "your esteemed presence,", "and bless the couple with", "your heartfelt blessings"]
  },

  // id picks the animated scene. start/end are used for "Add to calendar" (end times are estimates).
  events: [
    { id: "kankotri", title: "kankotri", name: "Kankotri Lekhan", sub: "",
      verse: ["An auspicious beginning,", "a celebration of love, coloured with", "traditions and the joy of togetherness."],
      weekday: "Friday", day: "8", rows: [["Kankotri Vadhamna", "9.30 AM"], ["Followed by Lunch", ""]],
      venue: "C 502, Luxuria 1", address: ["Super city Bhadaj,", "Science city,", "Ahmedabad"], contact: "9825315804", map: "https://www.google.com/maps/place/LUXURIA/@23.0964868,72.4707485,17z/data=!3m1!4b1!4m6!3m5!1s0x395e9d97c9d8a23f:0xeaaa11ad5c8269fb!8m2!3d23.0964868!4d72.4707485!16s%2Fg%2F11j6t87cnq",
      hint: "Tap to shower rice and petals", door: "Shower the rice to open this card", start: "20270108T093000", end: "20270108T133000" },
    { id: "mehendi", title: "mehendi", name: "Mehendi - E - Mhendi", sub: "Mehendi",
      verse: ["As the colours of mehendi weave", "stories of love and happiness,", "join us for a vibrant celebration", "filled with soulful melodies, laughter,", "traditions and togetherness"],
      weekday: "Friday", day: "8", rows: [["Mehendi", "5.30 PM"], ["Dinner", "7.00 PM"], ["Mahefil - E - Mehendi", "8.30 PM onwards"]],
      venue: "G. Sons Party Lawn", address: ["Supercity Road,", "Ahmedabad"], map: "https://maps.app.goo.gl/D1qWdnz2LuE8UdYMA",
      hint: "Hold to draw the mehendi", door: "Finish the mehendi to open this card", start: "20270108T173000", end: "20270108T230000" },
    { id: "grahshanti", title: "grahshanti", name: "Kusum Kunj Grahshanti", sub: "Manglik Prasang and Mameru",
      verse: ["Sacred rituals. Timeless traditions.", "Auspicious beginnings.", "With prayers in our hearts and", "blessings all around"],
      weekday: "Saturday", day: "9", rows: [["Grahshanti", "9.00 AM"], ["Mameru", "11.00 AM", ["Baldevbhai Prabhudas Laldas Patel Parivar", "(Chanasma)", "Manishbhai Baldevbhai Patel", "Amitbhai Baldevbhai Patel"]], ["Lunch", "12.30 PM"]],
      venue: "G. Sons Party Lawn", address: ["Supercity Road,", "Ahmedabad"], map: "https://maps.app.goo.gl/D1qWdnz2LuE8UdYMA",
      hint: "Tap to offer ahuti", door: "Offer the ahuti to open this card", start: "20270109T090000", end: "20270109T140000" },
    { id: "sangeet", title: "sangeet", name: "Shaam Shandaar", sub: "Sangeet",
      verse: ["Dance, music and joy await", "Let’s celebrate love at our sangeet night!"],
      weekday: "Saturday", day: "9", rows: [["Dinner", "6.30 PM"], ["Sangeet", "8.00 PM onwards"]],
      venue: "Anmol Farm and Party Plot", address: ["B/s. Indian Petrol Pump,", "Nr. Vaishnodevi Toll Plaza,", "S. P. Ring Road, Ahmedabad"], map: "https://maps.app.goo.gl/JBrNFhRoQrzSpMLLA",
      hint: "Tap to light up the party", door: "Light up the dance floor to open this card", start: "20270109T183000", end: "20270109T233000" },
    { id: "haldi", title: "haldi", name: "Haldi Rasam", sub: "Haldi",
      verse: ["Turmeric, marigolds and laughter,", "a golden morning before the big day,", "as loved ones bless the bride", "with haldi and happiness"],
      weekday: "Sunday", day: "10", rows: [["Haldi", "10.00 AM"], ["Followed by Lunch", ""]],
      venue: "C 502, Luxuria 1", address: ["Super city Bhadaj,", "Science city,", "Ahmedabad"], contact: "9825315804", map: "https://www.google.com/maps/place/LUXURIA/@23.0964868,72.4707485,17z/data=!3m1!4b1!4m6!3m5!1s0x395e9d97c9d8a23f:0xeaaa11ad5c8269fb!8m2!3d23.0964868!4d72.4707485!16s%2Fg%2F11j6t87cnq",
      hint: "Tap to press the haldi hands", door: "Press the haldi hands to open this card", start: "20270110T100000", end: "20270110T140000" },
    { id: "wedding", title: "sangeet", name: "Shaam Shandaar", sub: "Wedding",
      verse: ["Two souls. One sacred promise.", "A lifetime of love, laughter, and togetherness.", "", "As Priya & Yash begin their journey of forever,", "we invite you to witness their union", "and bless them with a lifetime of happiness"],
      weekday: "Sunday", day: "10", rows: [["Jaan Aagaman", "5.00 PM"], ["Varmala", "6.00 PM"], ["Hast Melap", "7.15 PM"], ["Followed by Dinner", ""]],
      venue: "Praveg Adalaj Theme Park", address: ["B/h. Maharaja Hotel, Nr. Sabarmati CNG Pump,", "Adalaj, Ahmedabad"], map: "https://maps.app.goo.gl/V3H18fkyduPyNGfC8",
      hint: "Tap to bring the swans together", door: "Bring the swans together to open this card", start: "20270110T170000", end: "20270110T220000" }
  ],

  // "Sharing the joy". [left, right] = two columns, a plain name = centred. Each { } is one group on the card.
  family: [
    { rows: ["Late Lalitaben Jayantilal Patel", "Late Vijaybhai Jayantilal Patel"] },
    { rows: ["Late Atmaram Motidas Patel", "Late Manilal Motidas Patel", "Late Keshavlal Motidas Patel"] },
    { rows: [["Shri Jayantibhai K. Patel", "Late Lalitaben J. Patel"], ["Shri Bharatbhai K. Patel", "Late Shardaben B. Patel"], ["Shri Nirubhai K. Patel", "Smt. Champaben N. Patel"], ["Shri Dilipbhai K. Patel", "Smt. Kamraben D. Patel"]] },
    { rows: ["Nemi Jayeshkumar Jayantibhai Patel", "", "Pavankumar Rohitbhai Patel (Umta)", "Rachana Pavankumar Patel", "Krishiv Pavankumar Patel", "Ranish Pavankumar Patel"] },
    { big: true, rows: ["Shri Motidas Joitadas Family, Ladol"] },
    { rows: ["Firm:", "Agri Business Center, Ladol", "Agro Hardware, Ladol"] }
  ]
};
