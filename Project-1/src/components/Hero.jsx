function Hero() {
  return (
    <section className="bg-gray-100 text-center py-16">
        <img className="mx-auto rounded-lg shadow-lg" style={{
            width: "400px", height: "250px" , objectFit: "cover"
        }} src="https://codeop.tech/wp-content/uploads/2025/02/What-is-Coding.jpg" alt=""/>
        <h2 className="text-3xl font-bold mt-4">🎨Building Amazing UIs with React & Vite</h2>
        <p className="text-gray-600 mt-4">Fast,Light Weight, and Mordern Frontend development</p>
        <button className="text-white mt-4 bg-blue-400 px-6 py-2 rounded-lg hover:bg-blue-600 transition">🚀Get Started</button>
    </section>
  );
}

export default Hero;
