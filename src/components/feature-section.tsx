import FeatureCard from "./feature-card";
import { BatteryIcon, BellIcon, HeartIcon } from "./icons";

export function FeatureSection()
{
    return(
      <section className="mt-20">
        <h2 className="text-3xl font-bold dark:text-white text-center mb-10">Fitur Unggulan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard icon={<HeartIcon className="size-12 text-red-500" />} title="Pemantauan Kesehatan" description="Pantau detak jantung, pola tidur, dan aktivitas harian Anda 24/7."  />
          <FeatureCard icon={<BatteryIcon className="size-12 text-red-500" />} title="Solar Charging" description="Baterai tahan lama ditambah fitur solar charging yang menghilangkan kekhawatiran kehabisan daya saat beraktivitas di luar ruangan."  />
          <FeatureCard icon={<BellIcon className="size-12 text-red-500" />} title="Notifikasi Aplikasi" description="Terima panggilan, pesan teks, dan notifikasi aplikasi pada pergelangan tangan Anda. Tak perlu khawatir hal penting terlewatkan."  />
        </div>
      </section>
    );
}