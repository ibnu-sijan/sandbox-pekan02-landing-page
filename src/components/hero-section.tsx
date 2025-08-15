import Image from "next/image";

export default function HeroSection()
{
    return (
      <section className="text-center">
        <Image src="/images/watches.jpg" alt="Smartwatch product image" width={700} height={300} className="mx-auto mb-8 w-xl h-80" />
        <h1 className="text-3xl md:text-5xl text-slate-900 dark:text-white font-extrabold tracking-tight mb-8">Star Watch 5</h1>
        <h2 className="text-2xl md:text-4xl text-slate-900 dark:text-slate-200 font-extrabold tracking-tight">Asisten cerdas untuk aktivitas Anda sehari-hari</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-700 dark:text-slate-400">
          Dapatkan pengalaman terhubung tanpa batas dan pantauan kesehatan yang tidak seperti sebelumnya dalam keelokan yang menyatu dengan teknologi.
        </p>
        <button type="button" className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors cursor-pointer">Beli Sekarang</button>
      </section>
    );
}