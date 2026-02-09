import Image from "next/image";

export default function About() {
    return (
        <div className="max-w-7xl mx-auto px-8 py-20">
            <h2 className="section-title">About Me</h2>

            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="aspect-square glass-card rotate-[-3deg] overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-20 group-hover:scale-110 transition-transform duration-700" />
                    <Image
                        src="/profile.jpg"
                        alt="Profile"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        priority
                    />
                </div>

                <div className="space-y-6 text-lg opacity-80 leading-relaxed">
                    <p>
                        Hi! I'm a student developer passionate about crafting beautiful and functional digital experiences.
                        My journey into coding started with curiosity and has grown into a deep-seated love for problem-solving
                        through technology.
                    </p>
                    <p>
                        Currently, I am pursuing my degree in Cyber Security while actively working on various side projects to
                        improve my skills in frontend development, UI/UX design, and scalable backend solutions.
                    </p>
                    <p>
                        When I'm not coding, you can find me exploring the latest design trends, participating in hackathons,
                        or contributing to open-source communities.
                    </p>

                    <div className="pt-6 grid grid-cols-2 gap-8 border-t border-[var(--glass-border)]">
                        <div>
                            <h4 className="font-bold text-xl text-primary mb-2">Education</h4>
                            <p className="text-sm">B.S. Cyber Security<br />2022 - 2026</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-xl text-secondary mb-2">Interest</h4>
                            <p className="text-sm">Web Dev, UI/UX,<br />Artificial Intelligence</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
