export default function ProfileCard(props) {
    const { name, role, image } = props;
  return (
    <div className="bg-white rounded-xl px-6 py-5 shadow-lg  w-72 text-center hover:shadow-2xl transition">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />

      <h2 className="text-xl font-bold text-gray-900">{name}</h2>
      <p className="text-gray-500 mb-4">{role}</p>

      <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        View Profile
      </button>
    </div>
  );
}
