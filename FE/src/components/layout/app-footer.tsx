export function AppFooter() {
    return (
        <footer className="border-t px-6 py-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Coffee Manager
        </footer>
    );
}