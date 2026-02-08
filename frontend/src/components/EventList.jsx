import { useEffect, useState } from 'react';
import axios from 'axios';

export default function EventList() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        axios.get('/api/events')
            .then(res => setEvents(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="event-list">
            <h2>Upcoming Events</h2>
            <div className="grid">
                {events.map(event => (
                    <div key={event.id} className="card">
                        <h3>{event.title}</h3>
                        <p>{event.description}</p>
                        <small>{new Date(event.date).toLocaleString()}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}
