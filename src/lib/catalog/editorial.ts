// Hand-written editorial copy for the top 20 destinations. Used on the destination page
// ("Mobile data in X: what to know") and in the "Best eSIM for X" guide, on top of the
// template copy in content.ts. Keep it practical and verifiable: no prices, no network
// speed claims, nothing that changes month to month. British English.

import type { FaqItem } from "@/components/Faq";

export type Editorial = {
  /** One or two sentences that open the page, about how people travel there and why data matters. */
  lead: string;
  /** Short practical sections. */
  tips: { h: string; p: string }[];
  /** Destination-specific questions, shown before the generic FAQ. */
  faq: FaqItem[];
};

export const EDITORIAL: Record<string, Editorial> = {
  spain: {
    lead: "Spain is the UK's favourite holiday destination, from city breaks in Madrid and Barcelona to beach weeks on the Costa del Sol, the Balearics and the Canaries. Most trips lean on maps, ride-hailing apps and restaurant bookings, so reliable data pays for itself quickly.",
    tips: [
      {
        h: "Islands are covered too",
        p: "Mallorca, Menorca, Ibiza and the Canary Islands are part of Spain, so a Spain eSIM works there just as it does on the mainland. Coverage is strong in resorts and towns; expect weaker signal in the mountains of Tenerife or La Palma.",
      },
      {
        h: "Gibraltar and Andorra are different",
        p: "Gibraltar and Andorra are not part of Spain and use their own networks, so a Spain eSIM won't connect there. Use Wi-Fi on day trips, or check roaming on your UK plan.",
      },
      {
        h: "How much data for a week",
        p: "For a typical beach week with maps, WhatsApp and some social media, 5 GB is usually enough. If you work remotely or share data with family, 10 GB or more is safer.",
      },
    ],
    faq: [
      {
        q: "Does a Spain eSIM work in the Canary Islands?",
        a: "Yes. The Canary Islands are part of Spain, and Spanish networks cover them, so your Spain eSIM works in Tenerife, Gran Canaria, Lanzarote and Fuerteventura.",
      },
      {
        q: "Will it work if I cross into Portugal or France?",
        a: "A Spain eSIM is for Spain only. For a road trip that crosses borders, choose the Europe regional plan instead.",
      },
    ],
  },
  france: {
    lead: "Whether it's a weekend in Paris, a ski trip to the Alps or a drive through Provence, France rewards travellers who have data on hand for trains, tickets and directions. Most bookings, from the Louvre to the TGV, now live on your phone.",
    tips: [
      {
        h: "Paris and the Metro",
        p: "Mobile coverage in central Paris is strong, including on most Metro lines and in stations. Keep your tickets and museum passes saved offline in case you hit a dead spot underground.",
      },
      {
        h: "Ski resorts and rural France",
        p: "Big Alpine resorts have good coverage in the villages and around the main lifts, but signal can drop on higher or remote slopes. In rural areas, download offline maps before you set off.",
      },
      {
        h: "Taking the Eurostar?",
        p: "Install your eSIM at home on Wi-Fi before you travel. Switch mobile data to it as you arrive in France, and keep data roaming off on your UK line.",
      },
    ],
    faq: [
      {
        q: "Does a France eSIM work in Monaco?",
        a: "Monaco has its own network, separate from France. Your phone may pick up French signal near the border, but don't rely on it for a day there.",
      },
      {
        q: "Can I use it in Corsica?",
        a: "Yes. Corsica is part of France and is covered by French networks.",
      },
    ],
  },
  italy: {
    lead: "Italy trips tend to be busy: trains between Rome, Florence and Venice, timed tickets for the Colosseum and the Uffizi, and lots of navigating narrow streets. Data on your phone makes all of that easier.",
    tips: [
      {
        h: "Trains and timed tickets",
        p: "Trenitalia and Italo tickets, and most museum bookings, are on your phone. Save QR codes to your wallet or as screenshots so you're not stuck if signal drops in a station.",
      },
      {
        h: "Coast and mountains",
        p: "Cities and the main tourist areas have strong coverage. Expect weaker signal on parts of the Amalfi Coast, in Cinque Terre's valleys and high in the Dolomites, and download offline maps before hiking.",
      },
      {
        h: "Vatican City and San Marino",
        p: "Both are surrounded by Italy and you will normally stay connected to Italian networks while visiting.",
      },
    ],
    faq: [
      {
        q: "Does an Italy eSIM work in Sicily and Sardinia?",
        a: "Yes. Both islands are part of Italy and covered by Italian networks.",
      },
      {
        q: "How much data do I need for a week in Italy?",
        a: "Around 5 GB suits most travellers using maps, messaging and a little social media. If you upload lots of photos and videos, choose 10 GB.",
      },
    ],
  },
  portugal: {
    lead: "Lisbon and Porto city breaks, Algarve beach holidays and island trips to Madeira all work best with data for trams, taxis and restaurant tips. Portugal is compact, so one plan easily covers a multi-stop trip.",
    tips: [
      {
        h: "Madeira and the Azores",
        p: "Both island groups are part of Portugal and covered by Portuguese networks, so a Portugal eSIM works there. Signal can be weaker on mountain hikes, so download maps in advance.",
      },
      {
        h: "The Algarve",
        p: "Resort towns such as Albufeira, Lagos and Vilamoura have good coverage. Some beaches below high cliffs can have patchy signal.",
      },
      {
        h: "Crossing into Spain",
        p: "A Portugal eSIM only works in Portugal. If you're driving on into Spain, pick the Europe regional plan.",
      },
    ],
    faq: [
      {
        q: "Does a Portugal eSIM work in Madeira?",
        a: "Yes. Madeira is part of Portugal and is covered by Portuguese networks.",
      },
      {
        q: "Is Wi-Fi enough in Lisbon?",
        a: "Hotels and cafés have Wi-Fi, but you'll want data for maps, ride-hailing apps and tram times while out and about.",
      },
    ],
  },
  greece: {
    lead: "Greek holidays often mean island hopping: ferries, port transfers and last-minute room bookings. Having your own data, rather than relying on hotel Wi-Fi, makes each leg of the trip simpler.",
    tips: [
      {
        h: "Islands and ferries",
        p: "Crete, Corfu, Rhodes, Santorini, Mykonos and the other popular islands have good coverage in towns and resorts. Signal usually drops in the open sea between islands, so download ferry tickets before you board.",
      },
      {
        h: "Athens",
        p: "Coverage in Athens is strong, including around the Acropolis and the main metro stations.",
      },
      {
        h: "Beach days",
        p: "Some remote coves and smaller islands have weaker signal. Download offline maps and keep your accommodation details saved on the phone.",
      },
    ],
    faq: [
      {
        q: "Does a Greece eSIM work on all the islands?",
        a: "It works wherever Greek networks have coverage, which includes all the inhabited tourist islands. Very small or remote islands may have weaker signal.",
      },
      {
        q: "Will it work on a day trip to Turkey from Kos or Rhodes?",
        a: "No. Turkey is a separate country with its own networks. Our Europe regional plan covers both Greece and Turkey.",
      },
    ],
  },
  turkey: {
    lead: "From all-inclusive weeks in Antalya and Dalaman to city breaks in Istanbul, Turkey is one of the most popular destinations outside the EU roaming zone. That makes UK roaming expensive, and a travel eSIM a clear saving.",
    tips: [
      {
        h: "Resorts and Istanbul",
        p: "Coverage is strong in Istanbul and the main resort areas such as Antalya, Bodrum, Marmaris and Fethiye. Signal can be weaker inland and in the mountains.",
      },
      {
        h: "Why an eSIM rather than a local SIM",
        p: "Turkey requires foreign phones used with a local SIM for longer stays to be registered. A travel eSIM for data avoids queueing at a shop on arrival, and your UK SIM stays in the phone for calls and texts.",
      },
      {
        h: "All-inclusive hotel Wi-Fi",
        p: "Hotel Wi-Fi is often limited to the lobby or slow at busy times. Your own data lets you use maps, translate menus and book transfers from the pool.",
      },
    ],
    faq: [
      {
        q: "Is Turkey included in EU roaming?",
        a: "No. Turkey is not in the EU, so most UK networks charge more for roaming there than in Spain or France. That is where an eSIM saves the most.",
      },
      {
        q: "Does a Turkey eSIM work in Northern Cyprus?",
        a: "Not reliably. Plans are sold for Turkey itself, so check with us before your trip if Northern Cyprus is on your itinerary.",
      },
    ],
  },
  "united-arab-emirates": {
    lead: "Dubai and Abu Dhabi are among the most popular long-haul trips from the UK, for beach breaks, stopovers and shopping. Roaming in the UAE is expensive on UK plans, so a local-rate eSIM is one of the easiest savings you can make.",
    tips: [
      {
        h: "Calls over the internet",
        p: "Voice and video calls through some apps, such as WhatsApp calls, have historically been restricted in the UAE, while messaging works normally. Rules change, so don't rely on app calls for anything urgent; your UK SIM still takes normal calls.",
      },
      {
        h: "Coverage",
        p: "Coverage is excellent across Dubai, Abu Dhabi and the main highways, including malls and the Metro. Signal can be weaker deep in the desert on safari trips.",
      },
      {
        h: "Stopovers",
        p: "On a short stopover, a small plan covers maps, ride-hailing and messaging. Install it before you leave the UK so it's ready the moment you land.",
      },
    ],
    faq: [
      {
        q: "Does the eSIM work in both Dubai and Abu Dhabi?",
        a: "Yes. Your UAE eSIM works across all seven emirates, including Dubai, Abu Dhabi, Sharjah and Ras Al Khaimah.",
      },
      {
        q: "Can I make WhatsApp calls in Dubai?",
        a: "Messaging works, but voice and video calls through some apps have historically been restricted in the UAE. Check the current position before you travel and keep your UK number for important calls.",
      },
    ],
  },
  egypt: {
    lead: "Red Sea resorts such as Hurghada and Sharm El Sheikh, and trips to Cairo, Luxor and the Nile, are a short flight from the UK. Egypt is outside the EU roaming zone, so UK roaming can get expensive quickly.",
    tips: [
      {
        h: "Resorts and cities",
        p: "Coverage is good in Cairo, Giza, Luxor, Aswan and the Red Sea resorts. Expect weaker signal in the desert and on boat trips far from shore.",
      },
      {
        h: "Nile cruises",
        p: "Signal comes and goes along the river between towns. Download anything you need, such as tickets and maps, while you're connected.",
      },
      {
        h: "Avoid airport SIM queues",
        p: "Buying a local SIM at the airport means queueing and showing your passport. With an eSIM installed at home, you're online as soon as you land.",
      },
    ],
    faq: [
      {
        q: "Does an Egypt eSIM work in Sharm El Sheikh and Hurghada?",
        a: "Yes. Both resort areas are covered by Egyptian networks.",
      },
      {
        q: "Is it cheaper than roaming on my UK plan?",
        a: "Usually, by a long way. Egypt is outside the EU roaming zone, where UK networks charge their higher rates.",
      },
    ],
  },
  morocco: {
    lead: "Marrakech city breaks, Agadir beach holidays and trips into the Atlas Mountains or the Sahara are all popular with UK travellers. Maps are particularly useful for finding your way through the medinas.",
    tips: [
      {
        h: "Medinas",
        p: "Coverage is good in Marrakech, Fes and the other cities, though narrow alleys in the old medinas can weaken the signal. Pin your riad on an offline map before you head out.",
      },
      {
        h: "Desert and mountain trips",
        p: "Signal gets patchy in the High Atlas and in the Sahara. Tell people at home you may be offline, and download maps and bookings before you go.",
      },
      {
        h: "Outside EU roaming",
        p: "Morocco is outside the EU roaming zone, so UK roaming rates are high. An eSIM gives you local-rate data for the whole trip.",
      },
    ],
    faq: [
      {
        q: "Will the eSIM work in the Sahara?",
        a: "Coverage in the desert is limited and depends on where your camp is. Expect to be offline for parts of the trip.",
      },
      {
        q: "Does it work in Agadir and Essaouira?",
        a: "Yes. Both are covered by Moroccan networks.",
      },
    ],
  },
  thailand: {
    lead: "Bangkok, Chiang Mai, Phuket and the islands make Thailand one of the UK's favourite long-haul trips. Data helps with Grab rides, ferry times and finding street food spots.",
    tips: [
      {
        h: "Islands",
        p: "Phuket, Koh Samui, Koh Phangan, Koh Tao and Krabi have good coverage in towns and around the main beaches. Signal can drop on ferries and on smaller islands.",
      },
      {
        h: "Longer trips",
        p: "Backpacking trips often run for several weeks. Choose a longer-validity plan with more data rather than topping up with several small ones.",
      },
      {
        h: "Heading on to other countries",
        p: "If you're continuing to Vietnam, Malaysia or Singapore, the Asia regional plan covers them with one eSIM; check its country list for the rest of your route.",
      },
    ],
    faq: [
      {
        q: "Does a Thailand eSIM work on the islands?",
        a: "Yes, on all the main tourist islands. Smaller islands and boat trips can have weaker signal.",
      },
      {
        q: "Do I need a Thai SIM for Grab?",
        a: "No. Grab works with your eSIM's data, and you can keep your UK number on the account.",
      },
    ],
  },
  japan: {
    lead: "Japan is easier to get around with data than almost anywhere else: train routes, station exits, translations and restaurant queues all live on your phone. A travel eSIM is far simpler than renting a pocket Wi-Fi device.",
    tips: [
      {
        h: "Trains and stations",
        p: "Coverage is excellent in cities and on most train routes, including large stations and many underground lines. Route apps make changes between lines much easier.",
      },
      {
        h: "eSIM or pocket Wi-Fi?",
        p: "Pocket Wi-Fi needs collecting, charging and returning. An eSIM lives in your phone, is ready when you land, and there's nothing to hand back.",
      },
      {
        h: "Countryside and mountains",
        p: "Rural areas and mountain hikes, such as parts of the Kumano Kodo or the Japanese Alps, can have weaker signal. Download maps before you go.",
      },
    ],
    faq: [
      {
        q: "Do I need to register my phone to use an eSIM in Japan?",
        a: "No. A data-only travel eSIM doesn't need registration. Install it before you fly and switch it on when you land.",
      },
      {
        q: "How much data for two weeks in Japan?",
        a: "Heavy use of maps, translation and route apps adds up. For two weeks, 10 to 20 GB is a comfortable choice.",
      },
    ],
  },
  india: {
    lead: "Family visits, Golden Triangle tours and beach trips to Goa or Kerala all take UK travellers to India. Buying a local SIM can mean paperwork and waiting for activation, so many visitors now use an eSIM instead.",
    tips: [
      {
        h: "Skip the local SIM paperwork",
        p: "Local SIMs in India need identity checks and can take time to activate. A travel eSIM is bought before you fly and works when you land.",
      },
      {
        h: "Coverage",
        p: "Cities and tourist areas have good coverage. Signal can be weaker in remote areas, hill stations and on long rail journeys.",
      },
      {
        h: "UPI and payments",
        p: "Many shops use QR code payments. Visitors may not be able to use UPI without an Indian bank account, so carry cash or a travel card as well as your phone.",
      },
    ],
    faq: [
      {
        q: "Will the eSIM work in Goa and Kerala?",
        a: "Yes. Both are covered by Indian networks, with the strongest signal in towns and resort areas.",
      },
      {
        q: "Can I receive OTP texts on my UK number?",
        a: "Yes. Your UK SIM stays active for calls and texts, so one-time passcodes from your UK bank still arrive. UK roaming charges may apply to calls and texts on that line.",
      },
    ],
  },
  "united-states": {
    lead: "Orlando theme parks, New York city breaks and West Coast road trips are UK favourites. US roaming on UK plans can be expensive, and theme park and ride-hailing apps make data close to essential.",
    tips: [
      {
        h: "Theme parks",
        p: "Disney World and Universal rely heavily on their apps for queue times, bookings and park tickets. Plan for more data on park days.",
      },
      {
        h: "Road trips and national parks",
        p: "Coverage on highways and in towns is good, but many national parks, including large parts of Yellowstone and Yosemite, have little or no signal. Download offline maps before you drive in.",
      },
      {
        h: "Hawaii and Alaska",
        p: "Both states are part of the US and covered by US networks, though remote areas have gaps.",
      },
    ],
    faq: [
      {
        q: "Does a US eSIM work in all 50 states?",
        a: "Yes, it works wherever the partner network has coverage across the US. Coverage is weaker in remote rural areas and national parks.",
      },
      {
        q: "Will it work in Canada or Mexico?",
        a: "No. A US eSIM is for the United States only. Buy a separate plan for Canada or Mexico.",
      },
    ],
  },
  australia: {
    lead: "Australia trips are often long: visiting family, backpacking or a road trip up the east coast. Distances are huge, so plan your data around where you'll actually be.",
    tips: [
      {
        h: "Cities and the east coast",
        p: "Sydney, Melbourne, Brisbane, the Gold Coast and the main east coast towns have strong coverage.",
      },
      {
        h: "The Outback",
        p: "Large parts of the interior have no mobile coverage at all. On remote drives, download offline maps, carry water and tell someone your route.",
      },
      {
        h: "Longer stays",
        p: "For trips of a month or more, choose a larger plan with longer validity rather than several short ones.",
      },
    ],
    faq: [
      {
        q: "Will the eSIM work in the Outback?",
        a: "Only near towns and main highways. Much of central and northern Australia has no mobile signal on any network.",
      },
      {
        q: "Does it work in Tasmania?",
        a: "Yes, in towns and along main roads. Wilderness areas have limited coverage.",
      },
    ],
  },
  croatia: {
    lead: "Croatia's coast, from Split and Hvar to Dubrovnik, is a summer favourite for sailing trips and island hopping. Ferries, car hire and restaurant bookings all go more smoothly with data.",
    tips: [
      {
        h: "Driving to Dubrovnik",
        p: "The coast road between Split and Dubrovnik briefly passes through Bosnia and Herzegovina at Neum. A Croatia eSIM won't work there, so don't rely on navigation for those few kilometres. The Pelješac Bridge now lets you bypass Neum entirely.",
      },
      {
        h: "Islands and sailing",
        p: "Hvar, Brač, Korčula and the other main islands have good coverage in towns and harbours. Signal can drop in remote bays and out at sea.",
      },
      {
        h: "Day trips to Montenegro or Bosnia",
        p: "Kotor in Montenegro and Mostar in Bosnia are popular day trips from Dubrovnik, and a Croatia eSIM won't work in either. Our Europe regional plan covers Croatia and Montenegro; for Bosnia, plan to use Wi-Fi.",
      },
    ],
    faq: [
      {
        q: "Does a Croatia eSIM work in Neum?",
        a: "No. Neum is in Bosnia and Herzegovina, so your Croatia eSIM won't connect there.",
      },
      {
        q: "Will it work on the islands?",
        a: "Yes. The inhabited islands are covered by Croatian networks.",
      },
    ],
  },
  cyprus: {
    lead: "Cyprus is a year-round sunshine favourite, from Paphos and Limassol to Ayia Napa. Many visitors hire a car, so data for maps and parking apps is useful.",
    tips: [
      {
        h: "North and south",
        p: "Northern Cyprus uses different networks from the Republic of Cyprus. A Cyprus eSIM covers the Republic; if you cross the Green Line, expect your eSIM not to connect in the north.",
      },
      {
        h: "Troodos Mountains",
        p: "Coverage is good on the coast and in towns, but can be patchy in the Troodos Mountains. Download maps before driving up.",
      },
      {
        h: "Coverage on the coast",
        p: "Paphos, Limassol, Larnaca, Protaras and Ayia Napa all have strong coverage.",
      },
    ],
    faq: [
      {
        q: "Does a Cyprus eSIM work in Northern Cyprus?",
        a: "No, it's not designed to. Northern Cyprus uses separate networks, so plan to be offline there or use Wi-Fi.",
      },
      {
        q: "Is Cyprus in the EU roaming zone?",
        a: "The Republic of Cyprus is in the EU, so UK networks usually charge their daily European roaming fee there. An eSIM is often cheaper for longer stays.",
      },
    ],
  },
  malta: {
    lead: "Malta is small, sunny and English-speaking, ideal for a short break of history, diving and boat trips. Getting around by bus, ferry and ride-hailing app is easier with data.",
    tips: [
      {
        h: "Gozo and Comino",
        p: "Gozo is well covered by Maltese networks. Comino is tiny and coverage around the Blue Lagoon can vary.",
      },
      {
        h: "Short breaks",
        p: "Most Malta trips are a few days to a week, so a small plan is usually plenty for maps, buses and messaging.",
      },
      {
        h: "Boat trips",
        p: "Signal can drop on boat trips along the coast and around the caves. Save tickets and meeting points before you set out.",
      },
    ],
    faq: [
      {
        q: "Does a Malta eSIM work on Gozo?",
        a: "Yes. Gozo is part of Malta and covered by Maltese networks.",
      },
      {
        q: "How much data do I need for a long weekend?",
        a: "Around 1 to 3 GB covers maps, messaging and some social media for three or four days.",
      },
    ],
  },
  maldives: {
    lead: "Most Maldives holidays are spent at a single island resort, often reached by speedboat or seaplane. Resort Wi-Fi varies, so many guests like having their own data as a backup.",
    tips: [
      {
        h: "Resort islands",
        p: "Most resort and inhabited islands have mobile coverage, but signal strength depends on how far your island is from the nearest mast. Over-water villas can have weaker indoor signal.",
      },
      {
        h: "Transfers",
        p: "Expect patchy signal on seaplane and speedboat transfers. Keep your transfer details saved on your phone.",
      },
      {
        h: "Sharing with your partner",
        p: "All our plans allow hotspot, so one plan can cover two phones if you share. Choose a bit more data if you do.",
      },
    ],
    faq: [
      {
        q: "Will an eSIM work at my resort in the Maldives?",
        a: "Most resort islands have coverage, but it varies by location. If your resort is very remote, its Wi-Fi may be the main connection.",
      },
      {
        q: "Is roaming expensive in the Maldives?",
        a: "Yes. The Maldives is outside the EU roaming zone, and UK networks usually charge high rates there.",
      },
    ],
  },
  indonesia: {
    lead: "Most UK visitors to Indonesia head for Bali, often adding the Gili Islands, Lombok or Komodo. Data is handy for scooter navigation, Grab and Gojek rides, and boat transfers.",
    tips: [
      {
        h: "Bali",
        p: "Coverage is strong in the south of Bali (Seminyak, Canggu, Uluwatu) and in Ubud. Signal can be weaker in the far north and up volcano treks such as Mount Batur.",
      },
      {
        h: "Gili Islands and Lombok",
        p: "The Gili Islands and the main areas of Lombok have coverage, but fast boats crossing from Bali can lose signal mid-route.",
      },
      {
        h: "Ride-hailing apps",
        p: "Grab and Gojek work with your eSIM's data. Some areas restrict app pick-ups, so follow local signs.",
      },
    ],
    faq: [
      {
        q: "Does an Indonesia eSIM work in Bali?",
        a: "Yes. Bali is part of Indonesia and covered by Indonesian networks.",
      },
      {
        q: "Will it work on Komodo boat trips?",
        a: "Expect long stretches with no signal around Komodo National Park. Plan to be offline on the boat.",
      },
    ],
  },
  mexico: {
    lead: "Cancún, Tulum and the Riviera Maya are the main draws for UK travellers to Mexico, with many adding Mexico City or the Yucatán's ruins and cenotes.",
    tips: [
      {
        h: "Riviera Maya",
        p: "Coverage is good in Cancún, Playa del Carmen and Tulum town. Signal can drop inside cenotes, at remote ruins and in nature reserves such as Sian Ka'an.",
      },
      {
        h: "Hotel zone Wi-Fi",
        p: "All-inclusive Wi-Fi can be slow or limited to certain areas. Your own data keeps maps and messaging working on day trips.",
      },
      {
        h: "Driving the Yucatán",
        p: "Main highways are well covered, but rural roads between ruins can have gaps. Download offline maps before you set off.",
      },
    ],
    faq: [
      {
        q: "Does a Mexico eSIM work in Cancún and Tulum?",
        a: "Yes. Both are covered by Mexican networks.",
      },
      {
        q: "Can I use it in the US as well?",
        a: "No. A Mexico eSIM is for Mexico only. Buy a separate US plan if you're travelling on.",
      },
    ],
  },
};

export const editorialFor = (slug: string): Editorial | undefined => EDITORIAL[slug];
