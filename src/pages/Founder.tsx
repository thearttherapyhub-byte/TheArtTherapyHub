import { Navbar } from "@/components/Navbar";
import susanHeadshot from "@/assets/susan-day-headshot.jpg";
import susanFacilitator from "@/assets/susan-day-facilitator.jpg";
import { useInView } from "react-intersection-observer";

export default function Founder() {
  const { ref: titleRef, inView: titleInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: imageRef, inView: imageInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: introRef, inView: introInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: journeyRef, inView: journeyInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: missionRef, inView: missionInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: ctaRef, inView: ctaInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 
            ref={titleRef}
            className={`text-4xl font-bold text-center mb-12 text-primary transition-all duration-700 ${
              titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            The Founder
          </h1>
          
          <div ref={imageRef} className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Susan Day - Founder */}
            <div className={`flex flex-col items-center transition-all duration-700 delay-100 ${
              imageInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="w-full max-w-xs rounded-lg overflow-hidden shadow-lg mb-4 hover-scale transition-all duration-300">
                <img 
                  src={susanHeadshot} 
                  alt="Susan Day - The Founder" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <h2 className="text-2xl font-semibold text-center text-primary">Susan Day</h2>
              <p className="text-muted-foreground text-center">The Founder</p>
            </div>

            {/* Susan Day - Facilitator */}
            <div className={`flex flex-col items-center transition-all duration-700 delay-300 ${
              imageInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="w-full max-w-xs rounded-lg overflow-hidden shadow-lg mb-4 hover-scale transition-all duration-300">
                <img 
                  src={susanFacilitator} 
                  alt="Susan Day - Facilitator" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <h2 className="text-2xl font-semibold text-center text-primary">Susan Day</h2>
              <p className="text-muted-foreground text-center">Facilitator</p>
            </div>
          </div>

          {/* Bio Section */}
          <div className="space-y-8 max-w-4xl mx-auto">
            {/* Introduction */}
            <div 
              ref={introRef}
              className={`space-y-4 transition-all duration-700 ${
                introInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <p className="text-lg leading-relaxed">
                Welcome to <span className="text-primary font-semibold">The Art Therapy Resources Hub</span>, founded by <span className="text-primary font-semibold">Susan Day</span>, a passionate Mindful Arts Therapy Therapist dedicated to equipping healthcare professionals with creative tools that support emotional healing and resilience.
              </p>
              <p className="text-lg leading-relaxed">
                With years of experience designing accessible, therapeutic art activities, Susan understands the profound impact that creative expression has in mental health care. Her approach blends <span className="text-primary font-semibold">art therapy, mindfulness, and neuroscience</span>, providing professionals with evidence-based resources that can be seamlessly integrated into client sessions.
              </p>
            </div>

            {/* Personal Journey */}
            <div 
              ref={journeyRef}
              className={`space-y-4 transition-all duration-700 ${
                journeyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h3 className="text-2xl font-semibold text-primary">Her Journey</h3>
              <p className="text-lg leading-relaxed">
                Susan Day's passion for art therapy was shaped by her lifelong love for creativity and mindfulness. Before she turned seven, she had already traveled around the world twice, an experience that ignited her appreciation for diverse cultures and artistic expression. She always felt drawn to meditation and the way it could transform one's mindset, and when she discovered art therapy, she realized it combined two powerful forces—self-expression and emotional healing.
              </p>
              <p className="text-lg leading-relaxed">
                Studying to become an arts therapist deepened her understanding of how creativity could help people process emotions, navigate trauma, and cultivate resilience. She saw firsthand how simple artistic practices, like drawing or painting, could unlock profound self-awareness and healing, inspiring her to dedicate her career to making these tools accessible to others.
              </p>
              <p className="text-lg leading-relaxed">
                Her journey into art therapy was also deeply personal. As she incorporated mindfulness and art into her own life, she noticed a shift—her thoughts became clearer, and her outlook on life grew more positive. This realization fueled her desire to share these benefits with others, particularly those struggling with life's challenges. She envisioned a space where therapists could access structured, evidence-based activities that would empower their clients to explore emotions and build emotional resilience. Through The Art Therapy Resources Hub, Susan has created a platform that not only provides therapeutic tools but also fosters a community of growth, healing, and creative exploration.
              </p>
            </div>

            {/* Mission */}
            <div 
              ref={missionRef}
              className={`space-y-4 transition-all duration-700 ${
                missionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h3 className="text-2xl font-semibold text-primary">Her Mission</h3>
              <p className="text-lg leading-relaxed">
                Susan's mission is to make art therapy <span className="text-primary font-semibold">practical, engaging, and effective</span> for professionals seeking to support clients struggling with trauma, stress, and emotional regulation. Through expert coaching, structured resources, and a growing community, she equips therapists, counselors, and educators with the tools they need to bring meaningful, transformative experiences into their work.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-4 my-6 italic text-lg bg-card rounded-r-lg">
                "After working with mental health professionals for years, I saw how challenging it was to find structured, effective art therapy activities that seamlessly fit into client sessions. I created The Art Therapy Resources Hub to solve this, ensuring professionals have the tools they need to bring creativity into therapy with confidence." <span className="text-primary font-semibold">— Susan</span>
              </blockquote>
            </div>

            {/* Testimonials */}
            <div 
              ref={testimonialsRef}
              className={`space-y-6 transition-all duration-700 ${
                testimonialsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h3 className="text-2xl font-semibold text-center text-primary">What Professionals Are Saying</h3>
              <p className="text-center text-muted-foreground mb-6">
                But don't just take our word for it—here's what professionals are saying about using Susan's resources:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-lg shadow-md border hover-scale transition-all duration-300">
                  <p className="text-base leading-relaxed mb-4">
                    "Art therapy resources have completely transformed how I work with my clients. The structured activities give me a creative edge in therapy sessions, making it easier for clients to express emotions they struggle to verbalize."
                  </p>
                  <p className="font-semibold text-sm text-primary">— Chris, Licensed Counselor</p>
                </div>

                <div className="bg-card p-6 rounded-lg shadow-md border hover-scale transition-all duration-300">
                  <p className="text-base leading-relaxed mb-4">
                    "Susan's guidance on integrating mindfulness with art therapy has been invaluable. My clients have responded so positively to these exercises, and I feel more confident in using creativity as a therapeutic tool."
                  </p>
                  <p className="font-semibold text-sm text-primary">— Pat, Psychotherapist</p>
                </div>

                <div className="bg-card p-6 rounded-lg shadow-md border hover-scale transition-all duration-300">
                  <p className="text-base leading-relaxed mb-4">
                    "I love how practical and accessible Susan's resources are. They save me time in session planning while ensuring I have meaningful, evidence-based activities ready to go."
                  </p>
                  <p className="font-semibold text-sm text-primary">— Lenny, Mental Health Clinician</p>
                </div>

                <div className="bg-card p-6 rounded-lg shadow-md border hover-scale transition-all duration-300">
                  <p className="text-base leading-relaxed mb-4">
                    "The membership is exactly what I needed! I am confident the coaching component will help me refine my approach, and the ready-to-use templates are perfect for both in-person and telehealth sessions."
                  </p>
                  <p className="font-semibold text-sm text-primary">— Barbara, Clinical Social Worker</p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div 
              ref={ctaRef}
              className={`text-center py-8 transition-all duration-700 ${
                ctaInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <p className="text-xl font-semibold text-primary">
                Join The Art Therapy Resources Hub today and discover how creativity can enhance therapeutic practice and provide clients with powerful avenues for healing.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
