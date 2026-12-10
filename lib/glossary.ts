// Build-time glossary. The first use of a term in each post gets a popover (lib/remark.ts remarkGlossary),
// and /glossary/ lists every term. Patterns are exact, case-sensitive spellings.
import type { GlossaryTerm } from './remark.ts';

const t = (id: string, term: string, patterns: readonly string[], definition: string): GlossaryTerm => ({
  id,
  term,
  patterns,
  definition,
});

export const GLOSSARY: readonly GlossaryTerm[] = [
  t(
    'fastag',
    'FASTag',
    ['FASTag'],
    'An RFID sticker on the windscreen, linked to a prepaid wallet or bank account. Toll plazas read it and deduct the fee without stopping the car.',
  ),
  t(
    'nhai',
    'NHAI',
    ['NHAI'],
    'National Highways Authority of India. It builds and runs most National Highways and their fee plazas.',
  ),
  t(
    'morth',
    'MoRTH',
    ['MoRTH'],
    'Ministry of Road Transport and Highways. It writes the central motor vehicle rules and highway policy.',
  ),
  t(
    'irctc',
    'IRCTC',
    ['IRCTC'],
    'Indian Railway Catering and Tourism Corporation. It runs the official website and app for booking reserved train tickets.',
  ),
  t(
    'tatkal',
    'Tatkal',
    ['Tatkal'],
    'A quota of train seats that opens one day before the journey, at a higher fare and with limited refunds.',
  ),
  t('pnr', 'PNR', ['PNR'], 'Passenger Name Record: the 10-digit number that identifies a train booking.'),
  t(
    'rac',
    'RAC',
    ['RAC'],
    'Reservation Against Cancellation. You can board and share a berth, and you get a full berth if someone cancels.',
  ),
  t(
    'tdr',
    'TDR',
    ['TDR'],
    'Ticket Deposit Receipt: the online refund claim for a confirmed train ticket in cases such as a very late train.',
  ),
  t('uts', 'UTS', ['UTS'], 'The Indian Railways app for unreserved, platform and season tickets.'),
  t(
    'rto',
    'RTO',
    ['RTO'],
    'Regional Transport Office: the state office that registers vehicles and issues driving licences.',
  ),
  t(
    'rc',
    'RC',
    ['RC'],
    'Registration Certificate: the document that proves a vehicle is registered and names its owner.',
  ),
  t(
    'noc',
    'NOC',
    ['NOC'],
    'No Objection Certificate, for example from a lender after a loan is closed, or from the RTO before moving a vehicle to another state.',
  ),
  t(
    'hypothecation',
    'Hypothecation',
    ['hypothecation'],
    'The lender’s claim on a vehicle bought with a loan. It is recorded on the RC until the loan is closed and removed.',
  ),
  t(
    'bharat-ncap',
    'Bharat NCAP',
    ['Bharat NCAP'],
    'India’s crash-test and star-rating programme for passenger cars, run under MoRTH. Carmakers join it voluntarily.',
  ),
  t(
    'adas',
    'ADAS',
    ['ADAS'],
    'Advanced Driver Assistance Systems, such as automatic emergency braking and lane-keeping assist. They help the driver but do not drive the car.',
  ),
  t(
    'esc',
    'ESC',
    ['ESC'],
    'Electronic Stability Control. It brakes single wheels to stop the car from skidding in a sharp turn.',
  ),
  t(
    'hsrp',
    'HSRP',
    ['HSRP'],
    'High Security Registration Plate: a tamper-proof number plate with a hologram and a laser-etched code.',
  ),
  t(
    'bh-series',
    'BH series',
    ['BH series', 'BH-series'],
    'The “Bharat” registration series for eligible people who move between states. Road tax is paid in blocks of two years.',
  ),
  t(
    'idv',
    'IDV',
    ['IDV'],
    'Insured Declared Value: the most an insurer pays if the vehicle is stolen or written off. It is close to the current market value.',
  ),
  t('ncb', 'NCB', ['NCB'], 'No Claim Bonus: a discount on the own-damage premium for each claim-free year.'),
  t('e20', 'E20', ['E20'], 'Petrol blended with 20% ethanol.'),
  t(
    'rvsf',
    'RVSF',
    ['RVSF'],
    'Registered Vehicle Scrapping Facility: an authorised scrapyard that issues a Certificate of Deposit for your old vehicle.',
  ),
  t(
    'dgca',
    'DGCA',
    ['DGCA'],
    'Directorate General of Civil Aviation: India’s aviation regulator. It sets the rules for passenger rights.',
  ),
  t(
    'digiyatra',
    'DigiYatra',
    ['DigiYatra'],
    'Optional face-recognition entry at Indian airports, linked to your boarding pass.',
  ),
  t(
    'schengen',
    'Schengen area',
    ['Schengen'],
    'European countries that share one short-stay visa and have no routine border checks between them.',
  ),
  t(
    'idp',
    'IDP',
    ['IDP'],
    'International Driving Permit: a translation of your licence, issued by the RTO. Carry it with your Indian licence.',
  ),
  t(
    'lrs',
    'LRS',
    ['LRS'],
    'Liberalised Remittance Scheme: the RBI rule that caps how much a resident can send abroad each financial year.',
  ),
  t(
    'tcs',
    'TCS',
    ['TCS'],
    'Tax Collected at Source: tax a seller collects on some payments, such as overseas tour packages. You can claim it against your income tax.',
  ),
  t(
    'forex-markup',
    'Forex markup',
    ['forex markup'],
    'The fee a card adds to spending in a foreign currency, usually a percentage of the amount.',
  ),
  t(
    'priority-pass',
    'Priority Pass',
    ['Priority Pass'],
    'A paid membership that gives access to airport lounges around the world. Some credit cards include it.',
  ),
  t(
    'ilp',
    'ILP',
    ['ILP'],
    'Inner Line Permit: a permit Indian citizens need to enter some North-Eastern states, such as Arunachal Pradesh.',
  ),
];

export const GLOSSARY_BY_ID: ReadonlyMap<string, GlossaryTerm> = new Map(
  GLOSSARY.map((term) => [term.id, term]),
);
