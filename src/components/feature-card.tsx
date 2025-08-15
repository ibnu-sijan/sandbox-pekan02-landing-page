interface FeatureCardProps
{
    icon: React.ReactNode;
    title: string;
    description: string;
}

export default function FeatureCard({icon, title, description}: FeatureCardProps)
{
    return(
        <div className="bg-background rounded-lg p-6 text-center border shadow hover:shadow-2xl">
            <div className="flex justify-center items-center size-12 rounded-full mx-auto mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">
                {title}
            </h3>
            <p className="text-slate-700 dark:text-slate-300">
                {description}
            </p>
        </div>
    );
}