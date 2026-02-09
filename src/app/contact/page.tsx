export default function Contact() {
    return (
        <div className="max-w-7xl mx-auto px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-20">
                <div>
                    <h2 className="section-title">Get in Touch</h2>
                    <p className="text-xl opacity-70 mb-12">
                        Have a question or want to work together? I'm always open to discussing new projects,
                        creative ideas, or opportunities to be part of your visions.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 glass-card flex items-center justify-center text-xl text-primary">📧</div>
                            <div>
                                <h4 className="font-bold">Email Me</h4>
                                <p className="opacity-60">Fremmkuu@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 glass-card flex items-center justify-center text-xl text-secondary">📍</div>
                            <div>
                                <h4 className="font-bold">Location</h4>
                                <p className="opacity-60">Bangkok, Thailand</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-card p-10">
                    <form className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold opacity-60">Your Name</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold opacity-60">Email Address</label>
                                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold opacity-60">Message</label>
                            <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors resize-none" placeholder="Hey, I have a project in mind..."></textarea>
                        </div>
                        <button type="button" className="btn-primary w-full">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
