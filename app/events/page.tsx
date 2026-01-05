// app/events/page.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Calendar from 'react-calendar';
import Modal from 'react-modal';
import { EventCard } from '@/src/components/cards';
import { events as importedEventsData } from '@/src/lib/data';

// Define the Event structure
interface EventData {
    date: string;
    title: string;
    description: string;
    time: string;
    location: string;
    favorite?: boolean;
    rating?: number;
}

// Types for react-calendar's onChange callback value, aligning with react-calendar's own types.
type ValuePiece = Date | null;
type CalendarValue = ValuePiece | ValuePiece[]; // This resolves to: Date | null | (Date | null)[]

// Type assertion for the imported events data
const events: EventData[] = importedEventsData as EventData[];

// Helper functions
const sortEventsByDate = (eventsToSort: EventData[], ascending: boolean): EventData[] => {
    return [...eventsToSort].sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return ascending ? dateA - dateB : dateB - dateA;
    });
};

const getPastEvents = (allEvents: EventData[]): EventData[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Consider only the date part for comparison

    return sortEventsByDate(
        allEvents.filter((event) => new Date(event.date) < today),
        false,
    );
};

const getUpcomingEvents = (allEvents: EventData[]): EventData[] => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Consider only the date part for comparison

    return sortEventsByDate(
        allEvents.filter((event) => new Date(event.date) >= today),
        true,
    );
};

const getFavoriteEvents = (allEvents: EventData[]): EventData[] => {
    const favoriteEvts = getUpcomingEvents(allEvents).filter((event) => event.favorite);
    return [...favoriteEvts].sort((a, b) => {
        const dateComparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        return dateComparison !== 0 ? dateComparison : (b.rating ?? 0) - (a.rating ?? 0);
    });
};

const getImage = (title: string): string => {
    // Explicitly type imageMap to allow string indexing
    const imageMap: { [key: string]: string | undefined } = {
        'Cybersecurity Workshop': '/images/event-cybersecurity.jpg',
        'Data Privacy Seminar': '/images/event-privacy.jpg',
        'Phishing Awareness Training': '/images/event-phishing.jpg',
    };
    return imageMap[title] || '/images/placeholder.jpg'; // Handles undefined if title is not a key
};

const getEventsForDateOrLater = (allEvents: EventData[], selectedDate: Date): EventData[] => {
    return sortEventsByDate(
        allEvents.filter((event) => new Date(event.date) >= selectedDate), // Ensure date comparison is robust
        true,
    );
};

const EVENTS_PER_PAGE = 3;

