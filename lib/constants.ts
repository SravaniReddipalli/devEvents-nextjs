export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

// Image files live in `public/images/*` and should be referenced with "/images/..."
export const events: EventItem[] = [
  {
    title: "FOSDEM 2026",
    image: "/images/event1.png",
    slug: "fosdem-2026",
    location: "ULB Solbosch Campus, Brussels, Belgium",
    date: "Feb 7–8, 2026",
    time: "09:00–18:00 CET",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event2.png",
    slug: "google-io-2026",
    location: "Shoreline Amphitheatre, Mountain View, CA",
    date: "May 13–14, 2026",
    time: "10:00–17:00 PT",
  },
  {
    title: "WWDC 2026",
    image: "/images/event3.png",
    slug: "wwdc-2026",
    location: "Apple Park (and online), Cupertino, CA",
    date: "Jun 8–12, 2026",
    time: "10:00 PT (Keynote)",
  },
  {
    title: "KubeCon + CloudNativeCon North America 2026",
    image: "/images/event4.png",
    slug: "kubecon-na-2026",
    location: "Seattle, WA",
    date: "Oct 19–22, 2026",
    time: "09:00–17:30 PT",
  },
  {
    title: "PyCon US 2026",
    image: "/images/event5.png",
    slug: "pycon-us-2026",
    location: "Salt Lake City, UT",
    date: "Apr 22–30, 2026",
    time: "08:30–18:00 MT",
  },
  {
    title: "ETHGlobal Hackathon (Spring 2026)",
    image: "/images/event6.png",
    slug: "ethglobal-hackathon-spring-2026",
    location: "New York City, NY",
    date: "Mar 20–22, 2026",
    time: "Hacking: Fri 18:00 → Sun 12:00 ET",
  },
];


