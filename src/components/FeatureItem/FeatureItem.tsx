import Image from 'next/image';

interface FeatureItemProps {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureItem({ icon, title, description }: FeatureItemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <Image 
        src={icon} 
        alt={title} 
        width={200} 
        height={200}
        className="rounded-lg"
      />
      <h3 className="mt-4 text-2xl font-bold text-black">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
