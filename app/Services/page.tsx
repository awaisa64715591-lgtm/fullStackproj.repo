export default function Services() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Card 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Web Development
          </h2>
          <p className="text-gray-600">
            Modern and responsive websites using React and MERN Stack.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            UI/UX Design
          </h2>
          <p className="text-gray-600">
            Beautiful and professional user interface designs.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            Backend APIs
          </h2>
          <p className="text-gray-600">
            Secure backend APIs with MongoDB and JWT authentication.
          </p>
        </div>

      </div>
    </div>
  );
}