// lib/data/events.ts
export interface Event {
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    rating: number;
    favorite: boolean;
}

export const events: Event[] = [
    // Favorite Events (Upcoming)
    {
        title: 'Cybersecurity Workshop',
        description: 'Learn the basics of cybersecurity in this hands-on workshop.',
        date: 'December 15, 2025',
        time: '10:00 AM - 1:00 PM',
        location: 'Community Center, Room 101',
        rating: 4.5,
        favorite: true,
    },
    {
        title: 'Data Privacy Seminar',
        description: 'Understand your rights and how to protect your data.',
        date: 'January 20, 2026',
        time: '2:00 PM - 4:00 PM',
        location: 'City Library, Auditorium',
        rating: 4.8,
        favorite: true,
    },
    {
        title: 'Phishing Awareness Training',
        description: 'Learn to identify and avoid phishing attempts.',
        date: 'February 10, 2026',
        time: '11:00 AM - 12:30 PM',
        location: 'Online Webinar',
        rating: 4.2,
        favorite: true,
    },
    // Upcoming Events
    {
        title: 'Cybersecurity for Small Businesses',
        description: 'Protect your business from cyber threats.',
        date: 'March 5, 2025',
        time: '9:00 AM - 12:00 PM',
        location: 'Business Incubator, Conference Room',
        rating: 4.0,
        favorite: false,
    },
    {
        title: 'Family Online Safety Webinar',
        description: 'Keep your family safe online with our expert advice.',
        date: 'April 12, 2025',
        time: '6:00 PM - 7:30 PM',
        location: 'Online Webinar',
        rating: 4.6,
        favorite: false,
    },
    {
        title: 'Cybersecurity Career Panel',
        description: 'Explore career paths in the cybersecurity industry.',
        date: 'May 22, 2025',
        time: '1:00 PM - 3:00 PM',
        location: 'University Hall, Room 205',
        rating: 4.3,
        favorite: false,
    },
    {
        title: 'Cybersecurity for Seniors',
        description: 'Learn how to protect yourself from cyber threats.',
        date: 'June 10, 2025',
        time: '10:00 AM - 11:30 AM',
        location: 'Senior Center, Main Hall',
        rating: 4.7,
        favorite: false,
    },
    {
        title: 'Cybersecurity for Teens',
        description: 'Learn how to protect yourself from cyber threats.',
        date: 'July 10, 2025',
        time: '10:00 AM - 11:30 AM',
        location: 'Teen Center, Main Hall',
        rating: 4.1,
        favorite: true,
    },
    // Past Events
    {
        title: 'Cybersecurity Basics Workshop',
        description: 'An introductory workshop to cybersecurity.',
        date: 'October 15, 2023',
        time: '10:00 AM - 1:00 PM',
        location: 'Community Center, Room 101',
        rating: 4.4,
        favorite: false,
    },
    {
        title: 'Digital Privacy for Small Businesses',
        description: 'Protect your business from cyber threats.',
        date: 'September 20, 2023',
        time: '2:00 PM - 4:00 PM',
        location: 'City Library, Auditorium',
        rating: 4.9,
        favorite: false,
    },
    {
        title: 'Family Online Safety Webinar',
        description: 'Keep your family safe online with our expert advice.',
        date: 'August 10, 2023',
        time: '11:00 AM - 12:30 PM',
        location: 'Online Webinar',
        rating: 4.5,
        favorite: false,
    },
    {
        title: 'Cybersecurity Career Panel',
        description: 'Explore career paths in the cybersecurity industry.',
        date: 'July 5, 2023',
        time: '9:00 AM - 12:00 PM',
        location: 'Business Incubator, Conference Room',
        rating: 4.2,
        favorite: false,
    },
    {
        title: 'Cybersecurity for Seniors',
        description: 'Learn how to protect yourself from cyber threats.',
        date: 'June 12, 2023',
        time: '6:00 PM - 7:30 PM',
        location: 'Online Webinar',
        rating: 4.6,
        favorite: false,
    },
    {
        title: 'Cybersecurity for Teens',
        description: 'Learn how to protect yourself from cyber threats.',
        date: 'May 22, 2023',
        time: '1:00 PM - 3:00 PM',
        location: 'University Hall, Room 205',
        rating: 4.8,
        favorite: false,
    },
];