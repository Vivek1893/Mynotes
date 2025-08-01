const features = [
    { title: "All Semester Books", icon: "📚", description: "Get all the necessary books for every semester in one place." },
    { title: "All Year Papers", icon: "📄", description: "Access previous year question papers for better exam preparation." },
    { title: "Important Notes", icon: "📝", description: "Well-structured notes to help you study efficiently." },
    { title: "Viva Questions", icon: "🎤", description: "Prepare for your viva with commonly asked questions." },
    { title: "All Subject Experiments", icon: "🧪", description: "Practical experiments and guides for all subjects." },
    { title: "Semester-wise Projects", icon: "💻", description: "Project ideas and resources categorized by semester." },
  ];
  
  const FeaturesSection = () => {
    return (
      <section className="py-12 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="h-40 p-6 bg-white shadow-md rounded-xl flex items-center space-x-4 
                border-4 border-transparent bg-clip-padding relative before:absolute before:inset-0 
                before:bg-gradient-to-r before:from-blue-500 before:to-purple-500 before:rounded-xl 
                before:-z-10"
              >
                <span className="text-5xl">{feature.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default FeaturesSection;
  