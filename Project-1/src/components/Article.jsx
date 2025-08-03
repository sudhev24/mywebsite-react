function Article() {
  return (
    <article className="container p-6 mx-auto">
        <h2 className="text-2xl font-bold">📰Latest News</h2>
        <div className="flex shadow bg-white p-4 mt-2 rounded-lg">
            <img className="rounded-lg" src="https://cdn.pixabay.com/photo/2017/06/26/19/03/news-2444778_1280.jpg" alt="" 
            style={{
                 width: "350px", height: "200px"
            }} 
            />
            <div className="ml-4">
                <h2 className="text-xl font-semibold">🚀Vite is Revolutionizing Frontend</h2>
                <p className="text-gray-600 mt-2">Vite is a next-gen frontend tool that delivers fast development.</p>
            </div>
        </div>
    </article>
  );
}

export default Article;
