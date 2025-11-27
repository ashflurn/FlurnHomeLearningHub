export const MOCK_VENDORS = [
    { id: 1, name: 'Zen Yoga Studio', contact: 'Sarah Smith', email: 'sarah@zenyoga.com', status: 'Active', category: 'Wellness', phone: '555-0101' },
    { id: 2, name: 'Kickstart Karate', contact: 'Mike Jones', email: 'mike@kickstart.com', status: 'Active', category: 'Sports', phone: '555-0102' },
    { id: 3, name: 'Splash Swim School', contact: 'Emily Davis', email: 'emily@splash.com', status: 'Pending', category: 'Sports', phone: '555-0103' },
    { id: 4, name: 'Chess Masters', contact: 'Robert Brown', email: 'rob@chess.com', status: 'Inactive', category: 'Education', phone: '555-0104' },
];

export const MOCK_INSTRUCTORS = [
    { id: 1, vendorId: 1, name: 'Sarah Smith', bio: 'Certified yoga instructor with 10+ years experience', photoUrl: '', verified: true },
    { id: 2, vendorId: 1, name: 'Maya Patel', bio: 'Specializes in Hatha and Vinyasa yoga', photoUrl: '', verified: true },
    { id: 3, vendorId: 2, name: 'Mike Jones', bio: 'Black belt instructor, competed nationally', photoUrl: '', verified: true },
    { id: 4, vendorId: 3, name: 'Emily Davis', bio: 'Olympic swimmer and certified coach', photoUrl: '', verified: false },
];

export const MOCK_CLASSES = [
    {
        id: 1,
        vendorId: 1,
        vendorName: 'Zen Yoga Studio',
        instructorId: 1,
        instructorName: 'Sarah Smith',
        title: 'Morning Hatha Yoga',
        description: 'Start your day with gentle stretches and mindful breathing',
        category: 'Wellness',
        day: 'Monday',
        time: '7:00 AM - 8:00 AM',
        location: 'Yoga Studio',
        price: '$15/class',
        externalLink: 'https://zenyoga.com/book',
        ageGroup: 'Adults'
    },
    {
        id: 2,
        vendorId: 1,
        vendorName: 'Zen Yoga Studio',
        instructorId: 2,
        instructorName: 'Maya Patel',
        title: 'Evening Vinyasa Flow',
        description: 'Dynamic flow sequences to energize your evening',
        category: 'Wellness',
        day: 'Wednesday',
        time: '6:00 PM - 7:00 PM',
        location: 'Yoga Studio',
        price: '$15/class',
        externalLink: '',
        ageGroup: 'Adults'
    },
    {
        id: 3,
        vendorId: 2,
        vendorName: 'Kickstart Karate',
        instructorId: 3,
        instructorName: 'Mike Jones',
        title: 'Kids Karate Basics',
        description: 'Learn discipline, respect, and self-defense',
        category: 'Sports',
        day: 'Tuesday',
        time: '4:00 PM - 5:00 PM',
        location: 'Main Hall',
        price: '$20/class',
        externalLink: '',
        ageGroup: 'Kids (6-12)'
    },
    {
        id: 4,
        vendorId: 3,
        vendorName: 'Splash Swim School',
        instructorId: 4,
        instructorName: 'Emily Davis',
        title: 'Beginner Swimming',
        description: 'Learn to swim in a safe, fun environment',
        category: 'Sports',
        day: 'Saturday',
        time: '10:00 AM - 11:00 AM',
        location: 'Community Pool',
        price: '$25/class',
        externalLink: 'https://splash.com/register',
        ageGroup: 'All Ages'
    },
];

export const MOCK_PAYMENTS = [
    {
        id: 101,
        vendorId: 1,
        vendorName: 'Zen Yoga Studio',
        month: 'October 2023',
        amount: 1200,
        status: 'Paid',
        classesCount: 24,
        history: [
            { month: 'September 2023', amount: 1150, status: 'Paid' },
            { month: 'August 2023', amount: 1100, status: 'Paid' },
        ]
    },
    {
        id: 102,
        vendorId: 2,
        vendorName: 'Kickstart Karate',
        month: 'October 2023',
        amount: 850,
        status: 'Pending',
        classesCount: 12,
        history: [
            { month: 'September 2023', amount: 800, status: 'Paid' },
            { month: 'August 2023', amount: 850, status: 'Paid' },
        ]
    },
    {
        id: 103,
        vendorId: 4,
        vendorName: 'Chess Masters',
        month: 'October 2023',
        amount: 400,
        status: 'Pending',
        classesCount: 8,
        history: [
            { month: 'September 2023', amount: 400, status: 'Paid' },
        ]
    },
];
