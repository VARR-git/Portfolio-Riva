import Image from "next/image";
import DecryptedText from "@/src/components/ReactBits/DecryptedText";

export default function Page() {
    return (
        <main>
            <DecryptedText 
            text="Selamat Datang di Portfolio Riva"
            animateOn="click"
            revealDirection="start"
            speed={70}
            maxIterations={10}
            sequential
            />
        </main>
    );
}