export default function Skills() {
    const skills = [
        { name: "React / Next.js", level: "Advanced", icon: "⚛️" },
        { name: "TypeScript", level: "Intermediate", icon: "📘" },
        { name: "Tailwind CSS", level: "Advanced", icon: "🎨" },
        { name: "Node.js", level: "Intermediate", icon: "🟢" },
        { name: "Python", level: "Intermediate", icon: "🐍" },
        { name: "UI/UX Design", level: "Intermediate", icon: "✨" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-8 py-20">
            <h2 className="section-title text-center">My Skills</h2>
            <p className="text-center opacity-60 max-w-2xl mx-auto mb-16 text-lg">
                Over the past few years, I've developed a diverse set of skills spanning across
                frontend, backend, and design.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {skills.map((skill) => (
                    <div key={skill.name} className="glass-card p-8 group hover:scale-[1.02] transition-transform duration-300">
                        <div className="text-4xl mb-6">{skill.icon}</div>
                        <h3 className="text-2xl font-bold mb-2">{skill.name}</h3>
                        <div className="flex items-center gap-3">
                            <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className={`h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000`}
                                    style={{ width: skill.level === "Advanced" ? "85%" : "65%" }}
                                />
                            </div>
                            <span className="text-sm font-semibold opacity-70">{skill.level}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
