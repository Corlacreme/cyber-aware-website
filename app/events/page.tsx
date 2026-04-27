// app/events/page.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Calendar from 'react-calendar';
import Modal from 'react-modal';
import { 
    Loader2, 
    Calendar as CalendarIcon, 
    MapPin, 
    Clock, 
    Search, 
    X, 
    ChevronRight, 
    Star, 
    Info,
    ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/src/components/ui/button';
import { CalendarEvent } from '@/src/types';
import Image from 'next/image';

// Define the Event structure
interface EventData extends CalendarEvent {
    // Map or extend for frontend-specific UI state
    date: string; // Used for existing sort/filter logic
    time: string;
}

// Types for react-calendar's onChange callback value, aligning with react-calendar's own types.
type ValuePiece = Date | null;
type CalendarValue = ValuePiece | ValuePiece[]; // This resolves to: Date | null | (Date | null)[]

// Modern EventCard with animations and better typography
const SafeEventCard = ({ title, description, date, time, location, imageSrc, favorite, onClick, ...props }: any) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
        className="group bg-card rounded-2xl shadow-sm hover:shadow-xl border border-border overflow-hidden h-full flex flex-col cursor-pointer"
        onClick={onClick}
        {...props}
    >
        <div className="relative h-52 w-full overflow-hidden">
            <Image
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                width={400}
                height={300}
            />
            <div className="absolute top-4 right-4 flex gap-2">
                {favorite && (
                    <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                )}
                <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm text-xs font-semibold text-purple-700">
                    {location.includes('Online') ? 'Virtual' : 'In-Person'}
                </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="text-white text-sm font-medium flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    {new Date(date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
            </div>
        </div>
        <div className="p-6 flex-grow flex flex-col relative">
            <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-purple-600 transition-colors line-clamp-2">
                {title}
            </h3>
            <p className="text-muted-foreground mb-6 line-clamp-2 flex-grow text-sm leading-relaxed">
                {description}
            </p>
            
            <div className="space-y-3 text-sm text-muted-foreground mt-auto pt-4 border-t border-border">
                <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-purple-600" />
                    <span>{time}</span>
                </div>
                <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                    <span className="truncate">{location}</span>
                </div>
                <div className="flex items-center justify-end mt-2 text-purple-600 font-medium group-hover:translate-x-1 transition-transform">
                    View Details <ChevronRight className="w-4 h-4 ml-1" />
                </div>
            </div>
        </div>
    </motion.div>
);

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
    const imageMap: { [key: string]: string } = {
        'Cybersecurity Workshop': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
        'Data Privacy Seminar': 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000',
        'Phishing Awareness Training': 'https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1000',
    };
    return imageMap[title] || 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=1000';
};

const getEventsForDateOrLater = (allEvents: EventData[], selectedDate: Date): EventData[] => {
    return sortEventsByDate(
        allEvents.filter((event) => new Date(event.date) >= selectedDate), // Ensure date comparison is robust
        true,
    );
};

const EVENTS_PER_PAGE = 3;

