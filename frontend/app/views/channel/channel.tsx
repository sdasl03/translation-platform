
import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function Channel() {
    let { channelId } = useParams();

    let [messages, setMessages] = useState<string[]>([]);

    useEffect(() => {
        const socket = new WebSocket(`ws://localhost:8080/channel/${channelId}`);
        socket.onopen = () => {
            console.log("WebSocket connection opened");
        };
        socket.onmessage = (event) => {
            setMessages((prevMessages) => [...prevMessages, event.data.toString()]);
        };
        socket.onclose = () => {
            console.log("WebSocket connection closed");
        };
        return () => socket.close();
    }, [channelId, setMessages]);

    return <main>
        <h1>Channel {channelId}</h1>
        <ul>
            {messages.map((message, index) => (
                <li key={index}>{message}</li>
            ))}
        </ul>
    </main>
}

