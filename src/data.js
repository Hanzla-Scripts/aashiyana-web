import h1 from './assets/home1.jpg'; import h2 from './assets/home2.jpg'; import h3 from './assets/home3.jpg';
import h4 from './assets/home4.jpg'; import h5 from './assets/home5.jpg'; import h6 from './assets/home6.jpg';
export const homes = [
  { id: 1, title: 'Modern 3 Bed Apartment', area: 'DHA Phase 6', city: 'Lahore', price: 85000, beds: 3, baths: 2, size: '10 Marla', type: 'Apartment', features: ['Parking', 'Backup power'], img: h1, owner: 'Ahmed Raza' },
  { id: 2, title: 'Spacious 5 Marla House', area: 'Bahria Town', city: 'Lahore', price: 65000, beds: 3, baths: 2, size: '5 Marla', type: 'House', features: ['Parking'], img: h2, owner: 'Imran Shah' },
  { id: 3, title: 'Luxury Penthouse with View', area: 'F-7 Markaz', city: 'Islamabad', price: 240000, beds: 4, baths: 4, size: '2,400 Sq. Ft.', type: 'Apartment', features: ['Furnished', 'Parking', 'Backup power'], img: h3, owner: 'Nadia Farooq' },
  { id: 4, title: 'Cozy 2 Bed Flat', area: 'Gulberg III', city: 'Lahore', price: 55000, beds: 2, baths: 2, size: '1,100 Sq. Ft.', type: 'Apartment', features: ['Furnished'], img: h4, owner: 'Bilal Ahmed' },
  { id: 5, title: 'Family Home near the Park', area: 'Johar Town', city: 'Lahore', price: 95000, beds: 4, baths: 3, size: '8 Marla', type: 'House', features: ['Parking', 'Pet friendly'], img: h5, owner: 'Ahmed Raza' },
  { id: 6, title: 'Sea View Apartment', area: 'Clifton Block 5', city: 'Karachi', price: 130000, beds: 3, baths: 3, size: '1,800 Sq. Ft.', type: 'Apartment', features: ['Furnished', 'Backup power'], img: h6, owner: 'Imran Shah' },
  { id: 7, title: 'Executive 2 Bed Flat', area: 'DHA Phase 5', city: 'Lahore', price: 90000, beds: 2, baths: 2, size: '1,150 Sq. Ft.', type: 'Apartment', features: ['Furnished', 'Parking'], img: h4, owner: 'Nadia Farooq' },
  { id: 8, title: 'Corner House with Garden', area: 'Model Town', city: 'Lahore', price: 185000, beds: 5, baths: 4, size: '1 Kanal', type: 'House', features: ['Parking', 'Pet friendly'], img: h5, owner: 'Bilal Ahmed' },
];
export const rs = (n) => 'PKR ' + Number(n).toLocaleString('en-US');
export const seed = {
  user: null,
  saved: [],
  applications: [{ id: 1, home: 2, date: '08 Nov 2026', status: 'Approved' }, { id: 3, home: 7, date: '29 Oct 2026', status: 'Declined' }, { id: 2, home: 4, date: '21 Oct 2026', status: 'Withdrawn' }],
  properties: [
    { id: 1, title: 'Modern 3 Bed Apartment', area: 'DHA Phase 6, Lahore', type: 'Apartment', rent: 85000, status: 'Occupied', home: 1 },
    { id: 2, title: 'Spacious 5 Marla House', area: 'Bahria Town, Lahore', type: 'House', rent: 65000, status: 'Occupied', home: 2 },
    { id: 3, title: 'Cozy 2 Bed Flat', area: 'Gulberg III, Lahore', type: 'Apartment', rent: 55000, status: 'Vacant', home: 4 },
  ],
  tenants: [
    { id: 1, name: 'Hira Malik', email: 'hira.malik@example.com', mobile: '03001234567', property: 'Modern 3 Bed Apartment', rent: 85000, status: 'Paid' },
    { id: 2, name: 'Usman Qureshi', email: 'usman.q@example.com', mobile: '03011234567', property: 'Cozy 2 Bed Flat', rent: 55000, status: 'Pending' },
    { id: 3, name: 'Ayesha Siddiqui', email: 'ayesha.s@example.com', mobile: '03021234567', property: 'Spacious 5 Marla House', rent: 65000, status: 'Overdue' },
  ],
  complaints: [
    { id: 'C-1042', issue: 'Water leakage in kitchen', tenant: 'Hira Malik', date: '28 Nov 2026', status: 'In progress', details: 'Pipe under the sink is leaking.' },
    { id: 'C-1041', issue: 'Air conditioner not cooling', tenant: 'Usman Qureshi', date: '26 Nov 2026', status: 'Open', details: 'AC runs but the room stays warm.' },
    { id: 'C-1039', issue: 'Main gate lock broken', tenant: 'Hira Malik', date: '22 Nov 2026', status: 'Resolved', details: 'Lock does not close.' },
  ],
  payments: [
    { id: 1, month: 'November 2026', date: '05 Nov 2026', amount: 85000 },
    { id: 2, month: 'October 2026', date: '05 Oct 2026', amount: 85000 },
  ],
  paid: false,
  unread: [1, 2],
};
