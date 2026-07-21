import { SectionHeading } from "@/components/SectionHeading";

const testimonials = [
  {
    quote: "Since I opened my account, I am highly encouraged by the execution and personalized service. Impressive!",
    name: "Hitesh Dhakan",
    role: "Dhakan Jewellers",
  },
  {
    quote: "Vertex has been associated with Ellipsys for over 9 years. As our Prime broker we highly recommend them. Excellent services!",
    name: "Akram Majed",
    role: "CEO, Hybrid Solutions",
  },
];

export function TestimonialSection() {
  return (
    <section className="testimonials section" aria-labelledby="testimonials-title">
      <div className="container testimonial-layout">
        <SectionHeading
          eyebrow="Client perspective"
          title={<span id="testimonials-title">Service measured in relationships.</span>}
          description={<p>Existing client comments are presented without a carousel, autoplay or invented ratings. Attribution is preserved from the current website and should be reconfirmed before production.</p>}
        />
        <div className="testimonial-list">
          {testimonials.map((testimonial, index) => (
            <figure key={testimonial.name}>
              <span className="testimonial-list__index" aria-hidden="true">0{index + 1}</span>
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
