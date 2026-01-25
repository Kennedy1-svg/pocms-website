import { useState } from "react";

export default function BookAppointment() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    testType: "",
    preferredDate: "",
    note: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://formspree.io/f/mkojyqlw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        setStatus("success");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          testType: "",
          preferredDate: "",
          note: ""
        });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }

    setTimeout(() => setStatus(""), 5000);

  };

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-poc-red mb-8 text-center">
          Book an Appointment
        </h1>

        {status === "success" && (
          <p className="mb-4 text-green-600 text-center">
            Appointment request sent successfully!
          </p>
        )}

        {status === "error" && (
          <p className="mb-4 text-red-600 text-center">
            Something went wrong. Please try again.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="hidden" name="_subject" value="New Appointment Request" />

          <div>
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Test Type</label>
            <select
              name="testType"
              value={form.testType}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            >
              <option value="">Select a Test</option>
              <option value="CBC">Complete Blood Count</option>
              <option value="Blood Sugar">Blood Sugar</option>
              <option value="Lipid Profile">Lipid Profile</option>
              <option value="Malaria">Malaria Test</option>
              <option value="COVID-19">COVID-19 PCR</option>
              <option value="Urinalysis">Urinalysis</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Preferred Date</label>
            <input
              type="date"
              name="preferredDate"
              min={new Date().toISOString().split("T")[0]}
              value={form.preferredDate}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Additional Notes</label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-poc-red-bg text-white py-3 rounded-md font-semibold hover:bg-poc-red disabled:opacity-60"
          >
            {status === "loading" ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
