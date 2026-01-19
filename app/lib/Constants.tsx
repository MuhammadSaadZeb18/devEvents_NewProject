export type EventItem = {
  title: string;
  image: string;
  slug: string;
  date: string;
  time: string;
  location: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Conf",
    slug: "react-conf-2026",
    location: "San Francisco, USA",
    date: "March 18–19, 2026",
    time: "9:00 AM – 6:00 PM",
  },
  {
    image: "/images/event2.png",
    title: "Google I/O",
    slug: "google-io-2026",
    location: "Mountain View, USA",
    date: "May 20–22, 2026",
    time: "10:00 AM – 5:00 PM",
  },
  {
    image: "/images/event3.png",
    title: "JSConf",
    slug: "jsconf-asia-2026",
    location: "Singapore",
    date: "June 12–13, 2026",
    time: "9:30 AM – 6:30 PM",
  },
  {
    image: "/images/event4.png",
    title: "Global Hackathon",
    slug: "global-hackathon-2026",
    location: "Online (Worldwide)",
    date: "April 5–7, 2026",
    time: "48 Hours (Non-Stop)",
  },
  {
    image: "/images/event5.png",
    title: "Next.js Conf",
    slug: "nextjs-conf-2026",
    location: "Austin, USA",
    date: "October 8, 2026",
    time: "10:00 AM – 4:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "AI & Dev Summit",
    slug: "ai-dev-summit-2026",
    location: "Berlin, Germany",
    date: "July 21–23, 2026",
    time: "9:00 AM – 5:30 PM",
  },
];
