// app/components/BtnAssistant.js
"use client";
import { useState, useEffect } from "react";

export default function BtnAssistant() {
    // const [isActive, setIsActive] = useState(false);
    const [state, setState] = useState("inactive");

    useEffect(() => {
        let timer;
        if (state === "ecoute") {
            timer = setTimeout(() => setState("traitement"), 5000); // Désactive après 5 secondes
        }

        if (state === "traitement") {
            timer = setTimeout(() => setState("inactive"), 3000); // Désactive après 3 secondes
        }

        return () => clearTimeout(timer);
    }, [state]);

    return (
        <div className="flex items-center gap-4">
            <button onClick={() => {
                if (state === "inactive") setState("ecoute");
            }}
                className="relative w-8 h-8 rounded-full bg-brun flex items-center justify-center focus:outline-none hover:bg-orange-500"
            >
                {/* ondes visible en mode "ecoute" */}
                {state === "ecoute" && (
                    <>
                        <span className="absolute w-full h-full rounded-full border-4 border-brun animate-ping"></span>
                        <span className="absolute w-full h-full rounded-full border-4 border-brun animate-pulse" style={{ animationDelay: "0.3s" }}></span>
                    </>
                )}

                {/* cercle central */}
                <span className="absolute w-4 h-4 rounded-full bg-jaune"></span>
            </button>
            <p className="text-brun">
                {state === "inactive" && "Cliquez pour activer l'assistant"}
                {state === "ecoute" && "Je vous écoute"}
                {state === "traitement" && "Traitement en cours..."}
            </p>
        </div>
    );
}