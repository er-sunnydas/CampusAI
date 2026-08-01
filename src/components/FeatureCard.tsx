type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="border border-gray-700 rounded-xl p-6 hover:border-blue-500 transition">
      <h2 className="text-2xl font-bold mb-3">
        {title}
      </h2>

      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
}