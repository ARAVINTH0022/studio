export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-8 sm:flex-row sm:justify-end">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} Ashan Tech Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
