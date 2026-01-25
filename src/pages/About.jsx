import labpic2 from "../assets/doctor-performing-medical-research-lab.jpg";
import labpic3 from "../assets/hand-with-protective-gloves-holding-blood-samples-covid-test.jpg";
import labpic4 from "../assets/medic-consulting-elder-patient-with-face-mask-gloves-coronavirus-protection-healthcare-facility-young-doctor-helping-senior-woman-pandemic-checkup-appointment.jpg";
export default function About() {
  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-poc-red mb-6 text-center">
          About Us
        </h1>
        <img
          src={labpic2}
          alt="Our Team at Work"
          className="w-full h-80 object-cover rounded-lg mb-6"
        />
        <p className="text-poc-red-bg text-lg mb-6">
          Welcome to Point of Care Medical Laboratory and Diagnostics Centre, where your health and wellness come first.
          We are a dedicated medical diagnostics facility committed to providing high-quality, affordable, and accessible testing services.
          With a team of certified medical professionals and state-of-the-art equipment, we ensure timely and accurate test results.
        </p>
        <img
          src={labpic3}
          alt="Diagnostic Equipment"
          className="w-full h-80 object-cover rounded-lg mb-6"
        />
        <p className="text-poc-red-bg text-lg mb-6">
          Our services cover a wide range of diagnostic tests, including blood tests, COVID-19 testing, malaria parasite checks,
          urinalysis, and much more. Whether you're booking a routine check or a specialized test, our seamless appointment system ensures minimal wait time and maximum care.
        </p>
        <img
          src={labpic4}
          alt="Friendly Patient Service"
          className="w-full h-80 object-cover rounded-lg mb-6"
        />
        <p className="text-poc-red-bg text-lg">
          At Point of Care Medical Laboratory and Diagnostics Centre, we believe everyone deserves quick, reliable health diagnostics close to home. Join the hundreds of clients who trust us for accurate results and excellent service.
        </p>
      </div>
    </div>
  );
}
