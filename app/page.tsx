import React from "react";
import ExploreBtn from "./components/ExploreBtn";
import EventCard from "./components/EventCard";

import { events } from "../app/lib/Constants";

const Home = () => {
  return (
    <section>
      <h1 className="text-center capitalize">
        The hub for every dev <br /> Event You cant't miss
      </h1>
      <p className="text-center mt-5">
        Hackthons,meetups and conferneces .all in one place
      </p>
      <ExploreBtn />
      <div className="mt-20 space-y-7 ">
        <h3>Featured Events</h3>
        <ol className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Home;
