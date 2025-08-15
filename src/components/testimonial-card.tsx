import Image from "next/image";

interface TestimonialCardProps
{
    imageSrc: string;
    name: string;
    role: string;
    quote: string;
    color?: string;
}


export default function TestimonialCard({imageSrc, name, role, quote, color}: TestimonialCardProps)
{
    return(
        <div className={`${color || "bg-background"} p-8 rounded-lg flex flex-col items-center text-center border border-gray-500 dark:border-gray-50 dark:hover:shadow-gray-300`}>
            <Image src={imageSrc} alt={`Photo of ${name}`} width={80} height={80} className="rounded-full mb-4 border-2 border-slate-600" />
            <q className="text-slate-700 dark:text-slate-300 italic mb-6">{quote}</q>
            <div>
                <strong className="font-bold text-lg">{name}</strong>
                <p className="text-sm text-slate-600 dark:text-slate-400">{role}</p>
            </div>
        </div>
    );
}