// Travel hub taxonomy (grill round 20, blog16/taxonomy.md): 8 categories, each with its subcategories.
// Category and subcategory slugs are URL segments: /blog/travel/<category>/<subcategory>/.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

const sub = (slug: string, title: string): Subcategory => ({ slug, title });

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'cars',
    title: 'Cars',
    description: 'Buying, financing, registering, owning and selling a car in India, including EVs.',
    subcategories: [
      sub('new-car-buying', 'New car buying'),
      sub('used-cars', 'Used cars'),
      sub('electric-cars-and-charging', 'Electric cars and charging'),
      sub('safety-and-ratings', 'Safety and ratings'),
      sub('car-finance', 'Car finance'),
      sub('ownership-and-maintenance', 'Ownership and maintenance'),
      sub('selling-and-scrapping', 'Selling and scrapping'),
      sub('rules-and-registration', 'Rules and registration'),
    ],
  },
  {
    slug: 'two-wheelers',
    title: 'Bikes and scooters',
    description:
      'Motorcycles and scooters: buying, electric scooters, riding gear, running costs and touring.',
    subcategories: [
      sub('buying-a-bike', 'Buying a bike'),
      sub('electric-scooters', 'Electric scooters'),
      sub('helmets-and-riding-gear', 'Helmets and riding gear'),
      sub('maintenance-and-running-costs', 'Maintenance and running costs'),
      sub('used-bikes', 'Used bikes'),
      sub('motorcycle-touring', 'Motorcycle touring'),
    ],
  },
  {
    slug: 'driving',
    title: 'Driving and roads',
    description:
      'FASTag and tolls, traffic rules, road safety, cabs, fuel costs, road trips and driving abroad.',
    subcategories: [
      sub('fastag-and-tolls', 'FASTag and tolls'),
      sub('traffic-rules-and-challans', 'Traffic rules and challans'),
      sub('road-safety-and-accidents', 'Road safety and accidents'),
      sub('cabs-autos-and-bike-taxis', 'Cabs, autos and bike taxis'),
      sub('fuel-and-running-costs', 'Fuel and running costs'),
      sub('road-trips', 'Road trips'),
      sub('driving-abroad', 'Driving abroad'),
    ],
  },
  {
    slug: 'india-travel',
    title: 'Travel in India',
    description:
      'Trains and IRCTC, domestic flights, hotels, permits, destinations, pilgrimages and adventure.',
    subcategories: [
      sub('trains-and-irctc', 'Trains and IRCTC'),
      sub('domestic-flights-and-airports', 'Domestic flights and airports'),
      sub('hotels-and-homestays', 'Hotels and homestays'),
      sub('permits-and-protected-areas', 'Permits and protected areas'),
      sub('destinations-and-seasons', 'Destinations and seasons'),
      sub('pilgrimage-travel', 'Pilgrimage travel'),
      sub('adventure-and-trekking', 'Adventure and trekking'),
    ],
  },
  {
    slug: 'international',
    title: 'International travel',
    description:
      'Visas, flights and baggage, money abroad, phones, customs and destination guides for Indians.',
    subcategories: [
      sub('visas-and-entry', 'Visas and entry'),
      sub('flights-baggage-and-claims', 'Flights, baggage and claims'),
      sub('travel-money-abroad', 'Travel money abroad'),
      sub('phones-and-connectivity', 'Phones and connectivity'),
      sub('customs-and-duty-free', 'Customs and duty free'),
      sub('destination-guides-for-indians', 'Destination guides for Indians'),
      sub('visiting-india', 'Visiting India'),
    ],
  },
  {
    slug: 'trip-planning',
    title: 'Trip planning',
    description:
      'Budgets and itineraries, solo and family travel, accessible travel, slow travel and packing.',
    subcategories: [
      sub('budget-and-itineraries', 'Budget and itineraries'),
      sub('solo-and-women-travel', 'Solo and women travel'),
      sub('family-and-kids', 'Family and kids'),
      sub('accessible-travel', 'Accessible travel'),
      sub('wellness-and-slow-travel', 'Wellness and slow travel'),
      sub('packing-and-travel-health', 'Packing and travel health'),
    ],
  },
  {
    slug: 'travel-rewards',
    title: 'Points and miles',
    description: 'Travel credit cards, airline miles, hotel points, airport lounges, fuel cards and deals.',
    subcategories: [
      sub('travel-credit-cards', 'Travel credit cards'),
      sub('airline-miles', 'Airline miles'),
      sub('hotel-points', 'Hotel points'),
      sub('airport-lounges', 'Airport lounges'),
      sub('fuel-cards', 'Fuel cards'),
      sub('deals-and-sales', 'Deals and sales'),
    ],
  },
  {
    slug: 'things-to-do',
    title: 'Things to do',
    description: 'Concerts, sports events, tickets and refunds, meetups, hosting events and city weekends.',
    subcategories: [
      sub('concerts-and-festivals', 'Concerts and festivals'),
      sub('sports-events', 'Sports events'),
      sub('tickets-and-refunds', 'Tickets and refunds'),
      sub('conferences-and-meetups', 'Conferences and meetups'),
      sub('hosting-events', 'Hosting events'),
      sub('city-weekends-and-free-things', 'City weekends and free things'),
      sub('experiences-and-volunteering', 'Experiences and volunteering'),
    ],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug);
}
