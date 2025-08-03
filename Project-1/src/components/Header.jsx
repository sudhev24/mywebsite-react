function Header() {
  return (
    <header
    className="h-96 bg-cover bg-center flex items-center justify-center"
    style={{
        backgroundImage: "url(https://cdn.pixabay.com/photo/2016/10/11/21/43/geometric-1732847_1280.jpg)"
    }
    }
    >
        <h1 className="text-4xl font-bold bg-black/50 rounded-lg backdrop-blur-sm p-4 text-white">🚀 Welcome to My Website</h1>
    </header>
  );
}

export default Header;