export default function EventsPage() {
    const [events, setEvents] = useState<EventData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [favoriteEventsPage, setFavoriteEventsPage] = useState(0);
    const [pastEventsPage, setPastEventsPage] = useState(0);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
    const [selectedDatePage, setSelectedDatePage] = useState(0);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('/api/events');
                if (!response.ok) throw new Error('Failed to fetch events');
                const data = await response.json();
                setEvents(data);
            } catch (err) {
                setError('Failed to load events. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    useEffect(() => {
        // Check if the document is available (client-side)
        if (typeof document !== 'undefined') {
            Modal.setAppElement('body');
        }
    }, []);

    // Filter events based on search query
    const filteredEvents = useMemo(() => {
        if (!searchQuery) return events;
        const lowerQuery = searchQuery.toLowerCase();
        return events.filter(event => 
            event.title.toLowerCase().includes(lowerQuery) || 
            event.description.toLowerCase().includes(lowerQuery) ||
            event.location.toLowerCase().includes(lowerQuery)
        );
    }, [events, searchQuery]);

    // Memoized data for performance
    const pastEvents = useMemo(() => getPastEvents(filteredEvents), [filteredEvents]);
    const favoriteEvents = useMemo(() => getFavoriteEvents(filteredEvents), [filteredEvents]);
    const eventsForSelectedDate = useMemo(
        () => getEventsForDateOrLater(filteredEvents, selectedDate),
        [filteredEvents, selectedDate],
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

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-purple-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading events...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center text-red-600 p-4 bg-white rounded-lg shadow-md">
                    <p>{error}</p>
                    <button 
                        onClick={() => window.location.reload()} 
                        className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div
            className="min-h-screen bg-background font-sans"
        >
            {/* Hero Section */}
            <section
                className="relative bg-slate-900 py-24 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40 z-0" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay z-0" />
                
                <div
                    className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center text-white"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-white text-sm font-medium mb-4 border border-white/20">
                            Community &amp; Learning
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                            Cybersecurity <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Events</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Connect with experts, attend workshops, and stay ahead of the curve with our curated list of cybersecurity events.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-full max-w-xl relative"
                    >
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-11 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl leading-5 text-white placeholder-slate-400 focus:outline-none focus:bg-white/20 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all shadow-lg"
                                placeholder="Search events by title, topic, or location..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <Button 
                                    onClick={() => setSearchQuery('')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white"
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            )}
                        </div>
                    </motion.div>

                    <div className="mt-8 flex gap-8 text-slate-400 text-sm font-medium">
                        <div className="flex items-center"><CalendarIcon className="w-4 h-4 mr-2 text-white" /> {events.length} Total Events</div>
                        <div className="flex items-center"><Star className="w-4 h-4 mr-2 text-yellow-400" /> {favoriteEvents.length} Favorites</div>
                    </div>
                </div>
            </section>

            {/* No Events Found Handling */}
            {!loading && filteredEvents.length === 0 && (
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="bg-card rounded-2xl p-12 shadow-sm border border-border max-w-2xl mx-auto">
                            <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="w-8 h-8 text-slate-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-card-foreground mb-2">No Events Found</h2>
                            <p className="text-muted-foreground mb-6">
                                We couldn&apos;t find any events matching &quot;{searchQuery}&quot;. Try adjusting your search terms or browse all events.
                            </p>
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="text-purple-600 font-medium hover:text-purple-700 flex items-center justify-center"
                            >
                                Clear Search <X className="w-4 h-4 ml-1" />
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {/* Favorite Events Section */}
            {favoriteEvents.length > 0 && (
                <section className="py-16 bg-background" data-oid="7x-tx9x">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="o5gox8v">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                            <h2
                                    className="text-3xl font-bold text-foreground flex items-center"
                                    data-oid="9fyidah"
                                >
                                    <Star className="w-8 h-8 text-yellow-500 mr-3 fill-yellow-500" />
                                    Featured Events
                                </h2>
                                <p className="text-muted-foreground mt-2">Highly rated and recommended by the community</p>
                            </div>
                        </div>
                        
                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                            data-oid="fb9pp4y"
                        >
                            <AnimatePresence>
                            {paginatedFavoriteEvents.map((event, index) => (
                                <SafeEventCard
                                    key={index}
                                    title={event.title}
                                    description={event.description}
                                    date={event.date}
                                    time={event.time}
                                    location={event.location}
                                    imageSrc={getImage(event.title)}
                                    favorite={event.favorite}
                                    onClick={() => openModal(event)}
                                    data-oid="bm9s8y2"
                                />
                            ))}
                            </AnimatePresence>
                        </div>
                        {favoriteEvents.length > EVENTS_PER_PAGE &&
                            favoriteEvents.length > (favoriteEventsPage + 1) * EVENTS_PER_PAGE && (
                                <div className="text-center mt-8" data-oid="rmfs-oi">
                                    <button
                                        onClick={loadMoreFavoriteEvents}
                                        className="bg-card border border-border text-card-foreground px-6 py-2 rounded-full hover:bg-accent transition-colors font-medium shadow-sm"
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
            <section className="py-20 bg-muted/30" data-oid="dsd9f_o">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="txzw26.">
                    <div className="mb-12" data-oid="smdpipz">
                        <h2
                            className="text-3xl font-bold text-foreground flex items-center"
                            data-oid="i0mfe0a"
                        >
                            <CalendarIcon className="w-8 h-8 text-primary mr-3" />
                            Event Discovery
                        </h2>
                        <p className="text-muted-foreground mt-2">Select a date to see what&apos;s happening</p>
                    </div>
                    
                    <div className="lg:flex lg:gap-12" data-oid="d5px5ee">
                        <div className="lg:w-1/3 mb-8 lg:mb-0" data-oid=".gzbt7b">
                            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border sticky top-24">
                                <Calendar
                                    onChange={handleCalendarChange}
                                    value={selectedDate}
                                    className="w-full border-none font-sans"
                                    tileClassName="rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 p-2"
                                    activeStartDate={selectedDate}
                                    data-oid="bj6qwv6"
                                />
                            </div>
                        </div>
                        
                        <div className="lg:w-2/3" data-oid="qp2jb2e">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-foreground">
                                    Events for {selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                                </h3>
                                <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                                    {paginatedEventsForSelectedDate.length} events
                                </span>
                            </div>

                            {paginatedEventsForSelectedDate.length > 0 ? (
                                <div className="space-y-4" data-oid="bk0m1vt">
                                    {paginatedEventsForSelectedDate.map((event, index) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            key={index}
                                            className="group block w-full bg-card p-5 rounded-xl shadow-sm hover:shadow-md border border-border transition-all cursor-pointer"
                                            onClick={() => openModal(event)}
                                            data-oid="9snl5k_"
                                        >
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="text-lg font-bold text-card-foreground group-hover:text-purple-600 transition-colors mb-2" data-oid="8nzji3-">{event.title}</h4>
                                                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                                        <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {event.time}</span>
                                                        <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {event.location}</span>
                                                    </div>
                                                </div>
                                                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-purple-600 transition-colors" />
                                            </div>
                                        </motion.div>
                                    ))}
                                    {eventsForSelectedDate.length > EVENTS_PER_PAGE &&
                                        eventsForSelectedDate.length >
                                            (selectedDatePage + 1) * EVENTS_PER_PAGE && (
                                            <div className="text-center mt-8" data-oid="0bb2dmv">
                                                <button
                                                    onClick={loadMoreEventsForSelectedDate}
                                                    className="text-purple-600 font-medium hover:text-purple-700"
                                                    data-oid="z3-kgck"
                                                >
                                                    Load More
                                                </button>
                                            </div>
                                        )}
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-card rounded-xl border border-dashed border-border" data-oid=":s5xcsd">
                                    <CalendarIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                    <p className="text-muted-foreground font-medium" data-oid="s54ll72">No events scheduled for this date.</p>
                                    <p className="text-muted-foreground/80 text-sm mt-1">Try selecting another date from the calendar.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Past Events Section */}
            {pastEvents.length > 0 && (
                <section className="py-16 bg-background border-t border-border" data-oid="_pwusws">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-oid="a9kkuuh">
                        <div className="mb-10" data-oid="0j4yr8v">
                            <h2
                                className="text-3xl font-bold text-foreground opacity-75"
                                data-oid="jpf-u4p"
                            >
                                Past Events
                            </h2>
                            <p className="text-muted-foreground mt-2">Events that have already taken place</p>
                        </div>
                        <div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                            data-oid="t1cvkzo"
                        >
                            {paginatedPastEvents.map((event, index) => (
                                <div key={index} className="opacity-75 hover:opacity-100 transition-opacity">
                                    <SafeEventCard
                                        title={event.title}
                                        description={event.description}
                                        date={event.date}
                                        time={event.time}
                                        location={event.location}
                                        imageSrc={getImage(event.title)}
                                        onClick={() => openModal(event)}
                                        data-oid="f23wq2j"
                                    />
                                </div>
                            ))}
                        </div>
                        {pastEvents.length > EVENTS_PER_PAGE &&
                            pastEvents.length > (pastEventsPage + 1) * EVENTS_PER_PAGE && (
                                <div className="text-center mt-8" data-oid="l7-w:tg">
                                    <button
                                        onClick={loadMorePastEvents}
                                        className="bg-muted text-muted-foreground px-6 py-2 rounded-full hover:bg-muted/80 transition-colors font-medium"
                                        data-oid="gaxceo:"
                                    >
                                        Load More
                                    </button>
                                </div>
                            )}
                    </div>
                </section>
            )}

            {/* Modal */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Event Details"
                className="bg-card rounded-2xl shadow-2xl max-w-2xl w-full mx-4 outline-none overflow-hidden"
                overlayClassName="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                data-oid="mb-jsi_"
            >
                {selectedEvent && (
                    <div className="flex flex-col max-h-[90vh]">
                        <div className="relative h-64 w-full shrink-0">
                            <Image
                                src={getImage(selectedEvent.title)}
                                alt={selectedEvent.title}
                                className="w-full h-full object-cover"
                                width={600}
                                height={400}
                            />
                            <Button 
                                onClick={closeModal}
                                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </Button>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{selectedEvent.title}</h2>
                                <div className="flex flex-wrap gap-4 text-white/90 text-sm">
                                    <span className="flex items-center"><CalendarIcon className="w-4 h-4 mr-2" /> {new Date(selectedEvent.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {selectedEvent.time}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="p-8 overflow-y-auto">
                            <div className="flex items-start gap-4 mb-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100 dark:border-purple-900/30">
                                <Info className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-1">Event Details</h4>
                                    <p className="text-sm text-purple-800 dark:text-purple-400">
                                        Location: {selectedEvent.location}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                                <h3 className="text-lg font-semibold text-foreground mb-3">About this Event</h3>
                                <p className="leading-relaxed whitespace-pre-line">{selectedEvent.description}</p>
                            </div>
                            
                            <div className="mt-8 flex justify-end gap-3">
                                <button
                                    onClick={closeModal}
                                    className="px-5 py-2.5 rounded-xl text-muted-foreground hover:bg-muted font-medium transition-colors"
                                >
                                    Close
                                </button>
                                <Link href={`/register/programs?event=${encodeURIComponent(selectedEvent.title)}`}>
                                    <button
                                        className="bg-purple-600 text-white px-5 py-2.5 rounded-xl hover:bg-purple-700 transition-colors font-medium shadow-lg shadow-purple-600/20 flex items-center"
                                    >
                                        Register Now <ArrowRight className="w-4 h-4 ml-2" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
