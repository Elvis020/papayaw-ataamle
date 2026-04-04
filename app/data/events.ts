// Centralized events/shows data
// When events are added, they will automatically appear in:
// - Navigation (Shows link)
// - Homepage (Upcoming Shows section + buttons)
// - /shows page

export interface Show {
  date?: string; // Optional for recurring events
  year?: string; // Optional for recurring events
  venue: string;
  city: string;
  location?: string; // Full address
  rate?: string; // Ticket price
  recurring?: {
    schedule: string; // e.g., "Every Thursday", "Weekly", "Monthly"
    time?: string; // e.g., "7:30 PM"
  };
  flyer?: string; // Path to flyer image (relative to /public)
  ticketLink?: string; // Optional ticket URL
}

// Set to empty array when no events are scheduled
export const upcomingShows: Show[] = [
  {
    venue: "2927 Comedy Club",
    city: "Accra",
    location: "2927 Temera Street",
    rate: "GHS 50",
    recurring: {
      schedule: "Every Thursday",
      time: "7:30 PM",
    },
    flyer: "/images/shows/ComedyClub.webp",
    ticketLink: "#", // Replace with actual ticket link
  },
  {
    date: "April 5",
    year: "2026",
    venue: "Anointed & Funny – High Laugh Experience",
    city: "Accra",
    location: "Perez Chapel, Dzorwulu Junction",
    rate: "Free",
    flyer: "/images/shows/Anointed funny.jpeg",
  },
  {
    date: "April 18",
    year: "2026",
    venue: "Turd Talks 2.0 – An Oh Joo Comedy Experience",
    city: "Accra",
    location: "College of Physicians & Surgeons, Ridge",
    rate: "GHS 150 – GHS 300",
    flyer: "/images/shows/Turd talks.jpeg",
  },
];

// Filter out non-recurring shows whose date has passed
function filterExpiredShows(shows: Show[]): Show[] {
  const now = new Date();
  now.setHours(23, 59, 59, 999); // Include the entire event day

  return shows.filter((show) => {
    // Recurring events never expire
    if (show.recurring) return true;
    // Events without a date/year are kept
    if (!show.date || !show.year) return true;

    const eventDate = new Date(`${show.date} ${show.year}`);
    return eventDate >= now;
  });
}

export const activeShows = filterExpiredShows(upcomingShows);

// Helper to check if there are any events
export const hasEvents = activeShows.length > 0;
