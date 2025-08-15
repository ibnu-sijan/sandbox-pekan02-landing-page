import TestimonialCard from "./testimonial-card";

export function TestimonialSection()
{
    return(
        <section className="mt-24">
            <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Apa Kata Mereka</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <TestimonialCard
                    imageSrc="/images/avatar01.png"
                    name="Andrian Widiasmo"
                    role="Penjual Emas Batangan"
                    quote="Dengan built-in microphone, memudahkan komunikasi dengan rekan bisnis dan klien. Senantiasa terhubung dan tidak pernah notifikasi penting terlewatkan."
                />
                <TestimonialCard
                    imageSrc="/images/avatar02.png"
                    name="Hana Graciella Ong"
                    role="Astronot"
                    quote="Dengan harga terjangkau, daya tahannya luar biasa hebat. Di lingkungan dengan tekanan 5G masih berfungsi dengan baik. "
                />
                <TestimonialCard
                    imageSrc="/images/avatar01.png"
                    name="Deden Maryono"
                    role="Perenang Antar Samudera"
                    quote="Performa okay, dipakai berenang bolak-balik samudera atlantik dan samudera hindia non-stop tidak masalah. Menyelam sampai 50m pun masih okay."
                />
                <TestimonialCard
                    imageSrc="/images/avatar02.png"
                    name="Lidya Rahayu Santika"
                    role="Penjual Sayur Keliling Eropa"
                    quote="Jualan sayur tidak pernah nyasar lagi dengan fitur built-in GPS yang super handal. Semua perjalanan seperti ditemani personal navigator."
                />
            </div>
        </section>
    );
}