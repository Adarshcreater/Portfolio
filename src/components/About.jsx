import { motion } from "framer-motion";

export default function About() {
return (
    <section id="about" className="py-28 px-6 bg-black">
    <div className="max-w-4xl mx-auto">
        <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        >
        <h2 className="text-4xl md:text-5xl font-semibold mb-10">
            Engineering systems that businesses rely on.
        </h2>

        <div className="space-y-6 text-lg text-gray-400 leading-relaxed">
        <p>
            I specialize in building backend-first, AI-integrated web platforms
            designed for performance, reliability, and long-term scalability.
            My work focuses on solving real operational problems — not demos.
        </p>

        <p>
            From designing RESTful architectures and database-optimized
            workflows to integrating AI for automation and decision support,
            I approach every system with production readiness in mind.
            </p>

        <p>
            I care deeply about clean architecture, predictable performance,
            and building products that teams can confidently scale and
            maintain over time.
        </p>
        </div>
        </motion.div>
    </div>
    </section>
    );
}
