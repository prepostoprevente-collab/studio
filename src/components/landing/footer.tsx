export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-6 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Prevente Engenharia. Todos os direitos reservados.</p>
        <p>PERSONAL PREPOSTO é uma solução Prevente Engenharia.</p>
      </div>
    </footer>
  );
}
