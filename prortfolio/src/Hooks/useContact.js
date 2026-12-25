
import { useState } from "react";
import toast from "react-hot-toast";

export const useContact = () => {
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !userData.name.trim() ||
            !userData.email.trim() ||
            !userData.subject.trim() ||
            !userData.message.trim()
        ) {
            toast.error("Please fill all fields");
            return;
        }

        const oldMessages = JSON.parse(localStorage.getItem("messages")) || [];
        const newMessage = { ...userData, id: Date.now() };

        localStorage.setItem(
            "messages",
            JSON.stringify([...oldMessages, newMessage])
        );

        toast.success("Message saved successfully!");

        setUserData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return { userData, setUserData, handleSubmit };
};
