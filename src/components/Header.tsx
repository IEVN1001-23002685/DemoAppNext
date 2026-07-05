"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="relative flex justify-center">
            <nav
                className="sticky flex items-center justify-between w-11/12 px-4 mx-4 my-2 bg-gray-200 rounded-full md:px-8"
                role="navigation"
                aria-label="Navegación principal"
            >
                <Link href="/" aria-label="Ir al inicio">
                    <Image
                        src="/icons/HospitalDrRaulHernadez_horizontal.svg"
                        alt="Hospital Logo"
                        width={350}
                        height={75}
                    />
                </Link>

                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Abrir menú de navegación"
                    className="p-2 focus:outline-none text-primary md:hidden"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="30"
                        height="30"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                    >
                        <path
                            fillRule="evenodd"
                            d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                        />
                    </svg>
                </button>

                <ul
                    className={`absolute left-0 flex-col items-center w-full gap-6 py-6 mt-4 font-medium bg-gray-200 top-full rounded-4xl 
          ${open ? "flex" : "hidden"} 
          md:static md:flex md:flex-row md:w-auto md:gap-8 md:mt-0 md:bg-gray-100 md:py-3 md:px-4`}
                    aria-label="Menú de navegación"
                >
                    <li>
                        <Link href="/servicios" className="text-sm text-tertiary">
                            Servicios
                        </Link>
                    </li>
                    <li>
                        <Link href="/directorio-medico" className="text-sm text-tertiary">
                            Directorio Médico
                        </Link>
                    </li>
                    <li>
                        <Link href="/nosotros" className="text-sm text-tertiary">
                            Quiénes somos
                        </Link>
                    </li>
                </ul>

                <button className="hidden px-2 py-2 text-sm font-medium bg-gray-100 border-2 border-gray-300 cursor-pointer rounded-4xl md:block">
                    Contáctanos
                </button>
            </nav>
        </header>
    );
}