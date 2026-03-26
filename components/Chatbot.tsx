"use client";
import { useState } from "react";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ role: "ai", text: "Selam! Premium Rent asistanıyım. Sana uygun bir araç bulalım mı?" }]);

    const askAi = (q: string) => {
        setMessages([...messages, { role: "user", text: q }]);
        setTimeout(() => {
            let reply = "Harika seçim! Araçlar sayfamızda tam sana göre modeller var. Hemen incelemek ister misin?";
            if (q.includes("ucuz")) reply = "Senin için en ekonomik araçları 'Araçlar' sayfamızda fiyata göre sıralayabilirsin kral!";
            setMessages(prev => [...prev, { role: "ai", text: reply }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[100] text-black">
            {isOpen ? (
                <div className="bg-white w-80 h-96 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-gray-100">
                    <div className="bg-blue-600 p-4 text-white font-black flex justify-between items-center">
                        <span>AI DESTEK</span>
                        <button onClick={() => setIsOpen(false)}>×</button>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm scrollbar-hide">
                        {messages.map((m, i) => (
                            <div key={i} className={`${m.role === 'ai' ? 'bg-gray-100 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl' : 'bg-blue-50 ml-auto rounded-tl-2xl rounded-bl-2xl rounded-br-2xl'} p-3 max-w-[80%] font-medium`}>
                                {m.text}
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t grid grid-cols-2 gap-2">
                        <button onClick={() => askAi("En ucuz araç hangisi?")} className="text-[10px] font-bold bg-gray-50 p-2 rounded-lg hover:bg-blue-50 transition uppercase">En Ucuz Araç?</button>
                        <button onClick={() => askAi("Nasıl kiralarım?")} className="text-[10px] font-bold bg-gray-50 p-2 rounded-lg hover:bg-blue-50 transition uppercase">Nasıl Kiralarım?</button>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-blue-600 text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-2xl hover:scale-110 transition active:scale-95"
                >
                    💬
                </button>
            )}
        </div>
    );
}