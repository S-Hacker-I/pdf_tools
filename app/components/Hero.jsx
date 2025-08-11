import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md"
        >
          <h1 className="text-5xl font-bold">Free and Simple PDF Tools</h1>
          <p className="py-6">Merge, split, compress, convert, and edit your PDF files with ease. Get your documents in order without any cost or hassle.</p>
          <button className="btn btn-primary">Get Started Now</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;