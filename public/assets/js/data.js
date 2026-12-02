/* ==========================================================
   Rentit – Dummy data (replace with API calls to your
   Node.js / Express / MongoDB backend later).
   Every list below maps 1:1 to a future MongoDB collection.
   ========================================================== */
(function () {
  const IMG = (n, v) => `assets/images/p${n}-${v || 1}.svg`;

  const categories = [
    { id: 1, name: 'Electronics', icon: 'bi-laptop', desc: 'Cameras, projectors, consoles and more', status: 'active' },
    { id: 2, name: 'Vehicles & Bikes', icon: 'bi-bicycle', desc: 'Bikes, scooters and ride-ons', status: 'active' },
    { id: 3, name: 'Outdoor & Camping', icon: 'bi-tree', desc: 'Tents, gear and adventure kits', status: 'active' },
    { id: 4, name: 'Tools & Equipment', icon: 'bi-tools', desc: 'Power tools and workshop gear', status: 'active' },
    { id: 5, name: 'Music & Audio', icon: 'bi-music-note-beamed', desc: 'Instruments, speakers and DJ gear', status: 'active' },
    { id: 6, name: 'Fashion & Events', icon: 'bi-bag-heart', desc: 'Outfits and party essentials', status: 'active' },
    { id: 7, name: 'Sports & Fitness', icon: 'bi-trophy', desc: 'Fitness machines and sports kits', status: 'active' },
    { id: 8, name: 'Home & Appliances', icon: 'bi-house-gear', desc: 'Cleaners, appliances and decor', status: 'active' }
  ];

  const renters = [
    { id: 1, name: 'Rahul Sharma', email: 'renter@rentit.com', phone: '98765 43210', city: 'Jalandhar', state: 'Punjab', pincode: '144001', address: '12, Model Town', img: 'avatar-1.svg', status: 'active', joined: '2026-01-14' },
    { id: 2, name: 'Simran Kaur', email: 'simran@mail.com', phone: '98140 22211', city: 'Ludhiana', state: 'Punjab', pincode: '141001', address: '45, Sarabha Nagar', img: 'avatar-3.svg', status: 'active', joined: '2026-02-03' },
    { id: 3, name: 'Vikram Singh', email: 'vikram@mail.com', phone: '98550 11122', city: 'Chandigarh', state: 'Chandigarh', pincode: '160017', address: 'Sector 17-C', img: 'avatar-2.svg', status: 'active', joined: '2026-02-19' },
    { id: 4, name: 'Neha Verma', email: 'neha@mail.com', phone: '97800 33344', city: 'Amritsar', state: 'Punjab', pincode: '143001', address: 'Lawrence Road', img: 'avatar-4.svg', status: 'inactive', joined: '2026-03-08' },
    { id: 5, name: 'Amit Khanna', email: 'amit@mail.com', phone: '99150 55566', city: 'Delhi', state: 'Delhi', pincode: '110001', address: 'Connaught Place', img: 'avatar-5.svg', status: 'active', joined: '2026-04-22' },
    { id: 6, name: 'Karan Malhotra', email: 'karan@mail.com', phone: '98760 77788', city: 'Mohali', state: 'Punjab', pincode: '160055', address: 'Phase 7', img: 'avatar-6.svg', status: 'active', joined: '2026-05-11' },
    { id: 7, name: 'Pooja Arora', email: 'pooja@mail.com', phone: '98720 99900', city: 'Patiala', state: 'Punjab', pincode: '147001', address: 'Leela Bhawan', img: 'avatar-7.svg', status: 'active', joined: '2026-06-30' },
    { id: 8, name: 'Sandeep Gill', email: 'sandeep@mail.com', phone: '98110 12345', city: 'Gurugram', state: 'Haryana', pincode: '122001', address: 'DLF Phase 3', img: 'avatar-8.svg', status: 'inactive', joined: '2026-08-05' }
  ];

  const buyers = [
    { id: 1, name: 'Aarav Mehta', email: 'buyer@rentit.com', phone: '98881 00011', city: 'Jalandhar', state: 'Punjab', pincode: '144002', address: '27, Green Park', img: 'avatar-2.svg', status: 'active', joined: '2026-01-20' },
    { id: 2, name: 'Isha Kapoor', email: 'isha@mail.com', phone: '98882 00022', city: 'Ludhiana', state: 'Punjab', pincode: '141002', address: 'BRS Nagar', img: 'avatar-3.svg', status: 'active', joined: '2026-02-12' },
    { id: 3, name: 'Rohan Das', email: 'rohan@mail.com', phone: '98883 00033', city: 'Chandigarh', state: 'Chandigarh', pincode: '160022', address: 'Sector 22', img: 'avatar-5.svg', status: 'active', joined: '2026-03-02' },
    { id: 4, name: 'Meera Joshi', email: 'meera@mail.com', phone: '98884 00044', city: 'Delhi', state: 'Delhi', pincode: '110017', address: 'Saket', img: 'avatar-4.svg', status: 'active', joined: '2026-03-27' },
    { id: 5, name: 'Dev Patel', email: 'dev@mail.com', phone: '98885 00055', city: 'Amritsar', state: 'Punjab', pincode: '143002', address: 'Ranjit Avenue', img: 'avatar-6.svg', status: 'inactive', joined: '2026-04-15' },
    { id: 6, name: 'Anjali Nair', email: 'anjali@mail.com', phone: '98886 00066', city: 'Mohali', state: 'Punjab', pincode: '160062', address: 'Phase 3B2', img: 'avatar-7.svg', status: 'active', joined: '2026-05-09' },
    { id: 7, name: 'Harsh Vora', email: 'harsh@mail.com', phone: '98887 00077', city: 'Patiala', state: 'Punjab', pincode: '147002', address: 'Urban Estate', img: 'avatar-8.svg', status: 'active', joined: '2026-06-18' },
    { id: 8, name: 'Tanvi Rao', email: 'tanvi@mail.com', phone: '98888 00088', city: 'Gurugram', state: 'Haryana', pincode: '122002', address: 'Sector 56', img: 'avatar-1.svg', status: 'active', joined: '2026-07-21' },
    { id: 9, name: 'Yash Bansal', email: 'yash@mail.com', phone: '98889 00099', city: 'Jalandhar', state: 'Punjab', pincode: '144003', address: 'Nakodar Road', img: 'avatar-5.svg', status: 'inactive', joined: '2026-08-30' },
    { id: 10, name: 'Kavya Iyer', email: 'kavya@mail.com', phone: '98890 00100', city: 'Delhi', state: 'Delhi', pincode: '110024', address: 'Lajpat Nagar', img: 'avatar-3.svg', status: 'active', joined: '2026-09-25' }
  ];

  const mk = (id, name, cat, price, city, renterId, rating, reviews, status, available, added, desc, specs) => ({
    id, name, cat, price, week: Math.round(price * 6), month: Math.round(price * 22), city, renterId, rating, reviews,
    status, available, added, desc, specs, img: IMG(id, 1), images: [IMG(id, 1), IMG(id, 2), IMG(id, 3)], deposit: Math.round(price * 3)
  });

  const products = [
    mk(1, 'Canon EOS 90D DSLR Camera', 'Electronics', 1200, 'Jalandhar', 1, 4.8, 24, 'approved', true, '2026-10-02',
      'Professional 32.5MP DSLR with 18-135mm lens, two batteries, 64GB card and a padded carry bag. Perfect for weddings, travel and product shoots.',
      { Brand: 'Canon', Model: 'EOS 90D', Sensor: '32.5 MP APS-C', Lens: '18-135mm kit', Condition: 'Excellent' }),
    mk(2, 'Trek Marlin Mountain Bike', 'Vehicles & Bikes', 450, 'Ludhiana', 2, 4.6, 18, 'approved', true, '2026-09-21',
      'Lightweight 21-speed aluminium mountain bike with front suspension and disc brakes. Helmet and lock included.',
      { Brand: 'Trek', Gears: '21-speed', 'Frame size': 'Medium (17.5")', Brakes: 'Disc', Condition: 'Very good' }),
    mk(3, '4-Person Camping Tent', 'Outdoor & Camping', 350, 'Chandigarh', 3, 4.5, 12, 'approved', true, '2026-10-11',
      'Waterproof dome tent that sets up in 10 minutes. Comes with ground sheet, pegs and carry sack.',
      { Capacity: '4 persons', Weight: '4.2 kg', Season: '3-season', Waterproof: '3000 mm', Condition: 'Good' }),
    mk(4, 'Bosch Power Drill Set (13 pcs)', 'Tools & Equipment', 250, 'Amritsar', 4, 4.4, 9, 'approved', false, '2026-08-17',
      'Cordless 18V drill with two batteries, charger and a 13-piece bit set. Ideal for home DIY and furniture assembly.',
      { Brand: 'Bosch', Voltage: '18 V', Battery: '2 x 2.0 Ah', Chuck: '13 mm', Condition: 'Good' }),
    mk(5, 'JBL PartyBox Speaker', 'Music & Audio', 900, 'Jalandhar', 1, 4.9, 31, 'approved', true, '2026-10-19',
      '240W portable party speaker with light show, wireless mic input and 12-hour battery life.',
      { Brand: 'JBL', Power: '240 W RMS', Battery: '12 hours', Inputs: 'Mic + Guitar + AUX', Condition: 'Excellent' }),
    mk(6, 'Epson Full HD Projector', 'Electronics', 800, 'Delhi', 5, 4.3, 14, 'approved', true, '2026-09-05',
      '3600-lumen Full HD projector with HDMI and screen mirroring. Includes 100" tripod screen.',
      { Brand: 'Epson', Brightness: '3600 lm', Resolution: '1920 x 1080', Connectivity: 'HDMI / USB / WiFi', Condition: 'Very good' }),
    mk(7, 'PlayStation 5 Console', 'Electronics', 700, 'Mohali', 6, 4.7, 27, 'approved', true, '2026-10-25',
      'PS5 disc edition with two controllers and 5 popular games. Weekend favourite!',
      { Brand: 'Sony', Storage: '825 GB SSD', Controllers: '2', Games: '5 included', Condition: 'Excellent' }),
    mk(8, 'Designer Bridal Lehenga', 'Fashion & Events', 1500, 'Patiala', 7, 4.9, 8, 'pending', true, '2026-11-09',
      'Hand-embroidered maroon lehenga with dupatta. Dry-cleaned before every rental.',
      { Size: 'M (adjustable)', Colour: 'Maroon & Gold', Pieces: '3', Occasion: 'Wedding / Sangeet', Condition: 'Like new' }),
    mk(9, 'Fender Stratocaster Electric Guitar', 'Music & Audio', 600, 'Jalandhar', 1, 4.7, 16, 'approved', true, '2026-08-29',
      'Classic Strat with 3 single-coil pickups, gig bag, cable and a small practice amp.',
      { Brand: 'Fender', Type: 'Stratocaster', Strings: '6', Accessories: 'Amp, cable, bag', Condition: 'Very good' }),
    mk(10, 'Karcher Pressure Washer', 'Home & Appliances', 500, 'Gurugram', 8, 4.2, 6, 'approved', true, '2026-09-30',
      '1600W high-pressure washer for cars, patios and walls. Includes 5 m hose and foam lance.',
      { Brand: 'Karcher', Power: '1600 W', Pressure: '110 bar', Hose: '5 m', Condition: 'Good' }),
    mk(11, 'Motorised Treadmill', 'Sports & Fitness', 400, 'Ludhiana', 2, 4.1, 5, 'rejected', true, '2026-11-02',
      'Foldable 2HP treadmill with 12 preset programs and heart-rate sensor.',
      { Motor: '2 HP', Speed: '1-14 km/h', 'Max user weight': '110 kg', Foldable: 'Yes', Condition: 'Good' }),
    mk(12, 'DJI Mini Drone with 4K Camera', 'Electronics', 1800, 'Jalandhar', 1, 4.8, 11, 'pending', true, '2026-11-11',
      'Sub-250g foldable drone with 4K camera, 3 batteries and a fly-more kit. Beginner friendly.',
      { Brand: 'DJI', Camera: '4K / 30fps', 'Flight time': '31 min each', Range: '10 km', Condition: 'Like new' })
  ];

  // [id, productId, buyerId, from, to, status]
  const rawBookings = [
    [1001, 1, 1, '2026-11-10', '2026-11-15', 'active'], [1002, 5, 2, '2026-11-20', '2026-11-22', 'approved'],
    [1003, 2, 1, '2026-10-02', '2026-10-05', 'completed'], [1004, 3, 3, '2026-11-18', '2026-11-21', 'pending'],
    [1005, 7, 4, '2026-10-12', '2026-10-14', 'completed'], [1006, 9, 6, '2026-11-25', '2026-11-27', 'pending'],
    [1007, 6, 1, '2026-09-14', '2026-09-16', 'completed'], [1008, 12, 7, '2026-11-28', '2026-11-30', 'pending'],
    [1009, 1, 8, '2026-10-20', '2026-10-23', 'completed'], [1010, 10, 2, '2026-11-12', '2026-11-14', 'active'],
    [1011, 5, 1, '2026-12-05', '2026-12-07', 'approved'], [1012, 2, 3, '2026-09-28', '2026-10-01', 'cancelled'],
    [1013, 4, 4, '2026-08-22', '2026-08-24', 'completed'], [1014, 9, 1, '2026-11-08', '2026-11-10', 'cancelled'],
    [1015, 7, 10, '2026-11-14', '2026-11-16', 'active'], [1016, 1, 6, '2026-12-10', '2026-12-13', 'pending'],
    [1017, 3, 1, '2026-12-18', '2026-12-21', 'pending'], [1018, 12, 2, '2026-11-02', '2026-11-04', 'completed'],
    [1019, 6, 8, '2026-11-05', '2026-11-06', 'rejected'], [1020, 5, 7, '2026-10-30', '2026-11-01', 'completed'],
    [1021, 9, 3, '2026-12-01', '2026-12-04', 'approved'], [1022, 1, 4, '2026-11-26', '2026-11-29', 'approved'],
    [1023, 2, 10, '2026-10-15', '2026-10-18', 'completed'], [1024, 12, 1, '2026-12-22', '2026-12-24', 'pending']
  ];

  const bookings = rawBookings.map(r => {
    const p = products.find(x => x.id === r[1]);
    const days = Math.max(1, Math.round((new Date(r[4]) - new Date(r[3])) / 864e5) + 1);
    return { id: 'BK-' + r[0], productId: r[1], buyerId: r[2], renterId: p.renterId, from: r[3], to: r[4], days,
      amount: days * p.price, deposit: p.deposit, status: r[5], created: r[3] };
  });

  const methods = ['UPI', 'Credit Card', 'Net Banking', 'Wallet', 'Debit Card'];
  const payments = bookings.map((b, i) => {
    let status = 'paid';
    if (b.status === 'pending') status = 'pending';
    if (b.status === 'cancelled') status = 'refunded';
    if (b.status === 'rejected') status = 'failed';
    return { id: 'TXN-' + (880000 + i * 137), bookingId: b.id, buyerId: b.buyerId, renterId: b.renterId, amount: b.amount,
      commission: Math.round(b.amount * 0.1), method: methods[i % methods.length], status, date: b.created,
      refund: status === 'refunded' ? Math.round(b.amount * 0.9) : 0 };
  });

  const reviews = [
    { id: 1, productId: 1, buyerId: 8, rating: 5, text: 'Camera was in mint condition and Rahul was very helpful. Shot an entire wedding with it!', date: '2026-10-25' },
    { id: 2, productId: 5, buyerId: 7, rating: 5, text: 'The speaker made our house party unforgettable. Loud, clean and easy to carry.', date: '2026-11-02' },
    { id: 3, productId: 2, buyerId: 1, rating: 4, text: 'Smooth ride and good brakes. Chain needed a little oil but overall great value.', date: '2026-10-07' },
    { id: 4, productId: 7, buyerId: 4, rating: 5, text: 'PS5 with games included for a weekend, absolutely worth it. Super quick handover.', date: '2026-10-16' },
    { id: 5, productId: 6, buyerId: 1, rating: 4, text: 'Bright picture and the tripod screen was a nice surprise. Would rent again.', date: '2026-09-18' },
    { id: 6, productId: 4, buyerId: 4, rating: 4, text: 'Did the job for my shelves. Batteries lasted well.', date: '2026-08-26' },
    { id: 7, productId: 12, buyerId: 2, rating: 5, text: 'Beautiful drone footage on my first flight. Very beginner friendly.', date: '2026-11-06' },
    { id: 8, productId: 2, buyerId: 10, rating: 5, text: 'Perfect for my weekend trail ride, the owner even gave tips about routes.', date: '2026-10-20' },
    { id: 9, productId: 1, buyerId: 3, rating: 4, text: 'Great camera, the battery drained quickly but he gave a spare.', date: '2026-09-12' },
    { id: 10, productId: 9, buyerId: 6, rating: 5, text: 'The Strat sounds amazing, perfect for our college gig!', date: '2026-10-01' },
    { id: 11, productId: 3, buyerId: 3, rating: 4, text: 'Spacious tent and easy to pitch. Kept us dry during the drizzle.', date: '2026-10-28' },
    { id: 12, productId: 10, buyerId: 2, rating: 3, text: 'Works fine but the hose is a bit short. Okay for the price.', date: '2026-10-09' },
    { id: 13, productId: 5, buyerId: 1, rating: 5, text: 'Rock solid sound for our rooftop party. Highly recommended.', date: '2026-09-26' },
    { id: 14, productId: 7, buyerId: 10, rating: 4, text: 'Console works perfectly; wish there were more game options.', date: '2026-11-04' },
    { id: 15, productId: 6, buyerId: 8, rating: 5, text: 'Used it for a movie night with 20 people, flawless.', date: '2026-10-03' },
    { id: 16, productId: 12, buyerId: 1, rating: 5, text: 'Stable flight, crisp 4K footage and super light to carry.', date: '2026-11-08' }
  ];

  const testimonials = [
    { name: 'Aarav Mehta', role: 'Photographer', img: 'avatar-2.svg', rating: 5, text: 'I rented a pro camera for a weekend shoot at a fraction of the buying cost. The process on Rentit was seamless.' },
    { name: 'Simran Kaur', role: 'Renter', img: 'avatar-3.svg', rating: 5, text: 'My idle bike earns me over ₹8,000 every month. Rentit makes listing and managing bookings so simple.' },
    { name: 'Rohan Das', role: 'Traveller', img: 'avatar-5.svg', rating: 4, text: 'Camping gear for our Himachal trip without owning anything. Pickup and return were hassle free.' }
  ];

  const notifications = {
    admin: [
      { icon: 'bi-box-seam', text: '2 new products are waiting for approval', time: '10 min ago' },
      { icon: 'bi-person-plus', text: 'New renter registered: Pooja Arora', time: '1 hour ago' },
      { icon: 'bi-cash-coin', text: 'Refund requested for BK-1012', time: '3 hours ago' }
    ],
    renter: [
      { icon: 'bi-calendar-check', text: 'New booking request for Canon EOS 90D', time: '5 min ago' },
      { icon: 'bi-star', text: 'Rohan left a 5★ review on JBL PartyBox', time: '2 hours ago' },
      { icon: 'bi-wallet2', text: 'Payout of ₹6,300 credited', time: 'Yesterday' }
    ],
    buyer: [
      { icon: 'bi-check-circle', text: 'Your booking BK-1011 was approved', time: '20 min ago' },
      { icon: 'bi-heart', text: 'A wishlist item is now available', time: '3 hours ago' },
      { icon: 'bi-alarm', text: 'Return Canon EOS 90D by 15 Nov', time: 'Today' }
    ]
  };

  const monthly = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    revenue: [42000, 58000, 63500, 71000, 88500, 96000],
    bookings: [34, 47, 52, 61, 78, 85],
    users: [4, 7, 10, 13, 16, 18]
  };

  const demoAccounts = {
    admin: { id: 0, role: 'admin', name: 'Admin User', email: 'admin@rentit.com', img: 'avatar-4.svg' },
    renter: { id: 1, role: 'renter', name: 'Rahul Sharma', email: 'renter@rentit.com', img: 'avatar-1.svg' },
    buyer: { id: 1, role: 'buyer', name: 'Aarav Mehta', email: 'buyer@rentit.com', img: 'avatar-2.svg' }
  };

  window.RD = {
    categories, renters, buyers, products, bookings, payments, reviews, testimonials, notifications, monthly, demoAccounts,
    product: id => products.find(p => p.id == id),
    renter: id => renters.find(r => r.id == id),
    buyer: id => buyers.find(b => b.id == id),
    category: name => categories.find(c => c.name === name),
    bookingsOf: p => bookings.filter(b => b.productId === p)
  };
})();
