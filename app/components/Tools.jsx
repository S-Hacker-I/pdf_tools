import { FaFilePdf, FaCompress, FaCut, FaObjectGroup } from 'react-icons/fa';

const tools = [
  {
    icon: <FaObjectGroup className="text-4xl text-primary" />,
    title: 'Merge PDF',
    description: 'Combine multiple PDF files into one.',
  },
  {
    icon: <FaCut className="text-4xl text-primary" />,
    title: 'Split PDF',
    description: 'Extract pages from a PDF file.',
  },
  {
    icon: <FaCompress className="text-4xl text-primary" />,
    title: 'Compress PDF',
    description: 'Reduce the file size of your PDF.',
  },
  {
    icon: <FaFilePdf className="text-4xl text-primary" />,
    title: 'Convert to PDF',
    description: 'Convert other file formats to PDF.',
  },
];

const Tools = () => {
  return (
    <section className="py-20 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="card-body items-center text-center">
                {tool.icon}
                <h3 className="card-title">{tool.title}</h3>
                <p>{tool.description}</p>
                <div className="card-actions justify-end">
                  <a href={`/tools/${tool.title.toLowerCase().replace(/\s+/g, '-')}`} className="btn btn-primary btn-sm mt-4">Use Tool</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;