export default function EventsPage() {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [favoriteEventsPage, setFavoriteEventsPage] = useState(0);
    const [pastEventsPage, setPastEventsPage] = useState(0);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
    const [selectedDatePage, setSelectedDatePage] = useState(0);

    useEffect(() => {
        // Check if the document is available (client-side)
        if (typeof document !== 'undefined') {
            const appElement = document.getElementById('__next');
            if (appElement) {
                Modal.setAppElement(appElement);
            } else {
                console.warn(
                    // Changed to warn as it's a runtime notice
                    "react-modal: Could not find the element with id '__next'. Modal might not work as expected.",
                );
            }
        }
    }, []);

    // Memoized data for performance
    const pastEvents = useMemo(() => getPastEvents(events), []);
    const favoriteEvents = useMemo(() => getFavoriteEvents(events), []);
    const eventsForSelectedDate = useMemo(
        () => getEventsForDateOrLater(events, selectedDate),
        [selectedDate],
    );

    // Paginated data
    const paginatedFavoriteEvents = useMemo(
        () =>
            favoriteEvents.slice(
                favoriteEventsPage * EVENTS_PER_PAGE,
                (favoriteEventsPage + 1) * EVENTS_PER_PAGE,
            ),
        [favoriteEvents, favoriteEventsPage],
    );

    const paginatedPastEvents = useMemo(
        () =>
            pastEvents.slice(
                pastEventsPage * EVENTS_PER_PAGE,
                (pastEventsPage + 1) * EVENTS_PER_PAGE,
            ),
        [pastEvents, pastEventsPage],
    );

    const paginatedEventsForSelectedDate = useMemo(
        () =>
            eventsForSelectedDate.slice(
                selectedDatePage * EVENTS_PER_PAGE,
                (selectedDatePage + 1) * EVENTS_PER_PAGE,
            ),
        [eventsForSelectedDate, selectedDatePage],
    );

    // Load More functions
    const loadMoreFavoriteEvents = () => setFavoriteEventsPage((prev) => prev + 1);
    const loadMorePastEvents = () => setPastEventsPage((prev) => prev + 1);
    const loadMoreEventsForSelectedDate = () => setSelectedDatePage((prev) => prev + 1);

    // Modal functions
    const openModal = (event: EventData) => {
        setSelectedEvent(event);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setSelectedEvent(null); // Clear selected event on close
        setModalIsOpen(false);
    };

    const handleCalendarChange = (value: CalendarValue) => {
        // react-calendar's onChange can pass Date, Date[], or null.
        // Our selectedDate state is strictly Date.
        if (value instanceof Date) {
            setSelectedDate(value);
        }
        // If value is Date[] (range) or null, we currently do not update selectedDate.
        // This behavior can be adjusted if range selection or unselecting needs
        // to modify selectedDate differently (e.g., set to a default or first date of range).
    };

    return (
        <div
            className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50"
            data-oid="11hi5:8"
        >
            {/* Hero Section */}
            <section
                className="bg-gradient-to-r from-purple-100 to-blue-100 py-20"
                data-oid="t_6w4hl"
            >
                <div
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center"
                    data-oid="po80g8u"
                >
                    <div className="md:col-span-1" data-oid="10h1d14">
                        <h1
                            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight"
                            data-oid="kuaygrw"
                        >
                            Join Our Events
                        </h1>
                        <p className="text-lg text-gray-600" data-oid="rw-20nf">
                            Discover our upcoming events, workshops, and past events designed to
                            enhance your cybersecurity knowledge.
                        </p>
                    </div>
                    <div className="md:col-span-1" data-oid="9cd8x:_">
                        <Image
                            src="/events-hero.jpg"
                            alt="Upcoming Events"
                            width={600}
                            height={400}
                            className="rounded-xl shadow-lg"
                            priority
                            data-oid="f.9x03y"
                        />
                    </div>
                </div>
            </section>

            {/* Favorite Events Section */}
            {favoriteEvents.length > 0 && (
                <section className="py-16" data-oid="7x-tx9x">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="o5gox8v">
                        <div className="text-center mb-12" data-oid="3qte92f">
                            <h2
                                className="text-3xl md:text-4xl font-bold text-gray-900"
                                data-oid="9fyidah"
                            >
                                Favorite Events
                            </h2>
                            <div
                                className="mt-2 h-1 w-20 bg-purple-600 mx-auto"
                                data-oid="7z68hl-"
                            ></div>
                        </div>
                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                            data-oid="fb9pp4y"
                        >
                            {paginatedFavoriteEvents.map((event, index) => (
                                <EventCard
                                    key={index}
                                    title={event.title}
                                    description={event.description}
                                    date={event.date}
                                    time={event.time}
                                    location={event.location}
                                    imageSrc={getImage(event.title)}
                                    data-oid="bm9s8y2"
                                />
                            ))}
                        </div>
                        {favoriteEvents.length > EVENTS_PER_PAGE &&
                            favoriteEvents.length > (favoriteEventsPage + 1) * EVENTS_PER_PAGE && (
                                <div className="text-center mt-8" data-oid="rmfs-oi">
                                    <button
                                        onClick={loadMoreFavoriteEvents}
                                        className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
                                        data-oid="9lwmtvo"
                                    >
                                        Load More
                                    </button>
                                </div>
                            )}
                    </div>
                </section>
            )}

            {/* Calendar and Events for Selected Date Section */}
            <section className="py-20" data-oid="dsd9f_o">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="txzw26.">
                    <div className="text-center mb-12" data-oid="smdpipz">
                        <h2
                            className="text-3xl md:text-4xl font-bold text-gray-900"
                            data-oid="i0mfe0a"
                        >
                            Upcoming Events
                        </h2>
                        <div
                            className="mt-2 h-1 w-20 bg-purple-600 mx-auto"
                            data-oid="y8dc82p"
                        ></div>
                    </div>
                    <div className="md:flex md:gap-8" data-oid="d5px5ee">
                        <div className="md:w-1/2 mb-8 md:mb-0" data-oid=".gzbt7b">
                            <Calendar
                                onChange={handleCalendarChange}
                                value={selectedDate}
                                data-oid="bj6qwv6"
                            />
                        </div>
                        <div className="md:w-1/2" data-oid="qp2jb2e">
                            {paginatedEventsForSelectedDate.length > 0 ? (
                                <div className="space-y-4" data-oid="bk0m1vt">
                                    {paginatedEventsForSelectedDate.map((event, index) => (
                                        <div
                                            key={index}
                                            className="block w-full bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                                            onClick={() => openModal(event)}
                                            data-oid="9snl5k_"
                                        >
                                            <h4 className="font-semibold" data-oid="8nzji3-">
                                                {event.title}
                                            </h4>
                                            <p className="text-sm text-gray-700" data-oid="laxv4iz">
                                                <span className="font-medium" data-oid="mv9e6-o">
                                                    Date:
                                                </span>{' '}
                                                {event.date}
                                            </p>
                                            <p className="text-sm text-gray-700" data-oid="v_vsj7b">
                                                <span className="font-medium" data-oid="_onufxr">
                                                    Time:
                                                </span>{' '}
                                                {event.time}
                                            </p>
                                            <p className="text-sm text-gray-700" data-oid="z9zk-oq">
                                                <span className="font-medium" data-oid="v7_bhay">
                                                    Location:
                                                </span>{' '}
                                                {event.location}
                                            </p>
                                        </div>
                                    ))}
                                    {eventsForSelectedDate.length > EVENTS_PER_PAGE &&
                                        eventsForSelectedDate.length >
                                            (selectedDatePage + 1) * EVENTS_PER_PAGE && (
                                            <div className="text-center mt-8" data-oid="0bb2dmv">
                                                <button
                                                    onClick={loadMoreEventsForSelectedDate}
                                                    className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
                                                    data-oid="z3-kgck"
                                                >
                                                    Load More
                                                </button>
                                            </div>
                                        )}
                                </div>
                            ) : (
                                <div className="text-center" data-oid=":s5xcsd">
                                    <p data-oid="s54ll72">No events on or after this date.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Past Events Section */}
            {pastEvents.length > 0 && (
                <section className="py-16" data-oid="_pwusws">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="a9kkuuh">
                        <div className="text-center mb-12" data-oid="0j4yr8v">
                            <h2
                                className="text-3xl md:text-4xl font-bold text-gray-900"
                                data-oid="jpf-u4p"
                            >
                                Past Events
                            </h2>
                            <div
                                className="mt-2 h-1 w-20 bg-purple-600 mx-auto"
                                data-oid="21h1y1w"
                            ></div>
                        </div>
                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                            data-oid="t1cvkzo"
                        >
                            {paginatedPastEvents.map((event, index) => (
                                <EventCard
                                    key={index}
                                    title={event.title}
                                    description={event.description}
                                    date={event.date}
                                    time={event.time}
                                    location={event.location}
                                    imageSrc={getImage(event.title)}
                                    data-oid="f23wq2j"
                                />
                            ))}
                        </div>
                        {pastEvents.length > EVENTS_PER_PAGE &&
                            pastEvents.length > (pastEventsPage + 1) * EVENTS_PER_PAGE && (
                                <div className="text-center mt-8" data-oid="l7-w:tg">
                                    <button
                                        onClick={loadMorePastEvents}
                                        className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition-colors"
                                        data-oid="gaxceo:"
                                    >
                                        Load More
                                    </button>
                                </div>
                            )}
                    </div>
                </section>
            )}

            {/* Call to Action Section */}
            <section className="py-20 bg-purple-600 text-white" data-oid="vtu-ttv">
                <div
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
                    data-oid="-ta41x:"
                >
                    <h2 className="text-3xl font-bold" data-oid="e01tnr6">
                        Stay Updated with Our Latest Events
                    </h2>
                    <p className="mt-4 text-xl max-w-2xl mx-auto" data-oid="m85u2w5">
                        Subscribe to our newsletter to get the latest updates on our events and
                        workshops.
                    </p>
                    <div className="mt-8 flex justify-center" data-oid="_:cwn8a">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="px-4 py-2 rounded-l-full text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background bg-gray-100"
                            data-oid="dj85kst"
                        />

                        <button
                            className="bg-white text-purple-600 px-4 py-2 rounded-r-full hover:bg-gray-100 transition-colors"
                            data-oid="vm4_ai-"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            {/* Modal */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Event Details"
                className="Modal"
                overlayClassName="Overlay"
                data-oid="mb-jsi_"
            >
                {selectedEvent && (
                    <EventCard
                        title={selectedEvent.title}
                        description={selectedEvent.description}
                        date={selectedEvent.date}
                        time={selectedEvent.time}
                        location={selectedEvent.location}
                        imageSrc={getImage(selectedEvent.title)}
                        data-oid="glvn7cx"
                    />
                )}
                <div className="flex justify-center" data-oid="_uzb6g8">
                    <button
                        onClick={closeModal}
                        className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition-colors"
                        data-oid="g.vigvw"
                    >
                        Close
                    </button>
                </div>
            </Modal>
        </div>
    );
}
