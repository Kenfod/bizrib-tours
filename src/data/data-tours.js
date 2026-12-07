import { supabaseUrl } from "../services/supabase";

const imageUrl = `${supabaseUrl}/storage/v1/object/public/tour-images/`;

export const tours = [
  {
    name: "001",
    maxCapacity: 2,
    regularPrice: 250,
    discount: 0,
    image: imageUrl + "tour-001.png",
    description:
      "The Maasai Mara Classic Safari package includes full-board lodging, transport in a pop-up roof safari vehicle, park fees, and daily game drives across Kenya’s premier reserve. Expect high-density big cat sightings, the Big Five, and—between July and October—the Great Wildebeest Migration river crossings.",
  },
  {
    name: "002",
    maxCapacity: 2,
    regularPrice: 350,
    discount: 25,
    image: imageUrl + "tour-002.png",
    description:
      "Departing primarily from Nairobi or via the SGR train, packages cover lodge or tented camp stays, meals, and game drives across dried lake beds and swamps. You can expect close-up views of large, free-ranging elephant herds framed against the snow-capped backdrop of Mount Kilimanjaro.",
  },
  {
    name: "003",
    maxCapacity: 4,
    regularPrice: 300,
    discount: 0,
    image: imageUrl + "tour-003.png",
    description:
      "This trip combines two Great Rift Valley lakes, offering accommodation, guided game drives at Lake Nakuru, and a boat safari on Lake Naivasha. Expect to see endangered black and white rhinos, Rothschild's giraffes, tree-climbing lions, hippos, and prolific birdlife (including flamingos and pelicans).",
  },
  {
    name: "004",
    maxCapacity: 4,
    regularPrice: 500,
    discount: 50,
    image: imageUrl + "tour-004.png",
    description:
      "This packages feature beachfront resort stays (half-board or all-inclusive), airport/train transfers, and optional marine excursions. Expect powdery white sands, turquoise Indian Ocean waters, dhow sailing trips, and snorkeling or diving at nearby Kisite-Mpunguti Marine Park.",
  },
  {
    name: "005",
    maxCapacity: 6,
    regularPrice: 350,
    discount: 0,
    image: imageUrl + "tour-005.png",
    description:
      "Accessible from both Nairobi and the Kenyan coast (Mombasa/Diani), this tour offers full-board safari camp accommodation and game drives through Kenya’s largest protected wilderness. Expect to see Tsavo's famous red-dusted elephants, the volcanic Shetani lava flows, Mzima Springs' underwater hippo viewing tank, and rugged, uncrowded landscapes.",
  },
  {
    name: "006",
    maxCapacity: 6,
    regularPrice: 800,
    discount: 100,
    image: imageUrl + "tour-006.png",
    description:
      "Set in Kenya’s arid northern frontier, packages include full-board riverfront tented camps, park fees, and guided game drives along the Ewaso Nyiro River. Expect rare northern species not found in southern parks—Grevy's zebra, reticulated giraffe, Somali ostrich, gerenuk, and Beisa oryx—alongside rich Samburu cultural visits.",
  },
  {
    name: "007",
    maxCapacity: 8,
    regularPrice: 600,
    discount: 100,
    image: imageUrl + "tour-007.png",
    description:
      "Designed for hikers aiming for Point Lenana (4,985m), this all-inclusive trek provides mountain guides, porters, cooks, camping gear or mountain huts, meals, and park fees. Expect dramatic alpine scenery, bamboo forests, glacial tarns, and crisp sunrise views from Africa's second-highest peak.",
  },
  {
    name: "008",
    maxCapacity: 10,
    regularPrice: 1400,
    discount: 0,
    image: imageUrl + "tour-008.png",
    description:
      "Ideal for stopovers or trip starters, this package includes private transport, entry fees, and a local guide. Expect morning game drives in Nairobi National Park with skyscrapers in the background, followed by close-up encounters with orphaned elephants at the Sheldrick Wildlife Trust and feeding endangered giraffes at the Giraffe Centre.",
  },
];
