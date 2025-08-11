import { FaMagic, FaBolt, FaShieldAlt } from 'react-icons/fa';

const features = [
  {
    icon: <FaMagic className="text-4xl text-primary" />,
    title: 'Easy to Use',
    description: 'Simply drag and drop your files to start. No complicated menus or settings to worry about.',
  },
  {
    icon: <FaBolt className="text-4xl text-primary" />,
    title: 'Fast Processing',
    description: 'Our powerful servers process your files in seconds, so you can get your work done faster.',
  },
  {
    icon: <FaShieldAlt className="text-4xl text-primary" />,
    title: 'Secure & Private',
    description: 'We respect your privacy. All files are deleted from our servers after one hour.',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                {feature.icon}
                <h3 className="card-title">{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;