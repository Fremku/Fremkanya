import Link from "next/link";

export default function Footer() {
    return (
        <footer className="mt-20 py-12 px-8 border-t border-[var(--glass-border)]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-2">STUDENT CYBER</h3>
                    <p className="opacity-60 text-sm">Building the future, one line of code at a time.</p>
                </div>

                <div className="flex gap-6">
                    <Link href="#" className="opacity-60 hover:opacity-100 transition-opacity">Twitter</Link>
                    <Link href="https://github.com/Fremku" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">GitHub</Link>
                    <Link href="https://www.linkedin.com/in/kanya-hmonthong-35a7a8395/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity">LinkedIn</Link>
                </div>

                <p className="opacity-60 text-sm">© {new Date().getFullYear()} All rights reserved.</p>
            </div>
        </footer>
    );
}
