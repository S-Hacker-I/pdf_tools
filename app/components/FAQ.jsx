const faqs = [
  {
    question: 'Is this service completely free?',
    answer: 'Yes, our PDF tools are completely free to use. There are no hidden charges or subscription fees.',
  },
  {
    question: 'Do I need to register to use the tools?',
    answer: 'No, you can use all our tools without creating an account. We believe in providing a hassle-free experience.',
  },
  {
    question: 'Are my files secure?',
    answer: 'We prioritize your privacy and security. All files you upload are automatically deleted from our servers after one hour.',
  },
  {
    question: 'What devices can I use your tools on?',
    answer: 'Our website is fully responsive, so you can use our PDF tools on your desktop, tablet, or smartphone.',
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} tabIndex={0} className="collapse collapse-plus border border-base-300 bg-base-200 rounded-box mb-2">
              <div className="collapse-title text-xl font-medium">
                {faq.question}
              </div>
              <div className="collapse-content">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;