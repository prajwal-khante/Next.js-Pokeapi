import './globals.css';

export const metadata = {
  title: 'Pokémon Viewer',
  description: 'Browse Pokémon using PokeAPI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-chatgpt-bg text-white">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-6 text-center">
            <h1 className="text-3xl font-bold">Pokémon Viewer</h1>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
