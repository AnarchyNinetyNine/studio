export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-6 text-center text-secondary-foreground md:px-6">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} MCIITAIC. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
